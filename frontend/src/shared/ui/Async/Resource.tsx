import { useEffect, useEffectEvent, useState, type ReactNode } from 'react'
import type { Query } from '../../api'
import { message } from './action'
interface Props<T> {
  query: Query<T>
  children: (data: T) => ReactNode
}
export function Resource<T>(props: Props<T>) {
  return <Load key={props.query.key} {...props} />
}
function Load<T>({ query, children }: Props<T>) {
  const [data, setData] = useState<T>()
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const load = useEffectEvent((signal: AbortSignal) => query.load(signal))
  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) setData(value)
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(message(e))
      })
    return () => controller.abort()
  }, [retry])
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
