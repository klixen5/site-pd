import { DocumentList } from '@/widgets/document-list'

export function DocumentsPage({ materials = false }: { materials?: boolean }) {
  return (
    <section className="stack">
      <h1 className="heading">{materials ? 'Учебные материалы' : 'Документы'}</h1>
      <p className="muted">
        {materials ? 'Подготовьтесь к проверке знаний.' : 'Инструкции и нормативные акты.'}
      </p>
      <DocumentList materials={materials} />
    </section>
  )
}
