export type RegisterRequest = {
  name: string
  email: string
  password: string
}

export type RegisterResponse = {
  message: 'Регистрация успешна',
  user: {
    id: string
    name: string
    email: string
    role: string
  }
}

export type RegisterError = {
  error: 'Не заполнены обязательные поля' | 'Пользователь с таким email уже существует' | 'Ошибка сервера'
}

export type Res = RegisterResponse | RegisterError
export type Req = RegisterRequest