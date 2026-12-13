import express from 'express'
import { z } from 'zod'
import type { documents } from '../application/documents.js'
import { requireAdmin } from '../../../shared/application/access.js'
import { text, id } from '../../../shared/http/params.js'
const metadata = z.object({
  section: z.enum(['documents', 'trainings']),
  title: text,
  category: text,
  filename: text.regex(/\.pdf$/i),
})
export function documentRoutes(service: ReturnType<typeof documents>) {
  const router = express.Router()
  router.get('/documents', async (_, res) => {
    res.json(await service.list())
  })
  router.post(
    '/documents',
    (_, res, next) => {
      requireAdmin(res.locals.user)
      next()
    },
    express.raw({ type: 'application/pdf', limit: '10mb' }),
    async (req, res) => {
      res
        .status(201)
        .json(await service.upload(res.locals.user, metadata.parse(req.query), req.body))
    },
  )
  router.get('/documents/:id/file', async (req, res) => {
    const file = await service.download(id.parse(req.params.id))
    res.attachment(file.filename).type('application/octet-stream').send(Buffer.from(file.bytes))
  })
  router.delete('/documents/:id', async (req, res) => {
    await service.remove(res.locals.user, id.parse(req.params.id))
    res.sendStatus(204)
  })
  return router
}
