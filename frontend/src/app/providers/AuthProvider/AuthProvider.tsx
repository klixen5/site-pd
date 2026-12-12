import { useState, type ReactNode } from 'react'
import { AuthContext, type User } from '../../../entities/user'


interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)

  return (
    <AuthContext value={{ user, setUser }}>
      {children}
    </AuthContext>
  )
}
