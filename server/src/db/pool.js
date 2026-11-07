import { Pool } from 'pg'
import dotenv from 'dotenv'
import path from 'node:path'


dotenv.config({ 
  path: path.resolve('.env') 
})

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

const pool = new Pool({
  host: PGHOST,
  port: Number(PGPORT),
  database: PGDATABASE,
  user: PGUSER,
  password: PGPASSWORD
})


export { pool }
