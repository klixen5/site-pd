import { Routes, Route } from 'react-router'
import { LoginPage } from '../../pages/login'
import { RegisterPage } from '../../pages/register'
import { HomePage } from '../../pages/home'


export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  )
}