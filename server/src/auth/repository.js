import { pool } from '../db/pool.js'


export async function findUserByEmail(email) {
  const result = await pool.query(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = $1', 
    [email]
  )
  return result.rows[0] ?? null
}

export async function findUserById(userId) {
  const result = await pool.query(
    'SELECT id, email, name, role FROM users WHERE id = $1',
    [userId]
  )
  return result.rows[0] ?? null
}

export async function createUser({ name, email, passwordHash }) {
  const created = await pool.query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, email, name, role',
    [name, email, passwordHash]
  )
  return created.rows[0]
}