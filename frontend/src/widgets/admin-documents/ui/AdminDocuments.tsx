import { useReducer } from 'react'
import { documentApi } from '@/entities/document'
import { DeleteDocument } from '@/features/delete-document'
import { Resource } from '@/shared/ui/Async'

export function AdminDocuments() {
  const [version, refresh] = useReducer((value: number) => value + 1, 0)
  return (
    <>
      <h2 className="subheading">Файлы</h2>
      <Resource query={documentApi.list} key={version}>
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
                  <a className="link" href={documentApi.download(d.id)} download>
                    Скачать
                  </a>
                  <DeleteDocument id={d.id} title={d.title} onSuccess={refresh} />
                </div>
              </article>
            ))
          ) : (
            <p>Файлов пока нет.</p>
          )
        }
      </Resource>
    </>
  )
}
