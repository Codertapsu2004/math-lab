/** Bộ luyện của các dạng nâng cao: mỗi dạng 15 câu trả lời ngắn.
 *  Nội dung soạn trong scripts/nang-cao/luyen/<slug>.txt, luyen.py kiểm tra đáp số rồi dựng thành từng tệp ở đây; mỗi tệp chỉ tải khi mở bộ đó. */
import type { AdvLine } from '../advanced';

/** lv: 1 vận dụng, 2 vận dụng cao, 3 mức HSG. ans viết như trên phiếu trả lời ngắn: tối đa 4 kí tự, dấu phẩy thập phân. */
export type Cau = { t: string; lv: 1 | 2 | 3; q: string[]; ans: string; unit?: string; fig?: string; sfig?: string; sol: AdvLine[] };
export type Bo = { intro: string; qs: Cau[] };
export const SO_CAU = 15;

const TEP = import.meta.glob<{ default: Bo }>(['./*.ts', '!./index.ts']);
/** Dạng này đã có bộ luyện chưa. Dạng mới thêm có thể chỉ mới có bài mẫu. */
export const coBo = (slug: string) => `./${slug}.ts` in TEP;
export const loadBo = (slug: string): Promise<Bo> => TEP[`./${slug}.ts`]?.().then(m => m.default) ?? Promise.reject(new Error('Không có bộ luyện ' + slug));

/** Đọc số em nhập: nhận dấu phẩy hoặc dấu chấm thập phân, dấu trừ dài, và khoảng trắng thừa. Không phải một số thì trả về null. */
export const docSo = (s: string) => {
  const t = s.replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.');
  return /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t) ? parseFloat(t) : null;
};
/** ok: đúng; tron: giá trị đúng nhưng chưa làm tròn như đề yêu cầu; no: sai; so: chưa phải một số. */
export type Cham = 'ok' | 'tron' | 'no' | 'so';
export const cham = (nhap: string, c: Cau): Cham => {
  const x = docSo(nhap), a = docSo(c.ans)!;
  if (x === null) return 'so';
  if (Math.abs(x - a) < 1e-9) return 'ok';
  const le = (c.ans.split(',')[1] ?? '').length;
  return /làm tròn/.test(c.q.join(' ')) && Math.abs(x - a) <= 0.5 * 10 ** -le + 1e-9 && (docSoLe(nhap) > le) ? 'tron' : 'no';
};
const docSoLe = (s: string) => (s.trim().replace(',', '.').split('.')[1] ?? '').length;

/** Gộp lời giải thành từng bước để mở dần: câu "Cách nghĩ" đi liền với đoạn sau nó, công thức đi liền với đoạn trước nó. */
export const buoc = (sol: AdvLine[]): AdvLine[][] => {
  const r: AdvLine[][] = [];
  for (const d of sol) {
    const c = r.at(-1), coChu = c?.some(x => x[0] !== 'w');
    if (!c || (d[0] === 'p' && coChu) || (d[0] === 'w' && coChu)) r.push([d]); else c.push(d);
  }
  // Nhận xét cuối bài đứng một mình thì nhập vào bước trước.
  if (r.length > 1 && r.at(-1)!.every(x => x[0] === 'w')) { const l = r.pop()!; r.at(-1)!.push(...l); }
  return r;
};

/** Bài làm của em, giữ trên máy. x: đã mở lời giải trước khi tự làm đúng. */
export type Luu = { v: string[]; s: ('' | 'ok' | 'no')[]; x: boolean[] };
const KEY = (slug: string) => 'adv-luyen:' + slug;
export const trong = (): Luu => ({ v: Array(SO_CAU).fill(''), s: Array(SO_CAU).fill(''), x: Array(SO_CAU).fill(false) });
export const docLuu = (slug: string): Luu => {
  try { const o = JSON.parse(localStorage.getItem(KEY(slug)) ?? 'null') as Luu | null; if (o && [o.v, o.s, o.x].every(a => Array.isArray(a) && a.length === SO_CAU)) return o; } catch { /* máy không cho đọc */ }
  return trong();
};
export const ghiLuu = (slug: string, l: Luu) => { try { localStorage.setItem(KEY(slug), JSON.stringify(l)); } catch { /* máy không cho giữ */ } };
export const soDung = (l: Luu) => l.s.filter((s, i) => s === 'ok' && !l.x[i]).length;
