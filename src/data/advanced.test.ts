import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ADV, advBySlug } from './advanced';
import { ADV10 } from './advanced10';
import { ADV11 } from './advanced11';
import { ADV12 } from './advanced12';
import { READY } from './curriculum';
import { parse } from '../lib/route';
import { texViet } from '../ui/M';
import SIZE from '../exams/tikz-size.json';

const BODY: Record<number, typeof ADV10> = { 10: ADV10, 11: ADV11, 12: ADV12 };
const all = [...ADV10, ...ADV11, ...ADV12];
const dec = (t: string) => t.replace(/(\d),(?=\d)/g, '$1{,}');

describe('Dạng nâng cao', () => {
  it('mục lục khớp nội dung từng lớp, đánh số liền nhau', () => {
    for (const g of [10, 11, 12]) {
      const idx = ADV.filter(a => a.g === g);
      expect(idx.map(a => a.slug)).toEqual(BODY[g].map(b => b.slug));
      expect(idx.map(a => a.n)).toEqual(idx.map((_, i) => i + 1));
      idx.forEach((a, i) => { expect(a.ex).toBe(BODY[g][i].ex.length); expect(!!a.out).toBe(!!BODY[g][i].out); expect(a.goal.length).toBeGreaterThan(0); });
    }
    expect(new Set(ADV.map(a => a.slug)).size).toBe(ADV.length);
  });
  it('đường dẫn cũ của bảy dạng đầu vẫn mở đúng dạng, đường dẫn theo lớp mở được', () => {
    for (const s of ['xac-suat', 'toi-uu', 'to-hop', 'oxyz', 'quy-hoach', 'tich-phan', 'cap-so']) {
      expect(advBySlug(s), s).toBeTruthy();
      expect(parse('#/lo-trinh/nang-cao/' + s)).toEqual({ k: 'adv', id: s });
    }
    for (const a of ADV) expect(parse('#/lo-trinh/nang-cao/' + a.slug)).toEqual({ k: 'adv', id: a.slug });
    for (const g of [10, 11, 12]) expect(parse('#/lo-trinh/nang-cao/lop-' + g)).toEqual({ k: 'adv', id: 'lop-' + g });
    expect(parse('#/lo-trinh/nang-cao')).toEqual({ k: 'adv', id: '' });
  });
  it('bài học nền và hình vẽ đều có thật', () => {
    const thieu: string[] = [];
    for (const b of all) {
      for (const l of b.lessons) if (!READY[l]) thieu.push(b.slug + ' bài ' + l);
      for (const e of b.ex) for (const f of [e.fig, e.solFig]) if (f && !(f in SIZE)) thieu.push(b.slug + ' hình ' + f);
    }
    expect(thieu).toEqual([]);
  });
  it('mỗi bài mẫu có gợi ý, ít nhất hai bước, kết luận và phần nhìn lại', () => {
    const thieu: string[] = [];
    for (const b of all) for (const e of b.ex) {
      if (!e.hints.length || e.steps.length < 2 || !e.end || !e.look?.length || e.steps.some(s => !s.b.length)) thieu.push(b.slug + ' · ' + e.t);
      if (e.tf && e.tf.length !== 4) thieu.push(b.slug + ' · ' + e.t + ': đúng sai phải đủ 4 ý');
      if (!e.tf && e.ans === undefined && !/chứng minh|tìm tất cả/i.test(e.q)) thieu.push(b.slug + ' · ' + e.t + ': thiếu đáp số');
    }
    expect(thieu).toEqual([]);
  });
  it('mọi công thức dựng được bằng KaTeX, dấu $ đi theo cặp', () => {
    const loi: string[] = [];
    const tex = (t: string, at: string) => { try { katex.renderToString(dec(t), { throwOnError: true, strict: (c: string) => c === 'unicodeTextInMathMode' ? 'error' : 'ignore' }); const h = texViet(t, true, true); if (/[\ua000-\ua0ff]/.test(h)) throw Error('còn kí tự tạm'); } catch (e) { loi.push(at + ': ' + t + ' → ' + (e as Error).message.slice(0, 90)); } };
    const chu = (s: string, at: string) => { const p = s.split('$'); if (p.length % 2 === 0) loi.push(at + ': lẻ dấu $ → ' + s.slice(0, 60)); p.forEach((x, i) => { if (i % 2) tex(x, at); else if (/\\[a-z]|[_^]\{/.test(x)) loi.push(at + ': công thức nằm ngoài $ → ' + x.slice(0, 60)); }); };
    for (const a of ADV) chu(a.brief, a.slug);
    for (const b of all) {
      for (const s of [b.out ?? '', b.seen, b.lead, ...b.know, ...b.sign, ...b.think, ...b.steps, ...b.traps]) chu(s, b.slug);
      for (const f of b.formulas) tex(f.tex, b.slug + ' · ' + f.k);
      for (const e of b.ex) {
        const at = b.slug + ' · ' + e.t;
        for (const s of [e.t, e.q, e.ask ?? '', e.unit ?? '', e.end, ...e.hints, ...e.look, ...(e.tf ?? []).map(x => x[0]), ...e.steps.map(x => x.h)]) chu(s, at);
        for (const s of e.steps) for (const [k, x] of s.b) k === 'm' ? tex(x, at) : chu(x, at);
      }
    }
    expect(loi).toEqual([]);
  });
});
