import dotenv from 'dotenv'

dotenv.config()

export const BASE_PORT = Number(process.env.PORT) || 3002
