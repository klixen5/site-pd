import express from 'express'
import cookieParser from 'cookie-parser'
import { errorHandler } from './shared/middleware/errorHandler.js'
import { authRouter } from './modules/auth/auth.routes.js'


export const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth/', authRouter)

app.use(errorHandler)