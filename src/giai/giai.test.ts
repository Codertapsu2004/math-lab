import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Ve } from '../ve/Ve';
import { khoa, khoaPa, type Kho } from './index';
import { THEM } from '../data/them';
import { EXAMS } from '../exams';
import type { Q } from '../ui/Quiz';

/** Lời giải chi tiết phải còn khớp với đề: đổi chữ trong đề mà quên dựng lại thì khóa lệch và bài sẽ quay về lời giải ngắn. */
const KHO = import.meta.glob<{ default: Kho }>('./d/*.json', { eager: true });
const QUIZ = import.meta.glob<{ RAW: Q[] }>('../lessons/l*/quiz.tsx');
type C = { q: string; ve?: string; opts?: string[]; ans?: number; it?: [string, boolean][] };
async function de(id: string): Promise<C[]> {
  if (id.startsWith('them-')) return THEM[id.slice(5)].load();
  if (/^1[012]-\d+$/.test(id)) { const [g, n] = id.split('-'); return (await (QUIZ[`../lessons/l${g}-${n.padStart(2, '0')}/quiz.tsx`] ?? QUIZ[`../lessons/l${g}-${n}/quiz.tsx`])()).RAW; }
  const e = await EXAMS.find(x => x.id === id)!.load(); return [...e.p1, ...e.p2, ...e.p3];
}
describe('Lời giải chi tiết', () => {
  for (const [f, m] of Object.entries(KHO)) {
    const id = f.slice(4, -5);
    it(id, async () => {
      const qs = await de(id), k = new Map(qs.map(q => [khoa(q), q])), loi: string[] = [];
      for (const [kh, g] of Object.entries(m.default)) {
        const q = k.get(kh); if (!q) { loi.push('không còn câu ' + kh); continue; }
        if (q.opts) { const c = q.opts.filter((_, j) => j !== q.ans).filter(o => !g.s?.[khoaPa(o)]); if (c.length) loi.push(q.q.slice(0, 50) + ': thiếu lí do cho ' + c.join(' ; ')); }
        for (const s of [...(g.v ?? []), ...Object.values(g.s ?? {}).map(x => x[1]).filter((x): x is string => !!x)]) { const h = renderToStaticMarkup(createElement(Ve, { s })).replace(/aria-label="[^"]*"/g, ''); if (/NaN|undefined/.test(h)) loi.push('hình hỏng: ' + s); }
      }
      expect(loi).toEqual([]);
    });
  }
});
