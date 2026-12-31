import { describe, expect, it } from 'vitest';
import { DERIVE, DEEPEN_ALL } from './derive';
import { DERIVE10 } from './derive10';
import { DERIVE11 } from './derive11';
import { DERIVE12 } from './derive12';

const RAW = { ...DERIVE10, ...DERIVE11, ...DERIVE12 };
describe('Công thức từ đâu ra', () => {
  it('mỗi mục bổ sung khớp đúng một thẻ có thật', () => {
    for (const [id, m] of Object.entries(DEEPEN_ALL)) for (const name of Object.keys(m))
      expect(RAW[id]?.cards.some(c => c.name === name), id + ' · ' + name).toBe(true);
  });
  it('mọi thẻ có bản chất, nguồn gốc, lúc dùng', () => {
    const thieu: string[] = [];
    for (const [id, s] of Object.entries(DERIVE)) for (const c of s.cards) if (!c.essence || !c.from || !c.when) thieu.push(id + ' · ' + c.name);
    expect(thieu).toEqual([]);
  });
  it('định lí và công thức suy ra có ít nhất 3 bước chứng minh', () => {
    const ngan: string[] = [];
    for (const [id, s] of Object.entries(DERIVE)) for (const c of s.cards) if ((c.kind === 'thm' || c.kind === 'derived') && (c.steps?.length ?? 0) < 3) ngan.push(id + ' · ' + c.name);
    expect(ngan).toEqual([]);
  });
});
