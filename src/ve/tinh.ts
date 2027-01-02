/** Phần tính toán cho hình vẽ trong lời giải: đọc biểu thức, tìm nghiệm, viết số đẹp. */
export type F1 = (x: number, y?: number) => number;
const HAM: Record<string, (v: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: v => 1 / Math.tan(v), ln: Math.log, log: Math.log10, sqrt: Math.sqrt, cbrt: Math.cbrt, exp: Math.exp, abs: Math.abs };

/** Đọc biểu thức hai biến x, y (n, t coi như x): 2x^2-3x+1, (x+1)/(x-2), sin(2x), sqrt(x^2+1). Lỗi cú pháp thì ném lỗi. */
export function doc(s: string): F1 {
  const src = s.replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.');
  let i = 0;
  type N = (x: number, y: number) => number;
  const err = (m: string): never => { throw new Error(`Biểu thức "${s}": ${m} ở vị trí ${i}`); };
  const tong = (): N => { let a = tich(); while (src[i] === '+' || src[i] === '-') { const c = src[i++], b = tich(), p = a; a = c === '+' ? (x, y) => p(x, y) + b(x, y) : (x, y) => p(x, y) - b(x, y); } return a; };
  const dau = () => i < src.length && /[0-9a-z(]/i.test(src[i]);
  const tich = (): N => {
    let a = dauTru();
    for (;;) {
      if (src[i] === '*' || src[i] === '/') { const c = src[i++], b = dauTru(), p = a; a = c === '*' ? (x, y) => p(x, y) * b(x, y) : (x, y) => p(x, y) / b(x, y); }
      else if (dau()) { const b = luy(), p = a; a = (x, y) => p(x, y) * b(x, y); }
      else return a;
    }
  };
  const dauTru = (): N => { if (src[i] === '-') { i++; const a = dauTru(); return (x, y) => -a(x, y); } if (src[i] === '+') i++; return luy(); };
  const luy = (): N => { const a = goc(); if (src[i] === '^') { i++; const b = src[i] === '-' ? dauTru() : luy(); return (x, y) => { const u = a(x, y), v = b(x, y); return u < 0 && !Number.isInteger(v) ? NaN : u ** v; }; } return a; };
  const goc = (): N => {
    const m = /^\d+(\.\d+)?/.exec(src.slice(i));
    if (m) { i += m[0].length; const v = +m[0]; return () => v; }
    if (src[i] === '(') { i++; const a = tong(); if (src[i] !== ')') err('thiếu dấu )'); i++; return a; }
    const h = /^(sin|cos|tan|cot|ln|log|sqrt|cbrt|exp|abs)/.exec(src.slice(i));
    if (h) { i += h[0].length; const f = HAM[h[0]], a = goc(); return (x, y) => f(a(x, y)); }
    if (src.startsWith('pi', i)) { i += 2; return () => Math.PI; }
    const c = src[i];
    if (c === 'x' || c === 't' || c === 'n' || c === 'm') { i++; return x => x; }
    if (c === 'y') { i++; return (_, y) => y; }
    if (c === 'e') { i++; return () => Math.E; }
    return err('không hiểu');
  };
  const a = tong(); if (i < src.length) err('thừa kí tự');
  return (x, y = 0) => a(x, y);
}
export const so = (s: string) => { const t = s.trim(); if (/^[+]?inf$/.test(t)) return Infinity; if (t === '-inf') return -Infinity; return doc(t)(0); };

const gan = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a));
const ucln = (a: number, b: number): number => b ? ucln(b, a % b) : a;
/** Viết số đẹp bằng chữ thường: 3, −1/2, √3/2, 2√5, 1 + √2, π/6, e. Không nhận ra thì làm tròn 2 chữ số. */
/** Cách viết số: Physics Lab bật thapPhan để số đo luôn viết thập phân gọn, không đổi ra phân số hay căn. */
export const CACH = { thapPhan: false };
export function dep(v: number): string {
  if (CACH.thapPhan && Number.isFinite(v)) return String(+v.toFixed(Math.abs(v) < 0.1 ? 4 : Math.abs(v) < 10 ? 2 : Math.abs(v) < 100 ? 1 : 0)).replace('-', '−').replace('.', ',');
  if (v === Infinity) return '+∞'; if (v === -Infinity) return '−∞'; if (Number.isNaN(v)) return '?';
  const s = v < 0 ? '−' : '', a = Math.abs(v);
  if (a < 1e-9) return '0';
  if (gan(a, Math.round(a))) return s + Math.round(a);
  for (const k of [10, 100]) if (gan(a * k, Math.round(a * k)) && a >= 1 && k === 10) return s + (Math.round(a * 10) / 10).toString().replace('.', ',');
  for (let q = 2; q <= 64; q++) { const p = a * q; if (Math.abs(p - Math.round(p)) < 1e-7) return q > 12 && a >= 1 && gan(a * 1000, Math.round(a * 1000)) ? s + (Math.round(a * 1000) / 1000).toString().replace('.', ',') : s + Math.round(p) + '/' + q; }
  for (let q = 1; q <= 12; q++) { const p = a * q / Math.PI; if (Math.abs(p - Math.round(p)) < 1e-7 && Math.round(p)) { const g = ucln(Math.round(p), q), P = Math.round(p) / g, Q = q / g; return s + (P === 1 ? '' : P) + 'π' + (Q === 1 ? '' : '/' + Q); } }
  if (gan(a, Math.E)) return s + 'e'; if (gan(a, 1 / Math.E)) return s + '1/e';
  for (let q = 1; q <= 12; q++) { const r = a * a * q * q; if (Math.abs(r - Math.round(r)) < 1e-6 && r < 1e5) { let n = Math.round(r), k = 1; for (let d = Math.floor(Math.sqrt(n)); d > 1; d--) if (n % (d * d) === 0) { n /= d * d; k = d; break; } const g = ucln(k, q), K = k / g, Q = q / g; if (n === 1) return s + K + (Q === 1 ? '' : '/' + Q); return s + (K === 1 ? '' : K) + '√' + n + (Q === 1 ? '' : '/' + Q); } }
  for (let q = 1; q <= 6; q++) for (let p = -60; p <= 60; p++) { if (!p) continue; const r = (v * q - p) ** 2; if (r > 0.5 && r < 4000 && Math.abs(r - Math.round(r)) < 1e-6) { let n = Math.round(r), k = 1; for (let d = Math.floor(Math.sqrt(n)); d > 1; d--) if (n % (d * d) === 0) { n /= d * d; k = d; break; } if (n === 1) continue; if (ucln(ucln(Math.abs(p), k), q) > 1) continue; const t = (p < 0 ? '−' : '') + Math.abs(p) + (v * q - p > 0 ? ' + ' : ' − ') + (k === 1 ? '' : k) + '√' + n; return q === 1 ? t : `(${t})/${q}`; } }
  for (let k = 2; k <= 5; k++) { const t = a * 10 ** k; if (Math.abs(t - Math.round(t)) < 1e-6) return s + (Math.round(t) / 10 ** k).toString().replace('.', ','); }
  return s + (Math.round(a * 100) / 100).toString().replace('.', ',');
}
/** Số trên trục số: phân số quen thuộc thì giữ, còn lại viết thập phân. */
export const soTruc = (v: number) => { const a = Math.abs(v); if (Number.isFinite(v) && Math.abs(a * 10 - Math.round(a * 10)) < 1e-7 && Math.abs(a * 2 - Math.round(a * 2)) > 1e-7) return (v < 0 ? '−' : '') + (Math.round(a * 10) / 10).toString().replace('.', ','); const u = phanSo(v), m = /\/(\d+)$/.exec(u); if (!m || +m[1] > 12 || a > 10) for (let k = 2; k <= 7; k++) { const t = a * 10 ** k; if (Number.isFinite(v) && Math.abs(t - Math.round(t)) < 1e-5) return (v < 0 ? '−' : '') + (Math.round(t) / 10 ** k).toString().replace('.', ','); } return u; };
/** Như dep nhưng ưu tiên phân số: dùng trong bảng biến thiên, bảng xét dấu, trục số. */
export const phanSo = (v: number) => { const a = Math.abs(v); if (Number.isFinite(v) && !CACH.thapPhan && !gan(a, Math.round(a))) for (let q = 2; q <= 12; q++) { const p = a * q; if (Math.abs(p - Math.round(p)) < 1e-7) return (v < 0 ? '−' : '') + Math.round(p) + '/' + q; } return dep(v); };
export const toaDo = (v: number) => { const t = Math.abs(v) * 1e4; return !CACH.thapPhan && Number.isFinite(v) && t > 0.5 && Math.abs(t - Math.round(t)) < 1e-5 ? (v < 0 ? '−' : '') + (Math.round(t) / 1e4).toString().replace('.', ',') : dep(v); };
export const diemChu = (p: number[]) => `(${p.map(toaDo).join('; ')})`;

/** Viết biểu thức gõ máy thành chữ hiện trên hình: mũ nhỏ, dấu trừ dài, dấu bất đẳng thức. */
const MU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const len = (d: string) => [...d].map(c => c === '-' ? '⁻' : c === '+' ? '⁺' : c === 'n' ? 'ⁿ' : c === 'x' ? 'ˣ' : c === 't' ? 'ᵗ' : MU[+c]).join('');
const coSo = (d: string) => d.replace('.', ',').replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[+c]);
export const chu = (s: string) => s.replace(/\b(?:ln|log)\(([^()]*(?:\([^()]*\))?[^()]*)\)\/(?:ln|log)\(([\d.]+)\)/g, (_, u: string, d: string) => `log${coSo(d)}${/^x$/.test(u) ? ' x' : `(${u})`}`).replace(/\^\(([-+0-9nxt]+)\)/g, (_, d: string) => len(d)).replace(/\^(-?\d+|[nxt])/g, (_, d: string) => len(d)).replace(/sqrt\(([^()]+)\)/g, (_, a: string) => a.length > 1 ? `√(${a})` : '√' + a).replace(/abs\(([^()]*(?:\([^()]*\))?[^()]*)\)/g, '|$1|').replace(/\*\(/g, '(').replace(/\)\*/g, ')').replace(/sqrt/g, '√').replace(/<=/g, ' ≤ ').replace(/>=/g, ' ≥ ').replace(/</g, ' < ').replace(/>/g, ' > ').replace(/=/g, ' = ').replace(/pi/g, 'π').replace(/\binf\b/g, '∞').replace(/\*/g, '·').replace(/([0-9a-zA-Zˣⁿ⁰¹²³⁴⁵)])\s*\+\s*/g, '$1 + ').replace(/([0-9a-zA-Zˣⁿ⁰¹²³⁴⁵)])\s*-\s*/g, '$1 − ').replace(/-/g, '−').replace(/(\d)\.(\d)/g, '$1,$2').replace(/(sin|cos|tan|cot)\(([0-9]*[a-zπ])\)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)(?!\/)/g, '$1$3 $2 ').replace(/(√\d+|[a-zπ])·(?=sin|cos|tan|cot|ln|log)/g, '$1 ').replace(/([0-9)])·(?=sin|cos|tan|cot|√|ln|log|\|)/g, '$1').replace(/π·(?=[a-z])/g, 'π').replace(/\|\s*\+\s*(?=[\d|a-z(])/g, '| + ').replace(/\|\s*−\s*(?=[\d|a-z(])/g, '| − ').replace(/ (?=[)/;,])/g, '').replace(/([a-z]) \|/g, '$1|').replace(/\s+/g, ' ').trim();

/** Các nghiệm của f trên [a, b]: dò đổi dấu rồi chia đôi; nhận cả nghiệm bội chẵn. */
export function nghiem(f: (x: number) => number, a: number, b: number, n = 2400): number[] {
  const r: number[] = [], them = (x: number) => { const k = Math.round(x * 12 * 5) / 60; const y = Math.abs(x - k) < 1e-6 ? k : x; if (!r.some(t => Math.abs(t - y) < 1e-5)) r.push(y); };
  let x0 = a, y0 = f(a); const h = (b - a) / n;
  if (Math.abs(y0) < 1e-10) them(a);
  for (let i = 1; i <= n; i++) {
    const x1 = a + h * i, y1 = f(x1);
    if (Number.isFinite(y0) && Number.isFinite(y1)) {
      if (Math.abs(y1) < 1e-10) { if (Math.abs(y0) > 1e-10) them(x1); }
      else if (y0 * y1 < 0 && Math.abs(y0) > 1e-10) { let l = x0, u = x1, fl = y0; for (let k = 0; k < 80; k++) { const m = (l + u) / 2, fm = f(m); if (fm === 0) { l = u = m; break; } if (fl * fm < 0) u = m; else { l = m; fl = fm; } } const m = (l + u) / 2; if (Math.abs(f(m)) < 1e-3 * (1 + Math.max(Math.abs(y0), Math.abs(y1)))) them(m); }
      else { const x2 = x1 + h, y2 = f(x2); if (Math.abs(y1) < Math.abs(y0) && Math.abs(y1) <= Math.abs(y2) && y1 * y0 > 0 && Math.abs(y1) < 1e-2) { let l = x0, u = x2; for (let k = 0; k < 120; k++) { const m1 = l + (u - l) / 3, m2 = u - (u - l) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) u = m2; else l = m1; } const m = (l + u) / 2; if (Math.abs(f(m)) < 1e-9) them(m); } }
    }
    x0 = x1; y0 = y1;
  }
  return r.sort((p, q) => p - q);
}
export const daoHam = (f: (x: number) => number) => (x: number) => { const h = 1e-4 * Math.max(1, Math.abs(x)); return (8 * (f(x + h) - f(x - h)) - (f(x + 2 * h) - f(x - 2 * h))) / (12 * h); };

export type Bpt = { a: number; b: number; c: number; s: '<' | '<=' | '>' | '>='; goc: string };
/** Đọc một bất phương trình bậc nhất hai ẩn; 0<=x<=3 tách thành hai. */
export function docBpt(s: string): Bpt[] {
  const m = s.replace(/\s/g, '').split(/(<=|>=|<|>)/);
  if (m.length !== 3 && m.length !== 5) throw new Error('Không đọc được bất phương trình: ' + s);
  const out: Bpt[] = [];
  for (let i = 0; i + 2 < m.length; i += 2) {
    const L = doc(m[i]), R = doc(m[i + 2]), d: F1 = (x, y) => L(x, y) - R(x, y);
    const k = d(0, 0), a = d(1, 0) - k, b = d(0, 1) - k;
    if (Math.abs(d(2, 3) - (k + 2 * a + 3 * b)) > 1e-9) throw new Error('Không phải bậc nhất: ' + s);
    if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) throw new Error('Thiếu ẩn: ' + s);
    const dao = !/[xy]/.test(m[i]), t = (dao ? { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[m[i + 1]] : m[i + 1]) as Bpt['s'];
    out.push(dao ? { a: -a, b: -b, c: k, s: t, goc: m[i + 2] + t + m[i] } : { a, b, c: -k, s: t, goc: m[i] + t + m[i + 2] });
  }
  return out;
}
export const thoa = (q: Bpt, x: number, y: number) => { const v = q.a * x + q.b * y - q.c, e = 1e-9; return q.s === '<' ? v < -e : q.s === '<=' ? v <= e : q.s === '>' ? v > e : v >= -e; };
/** Thay số vào một bất phương trình đã gõ: "2·1 + 3·1 = 5 ≤ 4". */
export function thay(q: Bpt, x: number, y: number): string {
  const [l, , r] = q.goc.split(/(<=|>=|<|>)/), A = (v: number) => v < 0 ? `(${dep(v)})` : dep(v);
  const vao = (e: string) => chu(e.replace(/(\d|\))?([xy])/g, (_, k, v) => (k ? k + '*' : '') + `{${v}}`)).replace(/\{x\}/g, A(x)).replace(/\{y\}/g, A(y));
  const so1 = (e: string) => !/[xy]/.test(e), L = doc(l)(x, y), R = doc(r)(x, y), d = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' }[q.s];
  const ve = (e: string, v: number) => so1(e) || /^[xy]$/.test(e) ? dep(v) : `${vao(e)} = ${dep(v)}`;
  return `${ve(l, L)} ${d} ${ve(r, R)}`;
}
export type P2 = [number, number];
const cat = (poly: P2[], a: number, b: number, c: number): P2[] => {
  const out: P2[] = [], f = (p: P2) => a * p[0] + b * p[1] - c;
  poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], u = f(p), v = f(q); if (u <= 1e-9) out.push(p); if ((u < -1e-9 && v > 1e-9) || (u > 1e-9 && v < -1e-9)) { const t = u / (u - v); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } });
  return out;
};
export type Hop = { x0: number; x1: number; y0: number; y1: number };
const goc4 = (h: Hop): P2[] => [[h.x0, h.y0], [h.x1, h.y0], [h.x1, h.y1], [h.x0, h.y1]];
export const mien = (qs: Bpt[], h: Hop): P2[] => qs.reduce((p, q) => q.s[0] === '<' ? cat(p, q.a, q.b, q.c) : cat(p, -q.a, -q.b, -q.c), goc4(h));
export const loai = (q: Bpt, h: Hop): P2[] => q.s[0] === '<' ? cat(goc4(h), -q.a, -q.b, -q.c) : cat(goc4(h), q.a, q.b, q.c);
/** Đỉnh thật của miền: giao của hai bờ và thỏa (kể cả bờ) mọi bất phương trình, xếp theo chiều quay quanh tâm. */
export function dinh(qs: Bpt[]): P2[] {
  const r: P2[] = [], dong = qs.map(q => ({ ...q, s: (q.s[0] + '=') as Bpt['s'] }));
  for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) {
    const A = qs[i], B = qs[j], D = A.a * B.b - A.b * B.a; if (Math.abs(D) < 1e-12) continue;
    const x = (A.c * B.b - A.b * B.c) / D + 0, y = (A.a * B.c - A.c * B.a) / D + 0;
    if (dong.every(q => { const v = q.a * x + q.b * y - q.c; return q.s[0] === '<' ? v <= 1e-7 : v >= -1e-7; }) && !r.some(p => Math.abs(p[0] - x) + Math.abs(p[1] - y) < 1e-7)) r.push([x, y]);
  }
  const cx = r.reduce((s, p) => s + p[0], 0) / r.length, cy = r.reduce((s, p) => s + p[1], 0) / r.length;
  return r.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
}
export const dienTich = (p: P2[]) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
/** Miền có bị chặn không: nới khung mà diện tích không đổi. */
export const biChan = (qs: Bpt[]) => { const S = (k: number) => dienTich(mien(qs, { x0: -k, x1: k, y0: -k, y1: k })); return Math.abs(S(1e4) - S(3e4)) < 1e-3; };
/** Bước chia trục vừa mắt. */
export const buocChia = (len: number, n = 9) => { const t = len / n, k = 10 ** Math.floor(Math.log10(t)); return [1, 2, 5, 10].map(m => m * k).find(v => v >= t) ?? 10 * k; };

/** Tập hợp dạng khoảng, đoạn: "[-1,3)U(5,inf)", "{2}", "rong", "R". Trong khoảng dùng dấu phẩy hoặc chấm phẩy ngăn hai mút. */
export type Kh = { a: number; b: number; ka: boolean; kb: boolean };
export function docTap(s: string): Kh[] {
  const t = s.replace(/\s/g, ''); if (t === 'rong') return []; if (t === 'R') return [{ a: -Infinity, b: Infinity, ka: false, kb: false }];
  return t.split('U').map(u => {
    if (u[0] === '{') { const v = so(u.slice(1, -1)); return { a: v, b: v, ka: true, kb: true }; }
    const m = /^([[(])(.+)[,;](.+)([\])])$/.exec(u); if (!m) throw new Error('Không đọc được khoảng: ' + u);
    return { a: so(m[2]), b: so(m[3]), ka: m[1] === '[', kb: m[4] === ']' };
  });
}
