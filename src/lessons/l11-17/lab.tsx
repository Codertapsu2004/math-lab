import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg, Path, useSc } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

/* ---------- Khởi động: vẽ không nhấc bút ---------- */
export function PenLab() {
  const [k, setK] = useState(0);
  const walk = { x0: -0.5, x1: 6.5, y0: -0.5, y1: 4.5 };
  const post = { x0: -60, x1: 560, y0: -5, y1: 45 };
  return (
    <div className="fig nw">
      <div className="seg-tabs">
        <button type="button" className={k === 0 ? 'on' : ''} onClick={() => setK(0)}>Quãng đường đi bộ</button>
        <button type="button" className={k === 1 ? 'on' : ''} onClick={() => setK(1)}>Cước gửi bưu phẩm</button>
      </div>
      {k === 0 ? <>
        <Plane v={walk} H={260} ystep={1} ylabel={1}>
          <Curve f={t => (t < 2 ? 0.8 * t : t < 3 ? 1.6 : Math.min(4.1, 1.6 + 0.8 * (t - 3)))} from={0} to={6} />
        </Plane>
        <p className="fig-eq ok" style={{ margin: 0 }}><span>Quãng đường (km) theo thời gian (chục phút). Đi, dừng nghỉ, rồi đi tiếp: đồ thị liền một nét, vẽ được mà không nhấc bút.<Sol> Hàm số như vậy là hàm <b>liên tục</b>.</Sol></span></p>
      </> : <>
        <Plane v={post} H={260} step={50} label={100} ystep={5} ylabel={10}>
          {[[0, 100, 12], [100, 250, 18], [250, 500, 26]].map(([a, b, c], i) => <g key={i}><Seg x1={a} y1={c} x2={b} y2={c} cls="cv" /><Dot x={a} y={c} r={6} cls="dt dt-o" /><Dot x={b} y={c} r={6} cls="dt dt-c" /></g>)}
        </Plane>
        <p className="fig-eq" style={{ margin: 0 }}><span>Cước (nghìn đồng) theo khối lượng (gam), số liệu giả định. Qua mốc 100 g hay 250 g giá nhảy bậc: phải nhấc bút.<Sol> Hàm số này <b>gián đoạn</b> tại các mốc đó.</Sol></span></p>
      </>}
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Một đồ thị vẽ liền một nét, một đồ thị phải nhấc bút. Có cách nào nói chính xác sự khác nhau đó bằng toán học, không cần nhìn hình?</p></Unsol>
    </div>
  );
}

/* ---------- Thao tác: chọn m để hàm liên tục ---------- */
export function MendLab() {
  const [k, setK] = useState(0), [m, setM] = useState(1), [n, setN] = useState(1);
  const ok0 = m === 4, ok1 = n === -1;
  return (
    <div className="fig nw">
      <div className="seg-tabs">
        <button type="button" className={k === 0 ? 'on' : ''} onClick={() => setK(0)}>Vá lỗ thủng</button>
        <button type="button" className={k === 1 ? 'on' : ''} onClick={() => setK(1)}>Nối hai đoạn</button>
      </div>
      {k === 0 ? <>
        <p className="fig-eq" style={{ margin: 0 }}><M t={`f(x) = \\begin{cases} \\dfrac{x^2 - 4}{x - 2} & x \\ne 2\\\\ ${tx(m, 1)} & x = 2\\end{cases}`} /></p>
        <Plane v={{ x0: -1, x1: 4.5, y0: -0.6, y1: 6.6 }} H={300} step={0.5} label={1} ystep={0.5} ylabel={1}>
          <Curve f={x => x + 2} />
          {!ok0 && <Dot x={2} y={4} r={7} cls="dt dt-o" />}
          <Dot x={2} y={m} r={7} cls={ok0 ? 'dt dt-ok' : 'dt dt-v'} />
        </Plane>
        <div className="fig-ctl"><Slider label={<>Giá trị <M t={`f(2) = ${tx(m, 1)}`} /></>} v={m} set={setM} min={0} max={6} step={0.5} show={String(m).replace('.', ',')} /></div>
        <p className={'fig-eq' + (ok0 ? ' ok' : '')} style={{ margin: 0 }}><span><M t="\lim_{x \to 2} f(x) = \lim_{x \to 2} (x + 2) = 4" />. {ok0 ? <>Bây giờ <M t="f(2) = 4" /> bằng giới hạn: lỗ đã được vá, <M t="f" /> liên tục tại 2.</> : <>Nhưng <M t={`f(2) = ${tx(m, 1)} \\ne 4`} />, nên <M t="f" /> gián đoạn tại 2.</>}</span></p>
      </> : <>
        <p className="fig-eq" style={{ margin: 0 }}><M t={`f(x) = \\begin{cases} x^2 + 1 & x \\le 1\\\\ 3x ${n < 0 ? '-' : '+'} ${tx(Math.abs(n), 1)} & x > 1\\end{cases}`} /></p>
        <Plane v={{ x0: -2, x1: 3.5, y0: -1.5, y1: 9.5 }} H={300} step={0.5} label={1} ystep={1} ylabel={1}>
          <Curve f={x => x * x + 1} to={1} />
          <Curve f={x => 3 * x + n} from={1} />
          <Dot x={1} y={2} r={7} cls={ok1 ? 'dt dt-ok' : 'dt dt-c'} />
          {!ok1 && <Dot x={1} y={3 + n} r={7} cls="dt dt-o" />}
        </Plane>
        <div className="fig-ctl"><Slider label={<M t={`m = ${tx(n, 1)}`} />} v={n} set={setN} min={-3} max={3} step={0.5} show={String(n).replace('.', ',')} /></div>
        <p className={'fig-eq' + (ok1 ? ' ok' : '')} style={{ margin: 0 }}><span>Bên trái tới <M t="f(1) = 2" />, bên phải tới <M t={`3 + m = ${tx(3 + n, 1)}`} />. {ok1 ? <>Hai đầu khớp nhau, <M t="f" /> liên tục tại 1.</> : <>Hai đầu chưa khớp, đồ thị bị đứt tại <M t="x = 1" />.</>}</span></p>
      </>}
    </div>
  );
}

/* ---------- Quan sát: chia đôi khoảng tìm nghiệm ---------- */
function Ivl({ a, b }: { a: number; b: number }) {
  const s = useSc();
  return <rect x={s.X(a)} width={s.X(b) - s.X(a)} y={0} height={s.H} className="ivl3" />;
}
export function BisectLab() {
  const [k, setK] = useState(0);
  const f = (x: number) => x ** 3 + x - 1;
  let a = 0, b = 1;
  const rows: [number, number, number][] = [];
  for (let i = 0; i < k; i++) { const c = (a + b) / 2; rows.push([a, b, c]); if (f(a) * f(c) <= 0) b = c; else a = c; }
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hàm <M t="f(x) = x^3 + x - 1" /> liên tục, <M t="f(0) = -1 < 0" />, <M t="f(1) = 1 > 0" />. Đồ thị liền nét đi từ dưới trục lên trên trục, nên phải cắt trục hoành ở đâu đó trong <M t="(0;\ 1)" />.</p>
      <Plane v={{ x0: -0.3, x1: 1.3, y0: -1.4, y1: 1.4 }} H={300} step={0.1} label={0.5} ystep={0.25} ylabel={0.5}>
        <Ivl a={a} b={b} />
        <Curve f={f} />
        <Dot x={a} y={f(a)} r={6} cls="dt dt-out" /><Dot x={b} y={f(b)} r={6} cls="dt dt-in" />
        <Path pts={[[a, 0], [b, 0]]} cls="cv-2" />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Số lần chia đôi: {k}</>} v={k} set={setK} min={0} max={10} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Nghiệm nằm trong <M t={`(${tx(a, 4)};\\ ${tx(b, 4)})`} />, khoảng dài <M t={`${tx(b - a, 4)}`} />. {k ? <>Lần vừa rồi lấy trung điểm <M t={`c = ${tx(rows[k - 1][2], 4)}`} /> và giữ nửa có hai đầu trái dấu.</> : <>Bấm tăng số lần để chia đôi khoảng.</>}</span></p>
    </div>
  );
}
