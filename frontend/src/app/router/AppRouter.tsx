import { Routes, Route } from 'react-router'
import { GuestLayout } from '../layouts/GuestLayout'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../../pages/login'
import { RegisterPage } from '../../pages/register'
import { HomePage } from '../../pages/home'


export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route element={<GuestLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
    </Routes>
  );
}