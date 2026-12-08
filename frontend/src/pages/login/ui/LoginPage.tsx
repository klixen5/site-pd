import { useId } from 'react'
import styles from './LoginPage.module.css'


export function LoginPage() {
  const emailId = useId()
  const passwordId = useId()

  return (
    <div className={styles.login}>
      <header className={styles.header}>
        <div className={styles.brandMark}>ОТ</div>
        <div className={styles.brand}>
          <p className={styles.name}>Охрана труда</p>
          <p className={styles.university}>Московский Политех</p>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.loginCard}>
          <header className={styles.heading}>
            <h1 className={styles.title}>Вход в систему</h1>
            <p className={styles.description}>Охрана труда предприятия</p>
          </header>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor={emailId}>Электронная почта</label>
              <input
                id={emailId}
                className={styles.input}
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="example@mail.ru"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor={passwordId}>Пароль</label>
              <input
                id={passwordId}
                className={styles.input}
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Введите пароль"
              />
            </div>

            <button type="submit" className={styles.button}>
              Войти
            </button>
          </form>

          <div className={styles.registration}>
            <p className={styles.hint}>
              Нет аккаунта?{" "}
              <a href="#" className={styles.link}>
                Зарегистрироваться
              </a>
            </p>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p className={styles.copyright}>@ 2026 Московский Политех</p>
        <a href="#" className={styles.contacts}>Контакты</a>
      </footer>
    </div>
  );
}