/** Lời giải chi tiết của từng câu: các bước, tính chất đã dùng, hình vẽ, và lí do sai của từng phương án.
 *  Soạn trong scripts/giai/noi-dung/<mã>.txt, scripts/giai/dung.mjs kiểm tra rồi dựng ra d/<mã>.json; mỗi tệp chỉ tải khi cần. */
import { useEffect, useState } from 'react';
import { qkey } from '../ui/Sync';

/** b: các bước; t: tính chất; v: mô tả hình; s: lí do sai theo phương án (khóa là mã của phương án, hình đi kèm ở [1]); i: giải thích từng ý a, b, c, d; x: lí do của các đáp số sai hay gặp. */
export type Giai = { b?: string[]; t?: string[]; v?: string[]; s?: Record<string, [string, string?]>; i?: string[]; x?: Record<string, string> };
export type Kho = Record<string, Giai>;
type Cau = { q: string; ve?: string; opts?: string[]; ans?: number; it?: [string, boolean][] };
export const khoa = (q: Cau) => qkey(q.q + (q.ve ?? '') + '|' + (q.it ? q.it[0][0] : q.opts ? q.opts[q.ans!] : q.ans));
export const khoaPa = (o: string) => qkey(o);

const TEP = import.meta.glob<{ default: Kho }>('./d/*.json');
const nho = new Map<string, Promise<Kho>>();
const tai = (id: string) => { const f = TEP[`./d/${id}.json`]; if (!f) return Promise.resolve({} as Kho); let p = nho.get(id); if (!p) { p = f().then(m => m.default, () => { nho.delete(id); return {}; }); nho.set(id, p); } return p; };
/** Kho lời giải của một hay nhiều nguồn: mã bài (10-3), mã đề (bai-10-3, 10-hk1). Chưa soạn thì trả về rỗng, giao diện dùng lời giải ngắn có sẵn. */
export function useGiai(...ids: (string | undefined)[]): Kho {
  const k = ids.filter(Boolean).join(' '), [g, setG] = useState<Kho>({});
  useEffect(() => { let on = true; if (k) void Promise.all(k.split(' ').map(tai)).then(r => { if (on) setG(Object.assign({}, ...r)); }); return () => { on = false; }; }, [k]);
  return g;
}
