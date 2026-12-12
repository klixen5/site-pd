import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router'
import type { Summary, HistoryItem, Attempt } from '../../../entities/test'
import { Resource, useAction } from '../../../shared/ui/Async'
import { send } from '../../../shared/api'
export function TestsPage() {
  const { id } = useParams()
  if (id)
    return <Resource<Summary> path={'/api/tests/' + id}>{(test) => <Start test={test} />}</Resource>
  return (
    <Resource<Summary[]> path="/api/tests">
      {(tests) => (
        <Resource<HistoryItem[]> path="/api/attempts">
          {(history) => <Catalog tests={tests} history={history} />}
        </Resource>
      )}
    </Resource>
  )
}
function Catalog({ tests, history }: { tests: Summary[]; history: HistoryItem[] }) {
  const [category, choose] = useState('')
  const categories = [...new Set(tests.map((t) => t.category))]
  return (
    <section className="stack">
      <h1 className="heading">Тестирование</h1>
      <p className="muted">Выберите тест для проверки знаний по охране труда.</p>
      <div className="actions">
        {['', ...categories].map((c) => (
          <button key={c} className="chip" aria-pressed={category === c} onClick={() => choose(c)}>
            {c || 'Все тесты'}
          </button>
        ))}
      </div>
      {!tests.length && <p className="panel">Пока нет опубликованных тестов.</p>}
      {tests
        .filter((t) => !category || category === t.category)
        .map((t) => {
          const last = history.find((h) => h.testId === t.id)
          return (
            <article className="panel stack" key={t.id}>
              <div className="row">
                <h2 className="subheading">{t.title}</h2>
                <span className={'badge ' + (last?.passed ? 'success' : '')}>
                  {last ? (last.passed ? 'Сдан' : 'Не сдан') : 'Не пройден'}
                </span>
              </div>
              <p className="muted">{t.description}</p>
              <div className="row">
                <span>Вопросов — {t.questionsCount}</span>
                <Link className="action" to={'/tests/' + t.id}>
                  {last ? 'Пройти ещё раз' : 'Начать тест'}
                </Link>
              </div>
            </article>
          )
        })}
    </section>
  )
}
function Start({ test }: { test: Summary }) {
  const navigate = useNavigate()
  const { run, error, pending } = useAction()
  return (
    <section className="stack">
      <Link className="link" style={{ alignSelf: 'start' }} to="/tests">
        ‹ К списку тестов
      </Link>
      <article className="panel stack">
        <h1 className="heading">{test.title}</h1>
        <p>{test.description}</p>
        <p>
          Вопросов — {test.questionsCount} · Проходной балл — {test.passingScore}%
        </p>
        <p className="muted">
          Можно возвращаться к вопросам. Пропущенные ответы считаются неверными. Черновик хранится в
          этой вкладке.
        </p>
        {error}
        <button
          className="action"
          disabled={pending}
          onClick={() =>
            run(async () => {
              const attempt = await send<Attempt>('/api/tests/' + test.id + '/attempts')
              navigate('/attempts/' + attempt.id)
            })
          }
        >
          Начать тестирование
        </button>
      </article>
    </section>
  )
}
