// Vẽ hình TikZ của đề: mỗi hình là một tệp src/exams/tikz/<tên>.tex (chỉ phần tikzpicture),
// biên dịch bằng pdflatex rồi pdftocairo -svg, lưu ở public/de-hinh/<tên>.svg. Chỉ vẽ lại hình đã đổi.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { availableParallelism } from 'node:os'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

const run = promisify(execFile)
const root = new URL('..', import.meta.url).pathname
const src = join(root, 'src/exams/tikz'), out = join(root, 'public/de-hinh'), cacheFile = join(root, 'scripts/tikz-cache.json')
const tmp = '/tmp/ml-tikz'
mkdirSync(out, { recursive: true }); mkdirSync(tmp, { recursive: true })
const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {}
const PRE = String.raw`\documentclass[tikz,border=2pt]{standalone}
\usepackage[utf8]{vietnam}
\usepackage{amsmath,amssymb}
\usepackage{pgfplots}\pgfplotsset{compat=1.18}
\usetikzlibrary{arrows.meta,patterns,calc,angles,quotes,shapes.geometric,positioning,3d,intersections,decorations.markings}
\tikzset{>={Stealth[length=2mm]},every picture/.style={line cap=round,line join=round,font=\small}}
\begin{document}
`
const names = readdirSync(src).filter(f => f.endsWith('.tex')).map(f => f.slice(0, -4)), only = process.argv[2]
let made = 0; const bad = []
const ve = async name => {
  const tex = PRE + readFileSync(join(src, name + '.tex'), 'utf8') + '\n\\end{document}\n'
  const h = createHash('sha1').update(tex).digest('hex')
  const svg = join(out, name + '.svg')
  if (cache[name] === h && existsSync(svg)) return
  writeFileSync(join(tmp, name + '.tex'), tex)
  try {
    await run('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', name + '.tex'], { cwd: tmp })
    await run('pdftocairo', ['-svg', name + '.pdf', svg], { cwd: tmp })
    await run('pdftoppm', ['-r', '150', '-png', '-singlefile', name + '.pdf', join(tmp, name)], { cwd: tmp })
    cache[name] = h; made++
  } catch (e) {
    const log = existsSync(join(tmp, name + '.log')) ? readFileSync(join(tmp, name + '.log'), 'utf8') : String(e)
    bad.push(name + ':\n' + log.split('\n').filter(l => l.startsWith('!') || /^l\.\d+/.test(l)).slice(0, 6).join('\n'))
  }
}
// Mỗi hình biên dịch riêng nên vẽ song song được, theo số nhân của máy.
const hang = names.filter(n => !only || n === only)
await Promise.all(Array.from({ length: availableParallelism() }, async () => { while (hang.length) await ve(hang.shift()) }))
for (const f of readdirSync(out)) if (f.endsWith('.svg') && !names.includes(f.slice(0, -4))) { rmSync(join(out, f)); delete cache[f.slice(0, -4)] }
writeFileSync(cacheFile, JSON.stringify(Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a < b ? -1 : 1)), null, 1))
const size = {}
for (const f of readdirSync(out).filter(f => f.endsWith('.svg')).sort()) {
  const head = readFileSync(join(out, f), 'utf8').slice(0, 400)
  const w = head.match(/width="([\d.]+)(pt)?"/), hh = head.match(/height="([\d.]+)(pt)?"/)
  if (w && hh) size[f.slice(0, -4)] = [Math.round(+w[1] * 10) / 10, Math.round(+hh[1] * 10) / 10]
}
writeFileSync(join(root, 'src/exams/tikz-size.json'), JSON.stringify(size, null, 1) + '\n')
console.log(`TikZ: ${names.length} hình, vẽ lại ${made}` + (bad.length ? `, LỖI ${bad.length}` : ''))
if (bad.length) { console.error(bad.join('\n\n')); process.exit(1) }
