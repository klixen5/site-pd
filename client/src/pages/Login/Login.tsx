import { useLogin } from './useLogin'
import { Link } from 'react-router-dom'
import '../Register/Register.css'


export default function Login() {
  const [state, changeFormData, handleSubmit] = useLogin();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-card__title">Вход в систему</h1>
        <p className="auth-card__hint">Охрана труда предприятия</p>

        {state.status === "rejected" && (
          <div className="error-message" role='alert'>{state.error}</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email" className="form-group__label">
              Email
            </label>
            <input
              id="login-email"
              className="form-group__input"
              name="email"
              type="email"
              placeholder="Введите ваш email"
              value={state.formData.email}
              onChange={(e) => changeFormData("email", e.target.value)}
              autoComplete='username'
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password" className="form-group__label">
              Пароль
            </label>
            <input
              id="login-password"
              className="form-group__input"
              name="password"
              type="password"
              placeholder="Введите пароль"
              value={state.formData.password}
              onChange={(e) => changeFormData("password", e.target.value)}
              autoComplete='current-password'
              required
            />
          </div>

          <button
            type="submit"
            disabled={state.status === "pending"}
            className="auth-form__submit"
          >
            {state.status === "pending"
              ? "Вход..."
              : "Войти"}
          </button>
        </form>

        <div className="auth-links">
          <p className="auth-links__question">
            Нет аккаунта?{" "}
            <Link to="/register" className="auth-links__link">
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}