import { Router } from 'express'
import { z } from 'zod'
import type { learning } from '../application/learning.js'
export const id = z
  .string()
  .regex(/^[1-9]\d{0,18}$/)
  .refine((s) => BigInt(s) <= 9223372036854775807n)
export const text = z.string().trim().min(1).max(200)
const draft = z.object({
  title: text,
  category: text,
  description: z.string().trim().max(2000),
  passingScore: z.number().int().min(0).max(100),
  questions: z
    .array(
      z.object({
        text: text.max(2000),
        type: z.enum(['single', 'multiple']),
        options: z
          .array(z.object({ text: text.max(1000), correct: z.boolean() }))
          .min(2)
          .max(20),
      }),
    )
    .min(1)
    .max(100),
})
const submission = z.object({
  answers: z.array(z.object({ questionId: id, optionIds: z.array(id).max(20) })).max(100),
})
export function learningRoutes(service: ReturnType<typeof learning>) {
  const router = Router()
  router.get('/tests/categories', async (_, res) => {
    res.json([...new Set((await service.list()).map((t) => t.category))])
  })
  router.get('/tests', async (req, res) => {
    const tests = await service.list()
    res.json(tests.filter((t) => !req.query.category || t.category === req.query.category))
  })
  router.get('/tests/:id', async (req, res) => {
    res.json(await service.details(id.parse(req.params.id)))
  })
  router.get('/admin/tests/:id', async (req, res) => {
    res.json(await service.edit(res.locals.user, id.parse(req.params.id)))
  })
  router.post('/tests', async (req, res) => {
    res.status(201).json(await service.save(res.locals.user, draft.parse(req.body)))
  })
  router.put('/tests/:id', async (req, res) => {
    res.json(await service.save(res.locals.user, draft.parse(req.body), id.parse(req.params.id)))
  })
  router.delete('/tests/:id', async (req, res) => {
    await service.archive(res.locals.user, id.parse(req.params.id))
    res.sendStatus(204)
  })
  router.post('/tests/:id/attempts', async (req, res) => {
    res.status(201).json(await service.start(res.locals.user, id.parse(req.params.id)))
  })
  router.get('/attempts', async (_, res) => {
    res.json(await service.history(res.locals.user))
  })
  router.get('/attempts/:id', async (req, res) => {
    res.json(await service.attempt(res.locals.user, id.parse(req.params.id)))
  })
  router.post('/attempts/:id/submit', async (req, res) => {
    res.json(
      await service.submit(
        res.locals.user,
        id.parse(req.params.id),
        submission.parse(req.body).answers,
      ),
    )
  })
  router.get('/attempts/:id/result', async (req, res) => {
    res.json(await service.result(res.locals.user, id.parse(req.params.id)))
  })
  return router
}
