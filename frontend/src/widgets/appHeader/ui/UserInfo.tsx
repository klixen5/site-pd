import type { UserRole } from '../../../entities/user'
import styles from './UserInfo.module.css'


interface UserInfoProps {
  name: string
  role: UserRole
}

export function UserInfo({ name, role }: UserInfoProps) {
  const firstLetter = name.trim().charAt(0).toUpperCase()
  const roleText = role === 'user' ? 'Пользователь' : 'Администратор'

  return (
    <div className={styles.profile}>
      <div className={styles.avatar}>{firstLetter}</div>
      <div className={styles.user}>
        <p className={styles.name}>{name}</p>
        <p className={styles.role}>{roleText}</p>
      </div>
    </div>
  )
}