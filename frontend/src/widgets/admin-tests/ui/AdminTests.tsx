import { useReducer } from 'react'
import { Link } from 'react-router'
import { testApi } from '@/entities/test'
import { ArchiveTest } from '@/features/archive-test'
import { Resource } from '@/shared/ui/Async'

export function AdminTests() {
  const [version, refresh] = useReducer((value: number) => value + 1, 0)
  return (
    <>
      <h2 className="subheading">Тесты</h2>
      <Resource query={testApi.list} key={version}>
        {(tests) =>
          tests.length ? (
            tests.map((t) => (
              <article key={t.id} className="panel row">
                <div>
                  <h3 className="subheading">{t.title}</h3>
                  <span className="muted">{t.category}</span>
                </div>
                <div className="actions">
                  <Link className="link" to={'/admin/edit/' + t.id}>
                    Изменить
                  </Link>
                  <ArchiveTest id={t.id} title={t.title} onSuccess={refresh} />
                </div>
              </article>
            ))
          ) : (
            <p>Тестов пока нет.</p>
          )
        }
      </Resource>
    </>
  )
}
