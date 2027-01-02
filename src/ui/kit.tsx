import { useState } from 'react';
import { LessonShell, type Part } from './Lesson';
import { GRADES } from '../data/curriculum';
import { Rich } from './Quiz';
import { parse } from './Ask';
import { useLesson } from './Sync';
import { MindMap } from './MindMap';
import { MAPS } from '../data/maps';
import { useApply, ApplyStem } from './Apply';

/** Khung bài theo mục lục: tự ghép đường dẫn, tên chương, bài trước và bài sau. */
export function Page({ id, lead, min = 45, tap, parts, part }: { id: string; lead: string; min?: number; tap?: string; parts: Part[]; part?: string }) {
  const [g, n] = id.split('-').map(Number);
  const ch = GRADES[g].chaps.find(c => c.ls.some(l => l[0] === n))!;
  const t = ch.ls.find(l => l[0] === n)![1];
  return (
    <LessonShell
      crumbs={[['Lộ trình học', `#/lo-trinh/${g}`], [`Lớp ${g}`, `#/lo-trinh/${g}`], [`Chương ${ch.n}. ${ch.t}`]]}
      title={`Bài ${n}. ${t}`} lead={lead}
      chips={[`Toán ${g} · Kết nối tri thức`, tap ?? (g === 10 && n <= 14 ? 'Tập 1' : g === 11 && n <= 14 ? 'Tập 1' : g === 12 && n <= 10 ? 'Tập 1' : 'Tập 2'), `Khoảng ${min} phút`, `${parts.length + (parts.some(x => x.id === 'khoi-dong') ? 1 : 0)} phần`]}
      parts={parts} jump={part} />
  );
}

/** Tên bài theo mã, dùng cho liên kết bài trước và bài sau. */
export function lessonName(id: string) {
  const [g, n] = id.split('-').map(Number);
  for (const c of GRADES[g]?.chaps ?? []) for (const l of c.ls) if (l[0] === n) return `Bài ${n}. ${l[1]}`;
  return '';
}

/** Phần tổng kết: các thẻ ý chính và liên kết bài trước, bài sau. */
export function Summary({ items, prev, next }: { items: [string, React.ReactNode][]; prev?: string; next?: string }) {
  const ls = useLesson();
  const map = ls ? MAPS[ls.id] : undefined;
  return (
    <div className="sum">
      {map && <div style={{ gridColumn: '1/-1' }}><MindMap data={map} id={ls!.id} /></div>}
      {!map && items.map(([t, c]) => <div key={t} className="card"><b>{t}</b><span>{c}</span></div>)}
      {(prev || next) && <p className="muted next">
        {prev && <>Bài trước: <a href={`#/bai/${prev}`}>{lessonName(prev)}</a>. </>}
        {next && <>Bài tiếp theo: <a href={`#/bai/${next}`}>{lessonName(next)}</a>.</>}
      </p>}
    </div>
  );
}

/** Chọn Đúng hoặc Sai cho từng khẳng định, có lời giải thích sau khi kiểm tra. Văn bản viết công thức trong \( \). */
export function Judge({ items: own }: { items: [string, boolean, string][] }) {
  const ap = useApply();
  const items = ap ? ap.items : own;
  const [a, setA] = useState<(boolean | null)[]>(items.map(() => null));
  const [done, setDone] = useState(false);
  const ok = items.filter(([, v], i) => a[i] === v).length;
  return (
    <div className="judge">
      {ap && <ApplyStem s={ap.stem} />}
      {items.map(([s, v, why], i) => (
        <div key={i} className={'tf-row' + (done ? (a[i] === v ? ' ok' : ' no') : '')}>
          <span>{ap && <b className="ap-l">{'abcd'[i]})</b>} <Rich s={s} />{done && <small className="jw"><b>{v ? 'Đúng.' : 'Sai.'}</b> <Rich s={why} /></small>}</span>
          <span className="tf-b">{[true, false].map(b => <button key={String(b)} type="button" disabled={done} className={'tg' + (a[i] === b ? ' on' : '') + (done && v === b ? ' right' : '')} onClick={() => setA(a.map((x, k) => k === i ? b : x))}>{b ? 'Đúng' : 'Sai'}</button>)}</span>
        </div>
      ))}
      <div className="fig-btns">
        {done ? <><b className={ok === items.length ? 'fb ok' : 'fb no'}>Đúng {ok}/{items.length} ý</b><button type="button" className="tg" onClick={() => { setA(items.map(() => null)); setDone(false); }}>Làm lại</button></>
          : <button type="button" className="tg on" disabled={a.some(x => x === null)} onClick={() => setDone(true)}>Kiểm tra</button>}
      </div>
    </div>
  );
}

/** Một câu luyện tập do máy sinh: q là đề, ans là đáp số (số) hoặc chỉ số phương án đúng trong opts. sai: lí do sai của từng phương án, hoặc hàm đoán chỗ sai từ con số em nhập. */
export type DrillQ = { q: React.ReactNode; ans: number; opts?: React.ReactNode[]; why: React.ReactNode; tol?: number; sai?: React.ReactNode[] | ((x: number) => React.ReactNode) };

/** Luyện tập vô hạn: mỗi lần bấm Câu mới, gen() sinh một câu khác. */
export function Drill({ gen, title }: { gen: () => DrillQ; title?: string }) {
  const [q, setQ] = useState(gen);
  const [v, setV] = useState('');
  const [pick, setPick] = useState<number | null>(null);
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const [n, setN] = useState({ ok: 0, all: 0 }), [xem, setXem] = useState(false);
  const judge = (good: boolean) => { setSt(good ? 'ok' : 'no'); if (st === '') setN({ ok: n.ok + (good ? 1 : 0), all: n.all + 1 }); };
  const check = () => { const x = parse(v); judge(x !== null && Math.abs(x - q.ans) <= (q.tol ?? 0.01)); };
  const next = () => { setQ(gen()); setV(''); setPick(null); setSt(''); setXem(false); };
  const so = parse(v), ly = st !== 'no' ? null : Array.isArray(q.sai) ? pick !== null && q.sai[pick] : q.sai && so !== null ? q.sai(so) : null;
  return (
    <div className={'drill card ' + st}>
      {title && <b>{title}</b>}
      <div className="ask-q">{q.q}</div>
      {q.opts ? (
        <div className="qz-o">{q.opts.map((o, j) => (
          <button key={j} type="button" className={(pick === j ? 'sel ' : '') + (st && j === q.ans ? 'right' : '')} onClick={() => { setPick(j); judge(j === q.ans); }}><b>{'ABCD'[j]}.</b> {o}</button>
        ))}</div>
      ) : (
        <div className="ask-row">
          <input inputMode="decimal" value={v} onChange={e => { setV(e.target.value); }} onKeyDown={e => e.key === 'Enter' && check()} placeholder="Đáp số" aria-label="Đáp số" />
          <button type="button" className="tg on" onClick={check}>Kiểm tra</button>
        </div>
      )}
      {st === 'ok' && <p className="fb ok">Chính xác! {q.why}</p>}
      {st === 'no' && <><p className="fb no">{q.opts && pick !== null ? `Em chọn ${'ABCD'[pick]}, đáp án đúng là ${'ABCD'[q.ans]}.` : 'Chưa đúng. Em sửa lại rồi kiểm tra tiếp.'}</p>{ly && <div className="lg-sai"><b>Sai ở đâu</b><p>{ly}</p></div>}{q.opts || xem ? <p><b>Lời giải.</b> {q.why}</p> : <button type="button" className="tg" onClick={() => setXem(true)}>Xem lời giải câu này</button>}</>}
      <div className="fig-btns"><button type="button" className="tg" onClick={next}>Câu mới →</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
    </div>
  );
}

/** Lời giải từng bước: bấm Bước tiếp để hiện thêm một dòng. */
export function Stepper({ steps, title }: { steps: React.ReactNode[]; title?: React.ReactNode }) {
  const [k, setK] = useState(1);
  return (
    <div className="stepper card">
      {title && <div className="ask-q">{title}</div>}
      <ol className="tight">{steps.slice(0, k).map((s, i) => <li key={i}>{s}</li>)}</ol>
      <div className="fig-btns">
        <button type="button" className="tg on" disabled={k >= steps.length} onClick={() => setK(k + 1)}>Bước tiếp</button>
        <button type="button" className="tg" disabled={k <= 1} onClick={() => setK(k - 1)}>Quay lại</button>
        <span className="muted">Bước {k}/{steps.length}</span>
      </div>
    </div>
  );
}

export const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
export const pickOne = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
/** Trộn phương án, trả về danh sách mới và vị trí đáp án đúng (đáp án đúng đưa vào ở vị trí 0). */
export function mix<T>(opts: T[]): [T[], number] {
  const idx = opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return [idx.map(i => opts[i]), idx.indexOf(0)];
}
