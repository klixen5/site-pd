import { useContext } from 'react'
import { AuthContext } from './authContext'


export function useAuth() {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error('Нет контекста AuthContext')
  }

  return context
}
