import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate, Link } from 'react-router'
import { Button } from '../../../shared/ui/Button'
import { Input } from '../../../shared/ui/Input'
import { login } from '../api/login'
import { ApiError } from '../../../shared/api'
import { useAuth } from '../../../entities/user'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { setUser } = useAuth()

  const navigate = useNavigate()

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    setError(null)
    setIsLoading(true)

    try {
      const user = await login({ email, password })

      setUser(user)
      navigate('/', { replace: true })
    } catch (e: unknown) {
      if (e instanceof ApiError) {
        console.error(e.status)
        setError(
          e.status === 401
            ? 'Неверная почта или пароль'
            : 'Не удалось выполнить вход. Проверьте данные',
        )
      } else {
        setError('Не удалось выполнить вход. Попробуйте позже')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.loginCard}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Вход в систему</h1>
        <p className={styles.description}>Охрана труда предприятия</p>
      </header>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <Input
            label="Электронная почта"
            name="email"
            type="email"
            autoComplete="username"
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
            autoComplete="current-password"
            required
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => {
              setError(null)
              setPassword(e.target.value)
            }}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <Button variant="primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Вход...' : 'Войти'}
        </Button>
      </form>

      <div className={styles.registration}>
        <p className={styles.hint}>
          Нет аккаунта?{' '}
          <Link to="/register" className={styles.link}>
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  )
}
