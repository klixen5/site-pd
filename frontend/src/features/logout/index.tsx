import { userApi, useAuth } from '@/entities/user'
import { useAction } from '@/shared/ui/Async'

export function Logout() {
  const { setUser } = useAuth()
  const { run, error, pending } = useAction()
  return (
    <>
      {error}
      <button
        className="action"
        disabled={pending}
        onClick={() =>
          run(async () => {
            await userApi.logout()
            setUser(null)
          })
        }
      >
        Выйти из аккаунта
      </button>
    </>
  )
}
