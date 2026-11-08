export default function DocumentsPanel({ submitDoc, docForm, setDocForm, documents, deleteDoc }) {
  return (
    <div className="admin-section card">
      <h2>Загрузить документ</h2>
      <form onSubmit={submitDoc} className="admin-form">
        <label>
          Название
          <input
            value={docForm.title}
            onChange={e => setDocForm({ ...docForm, title: e.target.value })}
            required
          />
        </label>
        <label>
          Категория
          <input
            value={docForm.category}
            onChange={e => setDocForm({ ...docForm, category: e.target.value })}
            required
          />
        </label>
        <label>
          Дата документа
          <input
            type="date"
            value={docForm.doc_date}
            onChange={e => setDocForm({ ...docForm, doc_date: e.target.value })}
            required
          />
        </label>
        <label>
          Файл (PDF, DOCX и т.д.)
          <input
            type="file"
            onChange={e => setDocForm({ ...docForm, file: e.target.files?.[0] || null })}
          />
        </label>
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>

      <h3>Список документов</h3>
      <ul className="admin-list">
        {documents.map(d => (
          <li key={d.id}>
            <span>
              {d.title} ({d.category})
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => deleteDoc(d.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
