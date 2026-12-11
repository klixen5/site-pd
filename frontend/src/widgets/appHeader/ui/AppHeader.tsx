import { Brand } from '../../../shared/ui/Brand'
import { UserInfo } from './UserInfo'
import menuIcon from '../../../shared/assets/icons/menu-button.svg'
import styles from './AppHeader.module.css'


export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <img
          src={menuIcon}
          alt=''
        />
        <Brand />
      </div>
      <UserInfo name='Николай' role='user' />
    </header>
  )
}