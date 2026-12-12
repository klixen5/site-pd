import { useState } from 'react'
import { ApiError } from '../../api'
export function message(e: unknown) {
  if (e instanceof ApiError && e.status < 500) {
    if (e.message === 'Invalid request data') return 'Проверьте заполнение полей'
    return e.message
  }
  return 'Нет связи с сервером. Попробуйте ещё раз.'
}
export function useAction() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  async function run(action: () => Promise<void>) {
    if (pending) return
    setPending(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(message(e))
    } finally {
      setPending(false)
    }
  }
  return {
    pending,
    run,
    error: error ? (
      <p className="failure" role="alert">
        {error}
      </p>
    ) : null,
  }
}
