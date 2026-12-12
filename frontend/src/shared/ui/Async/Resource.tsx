import { useEffect, useState, type ReactNode } from 'react'
import { request } from '../../api'
import { message } from './action'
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
