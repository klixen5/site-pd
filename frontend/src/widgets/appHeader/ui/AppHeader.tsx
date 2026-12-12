import { useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { Brand } from '../../../shared/ui/Brand'
import { UserInfo } from './UserInfo'
import type { User } from '../../../entities/user'
import menuIcon from '../../../shared/assets/icons/menu-button.svg'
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
  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button
          className="plain"
          aria-label="Открыть меню"
          onClick={() => menu.current?.showModal()}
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
        <nav className="stack">
          <div className="row">
            <Brand />
            <button
              className="plain"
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
