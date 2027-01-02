import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { M, textOpt } from './M';
import { Rich, Stem, Tab, Fig, type Q, type Lv } from './Quiz';
import { parse } from './Ask';
import { qkey, recordAll, SaveLine } from './Sync';
import { mid } from '../store/api';
import { useAuth } from '../store/auth';
import type { AnswerIn, SaveState } from '../store/outbox';
import { useGiai, khoa } from '../giai';
import { LoiGiai } from '../giai/LoiGiai';

/** Câu đúng sai: một đề dẫn và 4 ý a, b, c, d. */
export type TF = { q: string; it: [string, boolean][]; sol: string; lv?: Lv[]; fig?: string; tab?: string[][] };
/** Câu trả lời ngắn: đáp số là một số (tối đa 4 kí tự khi viết). */
export type SA = { q: string; ans: number; sol: string; lv?: Lv; fig?: string; tab?: string[][] };
/** lid: mã bài học của đề luyện sau bài, để câu đã làm tính vào tiến độ của bài đó. */
export type ExamDef = { id: string; g: number; t: string; sub: string; min: number; p1: Q[]; p2: TF[]; p3: SA[]; lid?: string };

const tfPts = (k: number) => [0, 0.1, 0.25, 0.5, 1][k];
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

/** Phương án: khối chữ thì in như lời văn, còn lại dựng công thức. */
export function Opt({ o }: { o: string }) { const t = textOpt(o); return t !== null ? <Rich s={t} /> : <M t={'\\displaystyle ' + o} />; }

function shuffle(q: Q, rnd: () => number = Math.random): Q {
  const idx = q.opts.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(q.ans) };
}

type Mode = 'luyen' | 'thi';
const LVS: Lv[] = ['NB', 'TH', 'VD', 'VDC'];
const LVN: Record<Lv, string> = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };

/** Điểm theo mức độ: mỗi câu Phần I 0,25; mỗi ý Phần II 0,25; mỗi câu Phần III 0,5. */
function levels(e: ExamDef) {
  const pt: Record<Lv, number> = { NB: 0, TH: 0, VD: 0, VDC: 0 };
  e.p1.forEach(q => { pt[q.lv || 'TH'] += 0.25; });
  e.p2.forEach(q => q.it.forEach((_, j) => { pt[(q.lv && q.lv[j]) || 'TH'] += 0.25; }));
  e.p3.forEach(q => { pt[q.lv || 'VD'] += 0.5; });
  return LVS.map(l => ({ l, pt: pt[l] }));
}

/** Số cột phương án khi in: phương án ngắn xếp 4 cột, vừa 2 cột, dài 1 cột. */
function cols(opts: string[]) {
  const len = Math.max(...opts.map(o => o.replace(/\\(?:frac|dfrac)\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) => a.length > b.length ? a : b).replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}^_\s]|\\[,;!]/g, '').length));
  return len <= 9 ? 4 : len <= 24 ? 2 : 1;
}

/** Thông tin đầu đề in: loại đề lấy theo mã đề. */
function paperHead(e: ExamDef) {
  const hk = /2$/.test(e.id) ? 'II' : 'I';
  if (/-gk\d$/.test(e.id)) return 'ĐỀ KIỂM TRA GIỮA HỌC KÌ ' + hk;
  if (/-hk\d$/.test(e.id)) return 'ĐỀ KIỂM TRA CUỐI HỌC KÌ ' + hk;
  if (/^tn-/.test(e.id)) return 'ĐỀ THI THỬ TỐT NGHIỆP THPT';
  return 'ĐỀ LUYỆN TẬP SAU BÀI HỌC';
}
/** Số ngẫu nhiên có hạt giống, để bản in của một đề luôn cùng thứ tự phương án và cùng đáp án. */
function seeded(n: number) { let a = n >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash = (s: string) => [...s].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 7);
const maDe = (e: ExamDef) => String(e.g) + String(Math.abs([...e.id].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 7)) % 90 + 10);

function KeyTable({ e }: { e: ExamDef }) {
  return (
    <div className="ex-key">
      <table><caption>Phần I</caption><tbody>
        <tr><th>Câu</th>{e.p1.map((_, i) => <td key={i}>{i + 1}</td>)}</tr>
        <tr><th>Đáp án</th>{e.p1.map((q, i) => <td key={i}><b>{'ABCD'[q.ans]}</b></td>)}</tr>
      </tbody></table>
      <table><caption>Phần II</caption><tbody>
        <tr><th>Câu</th>{e.p2.map((_, i) => <td key={i}>{i + 1}</td>)}</tr>
        {[0, 1, 2, 3].map(j => <tr key={j}><th>Ý {'abcd'[j]}</th>{e.p2.map((q, i) => <td key={i}>{q.it[j][1] ? 'Đ' : 'S'}</td>)}</tr>)}
      </tbody></table>
      <table><caption>Phần III</caption><tbody>
        <tr><th>Câu</th>{e.p3.map((_, i) => <td key={i}>{i + 1}</td>)}</tr>
        <tr><th>Đáp số</th>{e.p3.map((q, i) => <td key={i}><b>{vn(q.ans)}</b></td>)}</tr>
      </tbody></table>
    </div>
  );
}

/** Bản in theo khuôn đề thi: đầu đề hai cột, mã đề, ba phần, HẾT, đáp án trang riêng. */
function Paper({ e: e0, withKey }: { e: ExamDef; withKey: boolean }) {
  const ma = maDe(e0), rnd = seeded(hash(e0.id));
  const e = { ...e0, p1: e0.p1.map(q => shuffle(q, rnd)) };
  /** Trong mỗi phần, bảng số liệu dùng chung chỉ in ở câu đầu tiên dùng nó; các câu sau ghi tham chiếu để đỡ tốn giấy. */
  const tabRefs = (qs: { tab?: string[][] }[]) => { const first = new Map<string, number>(); return qs.map((q, i) => { if (!q.tab) return 0; const k = JSON.stringify(q.tab), f = first.get(k); if (f) return f; first.set(k, i + 1); return 0; }); };
  const r1 = tabRefs(e.p1), r2 = tabRefs(e.p2), r3 = tabRefs(e.p3);
  const PQ = ({ n, q, tref = 0, children }: { n: number; q: { q: string; fig?: string; tab?: string[][] }; tref?: number; children?: ReactNode }) =>
    <div className={'ex-pq' + (q.fig ? ' has-fig' : '')}>{q.fig && <div className="ex-pfig"><Fig n={q.fig} /></div>}<p><b>Câu {n}.</b> <Rich s={q.q} />{q.tab && tref > 0 && <i className="ex-tref"> (Dùng bảng số liệu ở câu {tref}.)</i>}</p>{q.tab && !tref && <Tab t={q.tab} />}{children}</div>;
  return (
    <div className="ex-paper">
      <table className="ex-ph"><tbody><tr>
        <td><b>MATH LAB</b><br /><b>ĐỀ LUYỆN THI TOÁN</b><br /><span>(Đề thi có {e.p1.length + e.p2.length + e.p3.length} câu)</span></td>
        <td><b>{paperHead(e)}</b><br /><b>Môn: TOÁN {e.g}</b><br /><i>{e.t}</i><br /><i>Thời gian làm bài: {e.min} phút, không kể thời gian phát đề</i></td>
      </tr></tbody></table>
      <div className="ex-pn"><div>Họ, tên thí sinh: .................................................................<br />Số báo danh: ......................................................................</div><div className="ex-ma">Mã đề thi: {ma}</div></div>
      <p className="ex-ph3"><b>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu {e.p1.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</b></p>
      {e.p1.map((q, i) => <PQ key={i} n={i + 1} q={q} tref={r1[i]}><div className={'ex-popts c' + cols(q.opts)}>{q.opts.map((o, j) => <span key={j}><b>{'ABCD'[j]}.</b> <Opt o={o} /></span>)}</div></PQ>)}
      <p className="ex-ph3"><b>PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu {e.p2.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</b></p>
      {e.p2.map((q, i) => <PQ key={i} n={i + 1} q={q} tref={r2[i]}>{q.it.map(([s], j) => <p key={j} className="ex-ptf"><b>{'abcd'[j]})</b> <Rich s={s} /></p>)}</PQ>)}
      <p className="ex-ph3"><b>PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu {e.p3.length}.</b></p>
      {e.p3.map((q, i) => <PQ key={i} n={i + 1} q={q} tref={r3[i]} />)}
      <p className="ex-end">------------------ HẾT ------------------</p>
      <p className="ex-note"><i>- Thí sinh không được sử dụng tài liệu.<br />- Giám thị không giải thích gì thêm.</i></p>
      {withKey && <div className="ex-pkey">
        <h3>ĐÁP ÁN VÀ LỜI GIẢI · Mã đề {ma}</h3>
        <KeyTable e={e} />
        <h4>Phần I</h4>
        {e.p1.map((q, i) => <p key={i}><b>Câu {i + 1} ({'ABCD'[q.ans]}{q.lv ? ', ' + q.lv : ''}).</b> <Rich s={q.sol} /></p>)}
        <h4>Phần II</h4>
        {e.p2.map((q, i) => <div key={i}><p><b>Câu {i + 1}.</b> {q.it.map(([, v], j) => <Fragment key={j}>{j ? '; ' : ''}{'abcd'[j]}) {v ? 'Đúng' : 'Sai'}</Fragment>)}.</p><p><Rich s={q.sol} /></p></div>)}
        <h4>Phần III</h4>
        {e.p3.map((q, i) => <p key={i}><b>Câu {i + 1} (đáp số {vn(q.ans)}{q.lv ? ', ' + q.lv : ''}).</b> <Rich s={q.sol} /></p>)}
      </div>}
    </div>
  );
}

/** Đề thi theo cấu trúc đề tốt nghiệp THPT môn Toán từ năm 2025: luyện tập không tính giờ hoặc thi thử có đồng hồ, in đề và đáp án. */
export function Exam({ e }: { e: ExamDef }) {
  const P1 = useMemo(() => e.p1.map(q => shuffle(q)), [e]), kho = useGiai(e.id);
  const key = 'ml-de-' + e.id;
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<Mode>('luyen');
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const [print, setPrint] = useState<null | 'de' | 'dap-an'>(null);
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(e.min * 60);
  const [a1, setA1] = useState<(number | null)[]>(P1.map(() => null));
  const [a2, setA2] = useState<(boolean | null)[][]>(e.p2.map(() => [null, null, null, null]));
  const [a3, setA3] = useState<string[]>(e.p3.map(() => ''));
  const [best, setBest] = useState(() => { try { return +(localStorage.getItem(key) || -1); } catch { return -1; } });
  const lv = useMemo(() => levels(e), [e]);
  useEffect(() => {
    if (!on || done || mode !== 'thi') return;
    const t = setInterval(() => setLeft(l => { if (l <= 1) { setDone(true); return 0; } return l - 1; }), 1000);
    return () => clearInterval(t);
  }, [on, done, mode]);
  useEffect(() => {
    if (!print) return;
    document.body.classList.add('ex-printing');
    const t = setTimeout(() => window.print(), 400);
    const end = () => setPrint(null);
    addEventListener('afterprint', end);
    return () => { clearTimeout(t); removeEventListener('afterprint', end); document.body.classList.remove('ex-printing'); };
  }, [print]);
  const ok3 = (i: number) => { const v = parse(a3[i]); return v !== null && Math.abs(v - e.p3[i].ans) < 0.005 + 1e-9; };
  const s1 = P1.filter((q, i) => a1[i] === q.ans).length * 0.25;
  const s2 = e.p2.reduce((s, q, i) => s + tfPts(q.it.filter(([, v], j) => a2[i][j] === v).length), 0);
  const s3 = e.p3.filter((_, i) => ok3(i)).length * 0.5;
  const score = Math.round((s1 + s2 + s3) * 100) / 100;
  useEffect(() => {
    if (done && score > best) { setBest(score); try { localStorage.setItem(key, String(score)); } catch { /* bộ nhớ bị chặn */ } }
  }, [done]);
  /** Câu trả lời để ghi lên tài khoản: k là mã câu dạng 1-3, 2-0, 3-5. Câu chưa làm thì bỏ qua. */
  const [sv, setSv] = useState<SaveState | 'saving' | ''>('');
  const sent = useMemo(() => new Set<string>(), [e]);
  const ans = (k: string): AnswerIn | null => {
    const [pt, n] = k.split('-').map(Number), base = { lesson_id: mid(e.lid ?? e.id), lesson_title: e.t + ' · Toán ' + e.g, source: 'de' as const };
    if (pt === 1) { const q = P1[n]; if (a1[n] === null) return null; return { ...base, question_key: 'm:de:' + qkey(q.q), level: q.lv ?? '', question: { t: 'mc', q: q.q, opts: q.opts, ans: q.ans, sol: q.sol, fig: q.fig, tab: q.tab }, chosen: a1[n], is_correct: a1[n] === q.ans }; }
    if (pt === 2) { const q = e.p2[n]; if (a2[n].every(x => x === null)) return null; return { ...base, question_key: 'm:de:' + qkey(q.q + q.it[0][0]), level: (q.lv ?? []).join(','), question: { t: 'tf', q: q.q, it: q.it, sol: q.sol, fig: q.fig, tab: q.tab }, chosen: a2[n], is_correct: q.it.every(([, v], j) => a2[n][j] === v) }; }
    const q = e.p3[n]; if (!a3[n].trim()) return null; return { ...base, question_key: 'm:de:' + qkey(q.q), level: q.lv ?? '', question: { t: 'sa', q: q.q, ans: q.ans, sol: q.sol, fig: q.fig, tab: q.tab }, chosen: a3[n], is_correct: ok3(n) };
  };
  const save = (ks: string[]) => {
    if (useAuth.getState().mode !== 'user') return;
    const list = ks.filter(k => !sent.has(k)).map(k => { sent.add(k); return ans(k); }).filter((x): x is AnswerIn => !!x);
    if (!list.length) return;
    setSv('saving'); void recordAll(list).then(setSv);
  };
  const allKeys = () => [...P1.map((_, i) => '1-' + i), ...e.p2.map((_, i) => '2-' + i), ...e.p3.map((_, i) => '3-' + i)];
  useEffect(() => { if (done) save(allKeys()); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  const restart = () => { sent.clear(); setSv(''); setA1(P1.map(() => null)); setA2(e.p2.map(() => [null, null, null, null])); setA3(e.p3.map(() => '')); setSeen(new Set()); setDone(false); setLeft(e.min * 60); setOn(true); window.scrollTo(0, 0); };
  const filled = a1.filter(x => x !== null).length + a2.flat().filter(x => x !== null).length + a3.filter(x => x.trim()).length;
  const total = P1.length + e.p2.length * 4 + e.p3.length;
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  const show = (k: string) => done || seen.has(k);
  const check = (k: string) => { setSeen(new Set(seen).add(k)); save([k]); };
  const practice = mode === 'luyen';
  const paper = print && createPortal(<div className="ex-print-only"><Paper e={e} withKey={print === 'dap-an'} /></div>, document.body);
  const printBtns = <div className="ex-print-btns"><button type="button" className="btn" onClick={() => setPrint('de')}>In đề hoặc lưu PDF</button><button type="button" className="btn" onClick={() => setPrint('dap-an')}>In đề kèm đáp án</button></div>;
  if (!on) return (
    <div className="quiz-start card ex-start">
      <p>Cấu trúc giống đề thi tốt nghiệp THPT môn Toán, thang 10 điểm:</p>
      <ul>
        <li><b>Phần I.</b> {P1.length} câu nhiều lựa chọn, mỗi câu 0,25 điểm.</li>
        <li><b>Phần II.</b> {e.p2.length} câu đúng sai, mỗi câu 4 ý. Đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm.</li>
        <li><b>Phần III.</b> {e.p3.length} câu trả lời ngắn, mỗi câu 0,5 điểm. Ghi số bằng dấu phẩy thập phân, ví dụ 2,5.</li>
      </ul>
      <div className="ex-mat">
        <b>Ma trận mức độ</b>
        <div className="ex-bars">{lv.filter(x => x.pt).map(x => <div key={x.l} className={'ex-bar lvl-' + x.l} style={{ flex: x.pt }} title={LVN[x.l]}><span>{x.l}</span><b>{vn(x.pt)} đ</b></div>)}</div>
        <small className="muted">Vận dụng và vận dụng cao chiếm {vn(lv[2].pt + lv[3].pt)} trên 10 điểm.</small>
      </div>
      <div className="ex-mode" role="radiogroup" aria-label="Cách làm đề">
        <button type="button" role="radio" className="card" aria-checked={mode === 'luyen'} onClick={() => setMode('luyen')}><b>Luyện tập</b><span className="muted">Không tính giờ. Làm câu nào bấm kiểm tra câu đó, xem lời giải ngay.</span></button>
        <button type="button" role="radio" className="card" aria-checked={mode === 'thi'} onClick={() => setMode('thi')}><b>Thi thử {e.min} phút</b><span className="muted">Có đồng hồ đếm ngược. Lời giải hiện sau khi nộp bài.</span></button>
      </div>
      {best >= 0 && <p className="muted">Điểm cao nhất của bạn trên máy này: <b>{vn(best)}/10</b>.</p>}
      <SaveLine s="" />
      <button type="button" className="btn btn-p" onClick={() => { setOn(true); window.scrollTo(0, 0); }}>{practice ? 'Bắt đầu luyện tập' : 'Bắt đầu tính giờ'}</button>
      {printBtns}
      {paper}
    </div>
  );
  const chk = (k: string, can: boolean) => practice && !done && !seen.has(k) && <button type="button" className="tg ex-chk" disabled={!can} onClick={() => check(k)}>Kiểm tra câu này</button>;
  return (
    <div className="quiz exam">
      <div className={'quiz-bar' + (done ? ' done' : !practice && left < 300 ? ' low' : '')}>
        {done ? <b>Điểm: {vn(score)}/10</b> : practice ? <b>Luyện tập</b> : <b className="num">⏱ {mm}:{ss}</b>}
        <span>{done ? `Phần I: ${vn(s1)} · Phần II: ${vn(s2)} · Phần III: ${vn(s3)}` : `Đã làm ${filled}/${total} ý`}</span>
        {done ? <button type="button" className="tg on" onClick={restart}>Làm lại</button> : <button type="button" className="tg on" onClick={() => { if (filled < total && !confirm('Bạn còn ý chưa làm. Vẫn nộp bài?')) return; setDone(true); }}>Nộp bài</button>}
      </div>
      <SaveLine s={sv} />
      <h3 className="ex-h">Phần I. Trắc nghiệm nhiều phương án lựa chọn</h3>
      <ol className="qz">
        {P1.map((q, i) => { const k = '1-' + i, sh = show(k); return (
          <li key={i} className={sh ? (a1[i] === q.ans ? 'ok' : 'no') : ''}>
            <Stem n={i + 1} q={q} />
            <div className="qz-o">
              {q.opts.map((o, j) => (
                <button key={j} type="button" disabled={sh} className={(a1[i] === j ? 'sel ' : '') + (sh && j === q.ans ? 'right' : '')} onClick={() => setA1(a1.map((p, x) => x === i ? j : p))}>
                  <b>{'ABCD'[j]}.</b> <Opt o={o} />
                </button>
              ))}
            </div>
            {chk(k, a1[i] !== null)}
            {sh && <LoiGiai kieu="mc" g={kho[khoa(q)]} dung={a1[i] === q.ans} opts={q.opts} ans={q.ans} chon={a1[i]} ngan={<Rich s={q.sol} />} />}
          </li>
        ); })}
      </ol>
      <h3 className="ex-h">Phần II. Trắc nghiệm đúng sai</h3>
      <ol className="qz">
        {e.p2.map((q, i) => {
          const k = '2-' + i, sh = show(k);
          const n = q.it.filter(([, v], j) => a2[i][j] === v).length;
          return (
            <li key={i} className={sh ? (n === 4 ? 'ok' : 'no') : ''}>
              <Stem n={i + 1} q={q} />
              <div className="tf">
                {q.it.map(([s, v], j) => (
                  <div key={j} className={'tf-row' + (sh ? (a2[i][j] === v ? ' ok' : ' no') : '')}>
                    <span><b>{'abcd'[j]})</b> <Rich s={s} /></span>
                    <span className="tf-b">
                      {[true, false].map(b => <button key={String(b)} type="button" disabled={sh} className={'tg' + (a2[i][j] === b ? ' on' : '') + (sh && v === b ? ' right' : '')} onClick={() => setA2(a2.map((r, x) => x === i ? r.map((c, y) => y === j ? b : c) : r))}>{b ? 'Đúng' : 'Sai'}</button>)}
                    </span>
                  </div>
                ))}
              </div>
              {chk(k, a2[i].some(x => x !== null))}
              {sh && <LoiGiai kieu="tf" g={kho[khoa(q)]} dung={n === 4} dau={`Được ${vn(tfPts(n))} điểm.`} it={q.it} chon={a2[i]} ngan={<Rich s={q.sol} />} />}
            </li>
          );
        })}
      </ol>
      <h3 className="ex-h">Phần III. Trả lời ngắn</h3>
      <ol className="qz">
        {e.p3.map((q, i) => { const k = '3-' + i, sh = show(k); return (
          <li key={i} className={sh ? (ok3(i) ? 'ok' : 'no') : ''}>
            <Stem n={i + 1} q={q} />
            <input className="sa-in" inputMode="decimal" disabled={sh} value={a3[i]} placeholder="Đáp số" aria-label={'Đáp số câu ' + (i + 1)} onChange={ev => setA3(a3.map((x, y) => y === i ? ev.target.value : x))} />
            {chk(k, a3[i].trim() !== '')}
            {sh && <LoiGiai kieu="sa" g={kho[khoa(q)]} dung={ok3(i)} ans={vn(q.ans)} chon={a3[i]} ngan={<Rich s={q.sol} />} />}
          </li>
        ); })}
      </ol>
      {done && printBtns}
      {paper}
    </div>
  );
}
