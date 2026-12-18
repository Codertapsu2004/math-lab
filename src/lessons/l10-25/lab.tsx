import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { C } from '../l10-24/lab';

/* ---------- Khởi động: hình vuông cạnh a + b ---------- */
export function Square() {
  const [a, setA] = useState(5), [b, setB] = useState(3), u = 300 / 10, s = (a + b) * u, x0 = 20, y0 = 14;
  const r = (x: number, y: number, w: number, h: number, cls: string, t: string) => <g><rect x={x0 + x} y={y0 + y} width={w} height={h} className={'sq ' + cls} />{w > 26 && h > 22 && <text x={x0 + x + w / 2} y={y0 + y + h / 2 + 6} textAnchor="middle" className="sq-t">{t}</text>}</g>;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một mảnh vườn hình vuông cạnh <M t="a + b" /> được chia thành bốn ô. Hãy kéo <M t="a" /> và <M t="b" /> rồi cộng diện tích các ô.</p>
      <svg className="sc" viewBox={`0 0 ${Math.max(340, s + 40)} ${s + 28}`} style={{ maxWidth: 420 }} role="img" aria-label="Hình vuông cạnh a + b">
        {r(0, 0, a * u, a * u, 's1', 'a²')}{r(a * u, 0, b * u, a * u, 's2', 'ab')}{r(0, a * u, a * u, b * u, 's2', 'ab')}{r(a * u, a * u, b * u, b * u, 's3', 'b²')}
      </svg>
      <div className="fig-ctl">
        <Slider label={<M t={`a = ${a}`} />} v={a} set={setA} min={1} max={5} step={1} />
        <Slider label={<M t={`b = ${b}`} />} v={b} set={setB} min={1} max={5} step={1} />
      </div>
      <Unsol><p className="fig-eq"><span>Diện tích cả mảnh vườn bằng tổng diện tích bốn ô. Vậy <M t="(a + b)^2" /> viết thành tổng như thế nào? Còn <M t="(a + b)^4" />, <M t="(a + b)^5" /> thì sao, các hệ số đến từ đâu?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`(${a} + ${b})^2 = ${(a + b) ** 2} = ${a * a} + 2\\cdot ${a * b} + ${b * b} = a^2 + 2ab + b^2`} /></p>
      <p className="muted" style={{ margin: 0 }}>Hai ô <M t="ab" /> giống hệt nhau, đó là lí do có hệ số 2. Với lũy thừa bậc cao hơn, các hệ số đến từ tam giác Pascal và công thức nhị thức Newton.</p></Sol>
    </div>
  );
}

/* ---------- Tam giác Pascal ---------- */
export function PascalLab() {
  const [n, setN] = useState(4), [k, setK] = useState(2), R = 7;
  const W = 640, row = 40, H = (R + 1) * row + 16, cw = 62;
  const terms = Array.from({ length: n + 1 }, (_, i) => {
    const c = C(n, i), ea = n - i, eb = i;
    const pa = ea === 0 ? '' : ea === 1 ? 'a' : `a^{${ea}}`, pb = eb === 0 ? '' : eb === 1 ? 'b' : `b^{${eb}}`;
    const body = (c === 1 ? '' : c) + pa + pb;
    return i === k ? `\\boxed{${body || '1'}}` : body || '1';
  });
  return (
    <div className="fig nw">
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tam giác Pascal">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        {Array.from({ length: R + 1 }, (_, r) => Array.from({ length: r + 1 }, (_, j) => {
          const x = W / 2 + (j - r / 2) * cw, y = 28 + r * row, on = r === n, hot = on && j === k;
          const par = r === n && j === k && n > 0;
          return <g key={r + '-' + j} className={'pc' + (on ? ' on' : '') + (hot ? ' hot' : '')} onClick={() => { setN(r); setK(j); }}>
            {par && j > 0 && <line x1={x} y1={y} x2={x - cw / 2} y2={y - row} className="pc-l" />}
            {par && j < r && <line x1={x} y1={y} x2={x + cw / 2} y2={y - row} className="pc-l" />}
            <rect x={x - 25} y={y - 15} width={50} height={30} rx={8} /><text x={x} y={y + 6} textAnchor="middle">{C(r, j)}</text>
          </g>;
        }))}
      </svg>
      <p className="fig-eq"><M t={`(a + b)^{${n}} = ${terms.join(' + ')}`} /></p>
      <p className="fig-eq"><M t={`C_{${n}}^{${k}} = ${C(n, k)}${n > 0 && k > 0 && k < n ? `= C_{${n - 1}}^{${k - 1}} + C_{${n - 1}}^{${k}} = ${C(n - 1, k - 1)} + ${C(n - 1, k)}` : ''}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Bấm vào một ô bất kì. Hàng thứ <M t="n" /> (đếm từ 0) cho các hệ số của <M t="(a + b)^n" />; mỗi số bằng tổng hai số ngay phía trên nó.</p>
    </div>
  );
}

/* ---------- Khai triển (x + c)^n ---------- */
export function ExpandLab() {
  const [n, setN] = useState(4), [c, setC] = useState(2);
  const coef = Array.from({ length: n + 1 }, (_, i) => C(n, i) * c ** i); // hệ số của x^{n-i}
  const show = coef.map((v, i) => ({ v, e: n - i })).filter(t => t.v !== 0);
  const tex = show.map(({ v, e }, j) => {
    const sgn = v < 0 ? '-' : j ? '+' : '', a = Math.abs(v), xs = e === 0 ? '' : e === 1 ? 'x' : `x^{${e}}`;
    return `${sgn} ${a === 1 && xs ? '' : a}${xs}`;
  }).join(' ');
  const sum = coef.reduce((s, v) => s + v, 0);
  return (
    <div className="fig nw">
      <div className="fig-ctl">
        <Slider label={<M t={`n = ${n}`} />} v={n} set={setN} min={1} max={5} step={1} />
        <Slider label={<M t={`c = ${c}`} />} v={c} set={setC} min={-3} max={3} step={1} />
      </div>
      <p className="fig-eq"><M t={`(x ${c < 0 ? '-' : '+'} ${Math.abs(c)})^{${n}} = ${tex}`} /></p>
      <p className="fig-eq"><M t={`T_{k+1} = C_{${n}}^{k}\\,x^{${n} - k}\\,(${c})^{k},\\qquad \\text{tổng các hệ số} = (1 ${c < 0 ? '-' : '+'} ${Math.abs(c)})^{${n}} = ${sum}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Khi <M t="c" /> âm, các hệ số đổi dấu xen kẽ. Thay <M t="x = 1" /> vào hai vế để được tổng các hệ số.</p>
    </div>
  );
}
