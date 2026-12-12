import { Brand } from '../../../shared/ui/Brand'
import { UserInfo } from './UserInfo'
import type { User } from '../../../entities/user'
import menuIcon from '../../../shared/assets/icons/menu-button.svg'
import styles from './AppHeader.module.css'


interface AppHeaderProps {
  user: User
}

export function AppHeader({ user }: AppHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <img
          src={menuIcon}
          alt=''
        />
        <Brand />
      </div>
      <UserInfo name={user.name} role={user.role} />
    </header>
  )
}