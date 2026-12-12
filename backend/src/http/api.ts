import express, { type Request, type RequestHandler } from 'express'
import cookieParser from 'cookie-parser'
import type { identity } from '../application/identity.js'
import type { User } from '../domain/user.js'
import { loginSchema, registerSchema } from './auth.schemas.js'
import { AppError } from '../application/AppError.js'
import { errorHandler } from './errorHandler.js'

declare global {
  namespace Express {
    interface Locals {
      user: User
    }
  }
}
function session(req: Request): string | undefined {
  const token: unknown = req.cookies?.session
  return typeof token === 'string' ? token : undefined
}
export function createApi(
  auth: ReturnType<typeof identity>,
  secure: boolean,
  protectedRoutes: RequestHandler[],
) {
  const app = express()
  const cookie = { httpOnly: true, secure, sameSite: 'lax', path: '/' } as const
  app.disable('x-powered-by')
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    res.set('X-Content-Type-Options', 'nosniff')
    if (
      !['GET', 'HEAD', 'OPTIONS'].includes(req.method) &&
      req.get('sec-fetch-site') === 'cross-site'
    )
      throw new AppError('FORBIDDEN', 'Запрос отклонён')
    next()
  })
  app.use(cookieParser(), express.json({ limit: '512kb' }))
  app.post('/api/auth/register', async (req, res) => {
    res.status(201).json(await auth.register(registerSchema.parse(req.body)))
  })
  app.post('/api/auth/login', async (req, res) => {
    const { user, token, expires } = await auth.login(loginSchema.parse(req.body))
    res.cookie('session', token, { ...cookie, expires }).json(user)
  })
  app.post('/api/auth/logout', async (req, res) => {
    await auth.logout(session(req))
    res.clearCookie('session', cookie).status(204).end()
  })
  app.use('/api', async (req, res, next) => {
    res.locals.user = await auth.authenticate(session(req))
    next()
  })
  app.get('/api/users/me', (_, res) => {
    res.json(res.locals.user)
  })
  for (const router of protectedRoutes) app.use('/api', router)
  app.use('/api', () => {
    throw new AppError('NOT_FOUND', 'Маршрут не найден')
  })
  app.use(errorHandler)
  return app
}
