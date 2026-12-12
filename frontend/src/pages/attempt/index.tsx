import { Navigate, useParams } from 'react-router'
import { Resource } from '../../shared/ui/Async'
import type { Attempt } from '../../entities/test'
import { TakeTest } from '../../features/take-test'
export function AttemptPage() {
  const { id } = useParams()
  return (
    <Resource<Attempt> path={'/api/attempts/' + id}>
      {(a) =>
        a.completedAt ? <Navigate to={'/results/' + id} replace /> : <TakeTest attempt={a} />
      }
    </Resource>
  )
}
