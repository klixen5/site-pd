import http from 'http'
import app from './app.js'
import { BASE_PORT } from './config/env.js'
import { pool } from './db/pool.js'
import { ensureSchema } from './db/schema.js'
import { seedDemoUser, seedAdminUser } from './db/seeds/users.seed.js'
import { seedDefaultContent } from './db/seeds/content.seed.js'

async function start() {
  await ensureSchema(pool)
  await seedDemoUser(pool)
  await seedAdminUser(pool)
  await seedDefaultContent(pool)

  const port = await listenWithFallback(app, BASE_PORT)
  console.log(`Сервер запущен на http://localhost:${port}`)
}

start().catch(e => {
  console.error('Не удалось запустить сервер:', e?.message || e)
  process.exit(1)
})

function listenWithFallback(app, startPort, maxTries = 10) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(app)
    let port = startPort

    const tryListen = () => {
      server.listen(port, () => resolve(port))
    }

    server.on('error', err => {
      if (err?.code !== 'EADDRINUSE' || port >= startPort + maxTries) {
        return reject(err)
      }
      port += 1
      tryListen()
    })

    tryListen()
  })
}
