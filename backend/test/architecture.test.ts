import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, sep } from 'node:path'
const imports = /\b(?:from\s+|import\s*(?:\(\s*)?)['"]([^'"]+)['"]/g

test('modules are isolated and inner layers do not depend on adapters', () => {
  const root = new URL('../src/', import.meta.url)
  const allowed: Record<string, string[]> = {
    domain: ['domain'],
    application: ['domain', 'application'],
    presentation: ['domain', 'application', 'presentation', 'http'],
    http: ['domain', 'application', 'http'],
    infrastructure: ['domain', 'application', 'infrastructure'],
  }
  for (const file of readdirSync(root, { recursive: true })) {
    if (!file.endsWith('.ts')) continue
    const [area, name, sub] = file.split(sep)
    const layer = area === 'shared' ? name : sub
    if (!layer) continue
    const source = readFileSync(new URL(file.replaceAll(sep, '/'), root), 'utf8')
    for (const [, fileName] of source.matchAll(imports)) {
      const edge = file + ' → ' + fileName
      if (!fileName.startsWith('.')) {
        if (layer === 'domain' || layer === 'application')
          assert.ok(fileName.startsWith('node:'), edge)
        continue
      }
      const [target, module, segment] = join(dirname(file), fileName).split(sep)
      if (target !== 'shared') assert.ok(area === 'modules' && module === name, edge)
      if (layer !== 'index.ts')
        assert.ok(allowed[layer].includes(target === 'shared' ? module : segment), edge)
    }
  }
})
