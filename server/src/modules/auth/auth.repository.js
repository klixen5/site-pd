import { pool } from '../../db/pool.js'

export function findAdminById(userId) {
  return pool.query('SELECT id, role FROM users WHERE id = $1', [userId])
}

export function findExistingUser(email) {
  return pool.query('SELECT id FROM users WHERE email = $1', [email])
}

export function insertUser(name, email, passwordHash) {
  return pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, email, name, role',
      [name, email, passwordHash]
    )
}

export function findUserForLogin(email) {
  return pool.query(
      'SELECT id, email, name, password_hash, role FROM users WHERE email = $1',
      [email]
    )
}

export function findUserById(userId) {
  return pool.query(
      'SELECT id, email, name, role FROM users WHERE id = $1',
      [userId]
    )
}
