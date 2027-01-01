import type { AdvLine } from '../data/advanced';
import { MV } from './M';

/** Chuỗi có $…$ thành chữ xen công thức. Dấu câu ngay sau công thức đi liền với công thức, không rơi xuống đầu dòng. */
export function R({ s }: { s: string }) {
  const p = s.split('$');
  for (let i = 1; i < p.length - 1; i += 2) { const m = /^[,.;:?!)]+/.exec(p[i + 1]); if (m) { p[i] += `\\text{${m[0]}}`; p[i + 1] = p[i + 1].slice(m[0].length); } }
  return <>{p.map((x, i) => i % 2 ? <MV key={i} t={x} /> : <span key={i}>{x}</span>)}</>;
}

export function Lines({ b }: { b: AdvLine[] }) {
  return <>{b.map(([k, s], i) => k === 'm' ? <MV key={i} t={s} d /> : k === 'w' ? <p key={i} className="adv-why"><b>Cách nghĩ.</b> <R s={s} /></p> : <p key={i}><R s={s} /></p>)}</>;
}
