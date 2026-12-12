import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useAuth } from '../../entities/user'
import type { DocumentItem } from '../../entities/document'
import type { Summary, Draft } from '../../entities/test'
import { EditTest } from '../../features/edit-test'
import { UploadDocument } from '../../features/upload-document'
import { request } from '../../shared/api'
import { Resource, useAction } from '../../shared/ui/Async'
export function AdminPage({ view }: { view?: 'editor' | 'upload' }) {
  const { user } = useAuth()
  const { id } = useParams()
  if (user?.role !== 'admin') return <Navigate to="/" replace />
  if (view === 'upload') return <UploadDocument />
  if (view === 'editor')
    return id ? (
      <Resource<Draft> path={'/api/admin/tests/' + id}>
        {(data) => <EditTest initial={data} id={id} />}
      </Resource>
    ) : (
      <EditTest />
    )
  return <Management />
}
function Management() {
  const [version, refresh] = useState(0)
  const { pending, error, run } = useAction()
  function remove(path: string, question: string) {
    if (window.confirm(question))
      run(async () => {
        await request(path, { method: 'DELETE' })
        refresh((v) => v + 1)
      })
  }
  return (
    <section className="stack">
      <h1 className="heading">Управление</h1>
      <p className="muted">Тесты и файлы для сотрудников.</p>
      <div className="actions">
        <Link className="action" to="/admin/new">
          Новый тест
        </Link>
        <Link className="action" to="/admin/upload">
          Добавить файл
        </Link>
      </div>
      {error}
      <h2 className="subheading">Тесты</h2>
      <Resource<Summary[]> path="/api/tests" key={'tests' + version}>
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
                  <button
                    className="link failure"
                    disabled={pending}
                    onClick={() =>
                      remove(
                        '/api/tests/' + t.id,
                        'Убрать «' + t.title + '» из каталога? История сохранится.',
                      )
                    }
                  >
                    В архив
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p>Тестов пока нет.</p>
          )
        }
      </Resource>
      <h2 className="subheading">Файлы</h2>
      <Resource<DocumentItem[]> path="/api/documents" key={'files' + version}>
        {(files) =>
          files.length ? (
            files.map((d) => (
              <article key={d.id} className="panel row">
                <div>
                  <h3 className="subheading">{d.title}</h3>
                  <p className="muted">
                    {d.section === 'trainings' ? 'Учебные материалы' : 'Документы'} · {d.category}
                  </p>
                </div>
                <div className="actions">
                  <a className="link" href={'/api/documents/' + d.id + '/file'} download>
                    Скачать
                  </a>
                  <button
                    className="link failure"
                    disabled={pending}
                    onClick={() =>
                      remove('/api/documents/' + d.id, 'Удалить файл «' + d.title + '»?')
                    }
                  >
                    Удалить
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p>Файлов пока нет.</p>
          )
        }
      </Resource>
    </section>
  )
}
