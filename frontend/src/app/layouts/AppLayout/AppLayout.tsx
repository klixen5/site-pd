import { Navigate, Outlet } from 'react-router'
import { AppHeader } from '../../../widgets/appHeader'
import { useAuth } from '../../../entities/user'
import styles from './AppLayout.module.css'

export function AppLayout() {
  const { user } = useAuth()

  if (user === null) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className={styles.layout}>
      <AppHeader user={user} />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
