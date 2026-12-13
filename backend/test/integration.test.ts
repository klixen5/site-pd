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
    const { pool } = await import('../src/shared/infrastructure/pool.ts')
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
    assert.equal((await send('/auth/login', { ...user, password: 'wrong' })).status, 401)
    const login = await send('/auth/login', user)
    assert.equal(login.status, 200)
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
    const pdf = Buffer.from('%PDF-1.7 sample')
    const upload = await fetch(
      base + '/documents?title=Guide&section=trainings&category=Safety&filename=guide.pdf',
      { method: 'POST', headers: { cookie, 'content-type': 'application/pdf' }, body: pdf },
    )
    assert.equal(upload.status, 201)
    const file = base + '/documents/' + (await upload.json()).id
    assert.deepEqual(
      Buffer.from(await (await fetch(file + '/file', { headers: { cookie } })).arrayBuffer()),
      pdf,
    )
    assert.equal((await fetch(file, { method: 'DELETE', headers: { cookie } })).status, 204)
    const quiz = await (await send('/tests', draft)).json()
    const start = () => send('/tests/' + quiz.id + '/attempts', {}).then((r) => r.json())
    const a = await start()
    assert.equal(a.id, (await start()).id)
    assert.ok(a.id)
    const q = a.questions[0]
    assert.ok(!('correct' in q.options[0]))
    const edit = await fetch(base + '/tests/' + quiz.id, {
      method: 'PUT',
      headers: { cookie, 'content-type': 'application/json' },
      body: JSON.stringify({ ...draft, title: 'Changed' }),
    })
    assert.equal(edit.status, 200)
    const submit = () =>
      send('/attempts/' + a.id + '/submit', {
        answers: [{ questionId: q.id, optionIds: [q.options[0].id] }],
      })
    assert.deepEqual(
      (await Promise.all([submit(), submit()])).map((r) => r.status).sort(),
      [200, 409],
    )
    assert.equal((await (await send('/attempts/' + a.id + '/result')).json()).score, 100)
    const history = await (await send('/attempts')).json()
    const endpoint = base + '/tests/' + quiz.id
    assert.equal((await fetch(endpoint, { headers: { cookie } })).status, 200)
    assert.equal((await fetch(endpoint, { headers: { cookie }, method: 'DELETE' })).status, 204)
    assert.equal((await fetch(endpoint, { headers: { cookie } })).status, 404)
    const archived = await (await send('/attempts/' + a.id + '/result')).json()
    assert.equal(archived.canRetry, false)
    assert.equal(archived.score, 100)
    assert.equal(history.length, 1)
    assert.equal(history[0].title, name)
    assert.equal((await send('/auth/logout', {})).status, 204)
    assert.equal((await send('/users/me')).status, 401)
  },
)
