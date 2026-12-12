import { useNavigate, Link } from 'react-router'
import type { SubmitEvent } from 'react'
import { request, ApiError } from '../../shared/api'
import { useAction } from '../../shared/ui/Async'
export function UploadDocument() {
  const navigate = useNavigate()
  const { run, error, pending } = useAction()
  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    run(async () => {
      const file = values.get('file')
      if (!(file instanceof File) || file.size > 10 * 1024 * 1024 || file.name.length > 200)
        throw new ApiError(400, 'Выберите PDF до 10 МБ с именем до 200 символов')
      const params = new URLSearchParams({
        section: String(values.get('section')),
        category: String(values.get('category')),
        title: String(values.get('title')),
        filename: file.name,
      })
      await request('/api/documents?' + params, {
        method: 'POST',
        headers: { 'Content-Type': 'application/pdf' },
        body: file,
      })
      navigate('/admin', { replace: true })
    })
  }
  return (
    <form className="stack editor" onSubmit={save}>
      <h1 className="heading">Добавить файл</h1>
      <fieldset className="panel stack" disabled={pending}>
        <label>
          Раздел
          <select name="section">
            <option value="trainings">Учебные материалы</option>
            <option value="documents">Документы</option>
          </select>
        </label>
        <label>
          Название
          <input name="title" required maxLength={200} />
        </label>
        <label>
          Категория
          <input name="category" required maxLength={200} />
        </label>
        <label>
          PDF до 10 МБ
          <input type="file" name="file" required accept=".pdf,application/pdf" />
        </label>
      </fieldset>
      {error}
      <div className="actions">
        <button className="action" disabled={pending}>
          Загрузить
        </button>
        <Link className="link" to="/admin">
          Отмена
        </Link>
      </div>
    </form>
  )
}
