import { useAuth } from '@/entities/user'
import { Logout } from '@/features/logout'

export function ProfilePage() {
  const { user } = useAuth()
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
      <Logout />
    </section>
  )
}
