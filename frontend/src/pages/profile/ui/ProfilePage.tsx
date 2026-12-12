import { useAuth } from '../../../entities/user'
import { send } from '../../../shared/api'
import { useAction } from '../../../shared/ui/Async'
export function ProfilePage() {
  const { user, setUser } = useAuth()
  const { run, error, pending } = useAction()
  if (!user) return null
  return (
    <section className="stack">
      <h1 className="heading">Профиль</h1>
      <p className="muted">Данные вашей учётной записи.</p>
      {[
        ['Имя', user.name],
        ['Электронная почта', user.email],
        ['Роль', user.role === 'admin' ? 'Администратор' : 'Пользователь'],
      ].map(([label, value]) => (
        <div className="panel" key={label}>
          <p className="muted">{label}</p>
          <p className="subheading">{value}</p>
        </div>
      ))}
      {error}
      <button
        className="action"
        disabled={pending}
        onClick={() =>
          run(async () => {
            await send('/api/auth/logout')
            setUser(null)
          })
        }
      >
        Выйти из аккаунта
      </button>
    </section>
  )
}
