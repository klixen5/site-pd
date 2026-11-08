import { findAdminById } from '../modules/auth/auth.repository.js'

export async function requireAdmin(req, res, next) {
  const userId = req.headers['x-user-id']
  if (!userId) {
    return res.status(401).json({ error: 'Требуется авторизация' })
  }
  try {
    const r = await findAdminById(userId)
    if (r.rowCount === 0 || r.rows[0].role !== 'admin') {
      return res.status(403).json({ error: 'Недостаточно прав' })
    }
    next()
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
