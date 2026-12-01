// Live smoke test: runs each command once against https://okstays.com/api/mcp (about ten calls, well inside the fair-use
// limits) and prints PASS or FAIL for each. Usage: node test/smoke.mjs
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const CLI = fileURLToPath(new URL('../skills/okstays/scripts/okstays.mjs', import.meta.url))
const LINK = /https:\/\/okstays\.com\/hotel\/\d+\/[a-z0-9-]+\?\S*via=mcp/

function run(args) {
  const started = Date.now()
  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', timeout: 120_000 })
  return { code: r.status, out: r.stdout || '', err: r.stderr || '', ms: Date.now() - started }
}

let failed = 0
function check(name, args, test) {
  const r = run(args)
  let why = null
  try {
    why = test(r)
  } catch (e) {
    why = e.message
  }
  if (why) failed++
  console.log(`${why ? 'FAIL' : 'PASS'}  ${name.padEnd(30)} ${String(r.ms).padStart(6)} ms${why ? `  ${why}${r.err ? ` (${r.err.trim()})` : ''}` : ''}`)
  return r
}
const ok = (r, ...must) => (r.code !== 0 ? `exit ${r.code}` : must.find((m) => !(m instanceof RegExp ? m.test(r.out) : r.out.includes(m))) ? `missing ${must.find((m) => !(m instanceof RegExp ? m.test(r.out) : r.out.includes(m)))}` : null)

check('help (offline)', ['--help'], (r) => ok(r, 'Usage: okstays'))
check('bad usage exits 1', ['hotel', 'abc'], (r) => (r.code === 1 ? null : `exit ${r.code}`))
check('cities --country japan', ['cities', '--country', 'japan'], (r) => ok(r, '## Japan', 'Tokyo (tokyo)'))
check('cities --json', ['cities', '--json'], (r) => (r.code ? `exit ${r.code}` : JSON.parse(r.out).count > 100 ? null : 'fewer than 100 destinations'))
check('filters', ['filters'], (r) => ok(r, 'peaceful_quiet', 'deep-sleep'))
const s = check('search lisbon --need quiet', ['search', 'lisbon', '--need', 'quiet', '--limit', '3'], (r) => ok(r, '# Hotels in Lisbon', 'Comfort Score', LINK))
const ids = [...s.out.matchAll(/ · id (\d+)\n/g)].map((m) => m[1])
if (ids.length >= 2) {
  check(`hotel ${ids[0]} --focus quiet`, ['hotel', ids[0], '--focus', 'quiet'], (r) => ok(r, 'What the user asked about', 'OKstays page: https://okstays.com/hotel/'))
  check('compare (two from the search)', ['compare', ids[0], ids[1]], (r) => ok(r, '| Comfort Score |', 'Verdict:', LINK))
  check(`similar ${ids[0]}`, ['similar', ids[0], '--limit', '2'], (r) => ok(r, '# Like ', LINK))
} else {
  failed++
  console.log('FAIL  hotel, compare, similar         no ids in the search output')
}
check('city porto', ['city', 'porto'], (r) => ok(r, '# Porto', 'OKstays page: https://okstays.com/'))
check('plan "Lisbon 2, Porto 2"', ['plan', 'Lisbon 2, Porto 2', '--alternatives', '0'], (r) => ok(r, '## 1. Lisbon', '## 2. Porto', LINK))
check('unknown destination exits 2', ['search', 'atlantis'], (r) => (r.code === 2 && /okstays cities/.test(r.err) ? null : `exit ${r.code}`))

console.log(failed ? `\n${failed} failed` : '\nAll passed')
process.exit(failed ? 1 : 0)
