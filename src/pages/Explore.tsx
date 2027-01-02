/** Khám phá: trang báo về Toán quanh ta. Tin chính đổi mỗi ngày, chuyên mục, bài viết có ảnh thật và hình vẽ, bài báo liên quan, ô tìm kiếm. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BAI, DAU, MUC, baiKp, type BaiKp, type Muc } from '../data/kham-pha';
import { ANH, TIN, type TinBao } from '../data/kham-pha-anh';
import { GRADES, READY, titleOf } from '../data/curriculum';
import { LAB_LIST } from '../data/labs';
import { APPS } from './Life';
import { Rich } from '../ui/Quiz';
import { MV } from '../ui/M';
import { Ve } from '../ve/Ve';
import { CACH } from '../ve/tinh';
import '../styles/kham-pha.css';

const duong = (id: string, lon?: boolean) => `./kham-pha/${id}${lon ? '' : '-nho'}.webp`;
const link = (b: BaiKp) => '#/kham-pha/' + b.id;
const tenMuc = (m: Muc) => MUC.find(t => t[0] === m)![1];
const ngay = (d: string) => d.split('-').reverse().join('/');
const THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const moi = { target: '_blank', rel: 'noopener' } as const;

/* ===== Mảnh dùng chung ===== */
function Hinh({ id, lon, uu, alt = '' }: { id: string; lon?: boolean; uu?: boolean; alt?: string }) {
  const a = ANH[id];
  return <img src={duong(id, lon)} srcSet={`${duong(id)} 640w, ${duong(id, true)} ${a.w}w`} sizes={lon ? '(max-width:980px) 100vw, 780px' : '(max-width:640px) 100vw, 380px'} width={a.w} height={a.h} alt={alt} loading={uu ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: a.o, background: `url(${duong(id)}) center/cover` }} />;
}
const Khung = (p: { id: string; lon?: boolean; uu?: boolean }) => <span className="kp-k"><Hinh {...p} /></span>;
/** Ba cỡ tin: lớn (ảnh trên, chữ dưới), vừa, và dòng (ảnh nhỏ bên trái). */
function Tin({ b, co = 'vua', muc, uu }: { b: BaiKp; co?: 'lon' | 'vua' | 'dong'; muc?: boolean; uu?: boolean }) {
  return <a className={'kp-tin kp-' + co} href={link(b)}><Khung id={b.id} lon={co === 'lon'} uu={uu} />
    <span className="kp-c">{muc && <span className="kp-m">{tenMuc(b.cat)}</span>}<b className="kp-t">{b.q}</b>{co !== 'dong' && <span className="kp-s">{b.teaser}</span>}</span></a>;
}
function DocBao() {
  const ds = Object.entries(TIN).map(([id, L]) => ({ ...L[0], x: baiKp(id)! })).filter(t => t.d).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6);
  return <section className="kp-bao" aria-labelledby="kp-bao-h">
    <div className="kp-bao-d"><h2 id="kp-bao-h">Đọc báo cùng Toán</h2><p>Chuyện trên báo và phép tính đứng sau. Bấm tên bài báo để đọc ở trang của tòa soạn.</p></div>
    <ul>{ds.map(t => <li key={t.u}><span className="kp-b">{t.b}<time dateTime={t.d}>{ngay(t.d)}</time></span><a className="kp-bt" href={t.u} {...moi}>{t.t}</a><a className="kp-bl" href={link(t.x)}><Khung id={t.x.id} /><span>{t.x.q}</span></a></li>)}</ul>
  </section>;
}
function ChuyenMuc({ m, ten, ds, tong, dao, onMuc }: { m: Muc; ten: string; ds: BaiKp[]; tong: number; dao: boolean; onMuc: (m: Muc) => void }) {
  const [a, ...r] = ds;
  return <section className={'kp-cm' + (dao ? ' dao' : '')}>
    <div className="kp-cm-h"><h2>{ten}</h2>{tong > ds.length && <button type="button" onClick={() => onMuc(m)} aria-label={'Xem hết chuyên mục ' + ten}>Xem hết {tong} bài</button>}</div>
    {ds.length === 3 ? <div className="kp-3">{ds.map(b => <Tin key={b.id} b={b} />)}</div>
      : ds.length < 3 ? <div className="kp-2">{ds.map(b => <Tin key={b.id} b={b} co="lon" />)}</div>
      : <div className="kp-g"><Tin b={a} co="lon" /><div className="kp-ds">{r.slice(0, 4).map(b => <Tin key={b.id} b={b} co="dong" />)}</div></div>}
  </section>;
}
const NguonAnh = ({ ds }: { ds: BaiKp[] }) => <details className="kp-ng"><summary>Nguồn ảnh trên trang này</summary>
  <p>Ảnh do các tác giả và cơ quan dưới đây công bố cho dùng lại. Ảnh được cắt và nén để vừa trang.</p>
  <ul>{ds.map(b => { const a = ANH[b.id]; return <li key={b.id}>{b.q} <a href={a.u} {...moi}>{a.t}</a>, <a href={a.gu} target="_blank" rel="license noopener">{a.g}</a></li>; })}</ul></details>;

/** Số đo đời thường đọc bằng số thập phân. Hai thẻ kẹp đặt kiểu viết số trước và trả lại sau khi vẽ xong hình ở giữa. */
const Kep = ({ v }: { v: boolean }) => { CACH.thapPhan = v; return null; };
const HinhVe = ({ s }: { s: string }) => <><Kep v /><Ve s={s} /><Kep v={false} /></>;

/* ===== Trang đầu ===== */
function TrangTin({ nhom, onNhom, cuoi }: { nhom: Muc | ''; onNhom: (m: Muc) => void; cuoi: ReactNode }) {
  if (nhom) {
    const ds = BAI.filter(b => b.cat === nhom), [a, ...r] = ds;
    return <><section className="kp-lead"><div className="kp-g"><Tin b={a} co="lon" uu /><div className="kp-ds">{r.slice(0, 4).map(b => <Tin key={b.id} b={b} co="dong" uu />)}</div></div></section>
      {r.length > 4 && <div className="kp-3 kp-them">{r.slice(4).map(b => <Tin key={b.id} b={b} />)}</div>}<NguonAnh ds={ds} /></>;
  }
  const hom = Math.floor((Date.now() + 7 * 36e5) / 864e5), chinh = baiKp(DAU[hom % DAU.length])!, phu: BaiKp[] = [];
  for (let i = 1; phu.length < 4 && i < DAU.length; i++) { const b = baiKp(DAU[(hom + i) % DAU.length])!; if (phu.filter(q => q.cat === b.cat).length < 2) phu.push(b); }
  const da = new Set([chinh, ...phu].map(b => b.id));
  return <>
    <section className="kp-lead" aria-label="Tin chính hôm nay"><div className="kp-g"><Tin b={chinh} co="lon" muc uu /><div className="kp-ds">{phu.map(b => <Tin key={b.id} b={b} co="dong" muc uu />)}</div></div></section>
    <DocBao />
    {MUC.map(([m, ten], i) => { const het = BAI.filter(b => b.cat === m), con = het.filter(b => !da.has(b.id)); return <ChuyenMuc key={m} m={m} ten={ten} tong={het.length} ds={(con.length < 3 ? het : con).slice(0, 5)} dao={i % 2 === 1} onMuc={onNhom} />; })}
    {cuoi}<NguonAnh ds={BAI} /></>;
}

/* ===== Bài viết ===== */
function BaiViet({ b }: { b: BaiKp }) {
  const a = ANH[b.id], tin: TinBao[] = TIN[b.id] ?? [], bai = b.ls.filter(id => READY[id]);
  const cung = [...BAI.filter(q => q.cat === b.cat && q !== b), ...BAI.filter(q => q.cat !== b.cat && q.ls.some(x => b.ls.includes(x)))].slice(0, 3);
  useEffect(() => { document.title = b.q + ' · Math Lab'; }, [b.id]);
  return <div className="wrap pg kp">
    <article className="kp-bai">
      <nav className="crumbs" aria-label="Vị trí"><a href="#/kham-pha">Khám phá</a><i>/</i><a href={'#/kham-pha?nhom=' + b.cat}>{tenMuc(b.cat)}</a></nav>
      <h1>{b.q}</h1><p className="kp-sapo">{b.teaser}</p>
      <div className="kp-than">
        <div className="kp-chu">
          <figure className="tin-anh"><Hinh id={b.id} lon uu alt={a.c} /><figcaption>{a.c} <span>Ảnh: <a href={a.u} {...moi}>{a.t}</a>, <a href={a.gu} target="_blank" rel="license noopener">{a.g}</a></span></figcaption></figure>
          <p><Rich s={b.why[0]} /></p>
          <div className={'kp-ve' + (b.v.length > 1 ? ' hai' : '')}>{b.v.map(v => <HinhVe key={v} s={v} />)}</div>
          {b.why.slice(1).map((t, i) => <p key={i}><Rich s={t} /></p>)}
          <p className="kp-so"><b>{b.so[0]}</b><span>{b.so[1]}</span></p>
          <section><h2>Kiến thức Toán</h2><p>{b.key}</p><div className="kp-ct"><MV t={b.ct} d /></div></section>
        </div>
        <aside className="kp-ben">
          {b.go && <a className="kp-go" href={b.go[0]}><b>{b.go[1]}</b><span>Mở ứng dụng, kéo thanh trượt và xem kết quả.</span></a>}
          {bai.length > 0 && <div className="kp-hoc"><h2>Học kĩ trong bài</h2><ul>{bai.map(id => <li key={id}><a href={'#/bai/' + id}>Bài {id.split('-')[1]} lớp {id.split('-')[0]}. {titleOf(id)}</a></li>)}</ul></div>}
          {tin.length > 0 && <section className="kp-doc"><h2>Đọc thêm trên báo</h2><ul>{tin.map(t => <li key={t.u}><a href={t.u} {...moi}>{t.t}</a><span>{t.b}{t.d && ', ' + ngay(t.d)}</span></li>)}</ul></section>}
        </aside>
      </div>
    </article>
    {cung.length > 0 && <section className="kp-cm"><div className="kp-cm-h"><h2>Đọc tiếp</h2></div><div className="kp-3">{cung.map(q => <Tin key={q.id} b={q} />)}</div></section>}
  </div>;
}

/* ===== Tìm kiếm ===== */
type Muc1 = { kind: string; t: string; d: string; h: string; anh?: string };
function index(): Muc1[] {
  const out: Muc1[] = [];
  for (const b of BAI) out.push({ kind: 'Khám phá, ' + tenMuc(b.cat).toLowerCase(), t: b.q, d: b.teaser, h: link(b), anh: b.id });
  for (const g of [10, 11, 12]) for (const c of GRADES[g].chaps) for (const [n, t] of c.ls) { const id = `${g}-${n}`; if (READY[id]) out.push({ kind: `Bài học lớp ${g}`, t: `Bài ${n}. ${t}`, d: `Chương ${c.n}. ${c.t}`, h: READY[id] }); }
  for (const l of LAB_LIST) out.push({ kind: 'Phòng thực hành', t: l.t, d: `${l.d} (${titleOf(l.id)}, lớp ${l.id.split('-')[0]})`, h: `#/bai/${l.id}?phan=thao-tac&lab=1` });
  for (const a of APPS) out.push({ kind: 'Toán đời sống', t: a.t, d: a.d, h: a.h });
  return out;
}
function KetQua({ q }: { q: string }) {
  const all = useMemo(index, []), words = fold(q).split(/\s+/).filter(w => w.length > 1);
  const hits = all.map(x => { const T = fold(x.t), D = fold(x.d); return { x, sc: words.reduce((s, w) => s + (T.includes(w) ? 3 : D.includes(w) ? 1 : 0), 0), du: words.every(w => T.includes(w) || D.includes(w)) }; }).filter(r => r.sc > 0).sort((a, b) => Number(b.du) - Number(a.du) || b.sc - a.sc).slice(0, 24);
  return <section className="kp-cm"><div className="kp-cm-h"><h2>Kết quả cho “{q.trim()}”</h2></div>
    {hits.length ? <ul className="kp-kq">{hits.map(({ x }) => <li key={x.h + x.t}><a href={x.h}><span className="kp-m">{x.kind}</span><b className="kp-t">{x.t}</b><span className="kp-s">{x.d.length > 150 ? x.d.slice(0, 147) + '…' : x.d}</span></a></li>)}</ul>
      : <p className="muted">Chưa thấy nội dung khớp. Thử từ khác, ví dụ tên chương hoặc một khái niệm ngắn hơn.</p>}</section>;
}

/* ===== Trang ===== */
export default function Explore({ id }: { id?: string }) {
  const b = baiKp(id ?? new URLSearchParams(location.hash.split('?')[1] ?? '').get('hoi') ?? '');
  return b ? <BaiViet key={b.id} b={b} /> : <TrangDau />;
}
function TrangDau() {
  const qs = new URLSearchParams(location.hash.split('?')[1] ?? '');
  const [q, setQ] = useState(qs.get('q') ?? ''), [nhom, setNhom] = useState<Muc | ''>(MUC.some(m => m[0] === qs.get('nhom')) ? qs.get('nhom') as Muc : '');
  const thanh = useRef<HTMLDivElement>(null), tim = fold(q).split(/\s+/).some(w => w.length > 1), d = new Date();
  useEffect(() => { document.title = 'Khám phá · Math Lab'; }, []);
  useEffect(() => { const t = q.trim(); history.replaceState(null, '', '#/kham-pha' + (t ? '?q=' + encodeURIComponent(t) : nhom ? '?nhom=' + nhom : '')); }, [q, nhom]);
  useEffect(() => { const t = thanh.current, n = t?.querySelector<HTMLElement>('[aria-pressed=true]'); if (t && n) t.scrollTo({ left: n.offsetLeft - 24 }); }, [nhom]);
  const chon = (m: Muc | '') => { setQ(''); setNhom(m); scrollTo(0, 0); };
  return <div className="wrap pg kp">
    <header className="kp-dau">
      <div className="kp-ten"><div><h1>Khám phá</h1><p>Toán đứng sau những chuyện em gặp mỗi ngày</p></div><time className="kp-ngay">{THU[d.getDay()]}, {d.getDate()}/{d.getMonth() + 1}/{d.getFullYear()}</time></div>
      <div className="search"><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm bài học, phòng thực hành, chuyện quanh ta" aria-label="Tìm bài học, phòng thực hành, chuyện quanh ta" /></div>
      <div className="kp-muc" ref={thanh} role="group" aria-label="Chuyên mục">{([['', 'Trang đầu'], ...MUC] as [Muc | '', string][]).map(([m, t]) => { const on = !tim && nhom === m; return <button key={m} type="button" className={on ? 'on' : ''} aria-pressed={on} onClick={() => chon(m)}>{t}</button>; })}</div>
    </header>
    {tim ? <KetQua q={q} /> : <TrangTin nhom={nhom} onNhom={chon} cuoi={
      <section className="kp-cm"><div className="kp-cm-h"><h2>Tự tay thử</h2></div><p className="kp-gt">Mỗi ứng dụng bắt đầu từ một câu hỏi thật, cho em đổi số liệu để thấy kết quả thay đổi, rồi giải chi tiết.</p>
        <ul className="kp-ud">{APPS.map(a => <li key={a.t}><a href={a.h}><b className="kp-t">{a.t}</b><span className="kp-s">{a.d}</span></a></li>)}</ul></section>} />}
  </div>;
}
