import express from 'express'
import cookieParser from 'cookie-parser'
import { errorHandler } from './shared/middleware/errorHandler.js'
import { authRouter } from './modules/auth/auth.routes.js'
import { usersRouter } from './modules/users/users.routes.js'


export const app = express()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth/', authRouter)
app.use('/api/users/', usersRouter)

app.use(errorHandler)