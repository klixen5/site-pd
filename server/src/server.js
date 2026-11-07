import { app } from './app.js'
import { pool } from './db/pool.js'
import { ensureSchema } from './db/schema.js'


const port = 3002

async function start() {
  await ensureSchema(pool)

  app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`)
  })  
}

start().catch(error => {
  console.error('Ошибка запуска', error)
  process.exit(1)
})

