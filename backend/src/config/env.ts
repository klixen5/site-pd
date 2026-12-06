import 'dotenv/config'


const port = Number(process.env.PORT)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Invalid port environment variable')
}


const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl?.trim()) {
  throw new Error('DATABASE_URL is required');
}


const sessionTtlSeconds = Number(process.env.SESSION_TTL_SECONDS)

if (!Number.isInteger(sessionTtlSeconds) || sessionTtlSeconds <= 0) {
  throw new Error('Invalid SESSION_TTL_SECONDS environment variable')
}


const nodeEnv = process.env.NODE_ENV

if (nodeEnv !== 'development' && nodeEnv !== 'production') {
  throw new Error('Environment can only be development or production')
}


export const env = {
  port,
  databaseUrl,
  sessionTtlSeconds,
  nodeEnv
}