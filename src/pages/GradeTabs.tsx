export function GradeTabs({ g, base }: { g: number; base: string }) {
  return <div className="gtabs" role="tablist">{[10, 11, 12].map(x => <a key={x} role="tab" aria-selected={x === g} className={x === g ? 'on' : ''} href={`#/${base}/${x}`}>Lớp {x}</a>)}</div>;
}
/** Thẻ của trang Lộ trình học: ba lớp và mục Dạng nâng cao. */
export function PathTabs({ on }: { on: number | 'adv' }) {
  return (
    <div className="gtabs" role="tablist">
      {[10, 11, 12].map(x => <a key={x} role="tab" aria-selected={x === on} className={x === on ? 'on' : ''} href={`#/lo-trinh/${x}`}>Lớp {x}</a>)}
      <a role="tab" aria-selected={on === 'adv'} className={'gtab-adv' + (on === 'adv' ? ' on' : '')} href="#/lo-trinh/nang-cao">Dạng nâng cao</a>
    </div>
  );
}

