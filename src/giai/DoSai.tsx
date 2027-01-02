/** Dò chỗ sai: hiện từng bước đúng, em so với bài làm của mình và dừng ở bước đầu tiên khác đi. */
import { useState, type ReactNode } from 'react';
export function DoSai({ buoc }: { buoc: ReactNode[] }) {
  const [k, setK] = useState(-1), [o, setO] = useState<number | null>(null), N = buoc.length;
  if (k < 0) return <button type="button" className="tg on ds-mo" onClick={() => setK(0)}>Dò xem em sai ở bước nào</button>;
  return (
    <div className="ds">
      <b>So với bài làm của em</b>
      <ol>{buoc.slice(0, k + 1).map((b, i) => <li key={i} className={o === i ? 'sai' : i < k || o === -1 ? 'dung' : ''}>{b}
        {i === k && o === null && <div className="ds-n"><button type="button" className="tg" onClick={() => i + 1 < N ? setK(i + 1) : setO(-1)}>Em cũng ra như vậy</button><button type="button" className="tg" onClick={() => setO(i)}>Em làm khác ở đây</button></div>}
        {o === i && <p className="ds-kl"><b>Chỗ sai nằm ở bước {i + 1}.</b> {i ? 'Các bước trước của em đã đúng.' : 'Ngay từ bước đầu đã khác.'} Em sửa dòng này rồi làm tiếp từ đây, chưa cần xem phần sau.</p>}
      </li>)}</ol>
      {o === -1 && <p className="ds-kl"><b>Các bước đều khớp.</b> Vậy sai sót ở phép tính cuối hoặc lúc ghi đáp số: em kiểm lại đơn vị, dấu và cách làm tròn.</p>}
      <button type="button" className="linkbtn" onClick={() => { setK(-1); setO(null); }}>{o === null ? 'Đóng' : 'Dò lại từ đầu'}</button>
    </div>
  );
}
