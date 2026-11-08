import { useDocuments } from './useDocuments'
import './Documents.css'

export default function Documents() {
  const { loading, filter, setFilter, categories, filtered } = useDocuments()

  return (
    <div className="documents-page">
      <div className="page-header">
        <h1>Документы по охране труда</h1>
        <p>Нормативные документы, инструкции и регламенты</p>
      </div>

      <div className="documents-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'Все' : cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="loading">Загрузка...</p>
      ) : (
        <div className="documents-list">
          {filtered.map(doc => (
            <div key={doc.id} className="document-card card">
              <div className="document-category">{doc.category}</div>
              <h3 className="document-title">{doc.title}</h3>
              <div className="document-meta">
                <span>Дата: {doc.date}</span>
              </div>
              {doc.filePath ? (
                <a
                  className="btn btn-outline btn-sm"
                  href={`/api/documents/${doc.id}/download`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Скачать
                </a>
              ) : (
                <button type="button" className="btn btn-outline btn-sm" disabled>
                  Файл не прикреплён
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
