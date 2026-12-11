import { Outlet } from 'react-router'
import { AppHeader } from '../../../widgets/appHeader'
import styles from './AppLayout.module.css'


export function AppLayout() {
  return(
    <div className={styles.layout}>
      <AppHeader />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}