import { useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router'
import type { Attempt } from '../../entities/test'
import { ApiError, send } from '../../shared/api'
import { useAction } from '../../shared/ui/Async'
import styles from './quiz.module.css'
type Answers = Record<string, string[]>
function restore(key: string): Answers {
  try {
    const raw = JSON.parse(sessionStorage.getItem(key) ?? '{}')
    if (
      raw &&
      typeof raw === 'object' &&
      Object.values(raw).every((a) => Array.isArray(a) && a.every((id) => typeof id === 'string'))
    )
      return raw
  } catch {
    return {}
  }
  return {}
}
export function TakeTest({ attempt }: { attempt: Attempt }) {
  const { id, questions, test } = attempt
  const key = 'attempt:' + id
  const [answers, setAnswers] = useState(() => restore(key))
  const [index, go] = useState(0)
  const [storageFailed, warn] = useState(false)
  const confirm = useRef<HTMLDialogElement>(null)
  const { pending, run, error } = useAction()
  const navigate = useNavigate()
  const current = questions[index]
  const selected = answers[current.id] ?? []
  const answered = questions.filter((q) => answers[q.id]?.length).length
  const single = current.type === 'single'
  function choose(optionId: string) {
    const ids = single
      ? [optionId]
      : selected.includes(optionId)
        ? selected.filter((v) => v !== optionId)
        : [...selected, optionId]
    const next = { ...answers, [current.id]: ids }
    setAnswers(next)
    try {
      sessionStorage.setItem(key, JSON.stringify(next))
    } catch {
      warn(true)
    }
  }
  function finish() {
    confirm.current?.close()
    run(async () => {
      try {
        await send('/api/attempts/' + id + '/submit', {
          answers: questions.map((q) => ({ questionId: q.id, optionIds: answers[q.id] ?? [] })),
        })
      } catch (e) {
        if (!(e instanceof ApiError && e.status === 409)) throw e
      }
      try {
        sessionStorage.removeItem(key)
      } catch {
        /* storage can be disabled */
      }
      navigate('/results/' + id, { replace: true })
    })
  }
  return (
    <section className="stack">
      <div>
        <Link className="link" to="/tests">
          ‹ К списку тестов
        </Link>
      </div>
      <div className="row">
        <h1 className="heading">{test.title}</h1>
        <span>
          Вопрос {index + 1} из {questions.length}
        </span>
      </div>
      <div className="row">
        <nav className="actions" aria-label="Вопросы">
          {questions.map((q, i) => (
            <button
              key={q.id}
              className={styles.step}
              aria-current={index === i ? 'step' : undefined}
              data-done={!!answers[q.id]?.length}
              onClick={() => go(i)}
            >
              {i + 1}
            </button>
          ))}
        </nav>
        <span className="muted">
          Отвечено — {answered} из {questions.length}
        </span>
      </div>
      <fieldset
        disabled={pending}
        className="panel stack"
        key={current.id}
        aria-labelledby="question"
      >
        <h2 id="question" className="subheading">
          {current.text}
        </h2>
        <p className="muted">
          {single ? 'Выберите один вариант ответа' : 'Выберите все подходящие варианты'}
        </p>
        {current.options.map((o, i) => (
          <label className={styles.option} key={o.id}>
            <input
              type={single ? 'radio' : 'checkbox'}
              name="answer"
              checked={selected.includes(o.id)}
              onChange={() => choose(o.id)}
            />
            <span>{String.fromCharCode(1040 + i)}.</span>
            {o.text}
          </label>
        ))}
      </fieldset>
      {storageFailed && (
        <p role="alert">Черновик недоступен. Не обновляйте страницу до завершения.</p>
      )}
      {error}
      <div className="row">
        <button className="secondary" disabled={!index || pending} onClick={() => go(index - 1)}>
          Назад
        </button>
        <div className="actions">
          {index < questions.length - 1 && (
            <button className="action" disabled={pending} onClick={() => go(index + 1)}>
              Далее
            </button>
          )}
          <button
            className={index === questions.length - 1 ? 'action' : 'link'}
            disabled={pending}
            onClick={() => confirm.current?.showModal()}
          >
            Завершить тест
          </button>
        </div>
      </div>
      <dialog ref={confirm} aria-labelledby="finish">
        <div className="stack">
          <h2 className="subheading" id="finish">
            Завершить тестирование?
          </h2>
          <p>
            Отвечено на {answered} из {questions.length}. После отправки изменить ответы нельзя.
          </p>
          <div className="actions">
            <button className="secondary" onClick={() => confirm.current?.close()}>
              Вернуться
            </button>
            <button className="action" onClick={finish}>
              Отправить ответы
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
