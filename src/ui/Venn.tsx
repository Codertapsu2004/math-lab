import { useId } from 'react';

export type Region = 'A' | 'B' | 'AB' | 'AuB' | 'Aonly' | 'Bonly' | 'none' | 'notA' | 'sym';
/** Biểu đồ Ven hai tập trong hình chữ nhật Ω; d là khoảng cách hai tâm. */
export function Venn({ r = 'AB' as Region, d = 120, ra = 90, rb = 90, W = 420, H = 250, la = 'A', lb = 'B', aria = 'Biểu đồ Ven', nums }: { r?: Region; d?: number; ra?: number; rb?: number; W?: number; H?: number; la?: string; lb?: string; aria?: string; nums?: [string, string, string, string] }) {
  const id = useId().replace(/:/g, '');
  const cy = H / 2 + 6, ax = W / 2 - d / 2, bx = W / 2 + d / 2;
  const cA = <circle cx={ax} cy={cy} r={ra} />, cB = <circle cx={bx} cy={cy} r={rb} />;
  const hl = 'vn-hl';
  const fill = {
    A: <circle cx={ax} cy={cy} r={ra} className={hl} />,
    B: <circle cx={bx} cy={cy} r={rb} className={hl} />,
    AuB: <g className={hl}>{cA}{cB}</g>,
    AB: <g clipPath={`url(#${id}a)`}><circle cx={bx} cy={cy} r={rb} className={hl} /></g>,
    Aonly: <g mask={`url(#${id}nb)`}><circle cx={ax} cy={cy} r={ra} className={hl} /></g>,
    Bonly: <g mask={`url(#${id}na)`}><circle cx={bx} cy={cy} r={rb} className={hl} /></g>,
    none: <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} className={hl} mask={`url(#${id}nab)`} />,
    notA: <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} className={hl} mask={`url(#${id}na)`} />,
    sym: <><g mask={`url(#${id}nb)`}><circle cx={ax} cy={cy} r={ra} className={hl} /></g><g mask={`url(#${id}na)`}><circle cx={bx} cy={cy} r={rb} className={hl} /></g></>,
  }[r];
  return <svg className="sc vn" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
    <defs>
      <clipPath id={`${id}a`}>{cA}</clipPath>
      <mask id={`${id}na`}><rect width={W} height={H} fill="#fff" /><circle cx={ax} cy={cy} r={ra} fill="#000" /></mask>
      <mask id={`${id}nb`}><rect width={W} height={H} fill="#fff" /><circle cx={bx} cy={cy} r={rb} fill="#000" /></mask>
      <mask id={`${id}nab`}><rect width={W} height={H} fill="#fff" /><circle cx={ax} cy={cy} r={ra} fill="#000" /><circle cx={bx} cy={cy} r={rb} fill="#000" /></mask>
    </defs>
    <rect x={8} y={8} width={W - 16} height={H - 16} rx={12} className="vn-u" />
    {fill}
    <circle cx={ax} cy={cy} r={ra} className="vn-c a" />
    <circle cx={bx} cy={cy} r={rb} className="vn-c b" />
    <text x={22} y={32} className="vn-t">Ω</text>
    {nums && <g className="vn-n" textAnchor="middle">
      <text x={d > 0 ? ax - Math.min(ra * 0.45, d / 2 + 10) : ax} y={cy + 6}>{nums[0]}</text>
      {d < ra + rb && <text x={(ax + ra + bx - rb) / 2} y={cy + 6}>{nums[1]}</text>}
      <text x={d > 0 ? bx + Math.min(rb * 0.45, d / 2 + 10) : bx} y={cy + 6}>{nums[2]}</text>
      <text x={W - 40} y={H - 22}>{nums[3]}</text>
    </g>}
    <text x={ax - ra * 0.82} y={cy - ra * 0.82} className="vn-t a" textAnchor="middle">{la}</text>
    <text x={bx + rb * 0.82} y={cy - rb * 0.82} className="vn-t b" textAnchor="middle">{lb}</text>
  </svg>;
}
