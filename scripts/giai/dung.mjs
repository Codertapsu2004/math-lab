/** Kiểm tra và dựng lời giải chi tiết.
 *  node scripts/giai/dung.mjs in 10-03      in đề của một nguồn để soạn
 *  node scripts/giai/dung.mjs [mã ...]      kiểm tra và dựng (không ghi mã thì dựng hết)
 *  Nguồn: 10-03 (kiểm tra 15 phút của bài), bai-10-03 (đề sau bài), 10-hk1, tn-1 (đề). */
import { createServer } from 'vite'; import fs from 'fs'; import path from 'path'; import katex from 'katex'; import { createElement } from 'react'; import { renderToStaticMarkup } from 'react-dom/server';
const R = path.resolve(import.meta.dirname, '../..'), ND = R + '/scripts/giai/noi-dung', RA = R + '/src/giai/d';
const S = await createServer({ root: R, server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { Ve } = await S.ssrLoadModule('/src/ve/Ve.tsx'), { khoa, khoaPa } = await S.ssrLoadModule('/src/giai/index.ts');
const goc = id => id.replace(/-0(\d)$/, '-$1');
async function de(id) {
  if (/^1[012]-\d+$/.test(id)) { const [g, n] = id.split('-'), p = [n, n.padStart(2, '0'), String(+n)].map(x => `/src/lessons/l${g}-${x}/quiz.tsx`).find(p => fs.existsSync(R + p)); return (await S.ssrLoadModule(p)).RAW; }
  if (id.startsWith('them-')) { const { THEM } = await S.ssrLoadModule('/src/data/them/index.ts'); return THEM[goc(id.slice(5))].load(); }
  const { EXAMS } = await S.ssrLoadModule('/src/exams/index.ts'), e = await EXAMS.find(x => x.id === goc(id)).load(); return [...e.p1, ...e.p2, ...e.p3];
}
const args = process.argv.slice(2);
if (args[0] === 'in') {
  for (const id of args.slice(1)) { console.log('## ' + id); (await de(id)).forEach((q, i) => { console.log(`=${i + 1} ${q.q}${q.tab ? ' [BẢNG ' + JSON.stringify(q.tab) + ']' : ''}${q.fig ? ' [HÌNH ' + q.fig + ']' : ''}${q.ve ? ' [VẼ ' + q.ve + ']' : ''}`); if (q.opts) console.log('  ' + q.opts.map((o, j) => (j === q.ans ? '*' : '') + j + ') ' + o).join(' | ')); if (q.it) q.it.forEach(([t, v], j) => console.log(`  ${'abcd'[j]} ${v ? 'Đ' : 'S'}: ${t}`)); if (!q.opts && !q.it) console.log('  ĐS ' + q.ans); console.log('  → ' + q.sol); }); }
} else {
  const ids = args.length ? args : fs.readdirSync(ND).filter(f => f.endsWith('.txt')).map(f => f.slice(0, -4)); let loi = 0, tong = 0, hinh = 0;
  for (const id of ids) {
    const bao = (n, m) => { loi++; console.log(`${id} câu ${n}: ${m}`); }, qs = await de(id), out = {};
    const doi = (s, n) => { const t = s.replace(/\$([^$]+)\$/g, (_, m) => `\\(${m}\\)`); t.split(/\\\(|\\\)/).forEach((m, i) => { if (i % 2) try { katex.renderToString(m, { throwOnError: true, strict: false }); } catch (e) { bao(n, 'công thức lỗi: ' + m + ' | ' + e.message.slice(0, 80)); } }); if (/\$/.test(t)) bao(n, 'lẻ dấu $: ' + s); if (/ — | – /.test(t)) bao(n, 'có gạch dài'); return t; };
    const ve = (s, n) => { hinh++; try { const h = renderToStaticMarkup(createElement(Ve, { s })); if (/NaN|undefined|Infinity/.test(h.replace(/aria-label="[^"]*"/g, ''))) bao(n, 'hình có số hỏng: ' + s); } catch (e) { bao(n, 'hình lỗi: ' + e.message + ' | ' + s); } return s; };
    for (const k of fs.readFileSync(`${ND}/${id}.txt`, 'utf8').split(/^=/m).slice(1)) {
      const ds = k.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')), n = parseInt(ds.shift()), q = qs[n - 1]; if (!q) { bao(n, 'không có câu này'); continue; }
      tong++; const g = {}, co = new Set();
      for (const l of ds) {
        const m = /^(\S+)\s+([\s\S]+)$/.exec(l); if (!m) { bao(n, 'dòng trống nội dung: ' + l); continue; } const [, d, t] = m;
        if (d === 'B') (g.b ??= []).push(doi(t, n)); else if (d === 'T') (g.t ??= []).push(doi(t, n)); else if (d === 'V') (g.v ??= []).push(ve(t, n));
        else if (/^[0-3]$/.test(d)) { if (!q.opts) { bao(n, 'không phải câu chọn phương án'); continue; } if (+d === q.ans) bao(n, `phương án ${d} là đáp án đúng`); co.add(+d); const [a, b] = t.split(' || '); (g.s ??= {})[khoaPa(q.opts[+d])] = b ? [doi(a, n), ve(b, n)] : [doi(a, n)]; }
        else if (/^[abcd]$/.test(d)) { if (!q.it) { bao(n, 'không phải câu đúng sai'); continue; } (g.i ??= [])['abcd'.indexOf(d)] = doi(t, n); }
        else if (/^X/.test(d)) { const i = t.indexOf(':'); (g.x ??= {})[t.slice(0, i).trim()] = doi(t.slice(i + 1).trim(), n); } else bao(n, 'không hiểu dòng: ' + l);
      }
      if (q.opts && co.size !== q.opts.length - 1) bao(n, `mới có lí do cho ${co.size} phương án sai`); if (q.it && (g.i ?? []).filter(Boolean).length !== 4) bao(n, 'thiếu giải thích ý'); if (!g.b && !q.it && (q.sol ?? '').length > 260) console.log(`${id} câu ${n}: nhắc, lời giải sẵn có dài, nên tách bước`);
      if (q.ve) ve(q.ve, n); const kh = khoa(q); if (out[kh]) bao(n, 'trùng khóa với câu khác'); out[kh] = g;
    }
    const thieu = qs.map((q, i) => i + 1).filter(i => !out[khoa(qs[i - 1])]); if (thieu.length) console.log(`${id}: chưa soạn câu ${thieu.join(', ')}`);
    fs.writeFileSync(`${RA}/${goc(id)}.json`, JSON.stringify(out));
  }
  console.log(`${ids.length} nguồn, ${tong} câu, ${hinh} hình, ${loi} lỗi`); if (loi) process.exitCode = 1;
}
await S.close();
