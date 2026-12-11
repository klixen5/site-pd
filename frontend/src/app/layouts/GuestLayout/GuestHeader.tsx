import { Brand } from '../../../shared/ui/Brand'
import styles from './GuestHeader.module.css'


export function GuestHeader() {
  return (
    <header className={styles.header}>
      <Brand />
    </header>
  )
}