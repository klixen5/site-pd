import { Link, useNavigate } from 'react-router'
import type { Summary } from '@/entities/test'
import { attemptApi } from '@/entities/attempt'
import { useAction } from '@/shared/ui/Async'

export function StartTest({ test }: { test: Summary }) {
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
              const attempt = await attemptApi.start(test.id)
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
