import { GRADES, READY, countLessons } from '../data/curriculum';
import { GradeTabs } from './GradeTabs';
export default function Review({ g }: { g: number }) {
  const G = GRADES[g];
  return (
    <div className="wrap pg">
      <span className="kicker">Ôn bài theo SGK Kết nối tri thức</span>
      <h1>Ôn bài Toán lớp {g}</h1>
      <p className="lead">{countLessons(g)} bài, xếp đúng thứ tự trong sách. Mỗi bài có lí thuyết với hình tương tác, bài tập chấm ngay và kiểm tra 15 phút.</p>
      <GradeTabs g={g} base="on-bai" />
      <div className="chap-list">
        {G.chaps.map(c => (
          <section key={c.n} className="card chap">
            <header style={{ background: G.color }}><span>Chương {c.n}</span><b>{c.t}</b></header>
            <ol>
              {c.ls.map(([n, t]) => {
                const h = READY[`${g}-${n}`];
                return <li key={n} className={h ? 'ready' : ''}><span className="bn">Bài {n}</span><span className="bt">{t}</span>{h ? <a className="btn btn-s btn-p" href={h}>Học ngay</a> : <span className="soon">Sắp có</span>}</li>;
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
