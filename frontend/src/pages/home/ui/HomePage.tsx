import { useAuth } from '../../../entities/user'
import styles from './HomePage.module.css'


export function HomePage() {
  const { user } = useAuth()

  if (user === null) {
    return <h1>Вход не выполнен</h1>
  }

  return (
    <div className={styles.homePage}>
      <header className={styles.heading}>
        <h1 className={styles.title}>Добро пожаловать, {user.name}!</h1>
        <h2 className={styles.subtitle}>Обучение и проверка знаний по охране труда</h2>
      </header>
    </div>
  )
}