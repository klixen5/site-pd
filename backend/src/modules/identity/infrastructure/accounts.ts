import type { Accounts } from '../application/identity.js'
import type { User, UserCredentials } from '../domain/user.js'
import { pool } from '../../../shared/infrastructure/pool.js'

export const accounts: Accounts = {
  async create({ email, name, passwordHash }) {
    return (
      (
        await pool.query<User>(
          `INSERT INTO users(email,name,password_hash) VALUES($1,$2,$3)
 ON CONFLICT(email) DO NOTHING RETURNING id,email,name,role,created_at AS "createdAt"`,
          [email, name, passwordHash],
        )
      ).rows[0] ?? null
    )
  },
  async credentials(email) {
    return (
      (
        await pool.query<UserCredentials>(
          `SELECT id,email,name,role,password_hash AS "passwordHash",created_at AS "createdAt" FROM users WHERE email=$1`,
          [email],
        )
      ).rows[0] ?? null
    )
  },
  async current(hash) {
    return (
      (
        await pool.query<User>(
          `SELECT u.id,u.email,u.name,u.role,u.created_at AS "createdAt"
 FROM users u JOIN sessions s ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()`,
          [hash],
        )
      ).rows[0] ?? null
    )
  },
  async saveSession(id, hash, end) {
    await pool.query('INSERT INTO sessions(user_id,token_hash,expires_at) VALUES($1,$2,$3)', [
      id,
      hash,
      end,
    ])
  },
  async revoke(hash) {
    await pool.query('DELETE FROM sessions WHERE token_hash=$1', [hash])
  },
}
