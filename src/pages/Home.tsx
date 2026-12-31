/** Trang chủ, cùng bố cục Physics Lab: bảng xanh có ô tìm bài và một hình kéo được, các chủ đề, các chứng minh nổi bật, ba lớp. */
import { useMemo, useState } from 'react';
import { GRADES, READY, countLessons, titleOf } from '../data/curriculum';
import { LAB_LIST } from '../data/labs';
import { DERIVE } from '../data/derive';
import { MB } from '../ui/M';
import { Rich } from '../ui/Quiz';
import '../styles/home.css';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const ALL = [10, 11, 12].flatMap(g => GRADES[g].chaps.flatMap(c => c.ls.map(([n, t]) => ({ id: `${g}-${n}`, g, n, t, c: c.t }))));

/** Chủ đề: gom chương của ba lớp theo mạch kiến thức. Mỗi mục là [lớp, số chương La Mã]. */
const CHU_DE: { t: string; ico: string; ch: [number, string][] }[] = [
  { t: 'Mệnh đề, tập hợp, bất phương trình', ico: 'M5 6h14M5 12h9M5 18h5 M17 14l3 3-3 3', ch: [[10, 'I'], [10, 'II']] },
  { t: 'Hàm số và đồ thị', ico: 'M4 20V4M4 20h16 M6 17q5-14 12-10', ch: [[10, 'VI'], [12, 'I']] },
  { t: 'Lượng giác', ico: 'M3 12h18 M3 12q4.5-9 9 0t9 0', ch: [[10, 'III'], [11, 'I']] },
  { t: 'Vectơ và tọa độ', ico: 'M4 20 18 6 M18 6h-6 M18 6v6 M4 20h16', ch: [[10, 'IV'], [10, 'VII'], [12, 'II'], [12, 'V']] },
  { t: 'Hình học không gian', ico: 'M12 3 20 8v8l-8 5-8-5V8z M12 3v18 M4 8l8 5 8-5', ch: [[11, 'IV'], [11, 'VII'], [11, 'VIII']] },
  { t: 'Dãy số, giới hạn, đạo hàm', ico: 'M4 18h3l3-6 3 3 4-9 3 2', ch: [[11, 'II'], [11, 'III'], [11, 'IX']] },
  { t: 'Mũ, lôgarit, nguyên hàm, tích phân', ico: 'M4 20q8 0 16-16 M4 20h16 M8 20v-3 M12 20v-7 M16 20v-12', ch: [[11, 'VI'], [12, 'IV']] },
  { t: 'Thống kê', ico: 'M5 20V12 M10 20V6 M15 20v-9 M20 20V9', ch: [[10, 'V'], [11, 'V'], [12, 'III']] },
  { t: 'Tổ hợp và xác suất', ico: 'M5 5h14v14H5z M9 9h.01 M15 15h.01 M12 12h.01', ch: [[10, 'VIII'], [10, 'IX'], [11, 'VIII'], [12, 'VI']] },
];

/** Các chứng minh nổi bật: mở thẳng phần "Công thức từ đâu ra" của bài. */
const NOI_BAT: [string, string][] = [['10-6', 'Định lí côsin'], ['10-25', 'Nhị thức Newton'], ['11-2', 'Côsin của một hiệu'], ['11-7', 'Tổng n số hạng đầu'], ['11-32', 'Đạo hàm của tích'], ['12-12', 'Tích phân là diện tích']];

/** Hình kéo được trên bảng: parabol y = ax² + bx + c đổi theo ba thanh trượt. */
function BangParabol() {
  const [a, setA] = useState(1), [b, setB] = useState(-2), [c, setC] = useState(-3);
  const W = 420, H = 250, ox = 210, oy = 100, s = 22;
  const d = useMemo(() => {
    const pts: string[] = [];
    for (let x = -8.4; x <= 8.4; x += 0.1) { const y = a * x * x + b * x + c; if (Math.abs(y) < 9) pts.push(`${(ox + x * s).toFixed(1)},${(oy - y * s).toFixed(1)}`); }
    return pts.length ? 'M' + pts.join('L') : '';
  }, [a, b, c]);
  const xv = a ? -b / (2 * a) : 0, yv = a * xv * xv + b * xv + c, D = b * b - 4 * a * c;
  const f = (v: number) => (Math.round(v * 100) / 100).toString().replace('.', ',').replace('-', '−');
  const Sl = ({ t, v, set, min, max }: { t: string; v: number; set: (n: number) => void; min: number; max: number }) => (
    <label className="hm-sl"><span>{t} = <b>{f(v)}</b></span><input type="range" min={min} max={max} step={0.5} value={v} onChange={e => set(+e.target.value)} aria-label={'Hệ số ' + t} /></label>
  );
  return (
    <figure className="hm-lab">
      <figcaption className="hm-caption"><span>Parabol và ba hệ số</span><a href="#/bai/10-16?phan=thao-tac&lab=1">Mở phòng thực hành ↗</a></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Đồ thị y = ${f(a)}x² + ${f(b)}x + ${f(c)}`}>
        <path d={`M10 ${oy}H${W - 10}M${ox} 10V${H - 10}`} className="hm-ax" />
        {a !== 0 && Math.abs(yv) < 6 && <><path d={`M${ox + xv * s} 12V${H - 12}`} className="hm-sym" /><circle cx={ox + xv * s} cy={oy - yv * s} r="5.5" className="hm-dinh" /></>}
        <path d={d} className="hm-par" />
      </svg>
      <div className="hm-sls"><Sl t="a" v={a} set={setA} min={-3} max={3} /><Sl t="b" v={b} set={setB} min={-6} max={6} /><Sl t="c" v={c} set={setC} min={-5} max={5} /></div>
      <p className="hm-doc">{a === 0 ? 'Khi a = 0, đồ thị là đường thẳng, không còn là parabol.'
        : <>Đỉnh tại x = −b/(2a) = <b>{f(xv)}</b>. Δ = b² − 4ac = <b>{f(D)}</b>, nên parabol {D > 0 ? 'cắt trục hoành tại hai điểm' : D === 0 ? 'tiếp xúc trục hoành' : 'không cắt trục hoành'}. Vì sao đỉnh nằm ở −b/(2a)? Bài 16 chứng minh bằng cách đưa về dạng chính tắc.</>}</p>
    </figure>
  );
}

function Tim() {
  const [q, setQ] = useState('');
  const k = norm(q.trim());
  const kq = k ? ALL.filter(x => READY[x.id] && norm(`${x.t} ${x.c}`).includes(k)).slice(0, 6) : [];
  const di = (id: string) => { location.hash = '#/bai/' + id; };
  return (
    <div className="hm-ask">
      <form className="search" role="search" onSubmit={e => { e.preventDefault(); if (kq[0]) di(kq[0].id); }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm bài học, công thức..." aria-label="Tìm bài học" />
        <button className="btn">Tìm kiếm</button>
      </form>
      {kq.length > 0 && <ol className="hm-kq">{kq.map(x => <li key={x.id}><a href={'#/bai/' + x.id}><b>Bài {x.n}. {x.t}</b><small>Toán {x.g} · {x.c}</small></a></li>)}</ol>}
      {k && !kq.length && <p className="hm-kq-none">Chưa thấy bài khớp. Thử từ khác, ví dụ: đạo hàm, vectơ, xác suất.</p>}
      <ul>{['Hàm số bậc hai', 'Định lí côsin', 'Đạo hàm', 'Tích phân'].map(t => <li key={t}><button type="button" onClick={() => setQ(t)}>{t}</button></li>)}</ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className="hm">
      <section className="hm-bang">
        <div className="wrap">
          <div className="hm-mo">
            <p className="hm-kicker">Toán THPT · Lớp 10 – 12</p>
            <h1>Hiểu Toán qua <em>từng chứng minh.</em></h1>
            <p className="hm-dan">Công thức nào cũng có lí do. Kéo hình để thấy quy luật, rồi đi qua chứng minh từng bước để biết vì sao nó đúng.</p>
            <Tim />
          </div>
          <BangParabol />
        </div>
      </section>
      <section className="wrap hm-sec">
        <h2>Khám phá theo chủ đề</h2>
        <ul className="hm-muc">{CHU_DE.map(cd => {
          const ids = cd.ch.flatMap(([g, n]) => (GRADES[g].chaps.find(c => c.n === n)?.ls ?? []).map(([k]) => `${g}-${k}`)).filter(id => READY[id]);
          const pf = ids.filter(id => DERIVE[id]).reduce((s, id) => s + DERIVE[id].cards.length, 0);
          return <li key={cd.t}><a href={'#/bai/' + ids[0]}>
            <svg width="46" height="46" viewBox="-5 -5 34 34" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={cd.ico} /></svg>
            <span className="hm-ten"><b>{cd.t}</b><small>{ids.length} bài học · {LAB_LIST.filter(l => ids.includes(l.id)).length} phòng thực hành · {pf} công thức có giải thích</small></span>
            <span aria-hidden="true">→</span>
          </a></li>;
        })}</ul>
      </section>
      <section className="wrap hm-sec">
        <h2>Chứng minh nổi bật</h2>
        <p className="muted">Mỗi công thức đi kèm bản chất, nguồn gốc, các bước chứng minh hiện dần và lúc nào dùng.</p>
        <div className="hm-cm">{NOI_BAT.map(([id, ten]) => {
          const cd = DERIVE[id]?.cards.find(x => x.name === ten) ?? DERIVE[id]?.cards[0];
          if (!cd) return null;
          return <a key={id} className="hm-cm-o" href={'#/bai/' + id + '?phan=cong-thuc'}>
            <div className="hm-cm-f"><MB t={cd.tex} /></div>
            <b>{cd.name}</b>
            <span className="muted"><Rich s={cd.essence} /></span>
            <small>Toán {id.split('-')[0]} · Bài {id.split('-')[1]}. {titleOf(id)} · {cd.steps?.length ?? 0} bước chứng minh</small>
          </a>;
        })}</div>
      </section>
      <section className="wrap hm-sec">
        <h2>Chọn lớp của em</h2>
        <div className="hm-grades">
          {[10, 11, 12].map(g => (
            <div key={g} className="card hm-grade">
              <header style={{ background: GRADES[g].color }}><b>Lớp {g}</b><span>{countLessons(g)} bài · {GRADES[g].tag}</span></header>
              <ol>{GRADES[g].chaps.slice(0, 5).map(c => <li key={c.n}>{c.t}</li>)}{GRADES[g].chaps.length > 5 && <li className="muted">và {GRADES[g].chaps.length - 5} chương nữa</li>}</ol>
              <div className="hm-row"><a className="btn btn-s" href={`#/lo-trinh/${g}`}>Lộ trình lớp {g}</a><a className="btn btn-s" href={`#/ngan-hang?lop=${g}`}>Ngân hàng câu hỏi</a></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
