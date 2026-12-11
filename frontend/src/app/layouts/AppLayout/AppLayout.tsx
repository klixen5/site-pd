import { Outlet } from 'react-router'
import { AppHeader } from '../../../widgets/appHeader'
import styles from './AppLayout.module.css'


export function AppLayout() {
  return(
    <div>
      <AppHeader />
      <main>
        <Outlet />
      </main>
    </div>
  )
}