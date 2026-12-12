import { Outlet } from 'react-router'
import { AppHeader } from '../../../widgets/appHeader'
import { useAuth } from '../../../entities/user'
import styles from './AppLayout.module.css'


export function AppLayout() {
  const { user } = useAuth()

  if (user === null) {
    return <h1>Вход не выполнен</h1>
  }

  return(
    <div className={styles.layout}>
      <AppHeader user={user} />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}