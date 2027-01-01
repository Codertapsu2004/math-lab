import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ADV } from './advanced';
import { buoc, cham, coBo, docSo, loadBo, SO_CAU, type Bo, type Cau } from './luyen';
import { parse } from '../lib/route';
import { texViet } from '../ui/M';
import SIZE from '../exams/tikz-size.json';

const dec = (t: string) => t.replace(/(\d),(?=\d)/g, '$1{,}');
const bo = new Map<string, Bo>();
/** Mười một dạng lấy từ đề HSG các nước và môn Tin, mới có bài mẫu, chưa soạn bộ luyện. Soạn xong dạng nào thì bỏ khỏi đây. */
const CHUA = ['duong-di', 'bu-tru', 'dem-hai-cach', 'hoan-vi', 'tro-choi', 'lat-gach', 'quy-trinh', 'truy-hoi-dem', 'trang-thai', 'xac-suat-hinh-hoc', 'ki-vong'];
const CO = ADV.filter(a => coBo(a.slug));
for (const a of CO) bo.set(a.slug, await loadBo(a.slug));
const moi = (f: (c: Cau, at: string, slug: string) => void) => bo.forEach((b, s) => b.qs.forEach((c, i) => f(c, `${s} câu ${i + 1}`, s)));

describe('Bộ luyện của dạng nâng cao', () => {
  it('dạng nào cũng có bộ luyện, trừ các dạng đã ghi là chưa soạn', () => { expect(ADV.filter(a => !coBo(a.slug)).map(a => a.slug)).toEqual(CHUA); });
  it('bộ luyện đủ 15 câu, xếp từ dễ đến khó, đường dẫn mở được', () => {
    for (const a of CO) {
      const q = bo.get(a.slug)!.qs;
      expect(q.length, a.slug).toBe(SO_CAU);
      expect(q.map(c => c.lv), a.slug).toEqual([...q.map(c => c.lv)].sort());
      expect(new Set(q.map(c => c.t)).size, a.slug).toBe(SO_CAU);
      expect(parse('#/lo-trinh/nang-cao/luyen-' + a.slug)).toEqual({ k: 'adv', id: 'luyen-' + a.slug });
      expect(ADV.some(x => x.slug.startsWith('luyen-'))).toBe(false);
    }
  });
  it('đáp số là một số, viết không quá 4 kí tự', () => {
    const loi: string[] = [];
    moi((c, at) => { if (c.ans.length > 4 || docSo(c.ans) === null || /\./.test(c.ans)) loi.push(at + ': ' + c.ans); });
    expect(loi).toEqual([]);
  });
  it('hình nào cũng có tệp, không tệp nào thừa', () => {
    const dung = new Set<string>();
    moi(c => [c.fig, c.sfig].forEach(f => f && dung.add(f)));
    expect([...dung].filter(f => !(f in SIZE))).toEqual([]);
    expect(Object.keys(SIZE).filter(f => f.startsWith('lt-') && !dung.has(f))).toEqual([]);
  });
  it('mọi công thức dựng được bằng KaTeX, dấu $ đi theo cặp', () => {
    const loi: string[] = [];
    const tex = (t: string, at: string) => { try { katex.renderToString(dec(t), { throwOnError: true, strict: m => m === 'unicodeTextInMathMode' ? 'error' : 'ignore' }); texViet(t, false, true); } catch (e) { loi.push(at + ': ' + (e as Error).message.slice(0, 120)); } };
    const chu = (s: string, at: string) => { const p = s.split('$'); if (p.length % 2 === 0) loi.push(at + ': lẻ dấu $'); p.forEach((x, i) => { if (i % 2) tex(x, at); else if (/\\[a-z]/i.test(x)) loi.push(at + ': lệnh LaTeX ngoài công thức: ' + x.slice(0, 40)); }); };
    bo.forEach((b, s) => chu(b.intro, s));
    moi((c, at) => { [c.t, c.unit ?? '', ...c.q].forEach(s => chu(s, at)); c.sol.forEach(([k, x]) => k === 'm' ? tex(x, at) : chu(x, at)); });
    expect(loi).toEqual([]);
  });
  it('mở lời giải từng bước không làm mất hay đổi thứ tự dòng nào', () => {
    moi((c, at) => { const b = buoc(c.sol); expect(b.flat(), at).toEqual(c.sol); expect(b.length, at).toBeGreaterThan(0); expect(b[0].length, at).toBeGreaterThan(0); });
  });
  it('chấm đáp số: nhận dấu chấm, dấu trừ dài; nhắc khi chưa làm tròn', () => {
    const c = (ans: string, q = 'Tính.') => ({ t: '', lv: 1, q: [q], ans, sol: [] }) as Cau;
    expect(cham('3,46', c('3,46'))).toBe('ok'); expect(cham(' 3.46 ', c('3,46'))).toBe('ok'); expect(cham('−2', c('-2'))).toBe('ok'); expect(cham('0.50', c('0,5'))).toBe('ok');
    expect(cham('3,4641', c('3,46', 'làm tròn kết quả đến hàng phần trăm'))).toBe('tron');
    expect(cham('3,5', c('3,46', 'làm tròn kết quả đến hàng phần trăm'))).toBe('no');
    expect(cham('5,3', c('5'))).toBe('no'); expect(cham('1/3', c('1'))).toBe('so'); expect(cham('', c('1'))).toBe('so');
  });
});
