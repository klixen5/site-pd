import bcrypt from 'bcryptjs'

export async function seedDemoUser(pool) {
  const demoEmail = 'demo@example.com'
  const demoPassword = '123456'
  const demoName = 'Демо пользователь'

  const existing = await pool.query('SELECT id FROM users WHERE email = $1', [demoEmail])
  if (existing.rowCount > 0) return

  const passwordHash = await bcrypt.hash(demoPassword, 10)
  await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
    [demoName, demoEmail, passwordHash, 'user']
  )
}

export async function seedAdminUser(pool) {
  const email = process.env.ADMIN_EMAIL || 'admin@admin.local'
  const password = process.env.ADMIN_PASSWORD || 'admin123'
  const name = process.env.ADMIN_NAME || 'Администратор'

  const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email])
  if (existing.rowCount > 0) return

  const passwordHash = await bcrypt.hash(password, 10)
  await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
    [name, email, passwordHash, 'admin']
  )
}
