import { useState } from 'react';
import { GRADES } from '../data/curriculum';
import { LAB_LIST } from '../data/labs';
import { GradeTabs } from './GradeTabs';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export default function Labs({ g }: { g: number }) {
  const [q, setQ] = useState('');
  const [tool, setTool] = useState('');
  const G = GRADES[g];
  const mine = LAB_LIST.filter(l => l.id.startsWith(g + '-'));
  const tools = [...new Set(mine.map(l => l.tool))];
  const key = norm(q.trim());
  const ok = (l: (typeof mine)[number], name: string) =>
    (!tool || l.tool === tool) && (!key || norm(`${l.t} ${l.d} ${name} ${l.tool}`).includes(key));
  let shown = 0;
  const secs = G.chaps.map(c => {
    const cards = c.ls.map(([n, name]) => {
      const l = mine.find(x => x.id === `${g}-${n}`);
      return l && ok(l, name) ? { l, n, name } : null;
    }).filter(Boolean) as { l: (typeof mine)[number]; n: number; name: string }[];
    shown += cards.length;
    return cards.length ? (
      <section key={c.n} className="hub-sec">
        <h2 className="lab-chap"><span>Chương {c.n}</span>{c.t}</h2>
        <div className="lab-grid">
          {cards.map(({ l, n, name }) => (
            <a key={l.id} className="card lab ready" href={`#/bai/${l.id}?phan=thao-tac&lab=1`}>
              <span className="lab-top"><span className="pill">{l.tool}</span><span className="lab-no">Bài {n}</span></span>
              <b>{l.t}</b>
              <span className="muted">{l.d}</span>
              <span className="lab-of">{name}</span>
              <span className="go">Vào thực hành →</span>
            </a>
          ))}
        </div>
      </section>
    ) : null;
  });
  return (
    <div className="wrap pg">
      <span className="kicker">Phòng thực hành</span>
      <h1>Học bằng cách thao tác trên hình</h1>
      <p className="lead">Mỗi bài có một phòng thực hành: kéo thanh trượt, kéo điểm, xoay hình, rồi tự nhận ra quy luật. Bấm vào phòng nào cũng mở thẳng phần thao tác của bài đó.</p>
      <GradeTabs g={g} base="thuc-hanh" />
      <div className="lab-bar">
        <input type="search" className="lab-q" placeholder="Tìm phòng thực hành, ví dụ: parabol, xúc xắc, hình chóp" value={q} onChange={e => setQ(e.target.value)} aria-label="Tìm phòng thực hành" />
        <div className="lab-tools" role="group" aria-label="Lọc theo loại công cụ">
          <button type="button" className={tool ? '' : 'on'} aria-pressed={!tool} onClick={() => setTool('')}>Tất cả {mine.length}</button>
          {tools.map(t => <button key={t} type="button" className={tool === t ? 'on' : ''} aria-pressed={tool === t} onClick={() => setTool(tool === t ? '' : t)}>{t}</button>)}
        </div>
      </div>
      {secs}
      {shown === 0 && <p className="muted lab-none">Không có phòng nào khớp. Thử từ khác hoặc bỏ bộ lọc.</p>}
    </div>
  );
}
