import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
test(
  'register, authorize, publish, resume, submit concurrently and review',
  { skip: !process.env.TEST_DATABASE_URL },
  async (t) => {
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL!
    process.env.NODE_ENV = 'development'
    process.env.PORT = '3000'
    process.env.SESSION_TTL_SECONDS = '3600'
    const { app } = await import('../src/app.ts')
    const { pool } = await import('../src/infrastructure/pool.ts')
    const server = app.listen(0, '127.0.0.1')
    t.after(async () => {
      server.close()
      await pool.end()
    })
    await once(server, 'listening')
    const address = server.address()
    assert.ok(address && typeof address !== 'string')
    const base = 'http://127.0.0.1:' + address.port + '/api'
    let cookie = ''
    const send = (path: string, data?: unknown) =>
      fetch(base + path, {
        method: data ? 'POST' : 'GET',
        headers: { cookie, 'content-type': 'application/json' },
        body: JSON.stringify(data),
      })
    const name = randomUUID()
    const user = { email: name + '@example.com', name, password: randomUUID() }
    assert.equal((await send('/users/me')).status, 401)
    assert.equal((await send('/auth/register', user)).status, 201)
    const login = await send('/auth/login', user)
    cookie = login.headers.get('set-cookie')!.split(';')[0]
    assert.equal((await send('/users/me')).status, 200)
    const draft = {
      title: name,
      category: name,
      description: '',
      passingScore: 80,
      questions: [
        {
          type: 'single',
          text: 'Question',
          options: [
            { text: 'A', correct: true },
            { text: 'B', correct: false },
          ],
        },
      ],
    }
    assert.equal((await send('/tests', draft)).status, 403)
    await pool.query("UPDATE users SET role='admin' WHERE email=$1", [user.email])
    const quiz = await (await send('/tests', draft)).json()
    const start = () => send('/tests/' + quiz.id + '/attempts', {}).then((r) => r.json())
    const a = await start()
    assert.equal(a.id, (await start()).id)
    assert.ok(a.id)
    const q = a.questions[0]
    assert.ok(!('correct' in q.options[0]))
    const submit = () =>
      send('/attempts/' + a.id + '/submit', {
        answers: [{ questionId: q.id, optionIds: [q.options[0].id] }],
      })
    assert.deepEqual(
      (await Promise.all([submit(), submit()])).map((r) => r.status).sort(),
      [200, 409],
    )
    assert.equal((await (await send('/attempts/' + a.id + '/result')).json()).score, 100)
    assert.equal((await (await send('/attempts')).json()).length, 1)
  },
)
