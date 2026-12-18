import { LABS } from '../data/curriculum';
export default function Labs() {
  return (
    <div className="wrap pg">
      <span className="kicker">Phòng thực hành</span>
      <h1>Học bằng cách thao tác trên hình</h1>
      <p className="lead">Mỗi phòng thực hành đi qua các bước: đọc tình huống, làm theo hướng dẫn ngay trên hình, quan sát rồi rút ra công thức.</p>
      {[10, 11, 12].map(g => (
        <section key={g} className="hub-sec">
          <h2>Lớp {g}</h2>
          <div className="lab-grid">
            {LABS.filter(l => l.g === g).map(l => {
              const inner = <><span className="pill">{l.tool}</span><b>{l.t}</b><span className="muted">{l.d}</span><span className={l.id ? 'go' : 'soon'}>{l.id ? 'Vào thực hành →' : 'Sắp có'}</span></>;
              return l.id ? <a key={l.t} className="card lab ready" href={`#/bai/${l.id}`}>{inner}</a> : <div key={l.t} className="card lab">{inner}</div>;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
