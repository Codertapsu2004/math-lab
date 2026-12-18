import { useState } from 'react';
import { LessonShell, type Part } from '../ui/Lesson';

/** Khung một ứng dụng Toán đời sống: dùng chung kiểu trình chiếu với bài học. */
export function LifePage({ title, lead, tag, min = 20, parts, part }: { title: string; lead: string; tag: string; min?: number; parts: Part[]; part?: string }) {
  return (
    <LessonShell crumbs={[['Toán đời sống', '#/doi-song'], [title]]} title={title} lead={lead}
      chips={[tag, `Khoảng ${min} phút`, `${parts.length} phần`]} parts={parts} jump={part} />
  );
}

/** Câu đoán nhanh trước khi tính: chọn một phương án rồi mới xem lời bàn. */
export function Guess({ q, opts, after }: { q: React.ReactNode; opts: string[]; after: (pick: number) => React.ReactNode }) {
  const [p, setP] = useState<number | null>(null);
  return (
    <div className="ask guess">
      <div className="ask-q">{q}</div>
      <div className="fig-btns" style={{ marginTop: 8 }}>
        {opts.map((o, i) => <button key={i} type="button" className={'tg' + (p === i ? ' on' : '')} onClick={() => setP(i)}>{o}</button>)}
      </div>
      {p !== null && <div className="guess-a">{after(p)}</div>}
    </div>
  );
}

export const vnd = (x: number) => Math.round(x).toLocaleString('vi-VN');
