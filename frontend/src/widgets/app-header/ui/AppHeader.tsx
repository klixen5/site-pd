import { useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { Brand } from '@/shared/ui/Brand'
import { UserInfo } from './UserInfo'
import type { User } from '@/entities/user'
import menuIcon from '@/shared/assets/icons/menu-button.svg'
import styles from './AppHeader.module.css'
const links = [
  ['/', 'Главная'],
  ['/tests', 'Тестирование'],
  ['/materials', 'Учебные материалы'],
  ['/documents', 'Документы'],
  ['/results', 'Мои результаты'],
  ['/profile', 'Профиль'],
  ['/admin', 'Управление'],
]
export function AppHeader({ user }: { user: User }) {
  const menu = useRef<HTMLDialogElement>(null)
  const navigation = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button
          className="plain"
          aria-label="Открыть меню"
          onClick={(event) => {
            menu.current?.showModal()
            // Keyboard activation produces a click with detail 0.
            const target = event.detail === 0 ? closeButton.current : navigation.current
            target?.focus({ preventScroll: true })
          }}
        >
          <img src={menuIcon} alt="" />
        </button>
        <Link to="/">
          <Brand />
        </Link>
      </div>
      <Link to="/profile" aria-label="Профиль">
        <UserInfo name={user.name} role={user.role} />
      </Link>
      <dialog
        className="drawer"
        ref={menu}
        aria-label="Меню"
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current?.close()
        }}
      >
        <nav ref={navigation} tabIndex={-1} className={`stack ${styles.navigation}`}>
          <div className={styles.drawerHeader}>
            <Brand />
            <button
              ref={closeButton}
              className={`plain ${styles.closeButton}`}
              aria-label="Закрыть меню"
              onClick={() => menu.current?.close()}
            >
              ×
            </button>
          </div>
          {links
            .filter(([path]) => path !== '/admin' || user.role === 'admin')
            .map(([path, label]) => (
              <NavLink key={path} to={path} onClick={() => menu.current?.close()}>
                {label}
              </NavLink>
            ))}
        </nav>
      </dialog>
    </header>
  )
}
