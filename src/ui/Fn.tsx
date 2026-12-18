import { useSc } from './Plane';

/** Số dạng chữ thường (dấu phẩy thập phân, dấu trừ dài). */
export const nf = (x: number, k = 2) => { const v = +x.toFixed(k); if (v === 0) return '0'; const s = Math.abs(v).toString().replace('.', ','); return v < 0 ? '−' + s : s; };

/** Dải dấu của đạo hàm vẽ dọc trục hoành. */
export function SignStrip({ d, from, to }: { d: (x: number) => number; from: number; to: number }) {
  const s = useSc(), n = 160, out = [];
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * i) / n, b = from + ((to - from) * (i + 1)) / n, v = d((a + b) / 2);
    if (Math.abs(v) < 1e-9) continue;
    out.push(<rect key={i} x={s.X(a)} y={s.Y(0) - 7} width={s.X(b) - s.X(a) + 0.6} height={14} className={'sgn-band ' + (v > 0 ? 'p' : 'm')} />);
  }
  return <g>{out}</g>;
}


/** Số dạng TeX. */
export const nt = (x: number, k = 2) => nf(x, k).replace('−', '-').replace(',', '{,}');
