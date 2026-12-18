export function GradeTabs({ g, base }: { g: number; base: string }) {
  return <div className="gtabs" role="tablist">{[10, 11, 12].map(x => <a key={x} role="tab" aria-selected={x === g} className={x === g ? 'on' : ''} href={`#/${base}/${x}`}>Lớp {x}</a>)}</div>;
}
