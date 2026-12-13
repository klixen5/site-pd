import test from 'node:test'
import assert from 'node:assert/strict'
import { restore, persist } from '../src/features/take-test/lib/storage.ts'

test('drafts are scoped to an attempt and tolerate damaged or unavailable storage', () => {
  const values = new Map()
  const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  const storage = {
    getItem: (key) => values.get(key),
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  }
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: storage })
  try {
    const answers = { '1': ['3', '4'] }
    assert.equal(persist('attempt:1', answers), true)
    assert.deepEqual(restore('attempt:1'), answers)
    assert.deepEqual(restore('attempt:2'), {})
    persist('attempt:1')
    assert.equal(values.size, 0)
    for (const raw of ['{', '[]', '{"1":[3]}']) {
      values.set('attempt:1', raw)
      assert.deepEqual(restore('attempt:1'), {})
    }
    delete globalThis.sessionStorage
    assert.deepEqual(restore('attempt:1'), {})
    assert.equal(persist('attempt:1', answers), false)
  } finally {
    if (original) Object.defineProperty(globalThis, 'sessionStorage', original)
    else delete globalThis.sessionStorage
  }
})
