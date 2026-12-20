/** Khám phá: Toán quanh ta. Câu hỏi đời sống có lời giải thích ngắn và bài học liên quan, ứng dụng Toán đời sống,
 *  và ô tìm kiếm trên mọi bài học, phòng thực hành và ứng dụng. */
import { useEffect, useMemo, useState } from 'react';
import { ASKS, CATS, type Ask } from '../data/explore';
import { GRADES, READY, titleOf } from '../data/curriculum';
import { LAB_LIST } from '../data/labs';
import { APPS } from './Life';
import { Rich } from '../ui/Quiz';

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
type Hit = { kind: string; t: string; d: string; h: string };
function index(): Hit[] {
  const out: Hit[] = [];
  for (const g of [10, 11, 12]) for (const c of GRADES[g].chaps) for (const [n, t] of c.ls) {
    const id = `${g}-${n}`; if (READY[id]) out.push({ kind: `Bài học · Lớp ${g}`, t: `Bài ${n}. ${t}`, d: `Chương ${c.n}. ${c.t}`, h: READY[id] });
  }
  for (const l of LAB_LIST) out.push({ kind: 'Phòng thực hành · ' + l.tool, t: l.t, d: `${l.d} (${titleOf(l.id)}, lớp ${l.id.split('-')[0]})`, h: `#/bai/${l.id}?phan=thao-tac&lab=1` });
  for (const a of APPS) out.push({ kind: 'Toán đời sống', t: a.t, d: a.d, h: a.h });
  for (const a of ASKS) out.push({ kind: 'Câu hỏi quanh ta', t: a.q, d: a.a.replace(/\\\(|\\\)/g, ''), h: '#/kham-pha?hoi=' + a.id });
  return out;
}

function AskCard({ a, open }: { a: Ask; open?: boolean }) {
  return (
    <details className="card ask" open={open || undefined} id={'hoi-' + a.id}>
      <summary><span className="pill">{CATS.find(c => c[0] === a.cat)![1]}</span><b>{a.q}</b><span className="ask-more" aria-hidden="true">Xem lời giải thích</span></summary>
      <div className="ask-b">
        <p><Rich s={a.a} /></p>
        <p className="small"><b>Học trong bài:</b> {a.ls.map((id, i) => <span key={id}>{i ? ', ' : ''}<a href={'#/bai/' + id}>Bài {id.split('-')[1]} lớp {id.split('-')[0]}. {titleOf(id)}</a></span>)}{a.go && <> · <a href={a.go}>Thử trên ứng dụng</a></>}</p>
      </div>
    </details>
  );
}

export default function Explore() {
  const qs = new URLSearchParams(location.hash.split('?')[1] ?? '');
  const [q, setQ] = useState(qs.get('q') ?? ''), [cat, setCat] = useState<string>('');
  const hoi = qs.get('hoi');
  const all = useMemo(index, []);
  useEffect(() => { document.title = 'Khám phá · Math Lab'; }, []);
  useEffect(() => { if (hoi) setTimeout(() => document.getElementById('hoi-' + hoi)?.scrollIntoView({ block: 'center' }), 50); }, [hoi]);
  useEffect(() => { history.replaceState(null, '', '#/kham-pha' + (q.trim() ? '?q=' + encodeURIComponent(q.trim()) : '')); }, [q]);
  const words = fold(q).split(/\s+/).filter(w => w.length > 1);
  const hits = words.length ? all.map(x => { const T = fold(x.t), D = fold(x.d); const sc = words.reduce((s, w) => s + (T.includes(w) ? 3 : D.includes(w) ? 1 : 0), 0); return { x, sc, all: words.every(w => T.includes(w) || D.includes(w)) }; }).filter(r => r.sc > 0).sort((a, b) => Number(b.all) - Number(a.all) || b.sc - a.sc).slice(0, 24) : [];
  const asks = ASKS.filter(a => !cat || a.cat === cat);
  return (
    <div className="wrap pg">
      <span className="kicker">Khám phá</span>
      <h1>Toán ở quanh ta</h1>
      <p className="lead">Những câu hỏi đời thường mà Toán trả lời được, kèm bài học liên quan. Hoặc gõ điều bạn muốn tìm: tên bài, khái niệm, một tình huống.</p>
      <div className="search card"><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Ví dụ: parabol, lãi kép, xác suất, tích phân" aria-label="Tìm bài học, phòng thực hành, ứng dụng" /></div>
      {words.length > 0 && <section className="hsec">
        <h2>Kết quả cho “{q.trim()}”</h2>
        {hits.length ? <div className="grid">{hits.map(({ x }) => <a key={x.h + x.t} className="card tile" href={x.h}><span className="chip">{x.kind}</span><b>{x.t}</b><span className="muted small">{x.d.length > 160 ? x.d.slice(0, 157) + '…' : x.d}</span></a>)}</div>
          : <p className="muted">Chưa thấy nội dung khớp. Thử từ khác, ví dụ tên chương hoặc một khái niệm ngắn hơn.</p>}
      </section>}
      <section className="hsec">
        <h2>Câu hỏi Toán quanh ta</h2>
        <div className="filters" role="group" aria-label="Lọc theo chủ đề"><button type="button" aria-pressed={!cat} onClick={() => setCat('')}>Tất cả</button>{CATS.map(([k, n]) => <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>{n}</button>)}</div>
        <div className="ask-list">{asks.map(a => <AskCard key={a.id} a={a} open={hoi === a.id} />)}</div>
      </section>
      <section className="hsec">
        <h2>Ứng dụng Toán đời sống</h2>
        <p className="muted">Mỗi ứng dụng bắt đầu từ một câu hỏi thật, dựng mô hình Toán, cho bạn đổi số liệu để thấy kết quả thay đổi, rồi giải chi tiết.</p>
        <div className="lab-grid">{APPS.map(a => <a key={a.t} className="card lab ready" href={a.h}><span className="pill">{a.g}</span><b>{a.t}</b><span className="muted">{a.d}</span><span className="go">Thử ngay →</span></a>)}</div>
      </section>
    </div>
  );
}
