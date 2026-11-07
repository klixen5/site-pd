import bcrypt from 'bcryptjs'
import { findUserByEmail, findUserById, createUser } from './repository.js'


export async function register(req, res) {
  const { email, password, name } = req.body

  if (!email || !password || !name) {
    return res.status(400).json({
      error: 'Не заполнены обязательные поля'
    })
  }

  try {
    const user = await findUserByEmail(email)

    if (user !== null) {
      return res.status(400).json({
        error: 'Пользователь с таким email уже существует'
      })
    }

    const hash = await bcrypt.hash(password, 10)
    const createdUser = await createUser({ name, email, passwordHash: hash })

    res.json({
      message: 'Регистрация успешна',
      user: createdUser
    })
  } catch {
    res.status(500).json({
      error: 'Ошибка сервера'
    })
  }
}

export async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      error: 'Не заполнены обязательные поля'
    })
  }

  try {
    const user = await findUserByEmail(email)

    if (!user) {
      return res.status(401).json({
        error: 'Неверный email или пароль'
      })
    }

    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) {
      return res.status(401).json({
        error: 'Неверный email или пароль'
      })
    }

    res.json({
      message: 'Вход успешен',
      user: {
        id: Number(user.id),
        email: user.email,
        name: user.name,
        role: user.role
      },
      token: 'mock_jwt_token'
    })
  } catch {
    res.status(500).json({
      error: 'Ошибка сервера'
    })
  }
}

export async function authCheck(req, res) { // !!! токен не проверяется
  const token = req.headers.authorization?.split(/\s+/)[1]
  const userId = req.headers['x-user-id']

  if (!token || !userId) { 
    return res.status(401).json({
      error: 'Не авторизован'
    })
  }

  try {
    const user = await findUserById(userId)

    if (!user) {
      return res.status(401).json({
        error: 'Не авторизован'
      })
    }

    res.json({
      message: 'Авторизован',
      user: {
        id: Number(user.id),
        email: user.email,
        name: user.name,
        role: user.role
      }
    })
  } catch {
    res.status(500).json({
      error: 'Ошибка сервера'
    })
  }
}