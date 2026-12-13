import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, userApi, type User } from '@/entities/user'
import { clearLists, ApiError } from '@/shared/api'
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, updateUser] = useState<User | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  function setUser(value: User | null) {
    clearLists()
    updateUser(value)
  }
  useEffect(() => {
    const controller = new AbortController()
    function reset() {
      setUser(null)
    }
    window.addEventListener('session-expired', reset)
    userApi.current(controller.signal)
      .then((value) => {
        if (controller.signal.aborted) return
        setUser(value)
        setState('ready')
      })
      .catch((e) => {
        if (!controller.signal.aborted)
          setState(e instanceof ApiError && e.status === 401 ? 'ready' : 'error')
      })
    return () => {
      controller.abort()
      window.removeEventListener('session-expired', reset)
    }
  }, [])
  if (state === 'error')
    return (
      <main className="center stack">
        Не удалось подключиться к серверу.
        <button className="action" onClick={() => location.reload()}>
          Повторить
        </button>
      </main>
    )
  if (state === 'loading')
    return (
      <p role="status" className="center">
        Загрузка…
      </p>
    )
  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>
}
