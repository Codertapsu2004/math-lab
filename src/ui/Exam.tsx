import { useEffect, useMemo, useState } from 'react';
import { M } from './M';
import { Rich, Stem, type Q, type Lv } from './Quiz';
import { parse } from './Ask';

/** Câu đúng sai: một đề dẫn và 4 ý a, b, c, d. */
export type TF = { q: string; it: [string, boolean][]; sol: string; lv?: Lv[]; fig?: string; tab?: string[][] };
/** Câu trả lời ngắn: đáp số là một số (tối đa 4 kí tự khi viết). */
export type SA = { q: string; ans: number; sol: string; lv?: Lv; fig?: string; tab?: string[][] };
export type ExamDef = { id: string; g: number; t: string; sub: string; min: number; p1: Q[]; p2: TF[]; p3: SA[] };

const tfPts = (k: number) => [0, 0.1, 0.25, 0.5, 1][k];
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

function shuffle(q: Q): Q {
  const idx = q.opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(q.ans) };
}

/** Đề thi theo cấu trúc đề tốt nghiệp THPT môn Toán từ năm 2025. */
export function Exam({ e }: { e: ExamDef }) {
  const P1 = useMemo(() => e.p1.map(shuffle), [e]);
  const key = 'ml-de-' + e.id;
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(e.min * 60);
  const [a1, setA1] = useState<(number | null)[]>(P1.map(() => null));
  const [a2, setA2] = useState<(boolean | null)[][]>(e.p2.map(() => [null, null, null, null]));
  const [a3, setA3] = useState<string[]>(e.p3.map(() => ''));
  const [best, setBest] = useState(() => { try { return +(localStorage.getItem(key) || -1); } catch { return -1; } });
  useEffect(() => {
    if (!on || done) return;
    const t = setInterval(() => setLeft(l => { if (l <= 1) { setDone(true); return 0; } return l - 1; }), 1000);
    return () => clearInterval(t);
  }, [on, done]);
  const ok3 = (i: number) => { const v = parse(a3[i]); return v !== null && Math.abs(v - e.p3[i].ans) < 0.005 + 1e-9; };
  const s1 = P1.filter((q, i) => a1[i] === q.ans).length * 0.25;
  const s2 = e.p2.reduce((s, q, i) => s + tfPts(q.it.filter(([, v], j) => a2[i][j] === v).length), 0);
  const s3 = e.p3.filter((_, i) => ok3(i)).length * 0.5;
  const score = Math.round((s1 + s2 + s3) * 100) / 100;
  useEffect(() => {
    if (done && score > best) { setBest(score); try { localStorage.setItem(key, String(score)); } catch { /* bộ nhớ bị chặn */ } }
  }, [done]);
  const restart = () => { setA1(P1.map(() => null)); setA2(e.p2.map(() => [null, null, null, null])); setA3(e.p3.map(() => '')); setDone(false); setLeft(e.min * 60); setOn(true); window.scrollTo(0, 0); };
  const filled = a1.filter(x => x !== null).length + a2.flat().filter(x => x !== null).length + a3.filter(x => x.trim()).length;
  const total = P1.length + e.p2.length * 4 + e.p3.length;
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  if (!on) return (
    <div className="quiz-start card">
      <b>{e.min} phút · {P1.length} câu Phần I · {e.p2.length} câu Phần II · {e.p3.length} câu Phần III · thang điểm 10</b>
      <p className="muted">Đồng hồ chạy khi bạn bấm nút. Hết giờ, bài tự nộp. Sau khi nộp có điểm từng phần và lời giải từng câu.{best >= 0 && <> Điểm cao nhất của bạn: <b>{vn(best)}/10</b>.</>}</p>
      <button type="button" className="btn btn-p" onClick={() => setOn(true)}>Bắt đầu làm bài</button>
    </div>
  );
  return (
    <div className="quiz exam">
      <div className={'quiz-bar' + (done ? ' done' : left < 300 ? ' low' : '')}>
        {done ? <b>Điểm: {vn(score)}/10</b> : <b className="num">⏱ {mm}:{ss}</b>}
        <span>{done ? `Phần I: ${vn(s1)} · Phần II: ${vn(s2)} · Phần III: ${vn(s3)}` : `Đã làm ${filled}/${total} ý`}</span>
        {done ? <button type="button" className="tg on" onClick={restart}>Làm lại</button> : <button type="button" className="tg on" onClick={() => { if (filled < total && !confirm('Bạn còn ý chưa làm. Vẫn nộp bài?')) return; setDone(true); }}>Nộp bài</button>}
      </div>
      <h3 className="ex-h">Phần I. Trắc nghiệm nhiều phương án lựa chọn</h3>
      <ol className="qz">
        {P1.map((q, i) => (
          <li key={i} className={done ? (a1[i] === q.ans ? 'ok' : 'no') : ''}>
            <Stem n={i + 1} q={q} />
            <div className="qz-o">
              {q.opts.map((o, j) => (
                <button key={j} type="button" disabled={done} className={(a1[i] === j ? 'sel ' : '') + (done && j === q.ans ? 'right' : '')} onClick={() => setA1(a1.map((p, k) => k === i ? j : p))}>
                  <b>{'ABCD'[j]}.</b> <M t={"\\displaystyle " + o} />
                </button>
              ))}
            </div>
            {done && <p className="qz-s"><b>{a1[i] === q.ans ? 'Đúng.' : `Đáp án ${'ABCD'[q.ans]}.`}</b> <Rich s={q.sol} /></p>}
          </li>
        ))}
      </ol>
      <h3 className="ex-h">Phần II. Trắc nghiệm đúng sai</h3>
      <ol className="qz">
        {e.p2.map((q, i) => {
          const k = q.it.filter(([, v], j) => a2[i][j] === v).length;
          return (
            <li key={i} className={done ? (k === 4 ? 'ok' : 'no') : ''}>
              <Stem n={i + 1} q={q} />
              <div className="tf">
                {q.it.map(([s, v], j) => (
                  <div key={j} className={'tf-row' + (done ? (a2[i][j] === v ? ' ok' : ' no') : '')}>
                    <span><b>{'abcd'[j]})</b> <Rich s={s} /></span>
                    <span className="tf-b">
                      {[true, false].map(b => <button key={String(b)} type="button" disabled={done} className={'tg' + (a2[i][j] === b ? ' on' : '') + (done && v === b ? ' right' : '')} onClick={() => setA2(a2.map((r, x) => x === i ? r.map((c, y) => y === j ? b : c) : r))}>{b ? 'Đúng' : 'Sai'}</button>)}
                    </span>
                  </div>
                ))}
              </div>
              {done && <p className="qz-s"><b>Đúng {k}/4 ý, được {vn(tfPts(k))} điểm.</b> <Rich s={q.sol} /></p>}
            </li>
          );
        })}
      </ol>
      <h3 className="ex-h">Phần III. Trả lời ngắn</h3>
      <ol className="qz">
        {e.p3.map((q, i) => (
          <li key={i} className={done ? (ok3(i) ? 'ok' : 'no') : ''}>
            <Stem n={i + 1} q={q} />
            <input className="sa-in" inputMode="decimal" disabled={done} value={a3[i]} placeholder="Đáp số" aria-label={'Đáp số câu ' + (i + 1)} onChange={ev => setA3(a3.map((x, k) => k === i ? ev.target.value : x))} />
            {done && <p className="qz-s"><b>{ok3(i) ? 'Đúng.' : `Đáp số: ${vn(q.ans)}.`}</b> <Rich s={q.sol} /></p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
