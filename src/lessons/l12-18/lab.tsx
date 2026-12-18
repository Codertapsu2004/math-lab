import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';

export const n2 = (x: number) => x.toFixed(2).replace('.', '{,}');
export const n3 = (x: number) => x.toFixed(3).replace('.', '{,}');
export const sh = (x: number) => x.toFixed(2).replace('.', ',');

/** Một đám đông n chấm xếp lưới; cls(i) cho lớp màu, dim(i) làm mờ. */
export function Crowd({ n, cols = 20, cls, dim, aria, r = 8 }: { n: number; cols?: number; cls: (i: number) => string; dim?: (i: number) => boolean; aria: string; r?: number }) {
  const g = r * 2.6, rows = Math.ceil(n / cols), W = cols * g + 16, H = rows * g + 16;
  return <svg className="sc crowd" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
    <rect width={W} height={H} rx="10" className="pl-bg" />
    {Array.from({ length: n }, (_, i) => <circle key={i} cx={8 + g / 2 + (i % cols) * g} cy={8 + g / 2 + Math.floor(i / cols) * g} r={r} className={cls(i) + (dim && dim(i) ? ' dim' : '')} />)}
  </svg>;
}

/** Khởi động: lớp học 40 bạn, thu hẹp về nhóm nữ. */
export function ClassLab() {
  const [k, setK] = useState(0);
  const solved = useSolved();
  // 40 bạn: 0..17 nữ (18 bạn), trong đó 0..8 giỏi Toán (9); nam 18..39, trong đó 18..23 giỏi (6).
  const girl = (i: number) => i < 18, good = (i: number) => i < 9 || (i >= 18 && i < 24);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Lớp 12A có 40 bạn: 18 nữ, 22 nam. Có 15 bạn giỏi Toán (tô vàng), trong đó 9 bạn nữ. Gọi ngẫu nhiên một bạn. Nếu đã biết bạn đó là nữ, khả năng bạn ấy giỏi Toán là bao nhiêu?</p>
    <Tabs items={['Cả lớp', 'Biết là bạn nữ']} k={k} set={setK} />
    <Crowd n={40} cols={10} r={13} aria="Bốn mươi học sinh, tô vàng là giỏi Toán" cls={i => (good(i) ? 'c3' : girl(i) ? 'c2' : 'c1')} dim={i => k === 1 && !girl(i)} />
    <p className="fig-eq"><span>Chấm hồng là nữ, chấm xanh là nam, chấm vàng là bạn giỏi Toán: 9 chấm vàng đầu là nữ, 6 chấm sau là nam.</span></p>
    {k === 0 ? <p className="fig-eq ok"><span>Xét cả lớp: <M t="P(G) = \tfrac{15}{40} = 0{,}375" />.</span></p>
      : !solved ? <p className="fig-eq no"><span>Chỉ còn 18 bạn nữ là các khả năng. Khả năng bạn ấy giỏi Toán là bao nhiêu? Có giống khi xét cả lớp không?</span></p>
      : <p className="fig-eq ok"><span>Chỉ còn 18 bạn nữ là các khả năng: <M t="P(G \mid N) = \tfrac{9}{18} = 0{,}5" />. Biết thêm thông tin thì không gian mẫu thu hẹp lại.</span></p>}
  </div>;
}

/** Thao tác: bảng hai chiều, tính P(A|B). */
export function TableLab() {
  const [c, setC] = useState([12, 8, 6, 14]); // AB, AB̄, ĀB, ĀB̄
  const set = (i: number, d: number) => setC(c.map((v, j) => (j === i ? Math.max(0, Math.min(30, v + d)) : v)));
  const nB = c[0] + c[2], nA = c[0] + c[1], N = c[0] + c[1] + c[2] + c[3];
  const lab = ['A và B', 'A, không B', 'B, không A', 'Không A, không B'];
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Khảo sát người dùng một ứng dụng học tập. <M t="A" />: dùng mỗi ngày. <M t="B" />: điểm thi tăng. Bấm + và − để đổi số người ở từng ô.</p>
    <div className="pm-row">{c.map((v, i) => <span key={i}><button type="button" className="tg" onClick={() => set(i, -1)}>−</button><b>{lab[i]}: {v}</b><button type="button" className="tg" onClick={() => set(i, 1)}>+</button></span>)}</div>
    <table className="ct"><thead><tr><th></th><th>B</th><th>Không B</th><th>Tổng</th></tr></thead><tbody>
      <tr><th>A</th><td className="hl">{c[0]}</td><td>{c[1]}</td><td>{nA}</td></tr>
      <tr><th>Không A</th><td className="hb">{c[2]}</td><td>{c[3]}</td><td>{c[2] + c[3]}</td></tr>
      <tr><th>Tổng</th><td className="hb">{nB}</td><td>{c[1] + c[3]}</td><td>{N}</td></tr>
    </tbody></table>
    {nB > 0 && nA > 0 ? <p className="fig-eq ok"><span><M t={`P(A \\mid B) = \\dfrac{n(AB)}{n(B)} = \\dfrac{${c[0]}}{${nB}} \\approx ${n3(c[0] / nB)}`} />, còn <M t={`P(B \\mid A) = \\dfrac{${c[0]}}{${nA}} \\approx ${n3(c[0] / nA)}`} />. Hai số này thường khác nhau.</span></p>
      : <p className="fig-eq"><span>Cần có ít nhất một người thuộc <M t="A" /> và một người thuộc <M t="B" />.</span></p>}
  </div>;
}

/** Quan sát: mô hình diện tích cho P(B|A) và quy tắc nhân. */
export function AreaLab() {
  const [p, setP] = useState(0.4), [q1, setQ1] = useState(0.7), [q2, setQ2] = useState(0.3);
  const S = 260, x0 = 40, y0 = 20, wa = S * p;
  return <div className="fig nw">
    <svg className="sc" viewBox="0 0 420 320" role="img" aria-label="Hình vuông chia theo A và B">
      <rect width={420} height={320} rx="10" className="pl-bg" />
      <rect x={x0} y={y0} width={S} height={S} className="vn-u" />
      <rect x={x0} y={y0 + S * (1 - q1)} width={wa} height={S * q1} className="vn-hl" stroke="var(--ink)" strokeWidth={2} />
      <rect x={x0 + wa} y={y0 + S * (1 - q2)} width={S - wa} height={S * q2} fill="color-mix(in oklab,var(--accent) 30%,transparent)" />
      <line x1={x0 + wa} y1={y0} x2={x0 + wa} y2={y0 + S} stroke="var(--ink)" strokeWidth={2.5} />
      <text x={x0 + wa / 2} y={y0 + S + 22} textAnchor="middle" className="vn-t a">A: {sh(p)}</text>
      <text x={x0 + wa + (S - wa) / 2} y={y0 + S + 22} textAnchor="middle" className="vn-t">Ā: {sh(1 - p)}</text>
      <text x={x0 + wa / 2} y={y0 + S * (1 - q1 / 2) + 5} textAnchor="middle" className="vn-t">AB</text>
      <text x={x0 + S + 10} y={y0 + S * (1 - q2 / 2) + 5} className="vn-t b">B</text>
    </svg>
    <div className="fig-ctl">
      <Slider label={<M t="P(A)" />} v={p} set={setP} min={0.1} max={0.9} step={0.05} show={sh(p)} />
      <Slider label={<M t="P(B \mid A)" />} v={q1} set={setQ1} min={0} max={1} step={0.05} show={sh(q1)} />
      <Slider label={<M t="P(B \mid \overline A)" />} v={q2} set={setQ2} min={0} max={1} step={0.05} show={sh(q2)} />
    </div>
    <p className="fig-eq ok"><span><M t="P(B \mid A)" /> là tỉ lệ phần tô vàng trong cột <M t="A" />. Diện tích ô vàng: <M t={`P(AB) = P(A)\\cdot P(B \\mid A) = ${n2(p)}\\cdot ${n2(q1)} = ${n3(p * q1)}`} />.</span></p>
    {Math.abs(q1 - q2) < 1e-9 && <p className="fig-eq"><span>Hai cột cao bằng nhau: biết <M t="A" /> không làm đổi khả năng của <M t="B" />, tức <M t="A" /> và <M t="B" /> độc lập.</span></p>}
  </div>;
}

/** Ứng dụng: rút hai thẻ không hoàn lại. */
export function DrawLab() {
  const [r, setR] = useState(5), [b, setB] = useState(3);
  const n = r + b, W = 520, H = 280, x0 = 40, x1 = 210, x2 = 380;
  const ya = (a: boolean) => (a ? 80 : 200), yb = (a: boolean, c: boolean) => ya(a) + (c ? -42 : 42);
  const p1 = (a: boolean) => (a ? r : b) / n;
  const p2 = (a: boolean, c: boolean) => { const rr = r - (a ? 1 : 0), bb = b - (a ? 0 : 1); return (c ? rr : bb) / (n - 1); };
  const F = (a: boolean) => `${a ? r : b}/${n}`, G = (a: boolean, c: boolean) => `${(c ? r - (a ? 1 : 0) : b - (a ? 0 : 1))}/${n - 1}`;
  const L = [true, false];
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một hộp có {r} thẻ đỏ và {b} thẻ xanh. Rút lần lượt hai thẻ, không trả lại. Xác suất lần hai ra đỏ phụ thuộc vào lần một.</p>
    <svg className="sc tree" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sơ đồ cây rút hai thẻ">
      <rect width={W} height={H} rx="10" className="pl-bg" />
      {L.map(a => <g key={String(a)}>
        <line x1={x0} y1={140} x2={x1} y2={ya(a)} className={'br' + (a ? ' on' : '')} />
        <text x={(x0 + x1) / 2 - 6} y={(140 + ya(a)) / 2 + (a ? -10 : 22)}>{F(a)}</text>
        {L.map(c => <g key={String(c)}>
          <line x1={x1} y1={ya(a)} x2={x2} y2={yb(a, c)} className={'br' + (a && c ? ' on' : '')} />
          <text x={(x1 + x2) / 2} y={(ya(a) + yb(a, c)) / 2 + (c ? -8 : 18)}>{G(a, c)}</text>
          <circle cx={x2} cy={yb(a, c)} r={7} className={'nd' + (a && c ? ' on' : '')} />
          <text x={x2 + 14} y={yb(a, c) + 5}>{a ? 'Đ' : 'X'}{c ? 'Đ' : 'X'}: {sh(p1(a) * p2(a, c))}</text>
        </g>)}
        <circle cx={x1} cy={ya(a)} r={7} className="nd" />
      </g>)}
      <circle cx={x0} cy={140} r={7} className="nd" />
    </svg>
    <div className="fig-ctl">
      <Slider label="Thẻ đỏ" v={r} set={setR} min={2} max={10} step={1} show={String(r)} />
      <Slider label="Thẻ xanh" v={b} set={setB} min={1} max={10} step={1} show={String(b)} />
    </div>
    <p className="fig-eq ok"><span>Hai thẻ đều đỏ: <M t={`P(\\text{Đ}_1\\text{Đ}_2) = P(\\text{Đ}_1)\\cdot P(\\text{Đ}_2 \\mid \\text{Đ}_1) = \\tfrac{${r}}{${n}}\\cdot\\tfrac{${r - 1}}{${n - 1}} \\approx ${n3((r * (r - 1)) / (n * (n - 1)))}`} />.</span></p>
  </div>;
}
