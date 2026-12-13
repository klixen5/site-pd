import test from 'node:test'
import assert from 'node:assert/strict'
import { listQuery, clearLists, query } from '../src/shared/api/query.ts'

test('list cache expires, clears on session change and ignores late responses', async (t) => {
  let calls = 0
  let now = 0
  t.mock.method(Date, 'now', () => now)
  t.mock.method(globalThis, 'fetch', async () => Response.json([++calls]))
  const list = listQuery('/items')
  const load = () => list.load(new AbortController().signal)
  assert.deepEqual(await load(), [1])
  assert.deepEqual(await load(), [1])
  now += 15001
  assert.deepEqual(await load(), [2])
  clearLists()
  const pending = load()
  clearLists()
  await pending
  assert.deepEqual(await load(), [4])
  const details = query('/items/1')
  const signal = new AbortController().signal
  assert.deepEqual(await details.load(signal), [5])
  assert.deepEqual(await details.load(signal), [6])
})

test('failed and aborted requests do not populate the cache', async (t) => {
  let calls = 0
  t.mock.method(globalThis, 'fetch', async () =>
    ++calls === 1 ? new Response(null, { status: 500 }) : Response.json([calls]))
  const list = listQuery('/retry')
  const controller = new AbortController()
  await assert.rejects(list.load(controller.signal), { status: 500 })
  const pending = list.load(controller.signal)
  controller.abort()
  await pending
  assert.deepEqual(await list.load(new AbortController().signal), [3])
})
