import { pool } from '../../db/pool.js'
import type { Session, CreateSessionData } from './auth.types.js'


export async function create({ userId, tokenHash, expiresAt }: CreateSessionData): Promise<Session> {
  const result = await pool.query<Session>(`
    INSERT INTO sessions (user_id, token_hash, expires_at)
    VALUES ($1, $2, $3)
    RETURNING 
      id, 
      user_id AS "userId", 
      token_hash AS "tokenHash",
      created_at AS "createdAt",
      expires_at AS "expiresAt"
  `, [userId, tokenHash, expiresAt])

  return result.rows[0]
}

export async function findByTokenHash(tokenHash: string): Promise<Session | null> {
  const result = await pool.query<Session>(`
    SELECT
      id,
      user_id AS "userId",
      token_hash AS "tokenHash",
      created_at AS "createdAt",
      expires_at AS "expiresAt"
    FROM sessions
    WHERE token_hash = $1
  `, [tokenHash])

  return result.rows[0] ?? null
}

export async function deleteByTokenHash(tokenHash: string): Promise<void> {
  await pool.query(`
    DELETE FROM sessions WHERE token_hash = $1
  `, [tokenHash])
}

export async function deleteExpired(): Promise<void> {
  await pool.query(`
    DELETE FROM sessions WHERE expires_at <= NOW()
  `)
}

