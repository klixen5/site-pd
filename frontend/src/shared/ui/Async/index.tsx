import { useEffect, useState, type ReactNode } from 'react'
import { ApiError, request } from '../../api'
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
interface Props<T> {
  path: string
  children: (data: T) => ReactNode
}
export function Resource<T>(props: Props<T>) {
  return <Load key={props.path} {...props} />
}
function Load<T>({ path, children }: Props<T>) {
  const [data, setData] = useState<T>()
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    request<T>(path, { signal: controller.signal })
      .then(setData)
      .catch((e) => {
        if (!controller.signal.aborted) setError(message(e))
      })
    return () => controller.abort()
  }, [path, retry])
  if (error)
    return (
      <section className="panel stack">
        <p role="alert">{error}</p>
        <button
          className="action"
          onClick={() => {
            setError('')
            setRetry(retry + 1)
          }}
        >
          Повторить
        </button>
      </section>
    )
  return data === undefined ? (
    <p role="status" className="muted">
      Загрузка…
    </p>
  ) : (
    children(data)
  )
}
