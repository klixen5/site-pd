import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, sep } from 'node:path'
const imports = /\b(?:from\s+|import\s*(?:\(\s*)?)['"]([^'"]+)['"]/g

test('FSD imports go down through public slice entry points', () => {
  const root = new URL('../src/', import.meta.url)
  const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']
  for (const file of readdirSync(root, { recursive: true })) {
    if (!/\.tsx?$/.test(file)) continue
    const [layer, slice] = file.split(sep)
    const source = readFileSync(new URL(file.replaceAll(sep, '/'), root), 'utf8')
    for (const [, fileName] of source.matchAll(imports)) {
      if (!fileName.startsWith('.') && !fileName.startsWith('@/')) continue
      const path = fileName.startsWith('@/') ? fileName.slice(2) : join(dirname(file), fileName)
      const [target, name, ...internal] = path.replaceAll(sep, '/').split('/')
      const edge = file + ' → ' + fileName
      if (target === layer && (['app', 'shared'].includes(layer) || name === slice)) continue
      assert.ok(layers.indexOf(target) > layers.indexOf(layer), edge)
      if (target !== 'shared' && target !== 'app') assert.equal(internal.length, 0, edge)
    }
  }
})
