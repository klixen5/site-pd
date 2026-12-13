import { testApi } from '@/entities/test'
import { useAction } from '@/shared/ui/Async'

interface Props {
  id: string
  title: string
  onSuccess: () => void
}

export function ArchiveTest({ id, title, onSuccess }: Props) {
  const { pending, error, run } = useAction()
  function confirm() {
    if (window.confirm(`Убрать «${title}» из каталога? История сохранится.`))
      run(async () => {
        await testApi.archive(id)
        onSuccess()
      })
  }
  return (
    <>
      {error}
      <button className="link failure" disabled={pending} onClick={confirm}>
        В архив
      </button>
    </>
  )
}
