import { Outlet } from 'react-router'
import { GuestHeader } from './GuestHeader'
import { GuestFooter } from './GuestFooter'
import styles from './GuestLayout.module.css'


export function GuestLayout() {
  return (
    <div className={styles.layout}>
      <GuestHeader />

      <main className={styles.main}>
        <Outlet />
      </main>

      <GuestFooter />
    </div>
  );
}