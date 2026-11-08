import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import AuthGuard from '../components/AuthGuard/AuthGuard'
import Home from '../pages/Home/Home'
import Documents from '../pages/Documents/Documents'
import Training from '../pages/Training/Training'
import Contacts from '../pages/Contacts/Contacts'
import Login from '../pages/Login/Login'
import Register from '../pages/Register/Register'
import Profile from '../pages/Profile/Profile'
import Tests from '../pages/Tests/Tests'
import TestPass from '../pages/TestPass/TestPass'
import Admin from '../pages/Admin/Admin'
import AdminGuard from '../components/AdminGuard/AdminGuard'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={
        <AuthGuard>
          <Layout>
            <Home />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/documents" element={
        <AuthGuard>
          <Layout>
            <Documents />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/training" element={
        <AuthGuard>
          <Layout>
            <Training />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/contacts" element={
        <AuthGuard>
          <Layout>
            <Contacts />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/profile" element={
        <AuthGuard>
          <Layout>
            <Profile />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/tests" element={
        <AuthGuard>
          <Layout>
            <Tests />
          </Layout>
        </AuthGuard>
      } />
      <Route path="/test/:testId" element={
        <AuthGuard>
          <TestPass />
        </AuthGuard>
      } />
      <Route path="/admin" element={
        <AuthGuard>
          <AdminGuard>
            <Layout>
              <Admin />
            </Layout>
          </AdminGuard>
        </AuthGuard>
      } />
    </Routes>
  )
}

export default App
