/** Né chữ: khi hình đã hiện, chữ nào đè lên nét vẽ, mũi tên hoặc chữ khác thì dời sang chỗ trống gần nhất.
 *  Chữ đang đứng yên chỗ tốt thì giữ nguyên. Dời bằng transform nên gọi lại nhiều lần vẫn đúng. */
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
type P = [number, number]; type Hop = [number, number, number, number];
const O = 2, NGOAI = 46, HO = 2.6;
const BO = '.pl-bg,.pl-fr,.pl-g,.pl-g2,.dg-hit,.ve-luoi,.ve-nen,.ve-to,.ve-loai,.ve-mien,.ve-khung,.ve-chon,.ve-vo,.nd-o', DAC = '.ly-cot,.ve-cot rect,.ly-bac,.ly-na', MEM = '.ly-vat,.ly-lk', NHAT = '.ve-giong line,.ve-giong1,.ve-ke.mo';
const so = (e: Element, t: string) => parseFloat(e.getAttribute(t) ?? '0') || 0;
const noi = (a: P, b: P, r: P[]) => { const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7)); if (k > 4000) return; for (let i = 0; i <= k; i++) r.push([a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k]); };
/** Các điểm nằm trên nét của một phần tử, theo toạ độ của chính nó. */
function net(e: SVGGeometryElement): P[] {
  const r: P[] = [], t = e.tagName;
  if (t === 'line') noi([so(e, 'x1'), so(e, 'y1')], [so(e, 'x2'), so(e, 'y2')], r);
  else if (t === 'rect') { const x = so(e, 'x'), y = so(e, 'y'), w = so(e, 'width'), h = so(e, 'height'), g: P[] = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; for (let i = 0; i < 4; i++) noi(g[i], g[i + 1], r); }
  else if (t === 'circle' || t === 'ellipse') { const cx = so(e, 'cx'), cy = so(e, 'cy'), a = t === 'circle' ? so(e, 'r') : so(e, 'rx'), b = t === 'circle' ? a : so(e, 'ry'), n = Math.min(900, Math.max(12, Math.ceil(Math.max(a, b) * 3.7))); for (let i = 0; i < n; i++) r.push([cx + a * Math.cos(i / n * 2 * Math.PI), cy + b * Math.sin(i / n * 2 * Math.PI)]); if (a < 7) r.push([cx, cy]); }
  else if (t === 'polyline' || t === 'polygon') { const v = (e.getAttribute('points') ?? '').split(/[\s,]+/).map(Number), q: P[] = []; for (let i = 0; i + 1 < v.length; i += 2) if (Number.isFinite(v[i] + v[i + 1])) q.push([v[i], v[i + 1]]); if (t === 'polygon' && q.length) q.push(q[0]); for (let i = 0; i + 1 < q.length; i++) noi(q[i], q[i + 1], r); }
  else if (t === 'path') { const d = e.getAttribute('d') ?? '';
    if (/^[MLHVZlhv\d\s.,e-]*$/.test(d)) { let c: P = [0, 0], dau: P = [0, 0]; for (const m of d.matchAll(/([MLHVZlhv])([^MLHVZlhv]*)/g)) { const v = (m[2].match(/-?[\d.]+(?:e-?\d+)?/g) ?? []).map(Number); if (m[1] === 'Z') { noi(c, dau, r); c = dau; continue; } const b = /[HVhv]/.test(m[1]) ? 1 : 2; for (let i = 0; i + b <= v.length; i += b) { const q: P = m[1] === 'H' ? [v[i], c[1]] : m[1] === 'h' ? [c[0] + v[i], c[1]] : m[1] === 'V' ? [c[0], v[i]] : m[1] === 'v' ? [c[0], c[1] + v[i]] : m[1] === 'l' ? [c[0] + v[i], c[1] + v[i + 1]] : [v[i], v[i + 1]]; if (m[1] === 'M' && !i) dau = q; else noi(c, q, r); c = q; } } }
    else { const L = e.getTotalLength(), n = Math.min(500, Math.ceil(L / 2)); for (let i = 0; i <= n; i++) { const q = e.getPointAtLength(L * i / n); r.push([q.x, q.y]); } } }
  // đầu mũi tên
  const dai = e.classList.contains('ve-vt') ? 12 : 8, mui = (a: P, b: P) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, u: P = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; for (let s = 0; s <= dai; s += 1.6) for (let w = -s / 2; w <= s / 2; w += 1.6) r.push([a[0] + u[0] * s - u[1] * w, a[1] + u[1] * s + u[0] * w]); };
  if (r.length > 1) { const g = Math.min(r.length - 1, 6), a = r[0], b = r[r.length - 1], a1 = r[g], b1 = r[r.length - 1 - g]; if (e.hasAttribute('marker-end')) mui(b, b1); if (e.hasAttribute('marker-start')) mui(a, a1); }
  return r;
}
const cach = (h: Hop, p: P) => Math.hypot(Math.max(h[0] - p[0], 0, p[0] - h[2]), Math.max(h[1] - p[1], 0, p[1] - h[3]));
type Ch = { e: SVGTextElement; h: Hop; d: P; kieu: 'chu' | 'x' | 'y' | 'ten' | 'yen'; neo: P; rieng: P[] };

/** Trả về tên các chữ còn dính sau khi đã né. dem = true: chỉ đếm, không dời. */
export function ne(svg: SVGSVGElement, dem = false): string[] {
  const nay = svg.getAttribute('viewBox')!, goc = svg.dataset.vb && svg.dataset.vbm === nay ? svg.dataset.vb : nay, [vx, vy, vw, vh] = goc.split(/\s+/).map(Number); svg.setAttribute('viewBox', goc); svg.dataset.vb = svg.dataset.vbm = goc;
  const ts = [...svg.querySelectorAll('text')].filter(t => t.textContent?.trim()); ts.forEach(t => { if (t.dataset.ne) { t.removeAttribute('transform'); delete t.dataset.ne; } if (t.dataset.an) { t.style.visibility = ''; delete t.dataset.an; } });
  if (!svg.getBoundingClientRect().width || !ts.length) return [];
  const kin = !!svg.querySelector('.ve-nen,.pl-bg'), S = svg.getScreenCTM()?.inverse(); if (!S) return [];
  const doi = (e: Element): ((p: P) => P) => { if (!e.closest('[transform]')) return p => p; const m = S.multiply((e as SVGGraphicsElement).getScreenCTM()!); return p => [m.a * p[0] + m.c * p[1] + m.e, m.b * p[0] + m.d * p[1] + m.f]; };
  // lưới ô nhỏ đánh dấu chỗ có nét, cộng dồn để hỏi nhanh
  const X0 = vx - NGOAI - 4, Y0 = vy - NGOAI - 4, nx = Math.ceil((vw + 2 * NGOAI + 8) / O), ny = Math.ceil((vh + 2 * NGOAI + 8) / O), cung = new Float32Array((nx + 1) * (ny + 1)), mem = new Float32Array((nx + 1) * (ny + 1));
  const cham = (L: Float32Array, p: P, w: number) => { const i = Math.floor((p[0] - X0) / O), j = Math.floor((p[1] - Y0) / O); if (i >= 0 && j >= 0 && i < nx && j < ny) { const k = (j + 1) * (nx + 1) + i + 1; if (L[k] < w) L[k] = w; } };
  const nets = new Map<Element, P[]>();
  for (const e of svg.querySelectorAll<SVGGeometryElement>('line,path,circle,ellipse,rect,polyline,polygon')) {
    if (e.closest('defs') || e.matches(BO)) continue; const cs = getComputedStyle(e), day = cs.stroke === 'none' ? 0 : parseFloat(cs.strokeWidth) || 0; if (e.tagName === 'polygon' && !day && !e.matches('.hd3') || cs.display === 'none') continue;
    const f = doi(e), q = net(e).map(f); nets.set(e, q); const w = e.matches(NHAT) ? 0.6 : 1; q.forEach(p => { cham(cung, p, w); if (day > 4.5) for (let a = 0; a < 8; a++) cham(cung, [p[0] + day / 2 * Math.cos(a * Math.PI / 4), p[1] + day / 2 * Math.sin(a * Math.PI / 4)], w); });
    if (e.matches(DAC + ',' + MEM) && e.tagName !== 'path') { const b = e.getBBox(), L = e.matches(DAC) ? cung : mem, tr = e.tagName === 'circle', R = b.width / 2; for (let y = b.y; y <= b.y + b.height; y += O) for (let x = b.x; x <= b.x + b.width; x += O) if (!tr || Math.hypot(x - b.x - R, y - b.y - R) <= R) cham(L, f([x, y]), 1); }
  }
  for (const L of [cung, mem]) for (let j = 1; j <= ny; j++) for (let i = 1, h = 0; i <= nx; i++) { h += L[j * (nx + 1) + i]; L[j * (nx + 1) + i] = h + L[(j - 1) * (nx + 1) + i]; }
  const tong = (L: Float32Array, h: Hop) => { const k = (v: number, g: number, m: number) => Math.min(m, Math.max(0, Math.floor((v - g) / O))), a = k(h[0], X0, nx), b = k(h[1], Y0, ny), c = k(h[2], X0, nx - 1) + 1, d = k(h[3], Y0, ny - 1) + 1, w = nx + 1; return L[d * w + c] - L[b * w + c] - L[d * w + a] + L[b * w + a]; };
  const tr = svg.querySelector('.ve-truc'), oyy = tr ? so(tr.querySelector('line')!, 'y1') : svg.querySelector('.pl-ax') ? so(svg.querySelector('.pl-ax')!, 'y1') : 0, C: Ch[] = ts.map(e => {
    const b = e.getBBox(), f = doi(e), fs = parseFloat(getComputedStyle(e).fontSize), y = so(e, 'y'), t = e.textContent!, duoi = (/[gjpqy,;()[\]{}μρφψηβ|Q]/.test(t) ? 0.19 : 0.03) + (e.querySelector('tspan[dy]') ? 0.2 : 0), tren = /[ÁÀẢÃẠẤẦẨẪẬẮẰẲẴẶÉÈẺẼẸẾỀỂỄỆÍÌỈĨÓÒỎÕỐỒỔỖỚỜỞỠÚÙỦŨỨỪỬỮÝ]/.test(t) ? 0.95 : 0.74, a = f([b.x, y - fs * tren]), c = f([b.x + b.width, y + fs * duoi]), h: Hop = [a[0], a[1], c[0], c[1]], g: P = [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2];
    const mau = [...e.classList].find(k => /^m[1-6]$/.test(k)), cha = e.parentElement!; let kieu: Ch['kieu'] = 'yen', rieng: P[] = [];
    if (e.matches('.ly-cuc,.ve-to-so') || e.hasAttribute('transform')) kieu = 'yen'; else if (e.matches('.pl-axl')) kieu = 'ten'; else if (e.matches('.pl-n')) kieu = t === 'O' ? 'chu' : e.getAttribute('text-anchor') === 'middle' ? 'x' : 'y'; else if (!svg.matches('.ve-svg')) kieu = 'chu'; else if (e.matches('.ve-ten') && (e.closest('.ve-truc') || e.matches('.ve-chu'))) kieu = e.matches('.ve-chu') ? 'chu' : 'ten'; else if (e.matches('.ve-chu,.ve-so')) kieu = 'chu';
    else if (e.closest('.ve-truc')) { const oy = oyy; kieu = t === 'O' || t === '1' && svg.querySelector('.ve-bk') ? 'chu' : e.getAttribute('text-anchor') === 'middle' && Math.abs(g[1] - oy) < 24 ? 'x' : e.getAttribute('text-anchor') === 'middle' ? 'yen' : 'y'; }
    else if (!kin && e.getAttribute('text-anchor') === 'middle') kieu = 'x';
    if (kieu === 'chu') { let q = [...cha.children].filter(k => nets.has(k)); if (q.length > 8 || cha.tagName !== 'g' || cha.matches('.ve-truc')) q = []; if (!q.length && mau) q = [...svg.querySelectorAll('.ve-l.' + mau + ',.ve-c.' + mau)].filter(k => nets.has(k)).slice(0, 1); rieng = q.flatMap(k => nets.get(k)!); }
    let neo = g, dd = 1e9; for (const p of rieng) { const d = Math.hypot(p[0] - g[0], p[1] - g[1]); if (d < dd) { dd = d; neo = p; } } return { e, h, d: [0, 0], kieu, neo, rieng };
  });
  const gioi: Hop = kin ? [vx + 1, vy + 1, vx + vw - 1, vy + vh - 1] : [vx + 2, vy + 2, vx + vw - 2, vy + vh - 2];
  const tai = (c: Ch, d: P, n = 0): Hop => [c.h[0] + d[0] - n, c.h[1] + d[1] - n * 0.8, c.h[2] + d[0] + n, c.h[3] + d[1] + n * 0.8];
  /** Mức dính: nét bị đè, phần đè lên chữ khác. */
  const dinh = (c: Ch, d: P) => { const h = tai(c, d, HO), n = tong(cung, h); let v = n > 0.5 ? 46 + n * 2.4 : 0; for (const k of C) { if (k === c) continue; const q = tai(k, k.d, 1.5), a = Math.min(h[2], q[2]) - Math.max(h[0], q[0]), b = Math.min(h[3], q[3]) - Math.max(h[1], q[1]); if (a > 0 && b > 0) v += 60 + Math.min(a, 40) * b * 0.25; } return v; };
  const tran = (c: Ch, d: P) => { const h = tai(c, d); return Math.max(0, gioi[0] - h[0]) + Math.max(0, h[2] - gioi[2]) + Math.max(0, gioi[1] - h[1]) + Math.max(0, h[3] - gioi[3]); };
  const gia = (c: Ch, d: P) => { const t = tran(c, d); if (kin && t > 0.5 || t > NGOAI) return 1e9; let v = dinh(c, d) + (t ? 9 + t * 0.9 : 0) + Math.hypot(d[0], d[1]) * 0.05; if (v > 1e3) return v; const h = tai(c, d); v += tong(mem, h) * 0.12 + Math.min(12, tong(cung, tai(c, d, 6)) * 0.35);
    if (c.kieu === 'chu' && c.rieng.length) { const a = cach(h, c.neo); let b = 1e9; for (let i = 0; i < c.rieng.length; i += 3) b = Math.min(b, cach(h, c.rieng[i])); v += Math.max(0, a - 6) * 0.45 + Math.max(0, b - 5) * 0.9; for (const k of C) if (k !== c && k.kieu === 'chu' && k.rieng.length && cach(h, k.neo) < a - 1) v += 11; } else v += Math.hypot(d[0], d[1]) * 0.5;
    return v; };
  for (let vong = 0; vong < (dem ? 0 : 3); vong++) { let doi1 = false;
    for (const c of C) { if (c.kieu === 'yen' || (!dinh(c, c.d) && tran(c, c.d) < 0.5)) continue;
      const w = c.h[2] - c.h[0], cao = c.h[3] - c.h[1]; let tot = gia(c, c.d), d: P = c.d; const thu = (q: P) => { const g = gia(c, q); if (g < tot - 0.01) { tot = g; d = q; } };
      if (c.kieu === 'x') { for (const y of kin ? [0, 3, 6, -(cao + 16)] : [0, cao + 5, 2 * cao + 10]) for (let x = -12; x <= 12; x += 3) thu([x, y]); }
      else if (c.kieu === 'y') { const sang = e0(c) * (w + 12); for (const x of [0, sang]) for (let y = -12; y <= 12; y += 3) thu([x, y]); }
      else { const a = w + 26, b = cao + 34; for (let y = -b; y <= b; y += 3) for (let x = -a; x <= a; x += 4) thu([x, y]); if (tot > 46) for (let y = -b * 2; y <= b * 2; y += 5) for (let x = -a * 1.6; x <= a * 1.6; x += 6) thu([x, y]); }
      if (d !== c.d) { c.d = d; doi1 = true; }
    }
    if (!doi1) break;
  }
  // số chia trục mà đường cong chạy qua thì ẩn đi, miễn là trục vẫn còn ít nhất hai số
  if (kin && !dem) for (const k of ['x', 'y'] as const) { const L = C.filter(c => c.kieu === k), x = L.filter(c => dinh(c, c.d) > 0); if (L.length - x.length >= 2) for (const c of x) { c.e.style.visibility = 'hidden'; c.e.dataset.an = '1'; C.splice(C.indexOf(c), 1); } }
  let v: Hop = [vx, vy, vx + vw, vy + vh];
  for (const c of C) { if (c.d[0] || c.d[1]) { c.e.dataset.ne = '1'; c.e.setAttribute('transform', `translate(${+c.d[0].toFixed(1)} ${+c.d[1].toFixed(1)})`); } if (!kin) { const h = tai(c, c.d, 3); v = [Math.min(v[0], h[0]), Math.min(v[1], h[1]), Math.max(v[2], h[2]), Math.max(v[3], h[3])]; } }
  if (!kin && (v[0] < vx || v[1] < vy || v[2] > vx + vw || v[3] > vy + vh)) svg.setAttribute('viewBox', `${v[0].toFixed(1)} ${v[1].toFixed(1)} ${(v[2] - v[0]).toFixed(1)} ${(v[3] - v[1]).toFixed(1)}`);
  svg.dataset.vbm = svg.getAttribute('viewBox')!; return C.filter(c => dinh(c, c.d) > 0 && !(c.kieu === 'yen' && c.e.matches('.ly-cuc'))).map(c => c.e.textContent!);
}
/** Số ở bên trái trục thì sang phải, ở bên phải thì sang trái. */
const e0 = (c: { e: Element }) => c.e.getAttribute('text-anchor') === 'end' ? 1 : -1;

/** Gắn vào thẻ svg của hình: né chữ khi hiện ra, khi đổi bề rộng và khi phông chữ tải xong.
 *  cham = true cho hình kéo được, chạy được: chỉ né lại khi hình đã đứng yên, để chữ không nhảy lúc đang kéo. */
export function useNe(cham = false, san?: RefObject<SVGSVGElement | null>) {
  const rieng = useRef<SVGSVGElement>(null), r = san ?? rieng, rong = useRef(0), dau = useRef(true), hen = useRef(0);
  const chay = () => { const e = r.current; if (!e) return; try { ne(e); } catch { /* trình duyệt thiếu hàm đo thì giữ chỗ cũ */ } rong.current = e.getBoundingClientRect().width; };
  useLayoutEffect(() => { if (!cham || dau.current) { dau.current = false; chay(); } else { clearTimeout(hen.current); hen.current = window.setTimeout(chay, 140); } });
  useEffect(() => { const e = r.current; if (!e) return; let con = true; const o = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => { if (Math.abs(e.getBoundingClientRect().width - rong.current) > 2) chay(); }); o?.observe(e);
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => con && chay()); return () => { con = false; clearTimeout(hen.current); o?.disconnect(); }; }, []);
  return r;
}
