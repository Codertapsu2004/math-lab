/** Ngân hàng câu hỏi: gom mọi câu của một bài (kiểm tra 15 phút, đề luyện sau bài, bài toán ứng dụng)
 *  rồi lọc theo mức độ và dạng câu, giống Physics Lab. Làm câu nào chấm câu đó, câu sai tự vào Sổ tay. */
import { useEffect, useState } from 'react';
import { useAuth } from '../store/auth';
import { lessonsOf, baiSo } from '../store/plan';
import { EXAMS } from '../exams';
import { APPLY } from '../data/apply';
import { type Q, type Lv } from '../ui/Quiz';
import { Cau, DANG, LVN, type Item } from '../ui/CauHoi';
import { qkey } from '../ui/Sync';
import { THEM } from '../data/them';
import { GoChon } from './Progress';
import { useGiai } from '../giai';
import '../styles/goc-hoc.css';

const QUIZ = import.meta.glob<{ RAW: Q[] }>('../lessons/l*/quiz.tsx');
const quizOf = (id: string) => { const [g, n] = id.split('-'); return QUIZ[`../lessons/l${g}-${n.padStart(2, '0')}/quiz.tsx`]; };

async function load(id: string): Promise<Item[]> {
  const out: Item[] = [], seen = new Set<string>();
  const add = (it: Item) => { if (!seen.has(it.k)) { seen.add(it.k); out.push(it); } };
  const qz = quizOf(id);
  if (qz) (await qz()).RAW.forEach(q => add({ k: 'm:' + id + ':' + qkey(q.q), from: 'Kiểm tra 15 phút', lv: q.lv ? [q.lv] : [], t: 'mc', q }));
  const th = THEM[id];
  if (th) (await th.load()).forEach(q => add({ k: 'm:them-' + id + ':' + qkey(q.q + (q.ve ?? '')), from: th.ten, lv: q.lv ? [q.lv] : [], t: 'mc', q }));
  const ex = EXAMS.find(x => x.id === 'bai-' + id);
  if (ex) {
    const e = await ex.load();
    e.p1.forEach(q => add({ k: 'm:de:' + qkey(q.q), from: 'Đề luyện sau bài', lv: q.lv ? [q.lv] : [], t: 'mc', q }));
    e.p2.forEach(q => add({ k: 'm:de:' + qkey(q.q + q.it[0][0]), from: 'Đề luyện sau bài', lv: [...new Set(q.lv ?? [])], t: 'tf', q }));
    e.p3.forEach(q => add({ k: 'm:de:' + qkey(q.q), from: 'Đề luyện sau bài', lv: q.lv ? [q.lv] : [], t: 'sa', q }));
  }
  const ap = APPLY[id];
  if (ap) add({ k: 'm:' + id + ':ung-dung', from: 'Bài toán ứng dụng', lv: [], t: 'tf', q: { q: ap.stem, it: ap.items.map(([s, v]) => [s, v] as [string, boolean]), sol: ap.items.map(([, v, w], j) => `${'abcd'[j]}) ${v ? 'Đúng' : 'Sai'}. ${w}`).join(' ') } });
  return out;
}

export default function Bank({ g: g0, id: id0 }: { g: number; id: string }) {
  const pg = useAuth(s => s.profile?.grade);
  const g = g0 || (id0 ? +id0.split('-')[0] : 0) || pg || 10;
  const ds = lessonsOf(g);
  const [tim, setTim] = useState('');
  const id = ds.some(b => b.id === id0) ? id0 : ds[0]?.id;
  const [lv, setLv] = useState<'all' | Lv>('all');
  const [dang, setDang] = useState<'all' | Item['t']>('all');
  const [items, setItems] = useState<Item[] | null>(null);
  const [n, setN] = useState(10);
  useEffect(() => { document.title = 'Ngân hàng câu hỏi · Math Lab'; }, []);
  useEffect(() => { setItems(null); setN(10); if (id) void load(id).then(setItems).catch(() => setItems([])); }, [id]);
  const b = ds.find(x => x.id === id), kho = useGiai(id, 'bai-' + id, 'them-' + id);
  const loc = (items ?? []).filter(it => (lv === 'all' || it.lv.includes(lv)) && (dang === 'all' || it.t === dang));
  const goiY = ds.filter(x => !tim.trim() || baiSo(x).toLowerCase().includes(tim.trim().toLowerCase()));
  const chon = (v: string) => { location.hash = `#/ngan-hang?lop=${g}&bai=${v}`; };
  return (
    <div className="wrap pg gh">
      <div className="gh-top">
        <div><span className="kicker">Ngân hàng câu hỏi</span><h1>Luyện theo bài, mức độ và dạng câu</h1>
          <p className="lead">Mỗi bài gom câu từ bài kiểm tra 15 phút, đề luyện sau bài và bài toán ứng dụng. Làm câu nào kiểm tra câu đó, xem lời giải ngay.</p></div>
        <GoChon g={g} tab="ngan-hang" />
      </div>
      <div className="gh-bank">
        <div className="gh-filters">
          <label>Tìm bài<input value={tim} placeholder="Ví dụ: vectơ" onChange={e => { setTim(e.target.value); const f = ds.filter(x => baiSo(x).toLowerCase().includes(e.target.value.trim().toLowerCase())); if (f[0] && e.target.value.trim()) chon(f[0].id); }} /></label>
          <label>Bài học<select value={id} onChange={e => chon(e.target.value)}>{goiY.map(x => <option key={x.id} value={x.id}>{baiSo(x)}</option>)}{!goiY.some(x => x.id === id) && b && <option value={b.id}>{baiSo(b)}</option>}</select></label>
          <label>Mức độ<select value={lv} onChange={e => { setLv(e.target.value as 'all' | Lv); setN(10); }}><option value="all">Mọi mức độ</option>{(Object.keys(LVN) as Lv[]).map(l => <option key={l} value={l}>{LVN[l]}</option>)}</select></label>
          <label>Dạng câu<select value={dang} onChange={e => { setDang(e.target.value as 'all' | Item['t']); setN(10); }}><option value="all">Mọi dạng</option>{(Object.keys(DANG) as Item['t'][]).map(t => <option key={t} value={t}>{DANG[t]}</option>)}</select></label>
        </div>
        {b && <div className="gh-line"><div><span className="gh-eyebrow">{b.chap}</span><h2>{baiSo(b)}</h2></div><a href={'#/bai/' + b.id + '?phan=cong-thuc'}>Xem lại công thức và chứng minh</a></div>}
        {!items ? <p className="muted">Đang tải câu hỏi…</p>
          : !loc.length ? <p>Bài này chưa có câu nào khớp bộ lọc. Thử chọn mức độ hoặc dạng câu khác.</p>
          : <>
            <p className="muted small">{loc.length} câu khớp bộ lọc{items.length !== loc.length ? `, trong ${items.length} câu của bài` : ''}.</p>
            <ol className="qz" key={id + lv + dang}>{loc.slice(0, n).map((it, i) => <Cau key={it.k} it={it} n={i + 1} id={id!} kho={kho} title={b ? baiSo(b) + ' · Toán ' + g : ''} />)}</ol>
            {n < loc.length && <button type="button" className="btn bk-more" onClick={() => setN(n + 10)}>Xem thêm 10 câu</button>}
          </>}
      </div>
    </div>
  );
}
