import express, { type RequestHandler } from 'express'
import cookieParser from 'cookie-parser'
import { AppError } from '../application/AppError.js'
import { errorHandler } from './errorHandler.js'

export function createApi(
  mountIdentity: (app: express.Express) => void,
  protectedRoutes: RequestHandler[],
) {
  const app = express()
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
  mountIdentity(app)
  for (const router of protectedRoutes) app.use('/api', router)
  app.use('/api', () => {
    throw new AppError('NOT_FOUND', 'Маршрут не найден')
  })
  app.use(errorHandler)
  return app
}
