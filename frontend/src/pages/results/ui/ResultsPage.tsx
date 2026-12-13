import { Link, useParams } from 'react-router'
import { resultApi, type Result } from '@/entities/result'
import { Resource } from '@/shared/ui/Async'
import { ResultsHistory } from '@/widgets/results-history'

export function ResultsPage() {
  const { id } = useParams()
  if (!id) return <ResultsHistory />
  return (
    <Resource query={resultApi.details(id)}>
      {(result) => <Details data={result} />}
    </Resource>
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
