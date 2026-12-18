import { useId, useState } from 'react';
import { Box } from '../ui/Lesson';
import { M, MB } from '../ui/M';
import { Plane, Curve, Dot, Seg, VLine, type View } from '../ui/Plane';
import { Slider } from '../ui/Slider';
import { Reveal } from '../ui/Reveal';
import { Stepper, Drill, Summary, pickOne, type DrillQ } from '../ui/kit';
import { nf } from '../ui/Fn';
import { LifePage, Guess, vnd } from './shell';

/** Tấm bìa a × b cắt bốn góc vuông cạnh x (vẽ theo tỉ lệ). */
function Net({ a, b, x }: { a: number; b: number; x: number }) {
  const S = 300 / Math.max(a, b), W = b * S, H = a * S, c = x * S, P = 16;
  return (
    <svg viewBox={`${-P} ${-P} ${W + 2 * P} ${H + 2 * P}`} className="net" role="img" aria-label="Tấm bìa cắt bốn góc">
      <rect width={W} height={H} className="net-sheet" />
      {[[0, 0], [W - c, 0], [0, H - c], [W - c, H - c]].map(([u, v], i) => <rect key={i} x={u} y={v} width={c} height={c} className="net-cut" />)}
      <rect x={c} y={c} width={Math.max(0, W - 2 * c)} height={Math.max(0, H - 2 * c)} className="net-base" />
      <path d={`M${c} 0V${H}M${W - c} 0V${H}M0 ${c}H${W}M0 ${H - c}H${W}`} className="net-fold" />
      <text x={c / 2} y={c + 16} textAnchor="middle" className="net-t">x</text>
      <text x={W / 2} y={H - 6} textAnchor="middle" className="net-t">{nf(b, 0)} cm</text>
    </svg>
  );
}

/** Hộp sau khi gấp, vẽ phối cảnh đơn giản. */
function BoxView({ a, b, x }: { a: number; b: number; x: number }) {
  const S = 210 / Math.max(a, b), L = (b - 2 * x) * S, D = (a - 2 * x) * S * 0.5, Hh = x * S, ox = 20, oy = 30 + D;
  const cid = 'bx' + useId().replace(/:/g, '');
  const p = (u: number, v: number) => `${(ox + u).toFixed(1)} ${(oy + v).toFixed(1)}`;
  return (
    <svg viewBox="0 0 300 220" className="boxv" role="img" aria-label="Hộp sau khi gấp">
      <defs><clipPath id={cid}><path d={`M${p(0, 0)}L${p(L, 0)}L${p(L + D, -D)}L${p(D, -D)}Z`} /></clipPath></defs>
      <path d={`M${p(0, Hh)}L${p(L, Hh)}L${p(L + D, Hh - D)}L${p(L + D, -D)}L${p(D, -D)}L${p(0, 0)}Z`} className="bx-out" />
      <g clipPath={`url(#${cid})`}>
        <path d={`M${p(D, -D)}L${p(L + D, -D)}L${p(L + D, Hh - D)}L${p(D, Hh - D)}Z`} className="bx-back" />
        <path d={`M${p(0, 0)}L${p(D, -D)}L${p(D, Hh - D)}L${p(0, Hh)}Z`} className="bx-side" />
        <path d={`M${p(0, Hh)}L${p(D, Hh - D)}L${p(L + D, Hh - D)}L${p(L, Hh)}Z`} className="bx-floor" />
      </g>
      <path d={`M${p(0, 0)}L${p(L, 0)}L${p(L + D, -D)}L${p(D, -D)}Z`} className="bx-rim" />
      <path d={`M${p(L, 0)}L${p(L, Hh)}`} className="bx-edge" />
    </svg>
  );
}

function Lab() {
  const [a, setA] = useState(30);
  const [b, setB] = useState(30);
  const [x, setX] = useState(3);
  const m = Math.min(a, b) / 2;
  const xx = Math.min(x, m - 0.25);
  const V = (t: number) => t * (a - 2 * t) * (b - 2 * t);
  const best = (a + b - Math.sqrt(a * a - a * b + b * b)) / 6, Vb = V(best);
  const k10 = Math.pow(10, Math.floor(Math.log10(Vb))), ys = Vb / k10 < 3 ? k10 / 2 : k10;
  const view: View = { x0: -m * 0.14, x1: m + 0.5, y0: -Vb * 0.12, y1: Vb * 1.25 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Kéo <M t="x" /> để cắt góc to hay nhỏ. Hộp thay đổi ngay bên cạnh, đồ thị cho biết thể tích. Có thể đổi cả kích thước tấm bìa.</p>
        <div className="fig-ctl">
          <Slider label="Cạnh góc cắt x (cm)" v={xx} set={setX} min={0.5} max={m - 0.5} step={0.25} show={nf(xx, 2)} />
          <Slider label="Chiều rộng bìa (cm)" v={a} set={setA} min={12} max={40} step={1} color="var(--grape)" />
          <Slider label="Chiều dài bìa (cm)" v={b} set={setB} min={12} max={60} step={1} color="var(--mint)" />
        </div>
        <div className="calc">
          <span>Đáy {nf(b - 2 * xx, 2)} × {nf(a - 2 * xx, 2)} cm, cao {nf(xx, 2)} cm</span>
          <span>Thể tích: <b className="num">{vnd(V(xx))} cm³</b></span>
        </div>
        <Reveal q="Cắt bao nhiêu thì hộp đựng nhiều nhất?"><p>Với tấm bìa này, cắt <b>x ≈ {nf(best, 2)} cm</b>, thể tích lớn nhất khoảng <b>{vnd(Vb)} cm³</b>.{a === b && <> Với bìa vuông cạnh <M t="a" />, luôn có <M t="x = a/6" />.</>}</p></Reveal>
      </div>
      <div className="step-fig fig">
        <div className="duo"><Net a={a} b={b} x={xx} /><BoxView a={a} b={b} x={xx} /></div>
        <Plane v={view} step={1} label={m > 10 ? 5 : 2} ystep={ys} ylabel={ys} H={260} aria="Thể tích theo x">
          <Curve f={V} from={0} to={m} />
          <VLine x={best} />
          <Seg x1={xx} y1={0} x2={xx} y2={V(xx)} cls="sg-dash" />
          <Dot x={best} y={Vb} cls="dt dt-v" />
          <Dot x={xx} y={V(xx)} label="V" />
        </Plane>
      </div>
    </div>
  );
}

function gen(): DrillQ {
  const a = pickOne([12, 18, 24, 30, 36, 42, 48, 60]), ask = pickOne(['x', 'V'] as const);
  const x = a / 6, V = 2 * a ** 3 / 27;
  return ask === 'x'
    ? { q: <>Từ tấm bìa vuông cạnh <b>{a} cm</b>, cắt bốn góc là bốn hình vuông bằng nhau rồi gấp thành hộp không nắp. Cạnh hình vuông cắt đi bằng bao nhiêu cm để hộp có thể tích lớn nhất?</>, ans: x, why: <><M t={`x = \\tfrac{a}{6} = \\tfrac{${a}}{6} = ${x}`} /> cm.</> }
    : { q: <>Từ tấm bìa vuông cạnh <b>{a} cm</b>, gấp hộp không nắp bằng cách cắt bốn góc vuông. Thể tích lớn nhất của hộp là bao nhiêu cm³?</>, ans: V, why: <>Cắt <M t={`x = ${x}`} />: <M t={`V = ${x}\\cdot ${a - 2 * x}^2 = ${V}`} /> cm³.</> };
}

export default function HopGiay({ part }: { part?: string }) {
  const parts = [
    { id: 'cau-hoi', t: 'Câu hỏi: cắt góc to hay nhỏ?', el: <>
      <p>Bạn có một tấm bìa vuông cạnh <b>30 cm</b>. Cắt bỏ bốn hình vuông bằng nhau ở bốn góc rồi gấp các mép lên thành một chiếc hộp không nắp để đựng kẹo.</p>
      <div className="duo net-duo"><Net a={30} b={30} x={5} /><BoxView a={30} b={30} x={5} /></div>
      <Guess q="Cắt góc như thế nào thì hộp đựng được nhiều nhất?" opts={['Cắt thật nhỏ', 'Cắt vừa phải', 'Cắt thật to']}
        after={i => <p className="fb">{i === 1 ? 'Đúng hướng! ' : ''}Cắt nhỏ thì đáy rộng nhưng hộp quá thấp; cắt to thì hộp cao nhưng đáy bé tí. Đạo hàm sẽ cho con số chính xác.</p>} />
    </> },
    { id: 'mo-hinh', t: 'Dựng mô hình', el: <>
      <p>Gọi <M t="x" /> (cm) là cạnh hình vuông cắt đi, điều kiện <M t="0 < x < 15" />.</p>
      <Box k="note" t="Kích thước hộp"><p>Đáy là hình vuông cạnh <M t="30 - 2x" />, chiều cao là <M t="x" />.</p></Box>
      <Box k="key" t="Thể tích"><MB t="V(x) = x(30 - 2x)^2 = 4x^3 - 120x^2 + 900x,\quad 0 < x < 15." /></Box>
    </> },
    { id: 'thi-nghiem', t: 'Thí nghiệm: cắt thử, gấp thử', el: <Lab /> },
    { id: 'loi-giai', t: 'Lời giải bằng đạo hàm', el: <>
      <Stepper title="Tìm giá trị lớn nhất của V(x) trên (0; 15)" steps={[
        <>Đạo hàm: <M t="V'(x) = 12x^2 - 240x + 900 = 12(x - 5)(x - 15)." /></>,
        <>Trên <M t="(0;15)" />: <M t="V'(x) = 0 \iff x = 5" />.</>,
        <>Bảng biến thiên: <M t="V' > 0" /> trên <M t="(0;5)" />, <M t="V' < 0" /> trên <M t="(5;15)" />, nên <M t="V" /> đạt cực đại tại <M t="x = 5" />.</>,
        <><M t="V(5) = 5\cdot 20^2 = 2000" /> cm³.</>,
        <>Kết luận: cắt bốn góc vuông cạnh <b>5 cm</b>, hộp đựng được nhiều nhất <b>2 000 cm³</b> (2 lít).</>,
      ]} />
    </> },
    { id: 'tong-quat', t: 'Tổng quát cho bìa cạnh a', el: <>
      <p>Làm lại với tấm bìa vuông cạnh <M t="a" />: <M t="V(x) = x(a - 2x)^2" />, <M t="V'(x) = (a - 2x)(a - 6x)" />.</p>
      <Box k="key" t="Kết quả đẹp"><MB t="x = \dfrac{a}{6},\qquad V_{\max} = \dfrac{2a^3}{27}." /></Box>
      <Reveal q="Bìa hình chữ nhật thì sao?"><p>Với bìa <M t="a \times b" />: <M t="V = x(a-2x)(b-2x)" />. Giải <M t="V' = 0" /> được <M t="x = \dfrac{a + b - \sqrt{a^2 - ab + b^2}}{6}" />. Bạn kiểm tra lại bằng thanh trượt ở phần Thí nghiệm.</p></Reveal>
    </> },
    { id: 'tu-lam', t: 'Tự làm', el: <><p>Nhập đáp số (số nguyên).</p><Drill gen={gen} /></> },
    { id: 'ghi-nho', t: 'Ghi nhớ', el: <Summary items={[
      ['Mô hình', <>Thể tích = cạnh cắt × diện tích đáy còn lại, đặt điều kiện cho <M t="x" />.</>],
      ['Lớn nhất', <>Giải <M t="V' = 0" />, lập bảng biến thiên trên khoảng điều kiện.</>],
      ['Bìa vuông', <>Cắt <M t="a/6" />, thể tích lớn nhất <M t="2a^3/27" />.</>],
    ]} /> },
  ];
  return <LifePage title="Làm hộp giấy đựng được nhiều nhất" tag="Lớp 12 · Ứng dụng đạo hàm" lead="Cắt bốn góc tấm bìa rồi gấp thành hộp. Cắt bao nhiêu là vừa? Đạo hàm trả lời chính xác." parts={parts} part={part} />;
}
