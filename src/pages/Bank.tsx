/** Ngân hàng câu hỏi: gom mọi câu của một bài (kiểm tra 15 phút, đề luyện sau bài, bài toán ứng dụng)
 *  rồi lọc theo mức độ và dạng câu, giống Physics Lab. Làm câu nào chấm câu đó, câu sai tự vào Sổ tay. */
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../store/auth';
import { mid } from '../store/api';
import { lessonsOf, baiSo } from '../store/plan';
import { EXAMS } from '../exams';
import { APPLY } from '../data/apply';
import { Rich, Stem, type Q, type Lv } from '../ui/Quiz';
import { Opt, type TF, type SA } from '../ui/Exam';
import { parse } from '../ui/Ask';
import { qkey, recordAll, SaveLine } from '../ui/Sync';
import type { AnswerIn, SaveState } from '../store/outbox';
import { GoChon } from './Progress';
import '../styles/goc-hoc.css';

const QUIZ = import.meta.glob<{ RAW: Q[] }>('../lessons/l*/quiz.tsx');
const quizOf = (id: string) => { const [g, n] = id.split('-'); return QUIZ[`../lessons/l${g}-${n.padStart(2, '0')}/quiz.tsx`]; };

type Item = { k: string; from: string; lv: Lv[] } & ({ t: 'mc'; q: Q } | { t: 'tf'; q: TF } | { t: 'sa'; q: SA });
const LVN: Record<Lv, string> = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };
const DANG = { mc: 'Nhiều phương án', tf: 'Đúng sai', sa: 'Trả lời ngắn' } as const;
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

async function load(id: string): Promise<Item[]> {
  const out: Item[] = [], seen = new Set<string>();
  const add = (it: Item) => { if (!seen.has(it.k)) { seen.add(it.k); out.push(it); } };
  const qz = quizOf(id);
  if (qz) (await qz()).RAW.forEach(q => add({ k: 'm:' + id + ':' + qkey(q.q), from: 'Kiểm tra 15 phút', lv: q.lv ? [q.lv] : [], t: 'mc', q }));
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

function shuffle(q: Q): Q {
  const idx = q.opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(q.ans) };
}

function Cau({ it, n, id, title }: { it: Item; n: number; id: string; title: string }) {
  const mc = useMemo(() => it.t === 'mc' ? shuffle(it.q) : null, [it]);
  const [a1, setA1] = useState<number | null>(null);
  const [a2, setA2] = useState<(boolean | null)[]>([null, null, null, null]);
  const [a3, setA3] = useState('');
  const [xem, setXem] = useState(false);
  const [sv, setSv] = useState<SaveState | 'saving' | ''>('');
  const ok3 = it.t === 'sa' && (() => { const v = parse(a3); return v !== null && Math.abs(v - it.q.ans) < 0.005 + 1e-9; })();
  const nTF = it.t === 'tf' ? it.q.it.filter(([, v], j) => a2[j] === v).length : 0;
  const dung = it.t === 'mc' ? a1 === mc!.ans : it.t === 'tf' ? nTF === 4 : ok3;
  const co = it.t === 'mc' ? a1 !== null : it.t === 'tf' ? a2.some(x => x !== null) : a3.trim() !== '';
  const cham = () => {
    setXem(true);
    if (useAuth.getState().mode !== 'user') return;
    const base = { question_key: it.k, lesson_id: mid(id), lesson_title: title, source: 'luyen-tap' as const, level: it.lv.join(','), is_correct: dung };
    const rec: AnswerIn = it.t === 'mc' ? { ...base, question: { t: 'mc', q: mc!.q, opts: mc!.opts, ans: mc!.ans, sol: mc!.sol, fig: mc!.fig, tab: mc!.tab }, chosen: a1 }
      : it.t === 'tf' ? { ...base, question: { t: 'tf', q: it.q.q, it: it.q.it, sol: it.q.sol, fig: it.q.fig, tab: it.q.tab }, chosen: a2 }
      : { ...base, question: { t: 'sa', q: it.q.q, ans: it.q.ans, sol: it.q.sol, fig: it.q.fig, tab: it.q.tab }, chosen: a3 };
    setSv('saving'); void recordAll([rec]).then(setSv);
  };
  return (
    <li className={'bk-q' + (xem ? (dung ? ' ok' : ' no') : '')}>
      <div className="bk-tag"><span>{DANG[it.t]}</span>{it.lv.map(l => <span key={l}>{LVN[l]}</span>)}<span>{it.from}</span></div>
      <Stem n={n} q={it.q} />
      {it.t === 'mc' && <div className="qz-o">{mc!.opts.map((o, j) => <button key={j} type="button" disabled={xem} className={(a1 === j ? 'sel ' : '') + (xem && j === mc!.ans ? 'right' : '')} onClick={() => setA1(j)}><b>{'ABCD'[j]}.</b> <Opt o={o} /></button>)}</div>}
      {it.t === 'tf' && <div className="tf">{it.q.it.map(([s, v], j) => (
        <div key={j} className={'tf-row' + (xem ? (a2[j] === v ? ' ok' : ' no') : '')}>
          <span><b>{'abcd'[j]})</b> <Rich s={s} /></span>
          <span className="tf-b">{[true, false].map(b => <button key={String(b)} type="button" disabled={xem} className={'tg' + (a2[j] === b ? ' on' : '') + (xem && v === b ? ' right' : '')} onClick={() => setA2(a2.map((c, y) => y === j ? b : c))}>{b ? 'Đúng' : 'Sai'}</button>)}</span>
        </div>))}</div>}
      {it.t === 'sa' && <input className="sa-in" inputMode="decimal" disabled={xem} value={a3} placeholder="Đáp số" aria-label={'Đáp số câu ' + n} onChange={e => setA3(e.target.value)} />}
      {!xem && <button type="button" className="tg ex-chk" disabled={!co} onClick={cham}>Kiểm tra câu này</button>}
      {xem && <p className="qz-s"><b>{it.t === 'mc' ? (dung ? 'Đúng.' : `Đáp án ${'ABCD'[mc!.ans]}.`) : it.t === 'tf' ? `Đúng ${nTF}/4 ý.` : dung ? 'Đúng.' : `Đáp số: ${vn(it.q.ans)}.`}</b> <Rich s={it.q.sol} /></p>}
      {xem && <SaveLine s={sv} />}
      {xem && <button type="button" className="linkb" onClick={() => { setXem(false); setA1(null); setA2([null, null, null, null]); setA3(''); setSv(''); }}>Làm lại câu này</button>}
    </li>
  );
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
  const b = ds.find(x => x.id === id);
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
            <ol className="qz" key={id + lv + dang}>{loc.slice(0, n).map((it, i) => <Cau key={it.k} it={it} n={i + 1} id={id!} title={b ? baiSo(b) + ' · Toán ' + g : ''} />)}</ol>
            {n < loc.length && <button type="button" className="btn bk-more" onClick={() => setN(n + 10)}>Xem thêm 10 câu</button>}
          </>}
      </div>
    </div>
  );
}
