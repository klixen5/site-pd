import { findExistingUser, insertUser, findUserForLogin, findUserById } from './auth.repository.js'
import bcrypt from 'bcryptjs'

export async function register(req, res) {
  const { email, password, name } = req.body

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Не заполнены обязательные поля' })
  }

  try {
    const existing = await findExistingUser(email)
    if (existing.rowCount > 0) {
      return res.status(400).json({ error: 'Пользователь с таким email уже существует' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const created = await insertUser(name, email, passwordHash)

    res.json({
      message: 'Регистрация успешна',
      user: created.rows[0]
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Не заполнены обязательные поля' })
  }

  try {
    const found = await findUserForLogin(email)

    if (found.rowCount === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' })
    }

    const user = found.rows[0]
    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) {
      return res.status(401).json({ error: 'Неверный email или пароль' })
    }

    res.json({
      message: 'Вход успешен',
      user: {
        id: Number(user.id),
        email: user.email,
        name: user.name,
        role: user.role
      },
      token: 'mock-jwt-token'
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function checkAuth(req, res) {
  const token = req.headers.authorization?.split(' ')[1]
  const userId = req.headers['x-user-id']

  if (!token || !userId) {
    return res.status(401).json({ error: 'Не авторизован' })
  }

  try {
    const r = await findUserById(userId)
    if (r.rowCount === 0) {
      return res.status(401).json({ error: 'Не авторизован' })
    }
    const u = r.rows[0]
    res.json({
      message: 'Авторизован',
      user: {
        id: Number(u.id),
        email: u.email,
        name: u.name,
        role: u.role
      }
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
