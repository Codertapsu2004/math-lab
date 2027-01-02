/** Hình minh họa trong lời giải, vẽ từ một dòng mô tả ngắn. Mô tả từng kiểu xem scripts/giai/README.md. */
import { createContext, useContext, useId, type ReactNode, type SVGProps } from 'react';
import { CACH, phanSo, soTruc, biChan, buocChia, chu, daoHam, dep, diemChu, dienTich, dinh, doc, docBpt, docTap, loai, mien, nghiem, so, thay, thoa, toaDo, type Hop, type Kh, type P2 } from './tinh';
import { useNe } from './ne';
import '../styles/ve.css';

export const MAU = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];
const tach = (s: string, c = ';') => s.split(c).map(t => t.trim()).filter(Boolean);
/** "mien a; b | diem ... | F=..." → phần chính và các tùy chọn theo tên. */
function phan(s: string) {
  const [dau, ...r] = s.split(' | '), o: Record<string, string> = {};
  for (const t of r) { const m = /^(F|[^\s=]+)\s*=?\s*([\s\S]*)$/.exec(t.trim()); if (m) o[m[1]] = m[2].trim(); } if (/^(?!sin|cos|tan|cot|log|ln)[a-zà-ỹđ]{2,}(?!')/.test(o.ghi ?? '')) o.ghi = o.ghi[0].toUpperCase() + o.ghi.slice(1);
  return { c: dau.trim(), o };
}
/** "(1,2) I ; (3,2)" → điểm kèm tên. */
const diem = (s = '') => tach(s).map(t => { const m = /^\((.+?),(.+?)\)\s*([^()]*)$/.exec(t); if (!m) throw new Error('Không đọc được điểm: ' + t); return { p: [so(m[1]), so(m[2])] as P2, ten: m[3] }; });

/** Số trên trục: viết thập phân cho đều nhau. */
const thap = (v: number) => (v < 0 ? '−' : '') + String(+Math.abs(v).toFixed(4)).replace('.', ',');

/** Khung hình: tự dời chữ cho khỏi dính vào nét vẽ. */
export const Svg = (p: SVGProps<SVGSVGElement>) => <svg ref={useNe()} className="ve-svg" {...p} />;

/* ===== Mặt phẳng tọa độ ===== */
type Ty = { X: (x: number) => number; Y: (y: number) => number; h: Hop; W: number; H: number };
const Cx = createContext<Ty | null>(null);
const useTy = () => useContext(Cx)!;
/** Nới khung cho vừa các điểm cần thấy, giữ hai trục cùng tỉ lệ nếu hình không quá dẹt. */
export function khung(ps: P2[], W: number, o?: string, deu = true): Hop & { H: number } {
  if (o) { const [x0, x1, y0, y1] = o.split(/\s+/).map(so); const H = deu ? Math.min(460, Math.max(200, W * (y1 - y0) / (x1 - x0))) : 320; return { x0, x1, y0, y1, H }; }
  const q = [...ps, [0, 0] as P2].filter(p => p.every(Number.isFinite));
  let x0 = Math.min(...q.map(p => p[0])), x1 = Math.max(...q.map(p => p[0])), y0 = Math.min(...q.map(p => p[1])), y1 = Math.max(...q.map(p => p[1]));
  const ex = Math.max((x1 - x0) * 0.16, 1e-6), ey = Math.max((y1 - y0) * 0.16, 1e-6), nho = Math.max(x1 - x0, y1 - y0) * 0.1 || 1, nx = deu ? nho : (x1 - x0) * 0.1 || 1, ny = deu ? nho : (y1 - y0) * 0.1 || 1;
  x0 -= Math.max(ex, nx); x1 += Math.max(ex, nx) * 1.3; y0 -= Math.max(ey, ny); y1 += Math.max(ey, ny) * 1.3;
  let H = W * (y1 - y0) / (x1 - x0);
  if (deu && H > 390 && H < 1500) { const d = (W * (y1 - y0) / 390 - (x1 - x0)) / 2; x0 -= d; x1 += d; H = 390; }
  else if (deu && H < 210 && H > 60) { const d = ((x1 - x0) * 210 / W - (y1 - y0)) / 2; y0 -= d; y1 += d; H = 210; }
  else H = Math.min(390, Math.max(260, H));
  return { x0, x1, y0, y1, H };
}
export function Mat({ h, W, H, tran, children, aria, tx = 'x', ty = 'y', thap: xuong, bam }: { h: Hop; W: number; H: number; tran?: boolean; children: ReactNode; aria: string; tx?: string; ty?: string; thap?: boolean; bam?: (x: number, y: number) => void }) {
  const id = useId().replace(/:/g, ''), X = (x: number) => (x - h.x0) / (h.x1 - h.x0) * W, Y = (y: number) => (h.y1 - y) / (h.y1 - h.y0) * H;
  const bx = buocChia(h.x1 - h.x0), by = Math.abs((h.y1 - h.y0) / H - (h.x1 - h.x0) / W) < 1e-6 * (h.x1 - h.x0) ? bx : buocChia(h.y1 - h.y0, H / 44);
  const day = (a: number, b: number, k: number) => { const r: number[] = []; for (let i = Math.ceil(a / k - 1e-9); i * k <= b + 1e-9; i++) r.push(+(i * k).toFixed(8)); return r; };
  const oy = Math.min(H - 6, Math.max(6, Y(0))), ox = Math.min(W - 6, Math.max(6, X(0)));
  return <Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.12, cursor: bam ? 'pointer' : undefined }} role="img" aria-label={aria} onClick={bam && (e => { const r = e.currentTarget.getBoundingClientRect(); bam(h.x0 + (e.clientX - r.left) / r.width * (h.x1 - h.x0), h.y1 - (e.clientY - r.top) / r.height * (h.y1 - h.y0)); })}>
    <defs><clipPath id={id}><rect width={W} height={H} /></clipPath><marker id={id + 'a'} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="ve-mt" /></marker></defs>
    <rect width={W} height={H} className="ve-nen" />
    <g clipPath={`url(#${id})`}>
      {!tran && <>{day(h.x0, h.x1, bx).map(x => <line key={'x' + x} x1={X(x)} x2={X(x)} y1={0} y2={H} className="ve-luoi" />)}{day(h.y0, h.y1, by).map(y => <line key={'y' + y} y1={Y(y)} y2={Y(y)} x1={0} x2={W} className="ve-luoi" />)}</>}
      <Cx.Provider value={{ X, Y, h, W, H }}>{!tran && <g className="ve-truc">
        <line x1={0} x2={W - 1} y1={oy} y2={oy} markerEnd={`url(#${id}a)`} /><line x1={ox} x2={ox} y1={H} y2={1} markerEnd={`url(#${id}a)`} />
        {day(h.x0, h.x1, bx).filter(x => x && X(x) > 12 && X(x) < W - 22).map(x => <text key={x} x={X(x)} y={oy + 15 > H - 2 ? oy - 6 : oy + 15} textAnchor="middle">{thap(x)}</text>)}
        {day(h.y0, h.y1, by).filter(y => y && Y(y) > 20 && Y(y) < H - 8).map(y => <text key={y} x={ox - 6 < thap(y).length * 7.4 ? ox + 6 : ox - 6} y={Y(y) + 4} textAnchor={ox - 6 < thap(y).length * 7.4 ? 'start' : 'end'}>{thap(y)}</text>)}
        <text x={ox - 5} y={oy + 15} textAnchor="end">O</text><text x={W - 7} y={xuong || tx.length > 8 ? Math.min(H - 3, oy + 31) : oy - 8} textAnchor="end" className="ve-ten">{tx}</text><text x={ox + 8 + ty.length * 8 > W ? ox - 8 : ox + 8} y={13} textAnchor={ox + 8 + ty.length * 8 > W ? 'end' : 'start'} className="ve-ten">{ty}</text></g>}{children}</Cx.Provider>
    </g></Svg>;
}
export const Da = ({ p, c }: { p: P2[]; c: string }) => { const t = useTy(); return p.length ? <path className={c} d={p.map(([x, y], i) => (i ? 'L' : 'M') + t.X(x).toFixed(1) + ' ' + t.Y(y).toFixed(1)).join('') + 'Z'} /> : null; };
/** Chữ không được tràn ra ngoài khung: gần mép phải thì neo về bên trái. */
export const Chu = ({ p, s, dx = 8, dy = -8, c = '' }: { p: P2; s: string; dx?: number; dy?: number; c?: string }) => { const t = useTy(), x = t.X(p[0]), y = t.Y(p[1]), w = s.length * 7.4, trai = x + dx + w > t.W - 2 || dx < 0; return <text className={'ve-chu ' + c} x={Math.max(trai ? w + 2 : 2, x + (trai ? -Math.abs(dx) : dx))} y={Math.min(t.H - 5, Math.max(14, y + dy))} textAnchor={trai ? 'end' : 'start'}>{s}</text>; };
export const Ch = ({ p, s, c = '', dx, dy }: { p: P2; s?: string; c?: string; dx?: number; dy?: number }) => { const t = useTy(); return <g className={'ve-d ' + c}><circle cx={t.X(p[0])} cy={t.Y(p[1])} r={4.6} />{s && <Chu p={p} s={s} dx={dx} dy={dy} />}</g>; };
export function Duong({ a, b, c, cl, dut }: { a: number; b: number; c: number; cl: string; dut?: boolean }) {
  const t = useTy(), { x0, x1, y0, y1 } = t.h, m = (x1 - x0) * 0.05, n = (y1 - y0) * 0.05;
  const p: P2[] = Math.abs(b) > 1e-12 ? [[x0 - m, (c - a * (x0 - m)) / b], [x1 + m, (c - a * (x1 + m)) / b]] : [[c / a, y0 - n], [c / a, y1 + n]];
  return <line className={'ve-l ' + cl + (dut ? ' dut' : '')} x1={t.X(p[0][0])} y1={t.Y(p[0][1])} x2={t.X(p[1][0])} y2={t.Y(p[1][1])} />;
}
/** Chỗ đặt tên đường thẳng: đoạn nằm trong khung, cách mép một chút, tránh các chỗ đã có chữ. */
export function choTen(a: number, b: number, c: number, h: Hop, W: number, H: number, da: P2[]): P2 | null {
  const X = (x: number) => (x - h.x0) / (h.x1 - h.x0) * W, Y = (y: number) => (h.y1 - y) / (h.y1 - h.y0) * H; let tot: P2 | null = null, dt = -1;
  for (let k = 0; k <= 60; k++) for (const ng of [0, 1]) {
    const u = k / 60, x = ng ? (Math.abs(a) < 1e-12 ? NaN : (c - b * (h.y0 + u * (h.y1 - h.y0))) / a) : h.x0 + u * (h.x1 - h.x0), y = ng ? h.y0 + u * (h.y1 - h.y0) : (Math.abs(b) < 1e-12 ? NaN : (c - a * x) / b);
    const px = X(x), py = Y(y); if (!(px > 22 && px < W - 34 && py > 20 && py < H - 16)) continue;
    const q = [...da, [X(0), py] as P2, [px, Y(0)] as P2].reduce((m, d) => Math.min(m, Math.hypot(d[0] - px, d[1] - py)), 1e9), mep = Math.min(px, W - px, py, H - py), v = Math.min(q, 60) - Math.min(mep, 60) * 0.35;
    if (v > dt) { dt = v; tot = [x, y]; }
  }
  return tot;
}

/* ===== Miền nghiệm của bất phương trình, hệ bất phương trình ===== */
function Mien({ s }: { s: string }) {
  const { c, o } = phan(s), qs = tach(c).flatMap(docBpt), ds = dinh(qs), chan = biChan(qs), th = diem(o.diem), W = 440;
  const F = o.F?.match(/^(.+?)(?:\s+(max|min))?$/), f = F ? doc(F[1]) : null;
  const moc: P2[] = [...ds, ...th.map(t => t.p)];
  qs.forEach(q => { if (Math.abs(q.a) > 1e-12) moc.push([q.c / q.a, 0]); if (Math.abs(q.b) > 1e-12) moc.push([0, q.c / q.b]); });
  if (moc.every(p => Math.abs(p[0]) < 1e-9 && Math.abs(p[1]) < 1e-9)) moc.push([3, 3], [-3, -3]);
  if (ds.length) { const R = Math.max(...[...ds, ...th.map(t => t.p)].flat().map(Math.abs), 1) * 2.2; for (let i = moc.length - 1; i >= 0; i--) if (Math.max(...moc[i].map(Math.abs)) > R) moc.splice(i, 1); }
  const k = khung(moc, W, o.khung), h: Hop = k, rg = { x0: h.x0 - (h.x1 - h.x0) * 0.1, x1: h.x1 + (h.x1 - h.x0) * 0.1, y0: h.y0 - (h.y1 - h.y0) * 0.1, y1: h.y1 + (h.y1 - h.y0) * 0.1 }, M = mien(qs, rg), gt = f ? ds.map(p => f(p[0], p[1])) : [];
  const max = Math.max(...gt), min = Math.min(...gt), chonMax = F?.[2] !== 'min', dich = chonMax ? max : min, i0 = gt.findIndex(v => Math.abs(v - dich) < 1e-9);
  const fa = f ? f(1, 0) - f(0, 0) : 0, fb = f ? f(0, 1) - f(0, 0) : 0;
  const px: P2[] = [...ds, ...th.map(t => t.p)].map(p => [(p[0] - h.x0) / (h.x1 - h.x0) * W, (h.y1 - p[1]) / (h.y1 - h.y0) * k.H]);
  const ng: P2[] = []; if ('nguyen' in o) for (let x = Math.ceil(h.x0); x <= h.x1; x++) for (let y = Math.ceil(h.y0); y <= h.y1; y++) if (qs.every(q => thoa(q, x, y))) ng.push([x, y]);
  const de = 'de' in o, ten: P2[] = [...px], cx = ds.reduce((t, p) => t + p[0], 0) / (ds.length || 1), cy = ds.reduce((t, p) => t + p[1], 0) / (ds.length || 1), rong = !M.length || dienTich(M) < 1e-9 && ds.length < 2;
  return <figure className="ve">
    <Mat h={h} W={W} H={k.H} aria={'Miền nghiệm của ' + qs.map(q => chu(q.goc)).join(', ')}>
      {qs.map((q, i) => <Da key={i} p={loai(q, rg)} c="ve-loai" />)}
      {!rong && <Da p={M} c="ve-mien" />}
      {qs.map((q, i) => <Duong key={i} a={q.a} b={q.b} c={q.c} cl={MAU[i % 6]} dut={q.s.length === 1} />)}
      {f && i0 >= 0 && (fa || fb) ? <Duong a={fa} b={fb} c={dich - f(0, 0)} cl="muc" /> : null}
      {qs.map((q, i) => { const p = choTen(q.a, q.b, q.c, h, W, k.H, ten); if (!p) return null; ten.push([(p[0] - h.x0) / (h.x1 - h.x0) * W, (h.y1 - p[1]) / (h.y1 - h.y0) * k.H]); return <Chu key={i} p={p} s={'d' + '₁₂₃₄₅₆₇₈'[i]} dx={6} dy={-5} c={MAU[i % 6]} />; })}
      {ng.map((p, i) => <Ch key={i} p={p} c="ng" />)}
      {!('nguyen' in o) && ds.map((p, i) => <Ch key={i} p={p} c={i === i0 ? 'tot' : ''} s={de ? undefined : diemChu(p)} dx={p[0] < cx - 1e-9 ? -8 : 8} dy={p[1] < cy - 1e-9 ? 17 : -8} />)}
      {th.map((t, i) => <Ch key={i} p={t.p} c={qs.every(q => thoa(q, ...t.p)) ? 'dung' : 'sai'} s={(t.ten || (th.length > 1 ? 'MNPQRS'[i] : 'M')) + diemChu(t.p)} />)}
    </Mat>
    {!de && <figcaption>
      <span className="ve-cg">{qs.map((q, i) => <span key={i} className={MAU[i % 6]}><i className={q.s.length === 1 ? 'dut' : ''} />d{'₁₂₃₄₅₆₇₈'[i]}: {chu(q.goc.replace(/<=|>=|<|>/, '='))}</span>)}</span>
      <span>{rong ? 'Các phần bị loại che hết mặt phẳng: hệ vô nghiệm.' : <>Phần trắng là miền nghiệm, phần xám bị loại.{qs.some(q => q.s.length === 1) && ' Bờ nét đứt không thuộc miền nghiệm.'}{'dientich' in o && chan && <> Diện tích bằng {dep(dienTich(ds))}.</>}{'nguyen' in o && <> Có {ng.length} điểm có tọa độ nguyên.</>}{!chan && !('ngan' in o) && ds.length > 0 && ' Miền này kéo dài ra vô tận.'}</>}</span>
    </figcaption>}
    {th.length > 0 && !de && <div className="ve-b"><table><thead><tr><th>Điểm</th>{qs.map((q, i) => <th key={i}>{chu(q.goc)}</th>)}<th>Kết luận</th></tr></thead><tbody>{th.map((t, j) => <tr key={j}><th>{t.ten || (th.length > 1 ? 'MNPQRS'[j] : 'M')}{diemChu(t.p)}</th>{qs.map((q, i) => { const k1 = thoa(q, ...t.p); return <td key={i} className={k1 ? 'd' : 's'}>{thay(q, ...t.p)} {k1 ? 'đúng' : 'sai'}</td>; })}<td className={qs.every(q => thoa(q, ...t.p)) ? 'd' : 's'}><b>{qs.every(q => thoa(q, ...t.p)) ? 'thuộc miền' : 'không thuộc'}</b></td></tr>)}</tbody></table></div>}
    {f && ds.length > 0 && <div className="ve-b"><table><tbody><tr><th>Đỉnh</th>{ds.map((p, i) => <td key={i}>{diemChu(p)}</td>)}</tr><tr><th>F = {chu(F![1])}</th>{gt.map((v, i) => <td key={i} className={Math.abs(v - dich) < 1e-9 ? 'd' : ''}>{Math.abs(v - dich) < 1e-9 ? <b>{dep(v)}</b> : dep(v)}</td>)}</tr></tbody></table></div>}
  </figure>;
}

/* ===== Đồ thị hàm số ===== */
function Cong({ f, cl, a, b }: { f: (x: number) => number; cl: string; a?: number; b?: number }) {
  const t = useTy(), A = Math.max(a ?? -Infinity, t.h.x0), B = Math.min(b ?? Infinity, t.h.x1), n = 500, cao = t.h.y1 - t.h.y0; let d = '', bt = false, py = 0;
  for (let i = 0; i <= n; i++) { const x = A + (B - A) * i / n, y = f(x); if (!Number.isFinite(y) || y > t.h.y1 + cao || y < t.h.y0 - cao) { bt = false; continue; } if (bt && Math.abs(y - py) > cao * 0.7) bt = false; d += (bt ? 'L' : 'M') + t.X(x).toFixed(1) + ' ' + t.Y(y).toFixed(1); py = y; bt = true; }
  return <path d={d} className={'ve-c ' + cl} />;
}
function DoThi({ s }: { s: string }) {
  const { c, o } = phan(s), W = 440, mh = tach(c).map(t => { const m = /^(.+?)\s*@\s*([[(])(.+),(.+)([\])])$/.exec(t); if (!m) return { t, a: -Infinity, b: Infinity, k: '' }; const a = /inf/.test(m[3]) ? -Infinity : so(m[3]), b = /inf/.test(m[4]) ? Infinity : so(m[4]); return { t: m[1], a, b, k: ' khi ' + (a === -Infinity ? '' : `${dep(a)} ${m[2] === '[' ? '≤' : '<'} `) + 'x' + (b === Infinity ? '' : ` ${m[5] === ']' ? '≤' : '<'} ${dep(b)}`) }; }).map(u => ({ ...u, k: u.b === Infinity && u.a > -Infinity ? ` khi x ${u.k.includes('≤') ? '≥' : '>'} ${dep(u.a)}` : u.k })), ten = mh.map(u => u.t), lo = diem(o.lo), fs = mh.map(u => { const g = doc(u.t.replace(/^y=/, '')); return (x: number) => x < u.a - 1e-9 || x > u.b + 1e-9 ? NaN : g(x); });
  const [xa, xb] = o.xd ? o.xd.split(/\s+/).map(so) : [-Infinity, Infinity], ds = diem(o.diem), xs = ds.map(d => d.p[0]), tt = o.tt !== undefined ? so(o.tt) : null;
  const tcx = tach(o.tc ?? '', ' ').filter(t => t[0] === 'x').map(t => so(t.slice(2))), tcy = tach(o.tc ?? '', ' ').filter(t => t[0] === 'y').map(t => t.slice(2));
  const L = Number.isFinite(xa) ? xa : Math.min(-4, ...xs.map(x => x - 2)), R = Number.isFinite(xb) ? xb : Math.max(4, ...xs.map(x => x + 2));
  const moc: P2[] = [...ds, ...lo].map(d => d.p);
  if (!o.khung) { for (const f of fs) { const g = daoHam(f); for (const x of [...nghiem(f, L, R), ...nghiem(g, L, R)]) if (x >= xa && x <= xb && Number.isFinite(f(x)) && Math.abs(f(x)) < 60) moc.push([x, f(x)]); if (0 >= xa && 0 <= xb && Number.isFinite(f(0)) && Math.abs(f(0)) < 60) moc.push([0, f(0)]); } tcx.forEach(x => moc.push([x - 2.5, 0], [x + 2.5, 0])); tcy.filter(t => !t.includes('x')).forEach(y => moc.push([0, so(y) - 2.5], [0, so(y) + 2.5])); }
  // Ít điểm đặc biệt thì lấy thêm hai bên cho hình không bị dẹt.
  if (!o.khung) { const x = moc.map(p => p[0]), a = Math.min(...x), b = Math.max(...x), g = (a + b) / 2 || 0; if (!moc.length) moc.push([-2, -2], [3, 3]); else if (b - a < 3.5) for (const d of [-2.2, 2.2]) for (const f of fs) { const u = Math.min(xb, Math.max(xa, g + d)), v = f(u); moc.push(Number.isFinite(v) && Math.abs(v) < 14 ? [u, v] : [u, 0]); } }
  const k = khung(moc, W, o.khung, !('leo' in o || CACH.thapPhan)), h: Hop = k, d0 = fs[0];
  const to = (o.to ?? '').split(/\s+/).filter(Boolean), pt: P2[] = [];
  if (to.length >= 2) { const [a, b] = to.slice(-2).map(so), g = fs.length > 1 && to[0] !== 'Ox' ? fs[1] : () => 0; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120; pt.push([x, d0(x)]); } for (let i = 120; i >= 0; i--) { const x = a + (b - a) * i / 120; pt.push([x, g(x)]); } }
  const dd = tt !== null ? daoHam(d0)(tt) : 0;
  return <figure className="ve">
    <Mat h={h} W={W} H={k.H} tx={o.ox} ty={o.oy} thap={ds.some(d => { const px = (d.p[0] - k.x0) / (k.x1 - k.x0) * W, py = (k.y1 - d.p[1]) / (k.y1 - k.y0) * k.H, y0 = k.y1 / (k.y1 - k.y0) * k.H; return px > W - 130 && Math.abs(py - y0) < 20; })} aria={'Đồ thị ' + ten.map(chu).join(', ')}>
      {pt.length > 0 && <Da p={pt} c="ve-to" />}
      {tcx.map(x => <Duong key={'x' + x} a={1} b={0} c={x} cl="tc" dut />)}{tcy.map(y => { const g = doc(y); return <Cong key={y} f={x => g(x)} cl="tc" />; })}
      {o.truc !== undefined && <Duong a={1} b={0} c={so(o.truc)} cl="tc" dut />}
      {ds.map((d, i) => 'giong' in o && <g key={i} className="ve-giong"><Giong p={d.p} /></g>)}
      {fs.map((f, i) => <Cong key={i} f={f} cl={MAU['mot' in o ? 0 : i % 6]} a={Math.max(xa, mh[i].a)} b={Math.min(xb, mh[i].b)} />)}{lo.map((d, i) => <g key={'lo' + i} className="ve-lo"><Ch p={d.p} c="lo" s={d.ten ?? ''} /></g>)}
      {(['duong', 'am'] as const).map(t => t in o && <Cong key={t} f={x => { const y = d0(x), z = fs.length > 1 && o[t] === '2' ? y - fs[1](x) : y; return (t === 'duong' ? z > 0 : z < 0) ? y : NaN; }} cl={t === 'duong' ? 'duong' : 'amt'} a={xa} b={xb} />)}
      {tt !== null && <><Cong f={x => dd * (x - tt) + d0(tt)} cl="m2" /><Ch p={[tt, d0(tt)]} c="tot" s={diemChu([tt, d0(tt)])} /></>}
      {ds.map((d, i) => <Ch key={i} p={d.p} c="tot" s={(d.ten ? d.ten + (d.ten.length > 2 ? ' ' : '') : '') + diemChu(d.p)} dy={d.p[1] < 0 ? 17 : -9} />)}
    </Mat>
    <figcaption><span className="ve-cg">{'nhan' in o ? tach(o.nhan).map((t, i) => <span key={i} className={MAU[i % 6]}><i />{t}</span>) : ten.map((t, i) => <span key={i} className={MAU[i % 6]}><i />y = {mu(chu(t.replace(/^y=/, '')))}{mh[i].k}</span>)}{tt !== null && <span className="m2"><i />tiếp tuyến tại x = {dep(tt)}</span>}{tcx.map(x => <span key={x} className="tc"><i className="dut" />tiệm cận x = {dep(x)}</span>)}{tcy.map(y => <span key={y} className="tc"><i className="dut" />tiệm cận y = {chu(y)}</span>)}{o.truc !== undefined && <span className="tc"><i className="dut" />trục đối xứng x = {dep(so(o.truc))}</span>}</span>{o.ghi && <span>{o.ghi}</span>}</figcaption>
  </figure>;
}
const Giong = ({ p }: { p: P2 }) => { const t = useTy(); return <><line x1={t.X(p[0])} y1={t.Y(p[1])} x2={t.X(p[0])} y2={t.Y(0)} /><line x1={t.X(p[0])} y1={t.Y(p[1])} x2={t.X(0)} y2={t.Y(p[1])} /></>; };

/* ===== Bảng biến thiên ===== */
type O = { v: number; muc: 0 | 1 | 2 };
/** Tính bảng biến thiên của f trên [a, b]: mốc, dấu đạo hàm, giá trị, giới hạn ở đầu mút và hai bên điểm gián đoạn. */
export function tinhBbt(f: (x: number) => number, a: number, b: number, cuc: number[], ho: string) {
  const g = daoHam(f), A = Number.isFinite(a) ? a : -40, B = Number.isFinite(b) ? b : 40, e = (B - A) * 1e-6;
  const cat = [...new Set(cuc)].sort((p, q) => p - q), ms: number[] = [];
  const bien = [A, ...cat, B]; for (let i = 0; i + 1 < bien.length; i++) { const u = bien[i] + (i ? 1e-3 : e), v = bien[i + 1] - (i + 2 < bien.length ? 1e-3 : e); nghiem(g, u, v, 4000).forEach(x => { if (x - A > 1e-3 && B - x > 1e-3 && !cat.some(c => Math.abs(c - x) < 4e-3)) ms.push(Math.abs(x - Math.round(x * 60) / 60) < 2e-5 ? Math.round(x * 60) / 60 : x); }); }
  const xs = [a, ...[...cat, ...ms].sort((p, q) => p - q), b].filter((x, i, L) => !i || x - L[i - 1] > 1e-4 || !Number.isFinite(x));
  const dau = xs.slice(1).map((x, i) => { const l = Number.isFinite(xs[i]) ? xs[i] : Math.min(-45, (Number.isFinite(x) ? x : 0) - 45), r = Number.isFinite(x) ? x : Math.max(45, l + 45); return g((l + r) / 2) >= 0 ? '+' : '-'; });
  const gioi = (x: number, ben: -1 | 1): number => { // giới hạn một bên
    const y1 = Number.isFinite(x) ? f(x + ben * 1e-5) : f(-ben * 1e4), y2 = Number.isFinite(x) ? f(x + ben * 1e-7) : f(-ben * 1e6);
    if (Number.isFinite(x) ? Math.abs(y2) > 1e4 && Math.abs(y2) > 5 * Math.abs(y1) || (Math.abs(y2) > 9 && Math.abs(y2) - Math.abs(y1) > 1.5) : !Number.isFinite(y2) || Math.abs(y2) > 1e3 && Math.abs(y2) > 5 * Math.abs(y1) || Math.abs(y2) - Math.abs(y1) > 2) return y2 > 0 ? Infinity : -Infinity;
    const r = Math.round(y2 * 840) / 840; return Math.abs(r - y2) < 3e-3 ? r : y2; };
  const n = xs.length, L: (O | null)[] = [], Rr: (O | null)[] = [], kep: ('' | '0' | '||')[] = [];
  xs.forEach((x, i) => {
    const gian = cat.some(c => Math.abs(c - x) < 1e-9), mo = (i === 0 && ho.includes('(')) || (i === n - 1 && ho.includes(')')), tr = dau[i - 1], ph = dau[i];
    const vt = (side: -1 | 1) => gian || mo || !Number.isFinite(x) ? gioi(x, side) : f(x);
    kep.push(gian ? '||' : i === 0 || i === n - 1 ? '' : '0');
    const muc = (t?: string, p?: string): 0 | 1 | 2 => t && p ? (t === '+' && p === '-' ? 2 : t === '-' && p === '+' ? 0 : 1) : t ? (t === '+' ? 2 : 0) : (p === '+' ? 0 : 2);
    if (gian) { L.push(i ? { v: vt(-1), muc: muc(tr) } : null); Rr.push(i < n - 1 ? { v: vt(1), muc: muc(undefined, ph) } : null); }
    else { const c: O = { v: vt(i === 0 ? 1 : -1), muc: i === 0 ? muc(undefined, ph) : i === n - 1 ? muc(tr) : muc(tr, ph) }; L.push(c); Rr.push(c); }
  });
  return { xs, dau, L, R: Rr, kep };
}
function BangBt({ s }: { s: string }) {
  const { c, o } = phan(s), id = useId().replace(/:/g, ''), g = doc(c), f = (x: number) => g(x), m = /^([[(]?)\s*(\S+?)\s*[,; ]\s*(\S+?)\s*([\])]?)$/.exec(o.tren ?? '-inf,inf')!;
  const a = so(m[2]), b = so(m[3]), T = tinhBbt(f, a, b, tach(o.cuc ?? '', ' ').map(so), (m[1] || '') + (m[4] || '')), n = T.xs.length, tn = o.ten ?? 'y';
  const L = 52, cot = Math.max(84, Math.min(128, 330 / (n - 1))), W = L + 34 + cot * (n - 1) + 34, H = 186, X = (i: number) => L + 34 + cot * i, Ym = [170, 128, 88];
  return <figure className="ve ve-cuon"><svg className="ve-svg ve-bbt" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.12, minWidth: Math.min(W * 0.78, 620) }} role="img" aria-label={'Bảng biến thiên của ' + chu(c)}>
    <defs><marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5L0 10z" className="ve-mt" /></marker></defs>
    <rect x=".5" y=".5" width={W - 1} height={H - 1} className="ve-khung" /><path d={`M${L} 0V${H}M0 36H${W}M0 70H${W}`} className="ve-ke" />
    <text x={L / 2} y={24} className="ve-ten" textAnchor="middle">x</text><text x={L / 2} y={58} className="ve-ten" textAnchor="middle">{tn}′</text><text x={L / 2} y={132} className="ve-ten" textAnchor="middle">{tn}</text>
    {T.xs.map((x, i) => <text key={i} x={X(i)} y={24} textAnchor="middle">{phanSo(x)}</text>)}
    {T.dau.map((d, i) => <text key={i} x={(X(i) + X(i + 1)) / 2} y={59} textAnchor="middle" className={d === '+' ? 'duong' : 'amt'}>{d === '+' ? '+' : '−'}</text>)}
    {T.kep.map((k, i) => k === '0' ? <text key={i} x={X(i)} y={58} textAnchor="middle">0</text> : k === '||' ? <path key={i} d={`M${X(i) - 2} 36V${H}M${X(i) + 2} 36V${H}`} className="ve-ke" /> : null)}
    {T.dau.map((_, i) => { const u = T.R[i], v = T.L[i + 1]; if (!u || !v) return null; const k = Math.sign(Ym[v.muc] - Ym[u.muc]), du = T.kep[i] === '||' ? 40 : 21, dv = T.kep[i + 1] === '||' ? 42 : 23; return <line key={i} x1={X(i) + du} x2={X(i + 1) - dv} y1={Ym[u.muc] - 5 + k * 7} y2={Ym[v.muc] - 5 - k * 7} className="ve-mten" markerEnd={`url(#${id})`} />; })}
    {T.xs.map((_, i) => T.kep[i] === '||' ? <g key={i}>{T.L[i] && <text x={X(i) - 7} y={Ym[T.L[i]!.muc]} textAnchor="end">{phanSo(T.L[i]!.v)}</text>}{T.R[i] && <text x={X(i) + 7} y={Ym[T.R[i]!.muc]}>{phanSo(T.R[i]!.v)}</text>}</g> : <text key={i} x={X(i)} y={Ym[T.L[i]!.muc]} textAnchor="middle" className={T.kep[i] === '0' && T.L[i]!.muc !== 1 ? 'dam' : ''}>{phanSo(T.L[i]!.v)}</text>)}
  </svg><figcaption><span>Bảng biến thiên của {tn} = {chu(c)}{o.ghi ? '. ' + o.ghi : ''}</span></figcaption></figure>;
}

/* ===== Bảng xét dấu ===== */
function XetDau({ s }: { s: string }) {
  const { c, o } = phan(s), m = /^(.*?)\s*(<=|>=|<|>)\s*0$/.exec(c), bt = (m ? m[1] : c).trim(), yc = m?.[2], f = doc(bt), bien = /m/.test(bt) ? 'm' : 'x', ts = tach(o.tung ?? ''), ms = tach(o.mau ?? '');
  const R = 60, ng = new Set<number>(), them = (L: number[]) => L.forEach(x => { if (![...ng].some(t => Math.abs(t - x) < 1e-6)) ng.add(x); });
  const cuc = ms.flatMap(t => { const g = doc(t); return nghiem(x => g(x), -R, R, 6000); }); them(cuc); [...ts, ...ms].forEach(t => { const g = doc(t); them(nghiem(x => g(x), -R, R, 6000)); }); if (!ms.length) them(nghiem(x => f(x), -R, R, 6000));
  const xs = [...ng].sort((a, b) => a - b), giua = (i: number) => xs.length === 0 ? 0.3 : i === 0 ? xs[0] - 1 : i === xs.length ? xs[i - 1] + 1 : (xs[i - 1] + xs[i]) / 2;
  const hang = [...ts, ...ms, ...(ts.length + ms.length ? [bt] : [bt])], n = xs.length + 1, L = Math.max(70, Math.max(...hang.map(t => chu(t).length)) * 8 + 18), cot = Math.max(62, Math.min(96, 330 / n)), W = L + 20 + cot * n + 10, hh = 34, H = hh * (hang.length + 1), X = (i: number) => L + 16 + cot * i;
  const ok = (v: number) => yc === '<' || yc === '<=' ? v < 0 : v > 0;
  const tap: Kh[] = []; if (yc) { for (let i = 0; i < n; i++) if (ok(f(giua(i)))) { const a = i ? xs[i - 1] : -Infinity, b = i < xs.length ? xs[i] : Infinity, la = tap.at(-1), noi = la && la.b === a && yc.length === 2 && !cuc.some(q => Math.abs(q - a) < 1e-6); if (noi) { la!.b = b; la!.kb = yc.length === 2 && !cuc.some(q => Math.abs(q - b) < 1e-6) && Number.isFinite(b); } else tap.push({ a, b, ka: yc.length === 2 && Number.isFinite(a) && !cuc.some(q => Math.abs(q - a) < 1e-6), kb: yc.length === 2 && Number.isFinite(b) && !cuc.some(q => Math.abs(q - b) < 1e-6) }); } if (yc.length === 2) xs.forEach(x => { if (!cuc.some(q => Math.abs(q - x) < 1e-6) && Math.abs(f(x)) < 1e-6 && !tap.some(t => x >= t.a - 1e-6 && x <= t.b + 1e-6)) tap.push({ a: x, b: x, ka: true, kb: true }); }); tap.sort((p, q) => p.a - q.a); }
  return <figure className="ve ve-cuon"><svg className="ve-svg ve-bbt" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.12, minWidth: Math.min(W * 0.78, 620) }} role="img" aria-label={'Bảng xét dấu của ' + chu(bt)}>
    <rect x=".5" y=".5" width={W - 1} height={H - 1} className="ve-khung" />
    {yc && Array.from({ length: n }, (_, i) => ok(f(giua(i))) && <rect key={i} x={i ? X(i) : L} y={hh * hang.length} width={(i === n - 1 ? W - 1 : X(i + 1)) - (i ? X(i) : L)} height={hh - 1} className="ve-chon" />)}
    <path d={`M${L} 0V${H}` + hang.map((_, j) => `M0 ${hh * (j + 1)}H${W}`).join('')} className="ve-ke" />
    <text x={L / 2} y={22} className="ve-ten" textAnchor="middle">{bien}</text><text x={L + 6} y={22}>−∞</text>{xs.map((x, i) => <text key={i} x={X(i + 1)} y={22} textAnchor="middle">{phanSo(x)}</text>)}<text x={W - 6} y={22} textAnchor="end">+∞</text>
    {hang.map((t, j) => { const g = doc(t), y = hh * (j + 1) + 22, tong = j === hang.length - 1; return <g key={j} className={tong ? 'dam' : ''}><text x={L / 2} y={y} textAnchor="middle">{chu(t)}</text>{Array.from({ length: n }, (_, i) => { const v = g(giua(i)); return <text key={i} x={((i ? X(i) : L + 4) + (i === n - 1 ? W - 6 : X(i + 1))) / 2} y={y + 1} textAnchor="middle" className={v > 0 ? 'duong' : 'amt'}>{v > 0 ? '+' : '−'}</text>; })}{xs.map((x, i) => { const la = cuc.some(q => Math.abs(q - x) < 1e-6) && tong; return la ? <path key={i} d={`M${X(i + 1) - 2} ${hh * (j + 1)}v${hh}M${X(i + 1) + 2} ${hh * (j + 1)}v${hh}`} className="ve-ke" /> : Math.abs(g(x)) < 1e-6 ? <text key={i} x={X(i + 1)} y={y} textAnchor="middle">0</text> : <path key={i} d={`M${X(i + 1)} ${hh * (j + 1)}v${hh}`} className="ve-ke mo" />; })}</g>; })}
  </svg><figcaption><span>{yc ? <>{chu(c)} ở các khoảng tô xanh: <b>{bien} ∈ {tapChu(tap)}</b></> : <>Dấu của {chu(bt)}</>}{o.ghi ? '. ' + o.ghi : ''}</span></figcaption></figure>;
}
const mutChu = (v: number) => v === Infinity ? '+∞' : soTruc(v);
export const tapChu = (t: Kh[]) => !t.length ? '∅' : t.length === 1 && t[0].a === -Infinity && t[0].b === Infinity ? 'ℝ' : t.map(k => k.a === k.b ? `{${mutChu(k.a)}}` : `${k.ka ? '[' : '('}${mutChu(k.a)}; ${mutChu(k.b)}${k.kb ? ']' : ')'}`).join(' ∪ ');

/* ===== Trục số ===== */
function Truc({ s }: { s: string }) {
  const { c, o } = phan(s), hs = tach(c).map(t => { const i = t.indexOf('='); return { ten: i > 0 ? t.slice(0, i).trim() : '', k: docTap(t.slice(i + 1)) }; }), dm = tach(o.diem ?? '', ' ').map(so);
  const ms = [...new Set([...hs.flatMap(h => h.k.flatMap(k => [k.a, k.b])), ...dm].filter(Number.isFinite))].sort((a, b) => a - b), rong = (ms.at(-1)! - ms[0]) || 2, lo = ms.length ? ms[0] - rong * 0.4 : -3, hi = ms.length ? ms.at(-1)! + rong * 0.4 : 3;
  const tl = Math.max(0, ...hs.map(h => h.ten.length)) * 9.7 + 12, W = 440, hg = 30, H = hs.length * hg + 56, X = (x: number) => tl + 12 + (Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo) * (W - tl - 30), yt = hs.length * hg + 14;
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.12 }} role="img" aria-label="Trục số">
    {ms.map(m => <line key={m} x1={X(m)} x2={X(m)} y1={4} y2={yt} className="ve-giong1" />)}
    {hs.map((h, i) => { const y = i * hg + 18; return <g key={i} className={'ve-tr ' + MAU[i % 6]}><line x1={X(lo)} x2={X(hi)} y1={y} y2={y} className="nen" /><text x={2} y={y + 5} className="ve-ten">{chu(h.ten).replace(/ giao /g, ' ∩ ').replace(/ hop /g, ' ∪ ').replace(/ hieu /g, ' \\ ')}</text>{h.k.map((k, j) => <g key={j}>{k.a !== k.b && <line x1={X(k.a)} x2={X(k.b)} y1={y} y2={y} />}{Number.isFinite(k.a) && <circle cx={X(k.a)} cy={y} r={5} className={k.ka ? 'kin' : 'ho'} />}{Number.isFinite(k.b) && k.b !== k.a && <circle cx={X(k.b)} cy={y} r={5} className={k.kb ? 'kin' : 'ho'} />}</g>)}</g>; })}
    <g className="ve-truc"><line x1={tl} x2={W - 4} y1={yt} y2={yt} /><path d={`M${W - 2} ${yt}l-9 -4v8z`} className="ve-mt" />{ms.map((m, i) => <text key={m} x={X(m)} y={yt + (i % 2 && ms.some((t, j) => Math.abs(j - i) === 1 && Math.abs(X(t) - X(m)) < (soTruc(t).length + soTruc(m).length) * 3.9 + 5) ? 34 : 19)} textAnchor="middle">{soTruc(m)}</text>)}{dm.map(m => <circle key={m} cx={X(m)} cy={yt} r={4.5} className="ve-dd" />)}</g>
  </Svg><figcaption><span>{hs.map((h, i) => <span key={i} className={'tap ' + MAU[i % 6]}>{h.ten ? chu(h.ten).replace(/ giao /g, ' ∩ ').replace(/ hop /g, ' ∪ ').replace(/ hieu /g, ' \\ ') + ' = ' : ''}{tapChu(h.k)}</span>)}{o.ghi && <span>{o.ghi}</span>}</span></figcaption></figure>;
}

/* ===== Đường tròn lượng giác ===== */
function LuongGiac({ s }: { s: string }) {
  const { c, o } = phan(s), W = 320, R = 112, C = 160, g = tach(c).filter(t => t !== '-').map(t => /pi|[x]/.test(t) || t === '0' ? so(t) : so(t) * Math.PI / 180), doP = !/pi/.test(c), P = (a: number): P2 => [C + R * Math.cos(a), C - R * Math.sin(a)];
  const tr = /^(sin|cos)\s+(.+)$/.exec(o.ke ?? ''), v = tr ? so(tr[2]) : 0, gk = tr ? (tr[1] === 'sin' ? [Math.asin(v), Math.PI - Math.asin(v)] : [Math.acos(v), -Math.acos(v)]).slice(0, Math.abs(v) > 0.999999 ? 1 : 2) : [], bg = (x: number) => { const t = dep(x); return (/[/√]/.test(t) || Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? '= ' : '≈ ') + t; };
  const nh = (a: number) => doP && !tr ? toaDo(Math.round(a * 18000 / Math.PI) / 100) + '°' : dep(a);
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${W}`} style={{ maxWidth: 330 }} role="img" aria-label="Đường tròn lượng giác">
    <circle cx={C} cy={C} r={R} className="ve-tron" /><g className="ve-truc"><line x1={14} x2={W - 14} y1={C} y2={C} /><path d={`M${W - 8} ${C}l-9 -4v8z`} className="ve-mt" /><line y1={W - 14} y2={14} x1={C} x2={C} /><path d={`M${C} 8l-4 9h8z`} className="ve-mt" /><text x={W - 3} y={C - 9} textAnchor="end" className="ve-ten">cos</text><text x={C + 8} y={20} className="ve-ten">sin</text><text x={C - 6} y={C + 15} textAnchor="end">O</text><text x={C + R + 5} y={C + 15}>1</text><text x={C + 6} y={C - R - 5}>1</text></g>
    {tr && (tr[1] === 'sin' ? <><line x1={30} x2={W - 30} y1={C - R * v} y2={C - R * v} className="ve-l m2 dut" /></> : <><line y1={30} y2={W - 30} x1={C + R * v} x2={C + R * v} className="ve-l m2 dut" /></>)}
    {[...g, ...gk].map((a, i) => { const [x, y] = P(a), ph = Math.cos(a) >= -0.01; const r0 = 24 + i * 11, [u, w] = [C + r0 * Math.cos(a), C - r0 * Math.sin(a)], lon = Math.abs(a) % (2 * Math.PI) > Math.PI; return <g key={i} className={MAU[i % 6]}>{!tr && <path d={`M${C + r0} ${C}A${r0} ${r0} 0 ${lon ? 1 : 0} ${a >= 0 ? 0 : 1} ${u.toFixed(1)} ${w.toFixed(1)}`} className="ve-cung" />}<line x1={C} y1={C} x2={x} y2={y} className="ve-bk" />{!('gon' in o) && <g className="ve-giong"><line x1={x} y1={y} x2={x} y2={C} /><line x1={x} y1={y} x2={C} y2={y} /></g>}<circle cx={x} cy={y} r={5} className="ve-dd" /><text x={Math.min(W - 4, Math.max(4, x + (ph ? 9 : -9)))} y={Math.max(14, Math.min(W - 6, y + (Math.sin(a) >= 0 ? -7 : 17)))} textAnchor={ph ? (x > C + R * 0.72 ? 'end' : 'start') : (x < C - R * 0.72 ? 'start' : 'end')} className="ve-chu">{nh(a)}</text></g>; })}
  </Svg><figcaption>{tr && <span className="tap m2">Đường nét đứt: {tr[1]} x = {dep(v)}, cắt đường tròn tại {gk.length} điểm</span>}{[...g, ...gk].map((a, i) => <span key={i} className={'tap ' + MAU[i % 6]}>{nh(a)}: cos {bg(Math.cos(a))}, sin {bg(Math.sin(a))}{'tan' in o && Math.abs(Math.cos(a)) > 1e-9 ? `, tan ${bg(Math.tan(a))}` : ''}</span>)}{o.ghi && <span>{o.ghi}</span>}</figcaption></figure>;
}

/* ===== Hình học phẳng ===== */
function Phang({ s }: { s: string }) {
  const { c, o } = phan(s), W = 420, pt: Record<string, P2> = {}, ls = tach(c), moc: P2[] = [];
  const P = (t: string): P2 => { if (pt[t]) return pt[t]; const m = /^\((.+),(.+)\)$/.exec(t); if (m) return [so(m[1]), so(m[2])]; throw new Error('Chưa có điểm ' + t); };
  const cap = (t: string) => { const m = t.match(/[A-Z]['0-9]*/g); if (!m || m.join('') !== t) throw new Error('Không hiểu tên điểm ' + t); return m.map(P); };
  for (const l of ls) { const m = /^([A-Z]['0-9]*)\s*\(([^()]*(?:\([^()]*\)[^()]*)*),([^,]*)\)(!?)$/.exec(l); if (m) { pt[m[1]] = [so(m[2]), so(m[3])]; moc.push(pt[m[1]]); } const t = /^tron\s+(\S+)\s+(\S+)/.exec(l); if (t) { const q = P(t[1]), r = so(t[2]); moc.push([q[0] - r, q[1] - r], [q[0] + r, q[1] + r]); } const e = /^(elip|hyp)\s+(\S+)\s+(\S+)/.exec(l); if (e) { const a = so(e[2]), b = so(e[3]), k = e[1] === 'hyp' ? 2 : 1; moc.push([-a * k, -b * k], [a * k, b * k]); } const r = /^par\s+(\S+)/.exec(l); if (r) { const p = so(r[1]); moc.push([2 * p, 2 * p], [-p / 2, -2 * p]); } }
  const an = 'an' in o; if (!an) moc.push([0, 0]); if (!moc.length) moc.push([-3, -3], [3, 3]);
  let k: Hop & { H: number };
  if (an && !o.khung) { const x = moc.map(p => p[0]), y = moc.map(p => p[1]); let x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y); const e = Math.max(x1 - x0, y1 - y0) * 0.15; x0 -= e; x1 += e; y0 -= e; y1 += e; let H = W * (y1 - y0) / (x1 - x0); if (H > 300) { const d = (W * (y1 - y0) / 300 - (x1 - x0)) / 2; x0 -= d; x1 += d; H = 300; } k = { x0, x1, y0, y1, H }; } else k = khung(moc, W, o.khung);
  const g = [(k.x0 + k.x1) / 2, (k.y0 + k.y1) / 2], tam = Object.values(pt).length ? Object.values(pt).reduce((a, p) => [a[0] + p[0] / Object.values(pt).length, a[1] + p[1] / Object.values(pt).length], [0, 0]) : g;
  return <figure className="ve"><Mat h={k} W={W} H={k.H} tran={an} aria="Hình vẽ"><Ve2 ls={ls} pt={pt} P={P} cap={cap} tam={tam as P2} an={an} giau={new Set((o.giau ?? '').split(/\s+/))} /></Mat>{(o.ghi || ls.some(l => /^(duong|tron|elip|hyp|par|cong)/.test(l))) && <figcaption>{o.ghi && <span>{o.ghi}</span>}</figcaption>}</figure>;
}
function Ve2({ ls, pt, P, cap, tam, an, giau }: { ls: string[]; pt: Record<string, P2>; P: (t: string) => P2; cap: (t: string) => P2[]; tam: P2; an: boolean; giau: Set<string> }) {
  const t = useTy(), id = useId().replace(/:/g, ''), S = (p: P2): P2 => [t.X(p[0]), t.Y(p[1])]; let mau = 0;
  const nhan = (a: P2, b: P2, n: string, c: string) => { const [x1, y1] = S(a), [x2, y2] = S(b), d = Math.hypot(x2 - x1, y2 - y1) || 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, [gx, gy] = S(tam); let nx = -(y2 - y1) / d, ny = (x2 - x1) / d; if ((mx + nx * 9 - gx) ** 2 + (my + ny * 9 - gy) ** 2 < (mx - nx * 9 - gx) ** 2 + (my - ny * 9 - gy) ** 2) { nx = -nx; ny = -ny; } return <text x={mx + nx * 14} y={my + ny * 14 + 5} textAnchor="middle" className={'ve-chu ' + c}>{chu(n)}</text>; };
  const el: ReactNode[] = [];
  ls.forEach((l, i) => {
    let m: RegExpExecArray | null;
    if (/^[A-Z]['0-9]*\s*\(/.test(l)) return;
    if ((m = /^da\s+(\S+)/.exec(l))) el.unshift(<Da key={i} p={cap(m[1])} c="ve-to" />);
    else if ((m = /^(doan|dut|dam|manh)\s+(\S+)(?:\s+nhan\s+(.+))?$/.exec(l))) { const q = cap(m[2]); for (let j = 0; j + 1 < q.length; j++) { const [a, b] = [S(q[j]), S(q[j + 1])]; el.push(<line key={i + '-' + j} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className={'ve-doan ' + m[1]} />); } if (m[3]) el.push(<g key={i + 'n'}>{nhan(q[0], q[1], m[3], '')}</g>); }
    else if ((m = /^vt\s+(\S+)(?:\s+nhan\s+(.+))?$/.exec(l))) { const q = cap(m[1]), c = MAU[mau++ % 6], [a, b] = [S(q[0]), S(q[1])]; el.push(<g key={i} className={c}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="ve-vt" markerEnd={`url(#${id}${c})`} />{m[2] && nhan(q[0], q[1], m[2], c)}</g>); }
    else if ((m = /^duong\s+(\S+)(?:\s+(.+))?$/.exec(l))) { const [u, v] = m[1].split('='), A = doc(u), B = doc(v ?? '0'), d = (x: number, y: number) => A(x, y) - B(x, y), k0 = d(0, 0), a = d(1, 0) - k0, b = d(0, 1) - k0, c = MAU[mau++ % 6], p = choTen(a, b, -k0, t.h, t.W, t.H, Object.values(pt).map(S)); el.push(<g key={i}><Duong a={a} b={b} c={-k0} cl={c} />{p && <Chu p={p} s={m[2] ?? chu(m[1])} dx={6} dy={-6} c={c} />}</g>); }
    else if ((m = /^tron\s+(\S+)\s+(\S+)/.exec(l))) { const q = S(P(m[1])), r = so(m[2]); el.push(<ellipse key={i} cx={q[0]} cy={q[1]} rx={Math.abs(t.X(r) - t.X(0))} ry={Math.abs(t.Y(r) - t.Y(0))} className={'ve-c ' + MAU[mau++ % 6]} />); }
    else if ((m = /^elip\s+(\S+)\s+(\S+)/.exec(l))) { const q = S([0, 0]); el.push(<ellipse key={i} cx={q[0]} cy={q[1]} rx={t.X(so(m[1])) - t.X(0)} ry={t.Y(0) - t.Y(so(m[2]))} className={'ve-c ' + MAU[mau++ % 6]} />); }
    else if ((m = /^hyp\s+(\S+)\s+(\S+)/.exec(l))) { const a = so(m[1]), b = so(m[2]), c = MAU[mau++ % 6]; el.push(<g key={i}>{[1, -1].map(e => <path key={e} className={'ve-c ' + c} d={Array.from({ length: 81 }, (_, j) => { const u = (j - 40) / 40 * 2.2, [x, y] = S([e * a * Math.cosh(u), b * Math.sinh(u)]); return (j ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('')} />)}{!/ tran$/.test(l) && <><Duong a={b} b={-a} c={0} cl="tc" dut /><Duong a={b} b={a} c={0} cl="tc" dut /></>}</g>); }
    else if ((m = /^par\s+(\S+)/.exec(l))) { const p = so(m[1]), y1 = Math.max(Math.abs(t.h.y0), Math.abs(t.h.y1)); el.push(<path key={i} className={'ve-c ' + MAU[mau++ % 6]} d={Array.from({ length: 101 }, (_, j) => { const y = (j - 50) / 50 * y1, [u, v] = S([y * y / 2 / p, y]); return (j ? 'L' : 'M') + u.toFixed(1) + ' ' + v.toFixed(1); }).join('')} />, <Duong key={i + 'c'} a={1} b={0} c={-p / 2} cl="tc" dut />); }
    else if ((m = /^cong\s+(\S+)/.exec(l))) { const f = doc(m[1]); el.push(<Cong key={i} f={x => f(x)} cl={MAU[mau++ % 6]} />); }
    else if ((m = /^vuong\s+(\S+)/.exec(l))) { const [A, B, C] = cap(m[1]).map(S), u = (p: P2, q: P2): P2 => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d * 11, (q[1] - p[1]) / d * 11]; }, a = u(B, A), b = u(B, C); el.push(<path key={i} className="ve-vuong" d={`M${B[0] + a[0]} ${B[1] + a[1]}l${b[0]} ${b[1]}L${B[0] + b[0]} ${B[1] + b[1]}`} />); }
    else if ((m = /^goc\s+(\S+)(?:\s+(.+))?$/.exec(l))) { const [A, B, C] = cap(m[1]).map(S), a = Math.atan2(A[1] - B[1], A[0] - B[0]); let d = Math.atan2(C[1] - B[1], C[0] - B[0]) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const r = 25, q = a + d, g = a + d / 2; el.push(<g key={i} className="m4"><path className="ve-cung" d={`M${B[0] + r * Math.cos(a)} ${B[1] + r * Math.sin(a)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${B[0] + r * Math.cos(q)} ${B[1] + r * Math.sin(q)}`} />{m[2] && <text x={B[0] + 42 * Math.cos(g)} y={B[1] + 42 * Math.sin(g) + 5} textAnchor="middle" className="ve-chu m4">{m[2]}</text>}</g>); }
    else if ((m = /^chu\s+(\(.+?\))\s+(.+)$/.exec(l))) el.push(<Chu key={i} p={P(m[1])} s={m[2]} dx={0} dy={5} />);
    else throw new Error('Không hiểu: ' + l);
  });
  const [gx, gy] = S(tam);
  return <><defs>{MAU.map(c => <marker key={c} id={id + c} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" className={'ve-mt ' + c} /></marker>)}</defs>{el}
    {ls.map((l, i) => { const m = /^([A-Z]['0-9]*)\s*\(.*\)(!?)$/.exec(l); if (!m || giau.has(m[1])) return null; const p = pt[m[1]], [x, y] = S(p), d = Math.hypot(x - gx, y - gy) || 1, ten = m[1].replace(/'/g, '′').replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[+c]); return an ? <g key={i} className="ve-d"><circle cx={x} cy={y} r={3.2} /><text x={x + (x - gx) / d * 15} y={y + (y - gy) / d * 15 + 5} textAnchor="middle" className="ve-chu">{ten}</text></g> : <Ch key={i} p={p} c={m[2] ? 'tot' : ''} s={ten + diemChu(p)} dx={x < gx - 4 ? -8 : 8} dy={y > gy + 4 ? 17 : -8} />; })}</>;
}

/* ===== Hình không gian, chiếu song song ===== */
function KhongGian({ s }: { s: string }) {
  const { c, o } = phan(s), W = 380, p3: Record<string, [number, number, number]> = {}, ls = tach(c), Q: Record<string, P2> = {}, id = useId().replace(/:/g, '');
  for (const l of ls) { const m = /^([A-Z]['0-9]*)\s*\(([^,]+),([^,]+),([^,]+)\)$/.exec(l); if (m) { const q = [so(m[2]), so(m[3]), so(m[4])] as [number, number, number]; p3[m[1]] = q; Q[m[1]] = [q[1] - 0.52 * q[0], -q[2] + 0.42 * q[0]]; } }
  const v = Object.values(Q), x0 = Math.min(...v.map(p => p[0])), x1 = Math.max(...v.map(p => p[0])), y0 = Math.min(...v.map(p => p[1])), y1 = Math.max(...v.map(p => p[1])), k = Math.min((W - 76) / (x1 - x0 || 1), 250 / (y1 - y0 || 1)), H = (y1 - y0) * k + 64, dx = (W - (x1 - x0) * k) / 2, S = (p: P2): P2 => [dx + (p[0] - x0) * k, 32 + (p[1] - y0) * k];
  const cap = (t: string) => { const m = t.match(/[A-Z]['0-9]*/g); if (!m || m.join('') !== t) throw new Error('Không hiểu tên điểm ' + t); return m.map(n => { if (!Q[n]) throw new Error('Chưa có điểm ' + n); return S(Q[n]); }); }, gx = W / 2, gy = H / 2, truc = new Set(ls.map(l => /^vt O([XYZ])$/.exec(l)?.[1]).filter(Boolean)); let mau = 0;
  /* Cạnh khuất: có trong nét đứt mà không có trong nét liền; tô đậm thì vẫn vẽ đứt. */
  const canh = (k: string) => new Set(ls.flatMap(l => { const m = new RegExp(`^${k}\\s+(\\S+)`).exec(l), t = m?.[1].match(/[A-Z]['0-9]*/g) ?? []; return t.slice(1).flatMap((u, j) => [t[j] + u, u + t[j]]); })), lien = canh('doan'), khuat = new Set([...canh('dut')].filter(t => !lien.has(t))), giau = new Set((o.giau ?? '').split(/\s+/));
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.05 }} role="img" aria-label="Hình không gian">
    <defs>{MAU.map(c1 => <marker key={c1} id={id + c1} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" className={'ve-mt ' + c1} /></marker>)}</defs>
    {ls.filter(l => /^da\s/.test(l)).map((l, i) => <path key={i} className={'ve-to t' + i} d={cap(l.slice(3).trim()).map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('') + 'Z'} />)}
    {ls.map((l, i) => { let m: RegExpExecArray | null;
      if (/^da\s/.test(l) || /^[A-Z]['0-9]*\s*\(/.test(l)) return null;
      if ((m = /^(doan|dut|dam|mo)\s+(\S+)(?:\s+nhan\s+(.+))?$/.exec(l))) { const q = cap(m[2]), a = q[0], b = q[1], ten = m[2].match(/[A-Z]['0-9]*/g)!; if (m[1] === 'dut' && !m[3] && ten.length === 2 && ls.slice(0, i).some(u => { const w = /^dut\s+(\S+)/.exec(u)?.[1].match(/[A-Z]['0-9]*/g) ?? []; return w.some((t, z) => z > 0 && (w[z - 1] + t === ten[0] + ten[1] || t + w[z - 1] === ten[0] + ten[1])); })) return null; const kd = m[1] === 'dam' && ten.slice(1).some((t, j) => khuat.has(ten[j] + t)); return <g key={i}>{kd ? q.slice(1).map((p, j) => <path key={j} d={`M${q[j][0].toFixed(1)} ${q[j][1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`} className={'ve-doan dam' + (khuat.has(ten[j] + ten[j + 1]) ? ' khuat' : '')} />) : <path d={q.map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')} className={'ve-doan ' + m[1]} />}{m[3] && <text x={(a[0] + b[0]) / 2 + 9} y={(a[1] + b[1]) / 2 + 2} className="ve-chu m2">{chu(m[3])}</text>}</g>; }
      if ((m = /^vt\s+(\S+)(?:\s+nhan\s+(.+))?$/.exec(l))) { const [a, b] = cap(m[1]), c1 = MAU[mau++ % 6]; return <g key={i} className={c1}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="ve-vt" markerEnd={`url(#${id}${c1})`} />{m[2] && <text x={(a[0] + b[0]) / 2 + 8} y={(a[1] + b[1]) / 2 - 4} className={'ve-chu ' + c1}>{m[2]}</text>}</g>; }
      if ((m = /^vuong\s+(\S+)/.exec(l))) { const [A, B, C] = cap(m[1]), u = (p: P2, q: P2): P2 => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / d * 10, (q[1] - p[1]) / d * 10]; }, a = u(B, A), b = u(B, C); return <path key={i} className="ve-vuong" d={`M${B[0] + a[0]} ${B[1] + a[1]}l${b[0]} ${b[1]}L${B[0] + b[0]} ${B[1] + b[1]}`} />; }
      if ((m = /^goc\s+(\S+)(?:\s+(.+))?$/.exec(l))) { const [A, B, C] = cap(m[1]), a = Math.atan2(A[1] - B[1], A[0] - B[0]); let d = Math.atan2(C[1] - B[1], C[0] - B[0]) - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const r = 24, q = a + d, g = a + d / 2; return <g key={i} className="m4"><path className="ve-cung" d={`M${B[0] + r * Math.cos(a)} ${B[1] + r * Math.sin(a)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${B[0] + r * Math.cos(q)} ${B[1] + r * Math.sin(q)}`} />{m[2] && <text x={B[0] + 40 * Math.cos(g)} y={B[1] + 40 * Math.sin(g) + 5} textAnchor="middle" className="ve-chu m4">{m[2]}</text>}</g>; }
      throw new Error('Không hiểu: ' + l); })}
    {!('an' in o) && Object.entries(Q).map(([n, p]) => { if (giau.has(n)) return null; const [x, y] = S(p), d = Math.hypot(x - gx, y - gy) || 1, tren = y < gy - 30; return <g key={n} className="ve-d"><circle cx={x} cy={y} r={2.6} /><text x={x + (tren && Math.abs(x - gx) < 60 ? 0 : (x - gx) / d * 14)} y={y + (tren ? -8 : 17)} textAnchor="middle" className={'ve-chu' + (truc.has(n) ? ' ve-ten' : '')}>{truc.has(n) ? n.toLowerCase() : n.replace(/'/g, '′').replace(/\d/g, u => '₀₁₂₃₄₅₆₇₈₉'[+u])}</text></g>; })}
  </Svg>{o.ghi && <figcaption><span>{o.ghi}</span></figcaption>}</figure>;
}

/* ===== Số liệu: cột chấm, biểu đồ tần số ghép nhóm, biểu đồ hộp ===== */
const tp = (v: number) => (v < 0 ? '−' : '') + (Math.round(Math.abs(v) * 1e4) / 1e4).toString().replace('.', ',');
function SoLieu({ s }: { s: string }) {
  const { c, o } = phan(s), m = /^(cot|hist|hop)\s+(.+)$/.exec(c)!, W = 420, H = 190, moc = [['tb', 'trung bình', 'm2'], ['tv', 'trung vị', 'm4'], ['mot', 'mốt', 'm3'], ['q1', 'Q₁', 'm5'], ['q3', 'Q₃', 'm5']].filter(([k]) => k in o).map(([k, t, cl]) => ({ v: so(o[k]), t, cl }));
  const it = m[2].trim().split(/\s+/);
  if (m[1] === 'hop') { const v = it.map(so), lo = v[0], hi = v[4], e = (hi - lo) * 0.1 || 1, X = (x: number) => 24 + (x - lo + e) / (hi - lo + 2 * e) * (W - 48); return <figure className="ve"><Svg viewBox={`0 0 ${W} 112`} style={{ maxWidth: W * 1.1 }} role="img" aria-label="Biểu đồ hộp"><g className="ve-hop"><line x1={X(v[0])} x2={X(v[1])} y1={48} y2={48} /><line x1={X(v[3])} x2={X(v[4])} y1={48} y2={48} /><rect x={X(v[1])} y={28} width={X(v[3]) - X(v[1])} height={40} /><line x1={X(v[2])} x2={X(v[2])} y1={28} y2={68} className="tv" />{[0, 4].map(i => <line key={i} x1={X(v[i])} x2={X(v[i])} y1={38} y2={58} />)}</g>{v.map((x, i) => <g key={i}><text x={X(x)} y={18} textAnchor="middle" className="ve-chu">{['min', 'Q₁', 'Q₂', 'Q₃', 'max'][i]}</text><text x={X(x)} y={88} textAnchor="middle" className="ve-so">{tp(x)}</text></g>)}</Svg><figcaption><span>Khoảng biến thiên {tp(v[4] - v[0])}, khoảng tứ phân vị Q₃ − Q₁ = {tp(v[3] - v[1])}.{o.ghi ? ' ' + o.ghi : ''}</span></figcaption></figure>; }
  const d = it.map(t => { const [k, n] = t.split(':'), r = k.split('~'); return { a: so(r[0]), b: r[1] ? so(r[1]) : so(r[0]), n: so(n) }; }), h = m[1] === 'hist', lo = Math.min(...d.map(t => t.a), ...moc.map(t => t.v)), hi = Math.max(...d.map(t => t.b), ...moc.map(t => t.v)), e = h ? (hi - lo) * 0.06 : (hi - lo) * 0.09 || 1, ke = d.slice(1).map((t, i) => t.a - d[i].a), kn = Math.min(...ke), gay = !h && ke.some(k => k > kn * 7), moi = d.reduce<number[]>((a, _, i) => [...a, i ? a[i - 1] + (ke[i - 1] > kn * 7 ? 3 : ke[i - 1] / kn) : 0], []), vt = (x: number) => { const i = Math.max(0, Math.min(d.length - 2, d.findIndex(t => t.a >= x) - 1)); const r = (x - d[i].a) / ke[i]; return ke[i] > kn * 7 && r > 0 && r < 1 ? moi[i] + 0.8 + r * 1.4 : moi[i] + r * (moi[i + 1] - moi[i]); }, X = (x: number) => gay ? 20 + (vt(x) + 0.7) / (moi[moi.length - 1] + 1.4) * (W - 40) : 20 + (x - lo + e) / (hi - lo + 2 * e) * (W - 40), nm = Math.max(...d.map(t => t.n)), Y = (n: number) => 146 - n / nm * 106, kc = Math.min(...d.slice(1).map((t, i) => X(t.a) - X(d[i].a)), 99), bw = h ? 0 : Math.min(34, (W - 40) / (d.length * 1.6), kc * 0.8);
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.1 }} role="img" aria-label="Biểu đồ số liệu">
    {d.map((t, i) => <g key={i} className="ve-cot"><rect x={h ? X(t.a) + 1 : X(t.a) - bw / 2} y={Y(t.n)} width={h ? X(t.b) - X(t.a) - 2 : bw} height={146 - Y(t.n)} />{h ? (i === 0 ? [t.a, t.b] : [t.b]).map(v => <text key={v} x={X(v)} y={163} textAnchor="middle">{tp(v)}</text>) : <text x={X(t.a)} y={163} textAnchor="middle">{tp(t.a)}</text>}</g>)}
    <line x1={10} x2={W - 10} y1={146} y2={146} className="ve-ke" />{gay && ke.map((k, i) => k > kn * 7 && <path key={i} d={`M${(X(d[i].a) + X(d[i + 1].a)) / 2 - 7} 152l6 -12m4 12l6 -12`} fill="none" className="ve-gay" />)}{moc.map((t, i) => <line key={i} x1={X(t.v)} x2={X(t.v)} y1={20} y2={145} className={'ve-l dut ' + t.cl} />)}{d.map((t, i) => <text key={i} x={(X(t.a) + X(t.b)) / 2} y={Y(t.n) - 6} textAnchor="middle" className="ve-chu">{tp(t.n)}</text>)}
  </Svg><figcaption><span className="ve-cg">{moc.map((t, i) => <span key={i} className={t.cl}><i className="dut" />{t.t} {Math.abs(t.v * 1000 - Math.round(t.v * 1000)) < 1e-6 ? '= ' + tp(t.v) : '≈ ' + tp(Math.round(t.v * 100) / 100)}</span>)}</span>{o.ghi && <span>{o.ghi}</span>}</figcaption></figure>;
}

/* ===== Xác suất, tổ hợp ===== */
/** Tích hai phân số, rút gọn đúng; trả về undefined nếu không phải phân số. */
const tichPs = (a: string, b: string) => { const [p, q] = [a, b].map(t => /^(\d+)(?:\/(\d+))?$/.exec(t)); if (!p || !q || !(p[2] || q[2])) return undefined; let x = +p[1] * +q[1], y = +(p[2] ?? 1) * +(q[2] ?? 1), u = x, v = y; while (v) [u, v] = [v, u % v]; x /= u || 1; y /= u || 1; return y === 1 ? String(x) : x + '/' + y; };
function Cay({ s }: { s: string }) {
  const { c, o } = phan(s), t1 = tach(c).map(t => { const m = /^(\S+)\s+(\S+)(?:\s*\((.+)\))?$/.exec(t); if (!m) throw new Error('Không đọc được nhánh: ' + t); return { t: m[1], p: m[2], con: tach(m[3] ?? '', ',').map(u => u.split(/\s+/)) }; }), nh = tach(o.to ?? '', ' '), lui = Math.max(0, Math.max(...t1.map(t => t.t.length)) * 9.4 - 26), W = lui + Math.max(420, ...t1.flatMap(t => t.con.map(u => 276 + u[0].length * 9 + (t.p + u[1] + (tichPs(t.p, u[1]) ?? '0,00')).length * 7.6 + 46))), hg = 44, n = t1.reduce((a, t) => a + Math.max(1, t.con.length), 0), H = n * hg + 10; let y = 0;
  const Ten = ({ x, yy, t, c1 = '' }: { x: number; yy: number; t: string; c1?: string }) => { const b = t.endsWith("'"), u = t.replace(/'$/, '').replace(/_/g, ' '); return <text x={x} y={yy + 5} className={'ve-chu ' + c1}>{b ? <tspan style={{ textDecoration: 'overline' }}>{u}</tspan> : u}</text>; };
  const el = t1.flatMap((t, i) => { const k = Math.max(1, t.con.length), ym = (y + k / 2) * hg + 5, y0 = y; y += k; const sang = nh.some(z => z.split('.')[0] === t.t); return [<g key={i}><line x1={14} y1={H / 2} x2={120} y2={ym} className={'ve-nh' + (sang ? ' on' : '')} /><text x={64} y={(H / 2 + ym) / 2 - 7} textAnchor="middle" className="ve-so">{chu(t.p)}</text><Ten x={126} yy={ym} t={t.t} />{t.con.map((u, j) => { const yy = (y0 + j + 0.5) * hg + 5, on = nh.includes(t.t + '.' + u[0]), v = so(t.p) * so(u[1]); return <g key={j}><line x1={160 + lui} y1={ym} x2={262 + lui} y2={yy} className={'ve-nh' + (on ? ' on' : '')} /><text x={212 + lui} y={(ym + yy) / 2 - 6} textAnchor="middle" className="ve-so">{chu(u[1])}</text><Ten x={268 + lui} yy={yy} t={u[0]} /><text x={W - 4} y={yy + 5} textAnchor="end" className={'ve-so' + (on ? ' on' : '')}>{chu(t.p)} · {chu(u[1])} = {tichPs(t.p, u[1]) ?? (/\//.test(t.p + u[1]) ? dep(v) : (Math.round(v * 1e6) / 1e6).toString().replace('.', ','))}</text></g>; })}</g>]; });
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.1 }} role="img" aria-label="Sơ đồ cây">{el}<circle cx={14} cy={H / 2} r={4} className="ve-dd" /></Svg><figcaption><span>Nhân dọc theo nhánh{nh.length > 1 ? ', rồi cộng các nhánh tô đậm.' : '.'}{o.ghi ? ' ' + o.ghi : ''}</span></figcaption></figure>;
}
function Ven({ s }: { s: string }) {
  const { c, o } = phan(s), phay = (t: string) => t.replace(/(\d)\.(\d)/g, '$1,$2'), [a, g, b] = phay(c).split(/\s+/), W = 340, H = 190, ten = (o.ten ?? 'A, B').split(','), to = (o.to ?? '').split(/\s+/), id = useId().replace(/:/g, '');
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: 360 }} role="img" aria-label="Biểu đồ Ven"><defs><clipPath id={id}><circle cx={130} cy={100} r={66} /></clipPath></defs>
    <rect x="1" y="1" width={W - 2} height={H - 2} className={'ve-khung' + (to.includes('ngoai') ? ' to' : '')} />{<><circle cx={130} cy={100} r={66} className={'ve-vo' + (to.includes('a') ? ' to' : '')} /><circle cx={210} cy={100} r={66} className={'ve-vo' + (to.includes('b') ? ' to' : '')} /><circle cx={210} cy={100} r={66} clipPath={`url(#${id})`} className={'ve-vo g' + (to.includes('giao') ? ' to' : '')} /><circle cx={130} cy={100} r={66} className="ve-vien" /><circle cx={210} cy={100} r={66} className="ve-vien" /></>}
    <text x={100} y={26} textAnchor="middle" className="ve-chu m1">{ten[0].trim()}</text><text x={240} y={26} textAnchor="middle" className="ve-chu m2">{ten[1].trim()}</text>{[[98, a], [170, g], [242, b]].map(([x, t], i) => <text key={i} x={x} y={107} textAnchor="middle" className="ve-to-so">{t}</text>)}{o.ngoai && <text x={W - 16} y={H - 14} textAnchor="end" className="ve-to-so">{phay(o.ngoai)}</text>}
  </Svg>{o.ghi && <figcaption><span>{o.ghi}</span></figcaption>}</figure>;
}
/** Ba tập: bảy số theo thứ tự chỉ A, A và B, chỉ B, A và C, cả ba, B và C, chỉ C. */
function Ven3({ s }: { s: string }) {
  const { c, o } = phan(s), v = c.replace(/(\d)\.(\d)/g, '$1,$2').split(/\s+/), W = 340, H = 256, ten = (o.ten ?? 'A, B, C').split(','), T = [[126, 96], [214, 96], [170, 168]], P = [[92, 84], [170, 78], [248, 84], [124, 144], [170, 122], [216, 144], [170, 206]];
  return <figure className="ve"><Svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: 360 }} role="img" aria-label="Biểu đồ Ven ba tập"><rect x="1" y="1" width={W - 2} height={H - 2} className="ve-khung" />{T.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={66} className="ve-vo" />)}{T.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={66} className="ve-vien" />)}
    {[[88, 24, 'm1'], [252, 24, 'm2'], [250, 222, '']].map(([x, y, m], i) => <text key={i} x={x} y={y} textAnchor="middle" className={`ve-chu ${m}`}>{ten[i]?.trim()}</text>)}{P.map(([x, y], i) => <text key={i} x={x} y={y + 5} textAnchor="middle" className="ve-to-so">{v[i]}</text>)}{o.ngoai && <text x={22} y={H - 14} className="ve-to-so">{o.ngoai}</text>}
  </Svg>{o.ghi && <figcaption><span>{o.ghi}</span></figcaption>}</figure>;
}
/** Ô trống cần điền: mỗi ô ghi số cách chọn và tên việc. */
function OChon({ s }: { s: string }) {
  const { c, o } = phan(s), v = c.split(/\s+/), t = tach(o.viec ?? ''), tich = v.every(x => /^\d+$/.test(x)) ? v.reduce((a, x) => a * +x, 1) : null;
  return <figure className="ve ve-o"><div>{v.map((x, i) => <span key={i}>{i > 0 && <em>×</em>}<span className="o"><b>{x}</b><small>{t[i]}</small></span></span>)}{tich !== null && <span><em>=</em><b className="kq">{tich.toLocaleString('vi-VN')}</b></span>}</div>{o.ghi && <figcaption><span>{o.ghi}</span></figcaption>}</figure>;
}
function Luoi({ s }: { s: string }) {
  const { c, o } = phan(s), [n, k] = (o.co ?? '6 6').split(/\s+/).map(Number), dich = (t: string) => doc(t.replace(/\bi\b/g, 'x').replace(/\bj\b/g, 'y')), m = /^(.+?)(>=|<=|>|<|=)(.+)$/.exec(c)!, A = dich(m[1]), B = dich(m[3]);
  const ok = (i: number, j: number) => { const u = A(i, j), v = B(i, j); return m[2] === '=' ? Math.abs(u - v) < 1e-9 : m[2] === '>=' ? u >= v : m[2] === '<=' ? u <= v : m[2] === '>' ? u > v : u < v; }; const cap = 'cap' in o; let d = 0; const r = Array.from({ length: n }, (_, i) => Array.from({ length: k }, (_, j) => { const t = (!cap || j > i) && ok(i + 1, j + 1); if (t) d++; return t; }));
  return <figure className="ve ve-luoi1"><table><tbody><tr><th /> {Array.from({ length: k }, (_, j) => <th key={j}>{j + 1}</th>)}</tr>{r.map((h, i) => <tr key={i}><th>{i + 1}</th>{h.map((t, j) => cap && j <= i ? <td key={j} /> : <td key={j} className={t ? 'on' : ''}>{i + 1};{j + 1}</td>)}</tr>)}</tbody></table><figcaption><span>{cap ? `Có ${d} cặp thuận lợi trong ${n * (n - 1) / 2} cặp.` : `Có ${d} ô thuận lợi trong ${n * k} ô.`}{o.ghi ? ' ' + o.ghi : ''}</span></figcaption></figure>;
}
function Day({ s }: { s: string }) {
  const { c, o } = phan(s), W = 420, m = /^(.+)\s+(\d+)\s+(\d+)$/.exec(c)!, tr = m[1].trim(), vs: P2[] = []; if (tr.startsWith('[')) tr.slice(1, -1).split(/[;,]/).forEach((v, i) => vs.push([i + +m[2], so(v)])); else { const f = doc(tr); for (let i = +m[2]; i <= +m[3]; i++) vs.push([i, f(i)]); }
  const k = khung([...vs, ...(o.gh ? [[0, so(o.gh)] as P2] : [])], W, o.khung, false);
  return <figure className="ve"><Mat h={k} W={W} H={k.H} tx="n" ty="uₙ" aria="Các số hạng của dãy">{o.gh && <Duong a={0} b={1} c={so(o.gh)} cl="tc" dut />}{'noi' in o && vs.slice(1).map((p, i) => <Noi key={i} a={vs[i]} b={p} />)}{vs.map((p, i) => <Ch key={i} p={p} c="tot" />)}</Mat><div className="ve-b"><table><tbody><tr><th>n</th>{vs.map(p => <td key={p[0]}>{p[0]}</td>)}</tr><tr><th>uₙ</th>{vs.map(p => <td key={p[0]}>{dep(p[1]).includes('√') || +(/\/(\d+)$/.exec(dep(p[1]))?.[1] ?? 0) > 12 ? (Math.round(p[1] * 1000) / 1000).toString().replace('.', ',').replace('-', '−') : dep(p[1])}</td>)}</tr></tbody></table></div>{o.ghi && <figcaption><span>{o.ghi}</span></figcaption>}</figure>;
}
const Noi = ({ a, b }: { a: P2; b: P2 }) => { const t = useTy(); return <line className="ve-doan dut" x1={t.X(a[0])} y1={t.Y(a[1])} x2={t.X(b[0])} y2={t.Y(b[1])} />; };
/** Viết số mũ ^(2/3) thành chỉ số trên, v_max thành chỉ số dưới. */
export const mu = (t: string): ReactNode => t.split(/(\^\([^()]*\)|_[A-Za-zÀ-ỹ0-9]+)/).map((u, i) => !(i % 2) ? u : u[0] === '^' ? <sup key={i}>{u.slice(2, -1)}</sup> : <sub key={i}>{u.slice(1)}</sub>);
function Bang({ s }: { s: string }) {
  const { c, o } = phan(s), r = c.split(/;(?![^()]*\))/).map(t => t.trim()).filter(Boolean).map(h => h.split('&').map(t => t.trim()));
  return <figure className="ve"><div className="ve-b"><table><tbody>{r.map((h, i) => <tr key={i}>{h.map((t, j) => { const d = t.endsWith('!'), x = chu(t.replace(/!$/, '')); return i === 0 || j === 0 ? <th key={j}>{mu(x)}</th> : <td key={j} className={d ? 'd' : ''}>{mu(x)}</td>; })}</tr>)}</tbody></table></div>{o.ghi && <figcaption><span>{mu(o.ghi)}</span></figcaption>}</figure>;
}

const KIEU: Record<string, (p: { s: string }) => ReactNode> = { mien: Mien, dt: DoThi, bbt: BangBt, dau: XetDau, truc: Truc, lg: LuongGiac, mp: Phang, kg: KhongGian, sl: SoLieu, cay: Cay, ven: p => phan(p.s).c.trim().split(/\s+/).length === 7 ? <Ven3 {...p} /> : <Ven {...p} />, o: OChon, luoi: Luoi, day: Day, bang: Bang };
/** Kiểu hình thêm từ bên ngoài (Physics Lab dùng cho hình lực, mạch điện, sóng). */
export const THEM: Record<string, (p: { s: string }) => ReactNode> = {};
export { tach, phan };
/** Một dòng mô tả: từ đầu là kiểu hình, phần sau là nội dung. */
export function Ve({ s }: { s: string }) {
  const i = s.indexOf(' '), K = KIEU[s.slice(0, i)] ?? THEM[s.slice(0, i)];
  if (!K) throw new Error('Kiểu hình không có: ' + s);
  return <K s={s.slice(i + 1)} />;
}
