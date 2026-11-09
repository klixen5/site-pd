import { NavLink } from 'react-router-dom'
import { useMobileMenu } from './useMobileMenu'
import './Header.css'

const navigation = [
  { to: '/home', label: 'Главная' },
  { to: '/documents', label: 'Документы' },
  { to: '/training', label: 'Обучение' },
  { to: '/tests', label: 'Тесты' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/profile', label: 'Личный кабинет' }
]

function HeaderNavigation({ user, className, onNavigate }) {
  const links = user?.role === 'admin'
    ? [...navigation, { to: '/admin', label: 'Админ' }]
    : navigation

  return (
    <nav className={className} aria-label="Основная навигация">
      {links.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          onClick={onNavigate}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function Header({ user, handleLogout }) {
  const { dialogRef, isOpen, openMenu, closeMenu, handleBackdropClick } = useMobileMenu()

  const logout = () => {
    closeMenu()
    handleLogout()
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <NavLink to="/home" className="logo">
          <span className="logo-icon" aria-hidden="true">🛡️</span>
          <span>Мосполитех</span>
        </NavLink>

        <HeaderNavigation user={user} className="nav header-desktop-nav" />

        <div className="user-menu header-desktop-user">
          {user && (
            <>
              <span className="user-name">{user.name}</span>
              <button type="button" onClick={handleLogout} className="logout-button">
                Выйти
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-trigger"
          onClick={openMenu}
          aria-label="Открыть меню"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        className="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onCancel={event => {
          event.preventDefault()
          closeMenu()
        }}
        onClose={event => {
          if (!event.currentTarget.open) closeMenu()
        }}
        onClick={handleBackdropClick}
      >
        <div className="mobile-menu__header">
          <div>
            <h2 id="mobile-menu-title" className="mobile-menu__title">Меню</h2>
            <p className="mobile-menu__subtitle">Охрана труда</p>
          </div>
          <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="Закрыть меню">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <HeaderNavigation user={user} className="mobile-menu__nav" onNavigate={closeMenu} />

        {user && (
          <div className="mobile-menu__account">
            <span className="mobile-menu__account-label">Вы вошли как</span>
            <span className="mobile-menu__name">{user.name}</span>
            <button type="button" className="mobile-menu__logout" onClick={logout}>Выйти из аккаунта</button>
          </div>
        )}
      </dialog>
    </header>
  )
}
