import { useState } from 'react'
import type { DocumentItem } from '../../../entities/document'
import { Resource } from '../../../shared/ui/Async'

export function DocumentsPage({ materials = false }: { materials?: boolean }) {
  const section = materials ? 'trainings' : 'documents'

  return (
    <section className="stack">
      <h1 className="heading">{materials ? 'Учебные материалы' : 'Документы'}</h1>
      <p className="muted">
        {materials ? 'Подготовьтесь к проверке знаний.' : 'Инструкции и нормативные акты.'}
      </p>
      <Resource<DocumentItem[]> path="/api/documents">
        {(data) => {
          const files = data.filter((file) => file.section === section)
          if (!files.length) return <p className="panel">В этом разделе пока нет файлов.</p>
          return materials ? (
            files.map((file) => <FileCard key={file.id} file={file} />)
          ) : (
            <DocumentCatalog files={files} />
          )
        }}
      </Resource>
    </section>
  )
}

function DocumentCatalog({ files }: { files: DocumentItem[] }) {
  const [selected, setSelected] = useState<string | null>(null)
  const groups = new Map<string, DocumentItem[]>()
  for (const file of files) {
    const group = groups.get(file.category)
    if (group) group.push(file)
    else groups.set(file.category, [file])
  }
  const categories = [...groups.keys()].sort((a, b) => a.localeCompare(b, 'ru'))

  return (
    <>
      <div className="actions" role="group" aria-label="Категории документов">
        {[null, ...categories].map((category) => (
          <button
            key={category === null ? 'all' : 'category:' + category}
            type="button"
            className="chip"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
          >
            {category ?? 'Все'} ({category === null ? files.length : groups.get(category)?.length})
          </button>
        ))}
      </div>
      {categories
        .filter((name) => selected === null || selected === name)
        .map((name) => (
          <section className="stack" key={name}>
            <h2 className="subheading">{name}</h2>
            {groups.get(name)?.map((file) => (
              <FileCard key={file.id} file={file} grouped />
            ))}
          </section>
        ))}
    </>
  )
}

function FileCard({ file, grouped = false }: { file: DocumentItem; grouped?: boolean }) {
  const Title = grouped ? 'h3' : 'h2'
  const isCard =
    grouped && file.filename.startsWith('Карточка — ') && file.filename.endsWith('.txt')
  return (
    <article className="panel row">
      <div>
        <Title className="subheading">{file.title}</Title>
        <p className="muted">
          {!grouped && file.category + ' · '}
          {isCard ? 'Оригинал не прикреплён · TXT' : file.filename}
        </p>
      </div>
      <a className="link" href={'/api/documents/' + file.id + '/file'} download>
        {isCard ? 'Скачать карточку' : 'Скачать файл'}
      </a>
    </article>
  )
}
