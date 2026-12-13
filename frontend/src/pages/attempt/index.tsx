import { Navigate, useParams } from 'react-router'
import { Resource } from '@/shared/ui/Async'
import { attemptApi } from '@/entities/attempt'
import { TakeTest } from '@/features/take-test'
export function AttemptPage() {
  const { id } = useParams()
  if (!id) return <Navigate to="/tests" replace />
  return (
    <Resource query={attemptApi.details(id)}>
      {(a) =>
        a.completedAt ? <Navigate to={'/results/' + id} replace /> : <TakeTest attempt={a} />
      }
    </Resource>
  )
}
