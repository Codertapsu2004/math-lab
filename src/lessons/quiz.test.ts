import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { solParts, type Q } from '../ui/Quiz';

const mods = import.meta.glob<{ RAW: Q[] }>('./*/quiz.tsx', { eager: true });
const texIn = (s: string) => s.split(/\\\(|\\\)/).filter((_, i) => i % 2 === 1);
const bad = (t: string) => { try { katex.renderToString(t, { throwOnError: true }); return null; } catch (e) { return String(e).slice(0, 100); } };

describe('Đề kiểm tra 15 phút', () => {
  for (const [f, m] of Object.entries(mods)) {
    it(f, () => {
      const R = m.RAW, errs: string[] = [], lv: Record<string, number> = {};
      expect(R.length).toBeGreaterThanOrEqual(10);
      R.forEach((q, i) => {
        if (q.opts.length !== 4) errs.push(`câu ${i + 1}: ${q.opts.length} phương án`);
        if (q.ans < 0 || q.ans > 3) errs.push(`câu ${i + 1}: đáp án ${q.ans}`);
        if (new Set(q.opts.map(o => o.replace(/\s+/g, ''))).size !== 4) errs.push(`câu ${i + 1}: phương án trùng`);
        texIn(q.q).forEach(t => { const b = bad(t); if (b) errs.push(`câu ${i + 1} đề: ${b}`); });
        q.opts.forEach(o => { const b = bad(o); if (b) errs.push(`câu ${i + 1} pa: ${b}`); });
        solParts(q.sol).forEach(([m, x]) => { if (!m) return; const b = bad(x); if (b) errs.push(`câu ${i + 1} lg: ${b} :: ${x}`); });
        if (q.lv) lv[q.lv] = (lv[q.lv] || 0) + 1;
      });
      if ((lv.VD || 0) < 2) errs.push('thiếu câu VD');
      if ((lv.VDC || 0) < 1) errs.push('thiếu câu VDC');
      expect(errs).toEqual([]);
    });
  }
});
