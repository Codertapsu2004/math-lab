import { useEffect, useMemo, useState } from 'react';
import { M } from './M';
import TZ from '../exams/tikz-size.json';
import { qkey, recordAll, SaveLine, useLesson } from './Sync';
import { mid } from '../store/api';
import { useAuth } from '../store/auth';
import type { SaveState } from '../store/outbox';
import { useGiai, khoa } from '../giai';
import { LoiGiai, Hinh } from '../giai/LoiGiai';

/** Mức độ: nhận biết, thông hiểu, vận dụng, vận dụng cao. */
export type Lv = 'NB' | 'TH' | 'VD' | 'VDC';
/** fig: tên hình vẽ bằng TikZ (src/exams/tikz/<tên>.tex, vẽ ra de-hinh/<tên>.svg); tab: bảng số liệu, dòng đầu là tiêu đề; ve: hình vẽ bằng mô tả (src/ve). */
export type Q = { q: string; opts: string[]; ans: number; sol: string; lv?: Lv; fig?: string; tab?: string[][]; ve?: string };

/** Xáo thứ tự các lựa chọn mỗi lần mở trang, để đáp án không dồn vào một chữ cái. */
function shuffle(q: Q): Q {
  const idx = q.opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(q.ans) };
}

/** Câu hỏi có công thức viết trong \( \). */
export function Rich({ s }: { s: string }) {
  const parts = s.split(/\\\(|\\\)/);
  return <>{parts.map((p, i) => i % 2 ? <M key={i} t={p} /> : <span key={i}>{p}</span>)}</>;
}

/** Lời giải viết ở chế độ công thức: tách các đoạn \text{...} ở ngoài cùng thành chữ thường để xuống dòng được trên điện thoại. */
export function solParts(t: string) {
  const parts: [boolean, string][] = [];
  let i = 0, depth = 0, cur = '';
  while (i < t.length) {
    if (depth === 0 && t.startsWith('\\text{', i)) {
      let j = i + 6, d = 1;
      while (j < t.length && d > 0) { if (t[j] === '{') d++; else if (t[j] === '}') d--; j++; }
      if (cur.trim()) parts.push([true, cur]); cur = '';
      parts.push([false, t.slice(i + 6, j - 1)]); i = j; continue;
    }
    const c = t[i];
    if (c === '\\') { cur += t.slice(i, i + 2); i += 2; continue; }
    if (c === '{') depth++; else if (c === '}') depth--;
    cur += c; i++;
  }
  if (cur.trim()) parts.push([true, cur]);
  return parts;
}
export function Sol({ t }: { t: string }) {
  return <>{solParts(t).map(([m, x], k) => m ? <M key={k} t={x} /> : <span key={k}>{x}</span>)}</>;
}

/** Hình vẽ TikZ của đề, hiện đúng cỡ đã vẽ (pt) và co lại trên màn hình hẹp. */
export function Fig({ n }: { n: string }) {
  const wh = (TZ as Record<string, number[]>)[n];
  return <figure className="ex-fig"><img className="ex-tikz" src={'de-hinh/' + n + '.svg'} alt="Hình vẽ của câu hỏi" loading="lazy" style={wh ? { width: wh[0] * 1.3 + 'pt', aspectRatio: wh[0] + ' / ' + wh[1] } : undefined} /></figure>;
}

/** Bảng số liệu trong đề: ô viết công thức trong \( \). */
export function Tab({ t }: { t: string[][] }) {
  return <div className="ex-tab"><table><tbody>{t.map((r, i) => <tr key={i}>{r.map((c, j) => { const v = /\\\(/.test(c) || !/[\\[\]^_]/.test(c) ? <Rich s={c} /> : <M t={c} />; return i === 0 || j === 0 ? <th key={j}>{v}</th> : <td key={j}>{v}</td>; })}</tr>)}</tbody></table></div>;
}

/** Đề câu hỏi kèm bảng và hình nếu có. */
export function Stem({ n, q }: { n: number; q: { q: string; fig?: string; tab?: string[][]; ve?: string } }) {
  return <><p className="qz-q"><b>Câu {n}.</b> <Rich s={q.q} /></p>{q.tab && <Tab t={q.tab} />}{q.fig && <Fig n={q.fig} />}{q.ve && <Hinh s={q.ve} />}</>;
}

/** Bài kiểm tra trắc nghiệm có đồng hồ, tự chấm, có lời giải. raw: đề gốc, store: khóa lưu điểm cao nhất. */
export function Quiz({ raw, store, min = 15 }: { raw: Q[]; store: string; min?: number }) {
  const QS = useMemo(() => raw.map(shuffle), [raw]);
  const N = QS.length;
  const [on, setOn] = useState(false);
  const [left, setLeft] = useState(min * 60);
  const [pick, setPick] = useState<(number | null)[]>(QS.map(() => null));
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(() => { try { return +(localStorage.getItem(store) || -1); } catch { return -1; } });
  useEffect(() => {
    if (!on || done) return;
    const t = setInterval(() => setLeft(l => { if (l <= 1) { setDone(true); return 0; } return l - 1; }), 1000);
    return () => clearInterval(t);
  }, [on, done]);
  const right = pick.filter((p, i) => p === QS[i].ans).length;
  const score = Math.round((right * 100) / N) / 10;
  useEffect(() => {
    if (done && score > best) { setBest(score); try { localStorage.setItem(store, String(score)); } catch { /* trình duyệt chặn bộ nhớ */ } }
  }, [done]);
  const L = useLesson(), kho = useGiai(L?.id);
  const [sv, setSv] = useState<SaveState | 'saving' | ''>('');
  useEffect(() => {
    if (!done || !L || useAuth.getState().mode !== 'user') return;
    const list = QS.flatMap((q, i) => pick[i] === null ? [] : [{ question_key: 'm:' + L.id + ':' + qkey(q.q), lesson_id: mid(L.id), lesson_title: L.title, source: 'kiem-tra' as const, level: q.lv ?? '', question: { t: 'mc', q: q.q, opts: q.opts, ans: q.ans, sol: q.sol, fig: q.fig, tab: q.tab, ve: q.ve }, chosen: pick[i], is_correct: pick[i] === q.ans }]);
    if (!list.length) return;
    setSv('saving'); void recordAll(list).then(setSv);
  }, [done]);
  const restart = () => { setPick(QS.map(() => null)); setDone(false); setLeft(min * 60); setOn(true); };
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  const sc = String(score).replace('.', ',');
  if (!on) return (
    <div className="quiz-start card">
      <b>Kiểm tra {min} phút · {N} câu trắc nghiệm · thang điểm 10</b>
      <p className="muted">Đồng hồ bắt đầu chạy khi bạn bấm nút. Hết giờ, bài tự nộp. Sau khi nộp có lời giải từng câu.{best >= 0 && <> Điểm cao nhất của bạn trên máy này: <b>{String(best).replace('.', ',')}/10</b>.</>}</p>
      <button type="button" className="btn btn-p" onClick={() => setOn(true)}>Bắt đầu làm bài</button>
    </div>
  );
  return (
    <div className="quiz">
      <div className={'quiz-bar' + (done ? ' done' : left < 120 ? ' low' : '')}>
        {done ? <b>Điểm: {sc}/10</b> : <b className="num">⏱ {mm}:{ss}</b>}
        <span>Đã chọn {pick.filter(p => p !== null).length}/{N}</span>
        {done ? <button type="button" className="tg on" onClick={() => { setSv(''); restart(); }}>Làm lại</button> : <button type="button" className="tg on" onClick={() => setDone(true)}>Nộp bài</button>}
      </div>
      {done && L && <SaveLine s={sv} n={pick.filter(x => x !== null).length} />}
      <ol className="qz">
        {QS.map((q, i) => (
          <li key={i} className={done ? (pick[i] === q.ans ? 'ok' : 'no') : ''}>
            <Stem n={i + 1} q={q} />
            <div className="qz-o">
              {q.opts.map((o, j) => (
                <button key={j} type="button" disabled={done}
                  className={(pick[i] === j ? 'sel ' : '') + (done && j === q.ans ? 'right' : '')}
                  onClick={() => setPick(pick.map((p, k) => k === i ? j : p))}>
                  <b>{'ABCD'[j]}.</b> <M t={"\\displaystyle " + o} />
                </button>
              ))}
            </div>
            {done && <LoiGiai kieu="mc" g={kho[khoa(q)]} dung={pick[i] === q.ans} opts={q.opts} ans={q.ans} chon={pick[i]} ngan={<Sol t={q.sol} />} />}
          </li>
        ))}
      </ol>
    </div>
  );
}
