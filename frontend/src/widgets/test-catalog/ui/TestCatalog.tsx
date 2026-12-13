import { Link, useSearchParams } from 'react-router'
import type { Summary } from '@/entities/test'
import type { HistoryItem } from '@/entities/result'

export function TestCatalog({ tests, history }: { tests: Summary[]; history: HistoryItem[] }) {
  const [params, setParams] = useSearchParams()
  const categories = [...new Set(tests.map((t) => t.category))]
  const filter = params.get('category') ?? ''
  const category = categories.includes(filter) ? filter : ''
  return (
    <section className="stack">
      <h1 className="heading">Тестирование</h1>
      <p className="muted">Выберите тест для проверки знаний по охране труда.</p>
      <div className="actions">
        {['', ...categories].map((c) => (
          <button
            key={c}
            className="chip"
            aria-pressed={category === c}
            onClick={() => setParams(c ? { category: c } : {})}
          >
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
