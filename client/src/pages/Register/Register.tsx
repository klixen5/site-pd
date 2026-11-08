import { useRegister } from "./useRegister";
import { Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [state, changeFormData, handleSubmit] = useRegister();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-card__title">Регистрация</h1>
        <p className="auth-card__hint">
          Создайте аккаунт для доступа к системе
        </p>

        {state.status === "rejected" && (
          <div className="error-message" role="alert">{state.error}</div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="register-name" className="form-group__label">
              ФИО
            </label>
            <input
              id="register-name"
              className="form-group__input"
              name="name"
              type="text"
              placeholder="Введите ваше ФИО"
              value={state.formData.name}
              onChange={e => changeFormData('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email" className="form-group__label">
              Email
            </label>
            <input
              id="register-email"
              className="form-group__input"
              name="email"
              type="email"
              placeholder="Введите ваш email"
              value={state.formData.email}
              onChange={e => changeFormData('email', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password" className="form-group__label">
              Пароль
            </label>
            <input
              id="register-password"
              className="form-group__input"
              name="password"
              type="password"
              placeholder="Придумайте пароль"
              value={state.formData.password}
              onChange={e => changeFormData('password', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label
              htmlFor="register-confirmPassword"
              className="form-group__label"
            >
              Подтверждение пароля
            </label>
            <input
              id="register-confirmPassword"
              className="form-group__input"
              name="confirmPassword"
              type="password"
              placeholder="Повторите пароль"
              value={state.formData.confirmPassword}
              onChange={e => changeFormData('confirmPassword', e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={state.status === "pending"}
            className="auth-form__submit"
          >
            {state.status === "pending"
              ? "Регистрация..."
              : "Зарегистрироваться"}
          </button>
        </form>

        <div className="auth-links">
          <p className="auth-links__question">
            Уже есть аккаунт?{" "}
            <Link to="/login" className="auth-links__link">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
