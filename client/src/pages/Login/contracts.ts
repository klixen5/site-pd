export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  message: 'Вход успешен'
  user: {
    id: number
    email: string
    name: string
    role: string
  }
  token: string
}

export type LoginError = {
  error: 'Неверный email или пароль' | 'Ошибка сервера' | 'Не заполнены обязательные поля'
}

export type Res = LoginResponse | LoginError
export type Req = LoginRequest

