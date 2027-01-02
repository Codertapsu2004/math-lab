/** Một câu hỏi làm đến đâu chấm đến đó, dùng ở Ngân hàng câu hỏi và trong bài học: câu sai tự vào Sổ tay, lời giải nói rõ sai ở đâu. */
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../store/auth';
import { mid } from '../store/api';
import { Rich, Sol, Stem, type Q, type Lv } from './Quiz';
import { Opt, type TF, type SA } from './Exam';
import { parse } from './Ask';
import { qkey, recordAll, SaveLine, useLesson } from './Sync';
import type { AnswerIn, SaveState } from '../store/outbox';
import { useGiai, khoa, type Kho } from '../giai';
import { LoiGiai } from '../giai/LoiGiai';
import { THEM } from '../data/them';
import '../styles/goc-hoc.css';

export type Item = { k: string; from: string; lv: Lv[] } & ({ t: 'mc'; q: Q } | { t: 'tf'; q: TF } | { t: 'sa'; q: SA });
export const LVN: Record<Lv, string> = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };
export const DANG = { mc: 'Nhiều phương án', tf: 'Đúng sai', sa: 'Trả lời ngắn' } as const;
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

function shuffle(q: Q): Q {
  const idx = q.opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(q.ans) };
}

export function Cau({ it, n, id, title, kho }: { it: Item; n: number; id: string; title: string; kho: Kho }) {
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
    const rec: AnswerIn = it.t === 'mc' ? { ...base, question: { t: 'mc', q: mc!.q, opts: mc!.opts, ans: mc!.ans, sol: mc!.sol, fig: mc!.fig, tab: mc!.tab, ve: mc!.ve }, chosen: a1 }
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
      {xem && (it.t === 'mc' ? <LoiGiai kieu="mc" g={kho[khoa(mc!)]} dung={dung} opts={mc!.opts} ans={mc!.ans} chon={a1} ngan={/\\\(/.test(mc!.sol) || it.from !== 'Kiểm tra 15 phút' ? <Rich s={mc!.sol} /> : <Sol t={mc!.sol} />} />
        : it.t === 'tf' ? <LoiGiai kieu="tf" g={kho[khoa(it.q)]} dung={dung} it={it.q.it} chon={a2} ngan={<Rich s={it.q.sol} />} />
        : <LoiGiai kieu="sa" g={kho[khoa(it.q)]} dung={dung} ans={vn(it.q.ans)} chon={a3} ngan={<Rich s={it.q.sol} />} />)}
      {xem && <SaveLine s={sv} />}
      {xem && <button type="button" className="linkb" onClick={() => { setXem(false); setA1(null); setA2([null, null, null, null]); setA3(''); setSv(''); }}>Làm lại câu này</button>}
    </li>
  );
}


/** Danh sách câu đặt ngay trong bài học. ma: tên kho lời giải và phần đầu của khóa câu. */
export function DsCau({ qs, ma, ten }: { qs: Q[]; ma: string; ten: string }) {
  const L = useLesson(), kho = useGiai(ma), its = useMemo(() => qs.map((q): Item => ({ k: 'm:' + ma + ':' + qkey(q.q + (q.ve ?? '')), from: ten, lv: q.lv ? [q.lv] : [], t: 'mc', q })), [qs, ma, ten]);
  return <ol className="qz">{its.map((it, i) => <Cau key={it.k} it={it} n={i + 1} id={L?.id ?? ma} title={L?.title ?? ten} kho={kho} />)}</ol>;
}
/** Bộ câu bổ sung của bài, tải khi mở phần này. */
export function BoThem({ id }: { id: string }) {
  const [qs, setQs] = useState<Q[]>([]), T = THEM[id];
  useEffect(() => { let on = true; if (T) void T.load().then(q => { if (on) setQs(q); }, () => undefined); return () => { on = false; }; }, [T]);
  // Bài học đếm số khối để hiện dần, nên luôn giữ đúng một khối dù câu chưa tải xong.
  return <div className="bo-them">{T && qs.length ? <><h3>{T.ten}: {qs.length} câu có hình</h3><p className="muted">Làm câu nào kiểm tra câu đó. Sai thì máy chỉ rõ sai ở đâu, kèm hình của phương án em chọn.</p><DsCau qs={qs} ma={'them-' + id} ten={T.ten} /></> : <p className="muted">Đang tải câu hỏi…</p>}</div>;
}
