import { createContext, useContext, useEffect, useState } from 'react';
import type { Part } from './Lesson';

/** Phần Khởi động chỉ đặt vấn đề (solved = false). Phần "Giải bài toán mở đầu" ở cuối bài
 *  dùng lại đúng hình đó với solved = true, lúc này mới hiện lời giải và kết luận. */
// null: hình dùng ở phần khác của bài (hiện đầy đủ như bình thường).
const Solved = createContext<boolean | null>(null);
const Key = createContext('');
/** Đúng khi được phép hiện lời giải: ở phần giải bài toán mở đầu, hoặc khi hình dùng ngoài phần Khởi động. */
export const useSolved = () => useContext(Solved) !== false;
/** Đúng khi đang ở phần Khởi động: chỉ đặt vấn đề, không có đáp án. */
export const useWarm = () => useContext(Solved) === false;

/** Chỉ hiện khi đã học xong bài (phần giải bài toán mở đầu). */
export function Sol({ children }: { children: React.ReactNode }) {
  return useContext(Solved) === false ? null : <>{children}</>;
}
/** Chỉ hiện ở phần Khởi động (câu hỏi gợi mở, lời mời dự đoán). */
export function Unsol({ children }: { children: React.ReactNode }) {
  return useContext(Solved) === false ? <>{children}</> : null;
}

function useGuess(k: string): [string, (s: string) => void] {
  const sk = 'ml-du-doan:' + k;
  const [v, setV] = useState(() => { try { return localStorage.getItem(sk) ?? ''; } catch { return ''; } });
  useEffect(() => { try { setV(localStorage.getItem(sk) ?? ''); } catch { /* bỏ qua */ } }, [sk]);
  const set = (s: string) => { setV(s); try { localStorage.setItem(sk, s); } catch { /* bỏ qua */ } };
  return [v, set];
}

/** Ô ghi dự đoán ở cuối phần Khởi động. */
function Predict() {
  const [v, set] = useGuess(useContext(Key));
  return (
    <div className="box box-warn predict">
      <b className="box-t">Em dự đoán thế nào?</b>
      <p>Chưa cần đúng. Ghi lại suy nghĩ của em vào ô dưới đây. Học xong bài, mình sẽ quay lại giải bài toán này ở phần <b>Giải bài toán mở đầu</b>.</p>
      <textarea className="pr-in" rows={2} value={v} placeholder="Dự đoán của em…" onChange={e => set(e.target.value)} aria-label="Dự đoán của em" />
    </div>
  );
}

/** Đầu phần giải: nhắc lại dự đoán ban đầu. */
function Recall() {
  const [v] = useGuess(useContext(Key));
  return (
    <div className="box box-key">
      <b className="box-t">Quay lại bài toán mở đầu</b>
      <p>Giờ em đã có đủ kiến thức của bài. Xem lại tình huống lúc đầu và lời giải dưới đây.</p>
      <p className="muted" style={{ margin: 0 }}>{v.trim() ? <>Dự đoán lúc đầu của em: <i>“{v.trim()}”</i>. So sánh xem em đoán đúng tới đâu.</> : 'Lúc đầu em chưa ghi dự đoán. Thử đoán nhanh trước khi đọc lời giải nhé.'}</p>
    </div>
  );
}

/** Thêm vào bài: ô dự đoán cuối phần Khởi động, và phần "Giải bài toán mở đầu" trước phần Ứng dụng. */
export function withOpening(parts: Part[], key: string): Part[] {
  const i = parts.findIndex(x => x.id === 'khoi-dong');
  if (i < 0) return parts;
  const kd = parts[i];
  const wrap = (solved: boolean, el: React.ReactNode) => <Key.Provider value={key}><Solved.Provider value={solved}>{el}</Solved.Provider></Key.Provider>;
  const out = parts.slice();
  out[i] = { ...kd, el: wrap(false, <>{kd.el}<Predict /></>) };
  const sol: Part = { id: 'giai-mo-dau', t: 'Giải bài toán mở đầu', el: wrap(true, <><Recall />{kd.el}</>) };
  let at = out.findIndex(x => x.id === 'ung-dung');
  if (at < 0) at = out.findIndex(x => x.id === 'kiem-tra');
  if (at < 0) at = out.length;
  out.splice(at, 0, sol);
  return out;
}
