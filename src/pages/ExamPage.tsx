import { useEffect, useState } from 'react';
import { EXAMS } from '../exams';
import { Exam, type ExamDef } from '../ui/Exam';

export default function ExamPage({ id }: { id: string }) {
  const meta = EXAMS.find(x => x.id === id);
  const [e, setE] = useState<ExamDef | null>(null);
  useEffect(() => { setE(null); meta?.load().then(setE); }, [id]);
  if (!meta) return <div className="wrap pg"><h1>Đề này chưa có</h1><p><a href="#/luyen-thi/10">Về trang Luyện thi</a></p></div>;
  return (
    <div className="wrap pg">
      <nav className="crumbs" aria-label="Vị trí"><a href="#/trang-chu">Trang chủ</a><i>›</i><a href={`#/luyen-thi/${meta.g}`}>Luyện thi lớp {meta.g}</a><i>›</i><span>{meta.t}</span></nav>
      <span className="kicker">Toán {meta.g} · {meta.sub}</span>
      <h1>{meta.t} · Toán {meta.g}</h1>
      {e ? <><p className="lead">{e.sub}.</p><Exam key={e.id} e={e} /></> : <p className="muted">Đang mở đề…</p>}
    </div>
  );
}
