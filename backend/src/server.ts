import express from 'express'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import { app } from './app.js'
import { env } from './shared/infrastructure/env.js'

const frontend = fileURLToPath(new URL('../../frontend/dist/', import.meta.url))
if (existsSync(frontend + 'index.html')) {
  app.use(express.static(frontend))
  app.get('/{*path}', (req, res) => {
    if (req.accepts('html')) res.sendFile(frontend + 'index.html')
    else res.sendStatus(404)
  })
}
app.listen(env.port, () => {
  console.log(`Server started on port ${env.port}`)
})
