import { Link, useParams } from 'react-router'
import type { HistoryItem, Result } from '../../../entities/test'
import { Resource } from '../../../shared/ui/Async'
const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' })
export function ResultsPage() {
  const { id } = useParams()
  if (id)
    return (
      <Resource<Result> path={'/api/attempts/' + id + '/result'}>
        {(result) => <Details data={result} />}
      </Resource>
    )
  return (
    <section className="stack">
      <h1 className="heading">Мои результаты</h1>
      <p className="muted">История завершённых попыток.</p>
      <Resource<HistoryItem[]> path="/api/attempts">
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
function Details({ data: r }: { data: Result }) {
  return (
    <section className="stack">
      <h1 className="heading">Результат тестирования</h1>
      <p className="muted">{r.title}</p>
      <article className="panel stack">
        <h2 className="subheading">{r.passed ? 'Тест успешно пройден' : 'Тест не сдан'}</h2>
        <p className={'heading ' + (r.passed ? 'success' : 'failure')}>{r.score}%</p>
        <p>
          Правильных ответов — {r.correctAnswers} из {r.totalQuestions}. Проходной балл —{' '}
          {r.passingScore}%.
        </p>
        <div className="actions">
          <Link className="action" to="/tests">
            К списку тестов
          </Link>
          <Link className="secondary" to="/results">
            Мои результаты
          </Link>
          {r.canRetry && (
            <Link className="link" to={'/tests/' + r.testId}>
              Пройти ещё раз
            </Link>
          )}
        </div>
      </article>
      <h2 className="subheading">Разбор ответов</h2>
      {r.review.map((q, i) => (
        <article key={q.id} className="panel stack">
          <span className={q.right ? 'success' : 'failure'}>
            Вопрос {i + 1} · {q.right ? 'Верно' : 'Ошибка'}
          </span>
          <h3 className="subheading">{q.text}</h3>
          <p>
            Ваш ответ —{' '}
            {q.options
              .filter((o) => q.selected.includes(o.id))
              .map((o) => o.text)
              .join(', ') || 'пропущен'}
          </p>
          {!q.right && (
            <p className="success">
              Правильный ответ —{' '}
              {q.options
                .filter((o) => o.correct)
                .map((o) => o.text)
                .join(', ')}
            </p>
          )}
        </article>
      ))}
    </section>
  )
}
