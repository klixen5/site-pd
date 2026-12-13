import { Link } from 'react-router'
import { resultApi } from '@/entities/result'
import { Resource } from '@/shared/ui/Async'

const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' })

export function ResultsHistory() {
  return (
    <section className="stack">
      <h1 className="heading">Мои результаты</h1>
      <p className="muted">История завершённых попыток.</p>
      <Resource query={resultApi.history}>
        {(history) =>
          history.length ? (
            history.map((item, i) => (
              <article key={item.attemptId ?? 'old' + i} className="panel row">
                <div>
                  <h2 className="subheading">{item.title}</h2>
                  <p className="muted">{date.format(new Date(item.completedAt))}</p>
                </div>
                <div className="actions">
                  <span className={item.passed ? 'success' : 'failure'}>
                    {item.score}% · {item.passed ? 'Сдан' : 'Не сдан'}
                  </span>
                  {item.attemptId && (
                    <Link className="link" to={'/results/' + item.attemptId}>
                      Подробнее
                    </Link>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="panel stack">
              Здесь появятся результаты ваших тестов.
              <Link className="action" to="/tests">
                Перейти к тестам
              </Link>
            </div>
          )
        }
      </Resource>
    </section>
  )
}
