import { num } from '../lib/fmt';
export function Slider(p: { label: React.ReactNode; v: number; set: (v: number) => void; min: number; max: number; step: number; color?: string; disabled?: boolean; show?: React.ReactNode }) {
  return (
    <label className={'sl' + (p.disabled ? ' off' : '')} style={{ ['--c' as string]: p.color || 'var(--accent)' }}>
      <span className="sl-l">{p.label}</span>
      <input type="range" min={p.min} max={p.max} step={p.step} value={p.v} disabled={p.disabled}
        onChange={e => p.set(+e.target.value)} />
      <b className="sl-v num">{p.show ?? num(p.v)}</b>
    </label>
  );
}
export function Toggle(p: { on: boolean; set: (v: boolean) => void; children: React.ReactNode }) {
  return <button type="button" className={'tg' + (p.on ? ' on' : '')} aria-pressed={p.on} onClick={() => p.set(!p.on)}>{p.children}</button>;
}
