import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8').replace(/\r\n/g, '\n')
assert(process.argv.slice(2).every(arg => arg === '--check'), 'Usage: node scripts/build.mjs [--check]')
const check = process.argv.includes('--check')

// A level-two heading starts a reusable section. Level three identifies a topic.
function sections(path) {
  const parts = read(path).split(/^## /m).slice(1)
  const result = new Map()
  for (const part of parts) {
    const i = part.indexOf('\n')
    const key = part.slice(0, i).trim()
    assert(i > 0 && !result.has(key), `Invalid or duplicate section ${key}`)
    result.set(key, part.slice(i).trim())
  }
  return result
}

const shared = sections('src/shared.md')
const topics = new Map()
const referencesOnly = new Set()
const modules = []
for (const [header, text] of sections('src/modules.md')) {
  const [identity, title, report] = header.split(' | ')
  const [prefix, slug] = identity.split(' ')
  assert(/^[A-Z]+$/.test(prefix) && /^[a-z-]+$/.test(slug) && title && report, header)
  const [intro, ...items] = text.split(/^### /m)
  const standalone = [intro.trim()]
  const combined = [intro.trim()]
  const references = []
  assert(items.length > 0 && intro.trim(), header)
  for (const item of items) {
    const [, id, target, local] = item.trim().match(/^([A-Z]+\d{2})(?: = ([A-Z]+\d{2})|\. ([\s\S]+))$/) ?? []
    assert(id?.slice(0, -2) === prefix && !topics.has(id), `Invalid topic in ${header}: ${item}`)
    if (target) {
      assert(!referencesOnly.has(target), `Use a direct topic reference for ${id}`)
      referencesOnly.add(id)
    }
    const body = target ? topics.get(target) : local
    assert(body && body.includes('\n- '), `Missing instructions for ${id} → ${target}`)
    topics.set(id, body)
    const block = id + '. ' + body.replace(/\n\n- /, '\n- ')
    standalone.push(block)
    if (target) references.push(id + ' → ' + target)
    else combined.push(block)
  }
  if (references.length) combined.push('Apply these earlier instructions in this module.\n' + references.join(', '))
  modules.push({ slug, title, report, standalone: standalone.join('\n\n'), combined: combined.join('\n\n') })
}

const prompts = new Map()
function publish(slug, title, parts, hint = '') {
  assert(!prompts.has(slug + '.md') && parts.every(Boolean), `Missing or duplicate content for ${slug}`)
  const body = parts.join('\n\n')
  assert(!body.includes('```'), slug)
  for (const term of ['Thai', 'Pass', 'Fail', 'Blocked', 'Not tested', 'N/A', 'P0', 'P1', 'P2', 'P3']) {
    assert(body.includes(term), `${slug} lacks ${term}`)
  }
  assert.equal(body.includes('RELEASE DECISION'), ['production-readiness', 'full-audit'].includes(slug))
  assert.equal(body.includes('SCORING RULES'), ['frontend', 'backend', 'full-audit'].includes(slug))
  const intro = hint || 'คัดลอกข้อความในกรอบทั้งหมดไปใช้ในโปรเจกต์ที่ต้องการตรวจ'
  prompts.set(slug + '.md', `# ${title}\n\n${intro}\n\n\`\`\`text\n${body}\n\`\`\`\n`)
}

function audit(slug, title, report, content) {
  const full = slug === 'full-audit'
  const release = full || slug === 'production-readiness'
  const weighted = full || slug === 'frontend' || slug === 'backend'
  const parts = [
    `${title.toUpperCase()}\nReview the current web app project now. Write ${report} in Thai.`,
    shared.get('Boundaries'),
    shared.get(slug === 'security' ? 'Records' : 'Runtime'),
    shared.get('Files'),
    shared.get('Plan')
  ]
  if (weighted) parts.push(shared.get('Rubric'))
  parts.push(content, shared.get('Output'))
  if (release) parts.push(shared.get('Verdict'))
  else parts.push('Limit the conclusion to the reviewed scope. Do not issue a site-wide release verdict.')
  publish(slug, title, parts)
}

assert.equal(modules.length, 16)
assert.equal(new Set(modules.map(m => m.report)).size, modules.length, 'Duplicate report filename')
assert.equal(modules.at(-1).slug, 'production-readiness')
for (const m of modules) audit(m.slug, m.title, m.report, m.standalone)
const full = modules.map((m, i) => `MODULE ${i + 1} — ${m.title.toUpperCase()}\n${m.combined}`)
assert(shared.has('Full'))
audit('full-audit', 'Full web app audit', 'WEB-AUDIT.md', [shared.get('Full'), ...full].join('\n\n'))
audit('re-audit', 'Re-audit', 'RE-AUDIT.md', shared.get('Recheck'))
publish('quick-audit', 'Quick audit', [shared.get('Quick')],
  'คัดลอกทั้งกรอบไปใช้ในโปรเจกต์ที่ต้องการตรวจ ถ้ามี ให้ระบุสาขาหรือ commit ที่ต้องการเทียบ เส้นทางสำคัญ ผลที่ควรได้ และเวลาที่มี')

assert.equal(prompts.size, 19)
const folder = new URL('prompts/', root)
if (!check) mkdirSync(folder, { recursive: true })
for (const [name, content] of prompts) {
  const path = 'prompts/' + name
  if (check) assert(read(path) === content, `Out of date: ${path}. Run node scripts/build.mjs`)
  else writeFileSync(new URL(name, folder), content)
}
const files = [...prompts.keys()].sort()
assert.deepEqual(readdirSync(folder).filter(f => f.endsWith('.md')).sort(), files)
const links = [...read('README.md').matchAll(/\]\(prompts\/([a-z-]+\.md)\)/g)].map(m => m[1])
assert.deepEqual([...new Set(links)].sort(), files, 'Check README prompt links')
console.log(`${check ? 'Verified' : 'Built'} ${prompts.size} prompts, ${modules.length} modules and ${topics.size} topic IDs.`)
