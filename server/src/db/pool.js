import '../config/env.js'
import pg from 'pg'

const { Pool } = pg

export function createPoolFromEnv() {
  const {
    PGHOST = 'localhost',
    PGPORT = '5432',
    PGDATABASE = 'ohrana_truda',
    PGUSER = 'ohrana_user',
    PGPASSWORD
  } = process.env

  if (!PGPASSWORD) {
    throw new Error('PGPASSWORD не задан. Создайте server/.env (см. server/.env.example).')
  }

  return new Pool({
    host: PGHOST,
    port: Number(PGPORT),
    database: PGDATABASE,
    user: PGUSER,
    password: PGPASSWORD
  })
}

export const pool = createPoolFromEnv()
