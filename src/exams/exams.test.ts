import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { EXAMS } from './index';
import TZ from './tikz-size.json';
import type { ExamDef } from '../ui/Exam';
import type { Lv } from '../ui/Quiz';

/** Kiểm từng công thức trong một đoạn chữ có \( \): KaTeX phải dựng được, không lỗi. */
const texIn = (s: string) => s.split(/\\\(|\\\)/).filter((_, i) => i % 2 === 1);
const bad = (t: string) => { try { katex.renderToString(t, { throwOnError: true }); return null; } catch (e) { return String(e).slice(0, 120); } };
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');

/** Điểm theo mức: Phần I 0,25 mỗi câu, Phần II 0,25 mỗi ý, Phần III 0,5 mỗi câu. */
function levels(e: ExamDef) {
  const pt: Record<Lv, number> = { NB: 0, TH: 0, VD: 0, VDC: 0 };
  e.p1.forEach(q => { pt[q.lv!] += 0.25; });
  e.p2.forEach(q => q.lv!.forEach(l => { pt[l] += 0.25; }));
  e.p3.forEach(q => { pt[q.lv!] += 0.5; });
  return pt;
}

const all = await Promise.all(EXAMS.map(async m => ({ m, e: await m.load() })));

describe('Đề luyện thi Toán', () => {
  for (const { m, e } of all) {
    describe(m.id, () => {
      it('đủ cấu trúc 12 + 4 + 6', () => {
        expect(e.id).toBe(m.id);
        expect(e.p1).toHaveLength(12);
        expect(e.p2).toHaveLength(4);
        expect(e.p3).toHaveLength(6);
        e.p2.forEach(q => expect(q.it).toHaveLength(4));
      });
      it('đủ mức độ, có vận dụng cao', () => {
        e.p1.forEach(q => expect(q.lv, q.q).toBeTruthy());
        e.p2.forEach(q => expect(q.lv?.length, q.q).toBe(4));
        e.p3.forEach(q => expect(q.lv, q.q).toBeTruthy());
        const p = levels(e);
        for (const l of ['NB', 'TH', 'VD', 'VDC'] as Lv[]) expect(p[l], l).toBeGreaterThan(0);
        expect(p.NB).toBeLessThanOrEqual(2.5);
        expect(p.VD + p.VDC).toBeGreaterThanOrEqual(5);
        expect(p.VDC).toBeGreaterThanOrEqual(2);
      });
      it('đáp án Phần I hợp lệ, phương án không trùng', () => {
        e.p1.forEach(q => {
          expect(q.opts, q.q).toHaveLength(4);
          expect(q.ans).toBeGreaterThanOrEqual(0); expect(q.ans).toBeLessThan(4);
          expect(new Set(q.opts.map(o => o.replace(/\s+/g, ''))).size, q.q).toBe(4);
        });
      });
      it('Phần II không có câu toàn Đúng hoặc toàn Sai', () => {
        e.p2.forEach(q => { const t = q.it.filter(x => x[1]).length; expect(t, q.q).toBeGreaterThan(0); expect(t, q.q).toBeLessThan(4); });
      });
      it('đáp số Phần III ghi được trong 4 kí tự', () => {
        e.p3.forEach(q => { expect(Number.isFinite(q.ans), q.q).toBe(true); expect(vn(q.ans).length, q.q + ' → ' + vn(q.ans)).toBeLessThanOrEqual(4); });
      });
      it('mọi hình đã vẽ, mọi công thức dựng được', () => {
        const items = [...e.p1, ...e.p2, ...e.p3];
        items.forEach(q => { if (q.fig) expect((TZ as Record<string, unknown>)[q.fig], q.fig).toBeTruthy(); });
        const errs: string[] = [];
        const chk = (t: string, where: string) => { const b = bad(t); if (b) errs.push(where + ': ' + b); };
        e.p1.forEach((q, i) => { texIn(q.q).forEach(t => chk(t, 'I.' + (i + 1))); q.opts.forEach(o => chk(o, 'I.' + (i + 1) + ' pa')); texIn(q.sol).forEach(t => chk(t, 'I.' + (i + 1) + ' lg')); });
        e.p2.forEach((q, i) => { [q.q, q.sol, ...q.it.map(x => x[0])].forEach(s => texIn(s).forEach(t => chk(t, 'II.' + (i + 1)))); });
        e.p3.forEach((q, i) => { [q.q, q.sol].forEach(s => texIn(s).forEach(t => chk(t, 'III.' + (i + 1)))); });
        items.forEach(q => q.tab?.flat().forEach(c => (/\\\(/.test(c) || !/[\\[\]^_]/.test(c) ? texIn(c) : [c]).forEach(t => chk(t, 'bảng'))));
        expect(errs).toEqual([]);
      });
    });
  }
});
