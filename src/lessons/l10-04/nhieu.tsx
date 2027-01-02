/** Luyện miền nghiệm nhiều đường thẳng: máy vẽ hệ mới mỗi lần, em bấm vào miền, chọn hệ, tìm giá trị lớn nhất nhỏ nhất, đếm điểm nguyên, tính diện tích. Làm sai thì máy tính lại và chỉ ra sai ở đâu. */
import { useState, type ReactNode } from 'react';
import { Ve, Mat, Da, Duong, Ch, Chu, choTen, khung, MAU } from '../../ve/Ve';
import { biChan, chu, dep, diemChu, dienTich, dinh, docBpt, mien, thay, thoa, type Bpt, type P2 } from '../../ve/tinh';
import { rnd, pickOne } from '../../ui/kit';
import { parse } from '../../ui/Ask';

/** Các hệ có đỉnh nguyên; mỗi lần dùng được lật hoặc đổi chỗ x, y để hình luôn khác. */
const HE: string[][] = [
  ['x+2y<=8', '2x+y<=10', 'x>=0', 'y>=0'], ['x+y<=6', 'x-y<=2', 'x>=0', 'y>=0'], ['3x+2y<=12', 'y<=3', 'x>=0', 'y>=0'], ['x+3y<=9', 'x+y<=5', 'x>=0', 'y>=0'],
  ['x-y<=2', 'x-y>=-2', 'x+y<=6', 'x>=0', 'y>=0'], ['x+y>=1', 'x+y<=5', 'x-y<=3', 'x-y>=-3'], ['x-2y<=2', '2x-y>=-2', 'x+y<=5'], ['x+y>=3', 'x-y<=1', 'y<=4'],
  ['x+y>=2', 'x-y<=2', 'x+2y<=8', 'x>=0'], ['x-y<=3', 'x-y>=-1', 'x>=0', 'x<=4'], ['2x+y>=2', 'x+2y<=7', 'x-y<=1'], ['x+y<=5', 'x-y>=-3', 'x<=3', 'y>=1'],
];
const HE2: string[][] = [['x-y<=1', 'x+y<=5'], ['2x+y>=2', 'x-y<=2'], ['x+2y<=6', 'x-y>=-1'], ['y<=3', 'x+y>=2'], ['x+y>=1', 'x+y<=4'], ['x-2y<=2', 'x>=-1'], ['3x-2y<=6', 'x+y<=3', 'y>=-1'], ['x-y<=2', 'x+y>=0', 'y<=3']];
const soN = (k: number, t: string, dau: boolean) => k === 0 ? '' : (k < 0 ? '-' : dau ? '' : '+') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + t;
const viet = (a: number, b: number, s: string, c: number) => (soN(a, 'x', true) + soN(b, 'y', a === 0)) + s + c;
const nguoc = (s: Bpt['s']): Bpt['s'] => ({ '<': '>', '<=': '>=', '>': '<', '>=': '<=' } as const)[s];
function lat(he: string[], kieu: number): Bpt[] {
  return he.flatMap(docBpt).map(q => {
    let { a, b, c, s } = q; if (kieu & 1) [a, b] = [b, a]; if (kieu & 2) a = -a;
    if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; s = nguoc(s); }
    return docBpt(viet(a, b, s, c + 0))[0];
  });
}
const taoHe = (ds: string[][], kieu = rnd(0, 3)) => lat(pickOne(ds), kieu);
const moTa = (qs: Bpt[]) => qs.map(q => q.goc).join('; ');
const Sd = '₁₂₃₄₅₆₇₈';

/** Hình có các bờ, chưa tô miền; phần em bấm được tô xanh hoặc đỏ. */
function Bam({ qs, o, dung, bam }: { qs: Bpt[]; o: P2 | null; dung: boolean; bam: (x: number, y: number) => void }) {
  const W = 440, ds = dinh(qs), moc: P2[] = [...ds]; qs.forEach(q => { if (q.a && Math.abs(q.c / q.a) < 10) moc.push([q.c / q.a, 0]); if (q.b && Math.abs(q.c / q.b) < 10) moc.push([0, q.c / q.b]); });
  const k = khung(moc, W), rg = { x0: k.x0 - 1, x1: k.x1 + 1, y0: k.y0 - 1, y1: k.y1 + 1 }, ten: P2[] = [];
  const o1 = o && mien(qs.map(q => ({ ...q, s: q.a * o[0] + q.b * o[1] < q.c ? '<=' : '>=' } as Bpt)), rg);
  return <Mat h={k} W={W} H={k.H} aria="Bấm vào miền nghiệm của hệ" bam={bam}>
    {o1 && <Da p={o1} c={'nd-o ' + (dung ? 'dung' : 'sai')} />}
    {qs.map((q, i) => <Duong key={i} a={q.a} b={q.b} c={q.c} cl={MAU[i % 6]} dut={q.s.length === 1} />)}
    {qs.map((q, i) => { const p = choTen(q.a, q.b, q.c, k, W, k.H, ten); if (!p) return null; ten.push([(p[0] - k.x0) / (k.x1 - k.x0) * W, (k.y1 - p[1]) / (k.y1 - k.y0) * k.H]); return <Chu key={i} p={p} s={'d' + Sd[i]} dx={6} dy={-5} c={MAU[i % 6]} />; })}
    {o && <Ch p={o} c={dung ? 'dung' : 'sai'} />}
  </Mat>;
}
const He = ({ qs, sai = [] }: { qs: Bpt[]; sai?: number[] }) => <ul className="nd-he">{qs.map((q, i) => <li key={i} className={MAU[i % 6] + (sai.includes(i) ? ' hong' : '')}><i className={q.s.length === 1 ? 'dut' : ''} />d{Sd[i]}: <b>{chu(q.goc)}</b></li>)}</ul>;

/* ===== Dạng 1: bấm vào miền nghiệm ===== */
export function BamMien({ hai }: { hai?: boolean }) {
  const moi = () => taoHe(hai ? HE2 : HE).map(q => Math.random() < 0.2 ? docBpt(viet(q.a, q.b, q.s[0], q.c))[0] : q);
  const [qs, setQs] = useState(moi), [o, setO] = useState<P2 | null>(null), [n, setN] = useState({ d: 0, t: 0 }), [hien, setHien] = useState(false);
  const sai = o ? qs.map((q, i) => thoa(q, ...o) ? -1 : i).filter(i => i >= 0) : [], dung = !!o && !sai.length;
  const bam = (x: number, y: number) => { if (dung || hien) return; const p: P2 = [Math.round(x * 10) / 10, Math.round(y * 10) / 10]; if (qs.some(q => Math.abs(q.a * p[0] + q.b * p[1] - q.c) < 0.12)) return; if (!o) setN({ d: n.d + (qs.every(q => thoa(q, ...p)) ? 1 : 0), t: n.t + 1 }); setO(p); };
  return (
    <div className="card nhd">
      <p className="nd-d"><b>Bấm vào phần mặt phẳng là miền nghiệm của hệ.</b></p>
      <div className="nd-2"><div className="ve"><Bam qs={qs} o={o} dung={dung} bam={bam} /></div>
        <div><He qs={qs} sai={sai} />
          <div aria-live="polite">
            {dung && <p className="fb ok">Đúng. Điểm {diemChu(o!)} trong miền này thỏa mãn cả {qs.length} bất phương trình.</p>}
            {o && !dung && <div className="lg-sai"><b>Sai ở đâu</b><p>Em bấm vào miền chứa điểm {diemChu(o)}. Thay vào thì:</p><ul>{sai.map(i => <li key={i}><span className={'nd-t ' + MAU[i % 6]}>d{Sd[i]}</span> {thay(qs[i], ...o)} là sai, em đang ở nhầm phía của đường này.</li>)}</ul><p>{sai.length === 1 ? 'Bước qua đường đó là tới miền đúng.' : 'Sửa lần lượt từng đường, rồi bấm lại.'}</p></div>}
          </div>
          <div className="adv-btns"><button type="button" className={'tg' + (dung ? ' on' : '')} onClick={() => { setQs(moi()); setO(null); setHien(false); }}>Hệ khác</button>{!hien && o && <button type="button" className="tg" onClick={() => setHien(true)}>Xem hình lời giải</button>}<span className="muted small">Đúng ngay lần đầu: {n.d}/{n.t}</span></div>
        </div></div>
      {hien && <Ve s={`mien ${moTa(qs)}${o && !dung ? ` | diem (${o[0]},${o[1]})` : ''}`} />}
      {hien && <p className="muted">Cách nghĩ: với mỗi đường, thay một điểm dễ tính (thường là O) để biết giữ phía nào, gạch bỏ phía kia. Phần còn lại sau khi gạch hết là miền nghiệm.</p>}
    </div>
  );
}

/* ===== Dạng 2: nhìn hình chọn hệ ===== */
type Pa = { qs: Bpt[]; ly: ReactNode };
function taoChon() {
  const qs = taoHe(HE), ds = dinh(qs), tam: P2 = [ds.reduce((s, p) => s + p[0], 0) / ds.length, ds.reduce((s, p) => s + p[1], 0) / ds.length], g: P2 = [Math.round(tam[0] * 10) / 10, Math.round(tam[1] * 10) / 10];
  const ung: Pa[] = [], them = (k: Bpt[], ly: ReactNode) => { if (!ung.some(u => moTa(u.qs) === moTa(k)) && moTa(k) !== moTa(qs)) ung.push({ qs: k, ly }); };
  const xien = qs.map((q, i) => i).filter(i => qs[i].a && qs[i].b), doi = (i: number, s: string) => qs.map((q, j) => j === i ? docBpt(s)[0] : q);
  for (const i of [...xien, ...qs.map((_, j) => j).filter(j => !xien.includes(j))].slice(0, 2)) { const q = qs[i], m = docBpt(viet(q.a, q.b, nguoc(q.s), q.c))[0]; them(doi(i, m.goc), <>Ngược phía ở {chu(q.goc.replace(/<=|>=/, '='))}. Lấy điểm {diemChu(g)} trong miền trắng thay vào: {thay(m, ...g)}, sai.</>); }
  const x = xien.find(i => Math.abs(qs[i].a) !== Math.abs(qs[i].b));
  if (x !== undefined) { const q = qs[x], m = docBpt(viet(q.b < 0 ? -q.b : q.b, q.b < 0 ? -q.a : q.a, q.b < 0 ? nguoc(q.s) : q.s, q.b < 0 ? -q.c : q.c))[0], p = [q.c / q.a, 0] as P2; them(doi(x, m.goc), <>Đổi nhầm hệ số của x và y. Bờ trong hình cắt Ox tại {diemChu(p)}, thay vào {chu(m.goc.split(/<=|>=/)[0])} được {dep(m.a * p[0])}, khác {dep(m.c)}.</>); }
  for (const i of xien) { if (ung.length >= 3) break; const q = qs[i], m = docBpt(viet(q.a, -q.b, q.s, q.c))[0], t = Math.abs(q.c) > 1e-9 ? [0, q.c / q.b] as P2 : [q.b, -q.a] as P2; them(doi(i, m.goc), <>Sai dấu trước y. Bờ trong hình đi qua {diemChu(t)}, thay vào {chu(m.goc.split(/<=|>=/)[0])} được {dep(m.a * t[0] + m.b * t[1])}, khác {dep(m.c)}.</>); }
  for (let i = 0; ung.length < 3 && i < qs.length; i++) { const q = qs[i], m = docBpt(viet(q.a, q.b, nguoc(q.s), q.c))[0]; them(doi(i, m.goc), <>Ngược phía ở {chu(q.goc.replace(/<=|>=/, '='))}: {thay(m, ...g)}, sai.</>); }
  const pa = [{ qs, ly: null as ReactNode }, ...ung.slice(0, 3)]; for (let i = pa.length - 1; i > 0; i--) { const j = rnd(0, i); [pa[i], pa[j]] = [pa[j], pa[i]]; }
  return { qs, pa, d: pa.findIndex(p => p.qs === qs), g };
}
export function ChonHe() {
  const [c, setC] = useState(taoChon), [k, setK] = useState<number | null>(null), [n, setN] = useState({ d: 0, t: 0 });
  return (
    <div className="card nhd">
      <p className="nd-d"><b>Phần trắng (kể cả biên) là miền nghiệm của hệ nào?</b></p>
      <div className="nd-2"><div><Ve s={`mien ${moTa(c.qs)} | de`} /></div>
        <div><div className="nd-pa">{c.pa.map((p, i) => <button key={i} type="button" disabled={k !== null} className={(k === i ? 'sel ' : '') + (k !== null && i === c.d ? 'right' : '')} onClick={() => { setK(i); setN({ d: n.d + (i === c.d ? 1 : 0), t: n.t + 1 }); }}><b>{'ABCD'[i]}.</b><span>{p.qs.map((q, j) => <span key={j}>{chu(q.goc)}</span>)}</span></button>)}</div>
          <div className="adv-btns"><button type="button" className={'tg' + (k !== null ? ' on' : '')} onClick={() => { setC(taoChon()); setK(null); }}>Hình khác</button><span className="muted small">Đúng {n.d}/{n.t}</span></div></div></div>
      {k !== null && k !== c.d && <div className="lg-sai"><b>Sai ở đâu</b><p>{c.pa[k].ly}</p><p>Hình của hệ em chọn:</p><Ve s={`mien ${moTa(c.pa[k].qs)} | ngan`} /></div>}
      {k === c.d && <p className="fb ok">Đúng. Điểm {diemChu(c.g)} trong miền thỏa mãn cả hệ.</p>}
      {k !== null && <Ve s={`mien ${moTa(c.qs)} | diem (${c.g[0]},${c.g[1]})`} />}
    </div>
  );
}

/* ===== Dạng 3, 4, 5: tính trên miền nghiệm ===== */
type Loai = 'F' | 'dem' | 'dt';
function taoTinh(l: Loai) {
  for (;;) {
    const qs = taoHe(l === 'F' ? HE : HE.slice(0, 11)), ds = dinh(qs); if (!biChan(qs)) continue;
    if (l === 'F') { const a = rnd(-3, 4) || 2, b = rnd(-2, 4) || 3, max = Math.random() < 0.6, gt = ds.map(p => a * p[0] + b * p[1]), v = max ? Math.max(...gt) : Math.min(...gt); if (gt.filter(t => t === v).length > 1) continue; return { l, qs, ds, a, b, max, v }; }
    if (l === 'dt') return { l, qs, ds, a: 0, b: 0, max: true, v: dienTich(ds) };
    let d = 0; for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) if (qs.every(q => thoa(q, x, y))) d++; if (d > 32) continue; return { l, qs, ds, a: 0, b: 0, max: true, v: d };
  }
}
/** Đoán chỗ sai từ con số em nhập: trùng giá trị ở đỉnh khác, lấy giao điểm ngoài miền, quên chia đôi, quên điểm trên biên... */
function chan(c: ReturnType<typeof taoTinh>, x: number): ReactNode {
  const F = (p: P2) => c.a * p[0] + c.b * p[1], g = (u: number, v: number) => Math.abs(u - v) < 0.02;
  if (c.l === 'F') {
    const ds = c.ds.map(F), nguocLai = c.max ? Math.min(...ds) : Math.max(...ds);
    if (g(x, nguocLai)) return <>{dep(x)} là giá trị {c.max ? 'nhỏ' : 'lớn'} nhất. Đề hỏi giá trị {c.max ? 'lớn' : 'nhỏ'} nhất.</>;
    const i = ds.findIndex(v => g(v, x)); if (i >= 0) return <>{dep(x)} là giá trị của F tại đỉnh {diemChu(c.ds[i])}. Còn một đỉnh khác cho giá trị {c.max ? 'lớn' : 'nhỏ'} hơn.</>;
    for (let i = 0; i < c.qs.length; i++) for (let j = i + 1; j < c.qs.length; j++) { const A = c.qs[i], B = c.qs[j], D = A.a * B.b - A.b * B.a; if (!D) continue; const p: P2 = [(A.c * B.b - A.b * B.c) / D + 0, (A.a * B.c - A.c * B.a) / D + 0]; if (g(F(p), x)) { const h = c.qs.find(q => !thoa(q, ...p)); if (h) return <>{dep(x)} là giá trị tại {diemChu(p)}, giao của hai bờ {chu(A.goc.replace(/<=|>=/, '='))} và {chu(B.goc.replace(/<=|>=/, '='))}. Nhưng điểm này không thuộc miền nghiệm vì {thay(h, ...p)} là sai.</>; } }
    return <>Không đỉnh nào cho F = {dep(x)}. Em kiểm lại tọa độ đỉnh trước, rồi mới tính F. Chú ý dấu khi tọa độ âm.</>;
  }
  if (c.l === 'dt') {
    if (g(x, c.v * 2)) return <>Gấp đôi diện tích đúng: em quên nhân 1/2 khi tính diện tích tam giác.</>;
    const xs = c.ds.map(p => p[0]), ys = c.ds.map(p => p[1]); if (g(x, (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)))) return <>Đó là diện tích hình chữ nhật bao quanh miền nghiệm. Phải trừ các góc bị cắt.</>;
    for (let i = 0; i < c.ds.length; i++) if (c.ds.length > 3 && g(x, dienTich(c.ds.filter((_, j) => j !== i)))) return <>Em bỏ sót đỉnh {diemChu(c.ds[i])} nên hình bị hụt mất một tam giác.</>;
    return <>Em vẽ lại các đỉnh {c.ds.map(diemChu).join(', ')}, chia hình thành các tam giác có đáy nằm ngang hoặc thẳng đứng rồi tính lại.</>;
  }
  let t = 0; for (let u = -12; u <= 12; u++) for (let v = -12; v <= 12; v++) if (c.qs.every(q => { const w = q.a * u + q.b * v - q.c; return q.s[0] === '<' ? w < -1e-9 : w > 1e-9; })) t++;
  if (g(x, t)) return <>{dep(x)} là số điểm nằm hẳn bên trong. Hệ có dấu bằng nên các điểm trên biên cũng được tính.</>;
  if (g(x, c.ds.length)) return <>Em mới đếm các đỉnh. Còn các điểm trên cạnh và bên trong.</>;
  if (g(x, dienTich(c.ds))) return <>Đó là diện tích của miền, không phải số điểm nguyên.</>;
  return <>{x < c.v ? `Còn thiếu ${dep(c.v - x)} điểm.` : `Thừa ${dep(x - c.v)} điểm.`} Em đếm lại theo từng hàng ngang: cho y chạy từ thấp lên cao, với mỗi y xem x chạy từ đâu đến đâu.</>;
}
export function TinhMien({ l }: { l: Loai }) {
  const [c, setC] = useState(() => taoTinh(l)), [v, setV] = useState(''), [st, setSt] = useState<'' | 'ok' | 'no' | 'xem'>(''), [n, setN] = useState({ d: 0, t: 0 }), [lan, setLan] = useState(false), [goi, setGoi] = useState(false);
  const x = parse(v), Fx = viet(c.a, c.b, '', 0).slice(0, -1);
  const kiem = () => { if (x === null) return; const d = Math.abs(x - c.v) < 0.011; setSt(d ? 'ok' : 'no'); if (!lan) { setN({ d: n.d + (d ? 1 : 0), t: n.t + 1 }); setLan(true); } };
  return (
    <div className={'card nhd ' + (st === 'ok' ? 'ok' : st === 'no' ? 'no' : '')}>
      <p className="nd-d"><b>{l === 'F' ? `Tìm giá trị ${c.max ? 'lớn' : 'nhỏ'} nhất của F = ${chu(Fx)} trên miền nghiệm của hệ` : l === 'dt' ? 'Tính diện tích miền nghiệm của hệ' : 'Miền nghiệm của hệ có bao nhiêu điểm có tọa độ nguyên?'}</b></p>
      <ul className="nd-he tron">{c.qs.map((q, i) => <li key={i}><b>{chu(q.goc)}</b></li>)}</ul>
      {goi && st !== 'ok' && st !== 'xem' && <Ve s={`mien ${moTa(c.qs)} | de`} />}
      <div className="ask-row"><input inputMode="text" value={v} placeholder="Đáp số" aria-label="Đáp số" disabled={st === 'ok' || st === 'xem'} onChange={e => { setV(e.target.value); if (st === 'no') setSt(''); }} onKeyDown={e => e.key === 'Enter' && kiem()} />
        <button type="button" className="tg on" disabled={x === null || st === 'ok' || st === 'xem'} onClick={kiem}>Kiểm tra</button>
        {st !== 'ok' && st !== 'xem' && <button type="button" className="tg" onClick={() => setSt('xem')}>Xem lời giải</button>}
        {!goi && st !== 'ok' && st !== 'xem' && <button type="button" className="tg" onClick={() => setGoi(true)}>Gợi ý: xem hình</button>}
        <button type="button" className="tg" onClick={() => { setC(taoTinh(l)); setV(''); setSt(''); setLan(false); setGoi(false); }}>Câu khác</button><span className="muted small">Đúng ngay lần đầu: {n.d}/{n.t}</span></div>
      {st === 'ok' && <p className="fb ok">Chính xác!</p>}
      {st === 'no' && x !== null && <div className="lg-sai"><b>Sai ở đâu</b><p>{chan(c, x)}</p></div>}
      {(st === 'ok' || st === 'xem') && <><p><b>Lời giải.</b> Các đỉnh: {c.ds.map(diemChu).join(', ')}. {l === 'F' ? `F đạt giá trị ${c.max ? 'lớn' : 'nhỏ'} nhất tại một đỉnh, so bảng dưới đây được ${dep(c.v)}.` : l === 'dt' ? `Chia thành tam giác rồi cộng lại, diện tích bằng ${dep(c.v)}.` : `Đếm theo từng hàng ngang, kể cả các điểm trên biên: ${dep(c.v)} điểm.`}</p><Ve s={`mien ${moTa(c.qs)}${l === 'F' ? ` | F=${Fx} ${c.max ? 'max' : 'min'}` : l === 'dt' ? ' | dientich' : ' | nguyen'}`} /></>}
    </div>
  );
}

const DANG: [string, () => ReactNode][] = [['Bấm vào miền nghiệm', () => <BamMien />], ['Nhìn hình chọn hệ', () => <ChonHe />], ['Giá trị lớn nhất, nhỏ nhất', () => <TinhMien l="F" />], ['Diện tích', () => <TinhMien l="dt" />], ['Đếm điểm nguyên', () => <TinhMien l="dem" />]];
export function NhieuDuong() {
  const [d, setD] = useState(0);
  return <div><div className="filters" role="group" aria-label="Chọn dạng">{DANG.map(([t], i) => <button key={t} type="button" aria-pressed={d === i} onClick={() => setD(i)}>{t}</button>)}</div><div key={d}>{DANG[d][1]()}</div></div>;
}
