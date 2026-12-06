import { pool } from '../../db/pool.js'
import type { User, CreateUserData, UserCredentials } from './users.types.js'


export async function findById(id: string): Promise<User | null> {
  const result = await pool.query<User>(`
    SELECT
      id,
      email,
      name,
      role,
      created_at AS "createdAt"
    FROM users
    WHERE id = $1
  `, [id])

  return result.rows[0] ?? null
}

export async function findByEmail(email: string): Promise<User | null> {
  const result = await pool.query<User>(`
    SELECT 
      id,
      email,
      name,
      role,
      created_at AS "createdAt"
    FROM users
    WHERE email = $1
  `, [email])

  return result.rows[0] ?? null
}

export async function findCredentialsByEmail(email: string): Promise<UserCredentials | null> {
  const result = await pool.query<UserCredentials>(`
    SELECT 
      id,
      email,
      name,
      password_hash AS "passwordHash",
      role,
      created_at AS "createdAt"
    FROM users
    WHERE email = $1
  `, [email])

  return result.rows[0] ?? null
}

export async function create({ email, name, passwordHash }: CreateUserData): Promise<User | null> {
  const result = await pool.query<User>(`
    INSERT INTO users (email, name, password_hash)
    VALUES ($1, $2, $3)
    ON CONFLICT (email) DO NOTHING
    RETURNING id, email, name, role, created_at AS "createdAt"
  `, [email, name, passwordHash])

  return result.rows[0] ?? null
}