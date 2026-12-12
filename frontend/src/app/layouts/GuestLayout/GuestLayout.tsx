import { useAuth } from '../../../entities/user'
import { Navigate, Outlet } from 'react-router'
import { GuestHeader } from './GuestHeader'
import { GuestFooter } from './GuestFooter'
import styles from './GuestLayout.module.css'

export function GuestLayout() {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return (
    <div className={styles.layout}>
      <GuestHeader />

      <main className={styles.main}>
        <Outlet />
      </main>

      <GuestFooter />
    </div>
  )
}
