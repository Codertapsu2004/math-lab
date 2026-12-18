import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Crowd, n2, n3, sh } from '../l12-18/lab';

/** Khởi động: hai phân xưởng làm bóng đèn. */
export function FactoryLab() {
  const [p, setP] = useState(0.6);
  const ea = 0.02, eb = 0.05, tot = p * ea + (1 - p) * eb;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một kho nhận bóng đèn từ hai phân xưởng. Phân xưởng I làm hỏng 2%, phân xưởng II làm hỏng 5%. Lấy ngẫu nhiên một bóng trong kho: khả năng bóng hỏng là bao nhiêu? Nếu bóng hỏng, nhiều khả năng nó từ đâu?</p>
    <div className="bar2" style={{ display: 'flex', height: 46, borderRadius: 10, overflow: 'hidden', border: '1.5px solid var(--edge)', margin: '6px 0' }}>
      <div style={{ width: `${p * 100}%`, background: 'color-mix(in oklab,var(--brand) 35%,var(--surface))', display: 'grid', placeItems: 'center', font: '600 14px var(--mono)' }}>I: {Math.round(p * 100)}%</div>
      <div style={{ flex: 1, background: 'color-mix(in oklab,var(--accent) 35%,var(--surface))', display: 'grid', placeItems: 'center', font: '600 14px var(--mono)' }}>II: {Math.round((1 - p) * 100)}%</div>
    </div>
    <div className="fig-ctl"><Slider label="Phần hàng của phân xưởng I" v={p} set={setP} min={0.1} max={0.9} step={0.05} show={Math.round(p * 100) + '%'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Kéo thanh trượt để đổi phần hàng. Lấy ngẫu nhiên một bóng, khả năng hỏng là bao nhiêu? Nếu nhặt được bóng hỏng, em đoán nó từ phân xưởng nào?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Tỉ lệ hỏng chung: <M t={`${n2(p)}\\cdot 0{,}02 + ${n2(1 - p)}\\cdot 0{,}05 = ${n3(tot)}`} />. Nếu bóng hỏng, khả năng từ phân xưởng I là <M t={`\\tfrac{${n3(p * ea)}}{${n3(tot)}} \\approx ${n2((p * ea) / tot)}`} />.</span></p></Sol>
  </div>;
}

/** Thao tác: sơ đồ cây và công thức xác suất toàn phần. */
export function TotalLab() {
  const [p, setP] = useState(0.3), [q1, setQ1] = useState(0.8), [q2, setQ2] = useState(0.1), [k, setK] = useState(0);
  const W = 520, H = 280, x0 = 40, x1 = 210, x2 = 380;
  const ya = (a: boolean) => (a ? 80 : 200), yb = (a: boolean, b: boolean) => ya(a) + (b ? -42 : 42);
  const pa = (a: boolean) => (a ? p : 1 - p), pb = (a: boolean, b: boolean) => { const q = a ? q1 : q2; return b ? q : 1 - q; };
  const on = (a: boolean, b: boolean) => b && (k === 0 || a);
  const tot = p * q1 + (1 - p) * q2, L = [true, false];
  return <div className="fig nw">
    <Tabs items={['Xác suất toàn phần P(B)', 'Bayes P(A | B)']} k={k} set={setK} />
    <svg className="sc tree" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sơ đồ cây hai tầng">
      <rect width={W} height={H} rx="10" className="pl-bg" />
      {L.map(a => <g key={String(a)}>
        <line x1={x0} y1={140} x2={x1} y2={ya(a)} className={'br' + (L.some(b => on(a, b)) ? ' on' : '')} />
        <text x={(x0 + x1) / 2 - 6} y={(140 + ya(a)) / 2 + (a ? -10 : 22)}>{sh(pa(a))}</text>
        {L.map(b => <g key={String(b)}>
          <line x1={x1} y1={ya(a)} x2={x2} y2={yb(a, b)} className={'br' + (on(a, b) ? ' on' : '')} />
          <text x={(x1 + x2) / 2} y={(ya(a) + yb(a, b)) / 2 + (b ? -8 : 18)}>{sh(pb(a, b))}</text>
          <circle cx={x2} cy={yb(a, b)} r={7} className={'nd' + (on(a, b) ? ' on' : '')} />
          <text x={x2 + 14} y={yb(a, b) + 5}>{a ? 'A' : 'Ā'}{b ? 'B' : 'B̄'}: {n3(pa(a) * pb(a, b)).replace('{,}', ',')}</text>
        </g>)}
        <circle cx={x1} cy={ya(a)} r={7} className="nd" />
        <text x={x1 - 6} y={ya(a) + (a ? -14 : 26)}>{a ? 'A' : 'Ā'}</text>
      </g>)}
      <circle cx={x0} cy={140} r={7} className="nd" />
    </svg>
    <div className="fig-ctl">
      <Slider label={<M t="P(A)" />} v={p} set={setP} min={0.05} max={0.95} step={0.05} show={sh(p)} />
      <Slider label={<M t="P(B \mid A)" />} v={q1} set={setQ1} min={0} max={1} step={0.05} show={sh(q1)} />
      <Slider label={<M t="P(B \mid \overline A)" />} v={q2} set={setQ2} min={0} max={1} step={0.05} show={sh(q2)} />
    </div>
    {k === 0 ? <p className="fig-eq ok"><span>Cộng hai nhánh dẫn tới <M t="B" />: <M t={`P(B) = P(A)P(B \\mid A) + P(\\overline A)P(B \\mid \\overline A) = ${n3(tot)}`} />.</span></p>
      : <p className="fig-eq ok"><span>Trong hai nhánh tới <M t="B" />, nhánh qua <M t="A" /> chiếm: <M t={tot > 0 ? `P(A \\mid B) = \\dfrac{P(A)P(B \\mid A)}{P(B)} = \\dfrac{${n3(p * q1)}}{${n3(tot)}} \\approx ${n3((p * q1) / tot)}` : 'P(B) = 0'} />.</span></p>}
  </div>;
}

/** Quan sát: xét nghiệm và nghịch lý tỉ lệ nền. */
export function TestLab() {
  const [prev, setPrev] = useState(2), [sens, setSens] = useState(0.95), [fp, setFp] = useState(0.05);
  const N = 400, sick = Math.round((N * prev) / 100);
  const tp = Math.round(sick * sens), fpos = Math.round((N - sick) * fp);
  // Người 0..sick-1 bệnh; trong đó 0..tp-1 dương tính. Người khỏe sick..sick+fpos-1 dương tính giả.
  const cls = (i: number) => (i < sick ? (i < tp ? 'c3' : 'c1') : i < sick + fpos ? 'c2' : 'c0');
  const ppv = tp + fpos ? tp / (tp + fpos) : 0;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một xét nghiệm nhanh cho bệnh hiếm. Trong 400 người, chấm vàng là người bệnh có kết quả dương tính, chấm hồng là người khỏe nhưng dương tính giả, chấm xanh là người bệnh mà xét nghiệm bỏ sót. Nếu bạn dương tính, khả năng bạn thật sự mắc bệnh là bao nhiêu?</p>
    <Crowd n={N} cols={25} r={7} aria="Bốn trăm người và kết quả xét nghiệm" cls={cls} />
    <div className="fig-ctl">
      <Slider label="Tỉ lệ mắc bệnh" v={prev} set={setPrev} min={1} max={30} step={1} show={prev + '%'} />
      <Slider label="Độ nhạy" v={sens} set={setSens} min={0.5} max={1} step={0.05} show={sh(sens)} />
      <Slider label="Dương tính giả" v={fp} set={setFp} min={0} max={0.2} step={0.01} show={sh(fp)} />
    </div>
    <p className="fig-eq ok"><span>Có {tp + fpos} người dương tính, chỉ {tp} người thật sự bệnh: <M t={`P(\\text{bệnh} \\mid +) \\approx \\tfrac{${tp}}{${tp + fpos}} \\approx ${n2(ppv)}`} />. Bệnh càng hiếm, kết quả dương tính càng dễ là báo nhầm.</span></p>
  </div>;
}

const WORDS = [
  { t: '"miễn phí"', s: 0.4, h: 0.02 },
  { t: '"khuyến mãi"', s: 0.3, h: 0.05 },
  { t: '"lịch họp"', s: 0.01, h: 0.15 },
];
/** Ứng dụng: bộ lọc thư rác. */
export function SpamLab() {
  const [k, setK] = useState(0), [ps, setPs] = useState(0.3), W = WORDS[k];
  const post = (ps * W.s) / (ps * W.s + (1 - ps) * W.h);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Bộ lọc thư rác học từ dữ liệu: tỉ lệ thư rác, và mỗi từ xuất hiện trong thư rác, thư thường bao nhiêu phần trăm. Một thư mới có chứa từ được chọn: lọc hay không?</p>
    <Tabs items={WORDS.map(w => w.t)} k={k} set={setK} />
    <div className="fig-ctl"><Slider label="Tỉ lệ thư rác" v={ps} set={setPs} min={0.05} max={0.8} step={0.05} show={sh(ps)} /></div>
    <p className="fig-eq"><span>Từ {W.t} có trong <M t={`${Math.round(W.s * 100)}\\%`} /> thư rác và <M t={`${Math.round(W.h * 100)}\\%`} /> thư thường.</span></p>
    <p className={'fig-eq' + (post > 0.9 ? ' ok' : '')}><span><M t={`P(\\text{rác} \\mid \\text{từ}) = \\dfrac{${n2(ps)}\\cdot ${n2(W.s)}}{${n2(ps)}\\cdot ${n2(W.s)} + ${n2(1 - ps)}\\cdot ${n2(W.h)}} \\approx ${n3(post)}`} />. {post > 0.9 ? 'Chuyển vào thư rác.' : post > 0.5 ? 'Nghi ngờ, cần thêm dấu hiệu khác.' : 'Giữ lại hộp thư đến.'}</span></p>
  </div>;
}
