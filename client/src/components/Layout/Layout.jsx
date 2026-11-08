import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { useLayout } from './useLayout'

import './Layout.css'

export default function Layout({ children }) {
  const { user, handleLogout } = useLayout()

  return (
    <div className="layout">
      <Header user={user} handleLogout={handleLogout} />
      <main className="main">
        <div className="container">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}
