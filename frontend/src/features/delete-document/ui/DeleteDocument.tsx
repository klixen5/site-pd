import { documentApi } from '@/entities/document'
import { useAction } from '@/shared/ui/Async'

interface Props {
  id: string
  title: string
  onSuccess: () => void
}

export function DeleteDocument({ id, title, onSuccess }: Props) {
  const { pending, error, run } = useAction()
  function confirm() {
    if (window.confirm(`Удалить файл «${title}»?`))
      run(async () => {
        await documentApi.remove(id)
        onSuccess()
      })
  }
  return (
    <>
      {error}
      <button className="link failure" disabled={pending} onClick={confirm}>
        Удалить
      </button>
    </>
  )
}
