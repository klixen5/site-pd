import { useState, type SubmitEvent } from 'react'
import { useNavigate, Link } from 'react-router'
import { Input } from '../../../shared/ui/Input'
import { Button } from '../../../shared/ui/Button'
import { ApiError } from '../../../shared/api'
import { register } from '../api/register'
import styles from './RegisterPage.module.css'

export function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    if (password !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    setError(null)
    setIsLoading(true)

    try {
      await register({ name, email, password })

      navigate('/login', { replace: true })
    } catch (e: unknown) {
      if (e instanceof ApiError) {
        console.error(e.status)
        setError(
          e.status === 409
            ? 'Эта почта уже зарегистрирована'
            : 'Не удалось зарегистрироваться. Проверьте поля',
        )
      } else {
        setError('Не удалось зарегистрироваться. Попробуйте позже')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.registerCard}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Регистрация</h1>
        <p className={styles.description}>Создайте аккаунт для начала обучения</p>
      </header>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <Input
            label="Имя"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Введите имя"
            value={name}
            onChange={(e) => {
              setError(null)
              setName(e.target.value)
            }}
          />
        </div>

        <div className={styles.field}>
          <Input
            label="Электронная почта"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="example@mail.ru"
            value={email}
            onChange={(e) => {
              setError(null)
              setEmail(e.target.value)
            }}
          />
        </div>

        <div className={styles.field}>
          <Input
            label="Пароль"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={5}
            maxLength={128}
            placeholder="Не менее 5 символов"
            value={password}
            onChange={(e) => {
              setError(null)
              setPassword(e.target.value)
            }}
          />
        </div>

        <div className={styles.field}>
          <Input
            label="Подтверждение пароля"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            placeholder="Повторите пароль"
            value={confirmPassword}
            onChange={(e) => {
              setError(null)
              setConfirmPassword(e.target.value)
            }}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <Button variant="primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
        </Button>
      </form>

      <div className={styles.login}>
        <p className={styles.hint}>
          Уже есть аккаунт?{' '}
          <Link to="/login" className={styles.link}>
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}
