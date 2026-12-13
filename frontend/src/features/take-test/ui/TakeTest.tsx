import { Link } from 'react-router'
import type { Attempt } from '@/entities/attempt'
import { useAttempt } from '../model/useAttempt'
import styles from './quiz.module.css'

export function TakeTest({ attempt }: { attempt: Attempt }) {
  const { questions, test } = attempt
  const {
    answers, index, go, storageFailed, confirm, pending, error,
    current, selected, answered, single, choose, finish,
  } = useAttempt(attempt)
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
