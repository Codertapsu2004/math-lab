import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Rich } from '../../ui/Quiz';
import { Toggle } from '../../ui/Slider';

/* ---------- Khởi động: câu nào là mệnh đề ---------- */
const SENT: [string, 0 | 1 | 2, string][] = [
  ['Hà Nội là thủ đô của Việt Nam.', 0, 'Câu khẳng định có tính đúng sai rõ ràng, và nó đúng.'],
  ['\\(5\\) là số chẵn.', 1, 'Câu khẳng định, và nó sai.'],
  ['Hôm nay trời đẹp quá!', 2, 'Câu cảm thán, không có tính đúng sai.'],
  ['Bạn đã làm bài tập chưa?', 2, 'Câu hỏi không phải mệnh đề.'],
  ['\\(2 + 3 = 5\\).', 0, 'Khẳng định đúng.'],
  ['\\(x + 1 > 3\\).', 2, 'Chưa biết \\(x\\) nên chưa xác định được đúng sai. Đây là mệnh đề chứa biến, chưa phải mệnh đề.'],
  ['\\(\\sqrt{2}\\) là số hữu tỉ.', 1, '\\(\\sqrt{2}\\) là số vô tỉ, nên khẳng định sai.'],
];
const LAB = ['Mệnh đề đúng', 'Mệnh đề sai', 'Không là mệnh đề'];
export function Sorter() {
  const [a, setA] = useState<(number | null)[]>(SENT.map(() => null));
  const [done, setDone] = useState(false);
  const ok = SENT.filter(([, k], i) => a[i] === k).length;
  const solved = useSolved();
  return (
    <div className="judge">
      {solved ? <p>Xếp lại mỗi câu vào đúng nhóm rồi bấm Kiểm tra. Nhớ: một <b>mệnh đề</b> là câu khẳng định đúng hoặc sai, không thể vừa đúng vừa sai.</p>
        : <p>Trong toán học, có những câu ta nói được ngay là đúng hay sai, có những câu thì không. Theo em, mỗi câu dưới đây thuộc nhóm nào? Cứ xếp theo cảm nhận, học xong bài em sẽ tự kiểm tra lại.</p>}
      {SENT.map(([s, k, why], i) => (
        <div key={i} className={'sort-row' + (done ? (a[i] === k ? ' ok' : ' no') : '')}>
          <span><Rich s={s} />{done && <small className="jw"><b>{LAB[k]}.</b> <Rich s={why} /></small>}</span>
          <span className="sort-b">{LAB.map((l, j) => <button key={j} type="button" disabled={done} className={'tg' + (a[i] === j ? ' on' : '') + (done && j === k ? ' right' : '')} onClick={() => setA(a.map((x, q) => q === i ? j : x))}>{l}</button>)}</span>
        </div>
      ))}
      <div className="fig-btns">
        {!solved ? <span className="muted small">{a.some(x => x === null) ? 'Chọn nhóm cho từng câu.' : 'Đã ghi lại lựa chọn của em.'}</span> : done ? <><b className={ok === SENT.length ? 'fb ok' : 'fb no'}>Đúng {ok}/{SENT.length} câu</b><button type="button" className="tg" onClick={() => { setA(SENT.map(() => null)); setDone(false); }}>Làm lại</button></>
          : <button type="button" className="tg on" disabled={a.some(x => x === null)} onClick={() => setDone(true)}>Kiểm tra</button>}
      </div>
    </div>
  );
}

/* ---------- Bảng chân trị của phủ định, kéo theo, tương đương ---------- */
const PAIRS: { P: string; Q: string; note: string }[] = [
  { P: 'Tam giác ABC có ba góc bằng nhau', Q: 'Tam giác ABC đều', note: 'Hai mệnh đề này luôn cùng đúng hoặc cùng sai, nên P ⇔ Q đúng với mọi tam giác.' },
  { P: 'Số tự nhiên n chia hết cho 6', Q: 'n chia hết cho 3', note: 'P ⇒ Q luôn đúng, nhưng Q ⇒ P có lúc sai (n = 9).' },
  { P: 'Trời mưa', Q: 'Đường ướt', note: 'Mệnh đề "nếu trời mưa thì đường ướt" chỉ sai khi trời mưa mà đường lại khô.' },
];
const T = (b: boolean) => b ? 'Đ' : 'S';
export function TruthLab() {
  const [k, setK] = useState(0);
  const [p, setP] = useState(true), [q, setQ] = useState(false);
  const pr = PAIRS[k];
  const rows: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
  return (
    <div className="fig">
      <div className="fig-btns">{PAIRS.map((x, i) => <Toggle key={i} on={k === i} set={() => setK(i)}>Cặp {i + 1}</Toggle>)}</div>
      <div className="card" style={{ padding: '10px 14px' }}>
        <p style={{ margin: 0 }}><b>P:</b> {pr.P}.<br /><b>Q:</b> {pr.Q}.</p>
      </div>
      <div className="fig-btns">
        <Toggle on={p} set={setP}>P {p ? 'đúng' : 'sai'}</Toggle>
        <Toggle on={q} set={setQ}>Q {q ? 'đúng' : 'sai'}</Toggle>
      </div>
      <div className="vt-w"><table className="vt tt"><tbody>
        <tr><th><M t="P" /></th><th><M t="Q" /></th><th><M t="\overline{P}" /></th><th><M t="P \Rightarrow Q" /></th><th><M t="Q \Rightarrow P" /></th><th><M t="P \Leftrightarrow Q" /></th></tr>
        {rows.map(([a, b], i) => {
          const cur = a === p && b === q, c = cur ? ' cur' : '';
          const v = [a, b, !a, !a || b, !b || a, a === b];
          return <tr key={i}>{v.map((x, j) => <td key={j} className={(x ? 't' : 'f') + c}>{T(x)}</td>)}</tr>;
        })}
      </tbody></table></div>
      <p className="fig-eq"><span><M t="P \Rightarrow Q" /> đang <b>{!p || q ? 'đúng' : 'sai'}</b>. {pr.note}</span></p>
    </div>
  );
}

/* ---------- Kí hiệu với mọi, tồn tại trên một tập số nhỏ ---------- */
const PRED: { t: string; f: (x: number) => boolean; neg: string }[] = [
  { t: 'x^2 \\ge 0', f: x => x * x >= 0, neg: 'x^2 < 0' },
  { t: 'x^2 > 4', f: x => x * x > 4, neg: 'x^2 \\le 4' },
  { t: 'x + 1 = 3', f: x => x + 1 === 3, neg: 'x + 1 \\ne 3' },
  { t: 'x^2 + 1 = 0', f: x => x * x + 1 === 0, neg: 'x^2 + 1 \\ne 0' },
  { t: 'x^2 \\ne x', f: x => x * x !== x, neg: 'x^2 = x' },
];
const XS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
export function QuantLab() {
  const [k, setK] = useState(1);
  const [all, setAll] = useState(true);
  const [neg, setNeg] = useState(false);
  const pr = PRED[k];
  const ok = XS.map(pr.f);
  const val = all ? ok.every(Boolean) : ok.some(Boolean);
  const wit = all ? XS.find((_, i) => !ok[i]) : XS.find((_, i) => ok[i]);
  const shown = neg ? !val : val;
  const S = 'X = \\{-5;\\,-4;\\,\\dots;\\,5\\}';
  const stmt = neg ? `${all ? '\\exists' : '\\forall'}\\, x \\in X,\\ ${pr.neg}` : `${all ? '\\forall' : '\\exists'}\\, x \\in X,\\ ${pr.t}`;
  return (
    <div className="fig">
      <div className="fig-btns">{PRED.map((x, i) => <Toggle key={i} on={k === i} set={() => setK(i)}><M t={x.t} /></Toggle>)}</div>
      <div className="fig-btns">
        <Toggle on={all} set={() => setAll(true)}>Với mọi <M t="\forall" /></Toggle>
        <Toggle on={!all} set={() => setAll(false)}>Tồn tại <M t="\exists" /></Toggle>
        <Toggle on={neg} set={setNeg}>Lấy phủ định</Toggle>
      </div>
      <p className="fig-eq"><M t={stmt} /></p>
      <div className="qdots" aria-label={'Kiểm tra từng phần tử của ' + S}>
        {XS.map((x, i) => <span key={x} className={'qdot ' + (ok[i] ? 't' : 'f') + (x === wit ? ' hl' : '')}>{x}</span>)}
      </div>
      <p className="muted" style={{ margin: 0 }}>Ô xanh: <M t={pr.t} /> đúng tại số đó. Ô đỏ: sai. Ô viền vàng là {all ? 'phản ví dụ' : 'ví dụ'} đầu tiên tìm được.</p>
      <p className={'fb ' + (shown ? 'ok' : 'no')}>Mệnh đề trên {shown ? 'ĐÚNG' : 'SAI'} trên tập <M t={S} />.
        {!neg && (all ? (val ? ' Mọi ô đều xanh.' : ` Chỉ cần một ô đỏ (x = ${wit}) là đủ bác bỏ.`) : (val ? ` Có ít nhất một ô xanh (x = ${wit}).` : ' Không có ô xanh nào.'))}
        {neg && ' Phủ định luôn có giá trị ngược với mệnh đề ban đầu.'}</p>
    </div>
  );
}
