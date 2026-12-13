import { Link, Navigate, useParams } from 'react-router'
import { useAuth } from '@/entities/user'
import { testApi } from '@/entities/test'
import { EditTest } from '@/features/edit-test'
import { UploadDocument } from '@/features/upload-document'
import { Resource } from '@/shared/ui/Async'
import { AdminTests } from '@/widgets/admin-tests'
import { AdminDocuments } from '@/widgets/admin-documents'

export function AdminPage({ view }: { view?: 'editor' | 'upload' }) {
  const { user } = useAuth()
  const { id } = useParams()
  if (user?.role !== 'admin') return <Navigate to="/" replace />
  if (view === 'upload') return <UploadDocument />
  if (view === 'editor')
    return id ? (
      <Resource query={testApi.draft(id)}>
        {(data) => <EditTest initial={data} id={id} />}
      </Resource>
    ) : (
      <EditTest />
    )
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
      <AdminTests />
      <AdminDocuments />
    </section>
  )
}
