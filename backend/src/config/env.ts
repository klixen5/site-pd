import 'dotenv/config'


const port = Number(process.env.PORT)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Invalid port environment variable')
}

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl?.trim()) {
  throw new Error('DATABASE_URL is required');
}


export const env = {
  port,
  databaseUrl
}