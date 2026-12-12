import { AdminPage } from '../../pages/admin'
import { AttemptPage } from '../../pages/attempt'
import { Routes, Route } from 'react-router'
import { GuestLayout } from '../layouts/GuestLayout'
import { AppLayout } from '../layouts/AppLayout'
import { LoginPage } from '../../pages/login'
import { RegisterPage } from '../../pages/register'
import { HomePage } from '../../pages/home'
import { TestsPage } from '../../pages/tests'

import { DocumentsPage } from '../../pages/documents'
import { ResultsPage } from '../../pages/results'
import { ProfilePage } from '../../pages/profile'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tests" element={<TestsPage />} />
        <Route path="/tests/:id" element={<TestsPage />} />
        <Route path="/attempts/:id" element={<AttemptPage />} />
        <Route path="/results/:id" element={<ResultsPage />} />
        <Route path="/materials" element={<DocumentsPage materials />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/new" element={<AdminPage view="editor" />} />
        <Route path="/admin/edit/:id" element={<AdminPage view="editor" />} />
        <Route path="/admin/upload" element={<AdminPage view="upload" />} />
        <Route
          path="*"
          element={
            <p>
              Страница не найдена.{' '}
              <a className="link" href="/">
                На главную
              </a>
            </p>
          }
        />
      </Route>
      <Route element={<GuestLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
    </Routes>
  )
}
