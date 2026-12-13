import type { Express, Request } from 'express'
import type { identity } from '../application/identity.js'
import type { User } from '../domain/user.js'
import { loginSchema, registerSchema } from './auth.schemas.js'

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
export function mountIdentity(app: Express, auth: ReturnType<typeof identity>, secure: boolean) {
  const cookie = { httpOnly: true, secure, sameSite: 'lax', path: '/' } as const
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
}
