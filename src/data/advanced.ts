/** Dạng nâng cao: 48 dạng chia theo lớp 10, 11, 12 và theo hai mục tiêu (thi đại học điểm cao, ôn HSG), có đánh dấu dạng gặp cả trong đề HSG Tin.
 *  Nội dung soạn trong scripts/nang-cao/*.txt, gen.py dựng thành advancedIndex.ts (mục lục) và advanced10, 11, 12.ts (nội dung, chỉ tải khi mở lớp đó).
 *  Mọi đáp số tính lại được bằng scripts/nang-cao/check.py. Chuỗi dùng $…$ cho công thức trong dòng. */
import { ADV } from './advancedIndex';

export type Goal = 'dh' | 'hsg';
/** p: lời giải; w: vì sao nghĩ tới bước này; m: công thức đứng riêng một dòng. */
export type AdvLine = ['p' | 'w' | 'm', string];
export type AdvEx = {
  t: string; goal: 'ĐH' | 'HSG'; src?: string; href?: string; q: string; fig?: string; solFig?: string; hints: string[];
  /** Câu trả lời ngắn có ans, tol; câu đúng sai có tf; không có cả hai là bài chứng minh. */
  ans?: number; tol?: number; unit?: string; ask?: string; tf?: [string, boolean][];
  steps: { h: string; b: AdvLine[] }[]; end: string; look: string[];
};
export type AdvMeta = { slug: string; g: number; n: number; t: string; short: string; goal: Goal[]; brief: string; ex: number; out?: boolean; tin?: boolean };
export type AdvBody = {
  slug: string; out?: string; seen: string; tin?: string; lead: string; lessons: string[]; formulas: { k: string; tex: string }[];
  know: string[]; sign: string[]; think: string[]; steps: string[]; traps: string[]; ex: AdvEx[];
};
export { ADV };
export const advOf = (g: number) => ADV.filter(a => a.g === g);
export const advBySlug = (s: string) => ADV.find(a => a.slug === s);
export const loadAdv = (g: number): Promise<AdvBody[]> =>
  g === 10 ? import('./advanced10').then(m => m.ADV10) : g === 11 ? import('./advanced11').then(m => m.ADV11) : import('./advanced12').then(m => m.ADV12);
