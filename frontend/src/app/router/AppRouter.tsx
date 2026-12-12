import { Routes, Route } from 'react-router'
import { GuestLayout } from '../layouts/GuestLayout'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../../pages/login'
import { RegisterPage } from '../../pages/register'
import { HomePage } from '../../pages/home'
import { TestsPage } from '../../pages/tests'
import { MaterialsPage } from '../../pages/materials'
import { DocumentsPage } from '../../pages/documents'
import { ResultsPage } from '../../pages/results'
import { ProfilePage } from '../../pages/profile'


export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tests" element={<TestsPage />} />
        <Route path="/materials" element={<MaterialsPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route element={<GuestLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
    </Routes>
  );
}