/** Xem nhanh các hình: node scripts/giai/xem.mjs <tệp mỗi dòng một mô tả> <tệp html ra> */
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; import os from 'os';
const R = path.resolve(import.meta.dirname, '../..'), T = fs.mkdtempSync(path.join(os.tmpdir(), 've-'));
await build({ stdin: { contents: "export {Ve} from './src/ve/Ve'; export {createElement} from 'react'; export {renderToStaticMarkup} from 'react-dom/server';", resolveDir: R, loader: 'tsx' }, bundle: true, format: 'cjs', platform: 'node', outfile: T + '/ve.cjs', jsx: 'automatic', loader: { '.css': 'empty' }, logLevel: 'error' });
const { createRequire } = await import('module'); const { Ve, createElement, renderToStaticMarkup } = createRequire(import.meta.url)(T + '/ve.cjs');
await build({ entryPoints: [R + '/src/styles/theme.css', R + '/src/styles/ve.css'], bundle: true, outdir: T, loader: { '.woff2': 'dataurl' }, logLevel: 'error' });
const css = fs.readFileSync(T + '/theme.css', 'utf8') + fs.readFileSync(T + '/ve.css', 'utf8');
const ds = fs.readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean);
fs.writeFileSync(process.argv[3], `<!doctype html><meta charset=utf-8><style>${css} body{padding:14px;columns:${process.argv[4] ?? 3} 380px;column-gap:26px} .x{break-inside:avoid;border:1px solid #ccd;padding:10px;margin-bottom:14px;background:#fff} .x>code{font-size:12px;color:#888}</style>` + ds.map((s, i) => { let h; try { h = renderToStaticMarkup(createElement(Ve, { s })).replace(/_R_/g, `_R${i}_`); } catch (e) { h = '<b style=color:red>' + e.message + '</b>'; } return `<div class=x><code>${s.replace(/</g, '&lt;')}</code>${h}</div>`; }).join(''));
