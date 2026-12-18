/** Dãy nút chọn một trong nhiều phương án. */
export function Tabs({ items, k, set }: { items: React.ReactNode[]; k: number; set: (i: number) => void }) {
  return <div className="seg-tabs">{items.map((t, i) => <button key={i} type="button" className={k === i ? 'on' : ''} onClick={() => set(i)}>{t}</button>)}</div>;
}
