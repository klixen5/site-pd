import { useAuthGuard } from './useAuthGuard'
import { Navigate } from 'react-router-dom'

function AuthGuard({ children }) {
  const { isAuthenticated, loading } = useAuthGuard()

  if (loading) {
    return <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}>
      Загрузка...
    </div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

export default AuthGuard
