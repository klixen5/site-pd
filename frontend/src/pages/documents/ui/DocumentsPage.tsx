import type { DocumentItem } from '../../../entities/document'
import { Resource } from '../../../shared/ui/Async'
export function DocumentsPage({ materials = false }: { materials?: boolean }) {
  return (
    <section className="stack">
      <h1 className="heading">{materials ? 'Учебные материалы' : 'Документы'}</h1>
      <p className="muted">
        {materials ? 'Подготовьтесь к проверке знаний.' : 'Инструкции и нормативные акты.'}
      </p>
      <Resource<DocumentItem[]> path="/api/documents">
        {(data) => {
          const files = data.filter((d) => d.section === (materials ? 'trainings' : 'documents'))
          return files.length ? (
            files.map((d) => (
              <article className="panel row" key={d.id}>
                <div>
                  <h2 className="subheading">{d.title}</h2>
                  <p className="muted">
                    {d.category} · {d.filename}
                  </p>
                </div>
                <a className="link" href={'/api/documents/' + d.id + '/file'} download>
                  Скачать файл
                </a>
              </article>
            ))
          ) : (
            <p className="panel">В этом разделе пока нет файлов.</p>
          )
        }}
      </Resource>
    </section>
  )
}
