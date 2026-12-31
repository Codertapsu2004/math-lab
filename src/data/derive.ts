/** Dữ liệu phần "Công thức từ đâu ra" và gợi hướng ở phần Khởi động của từng bài. */
export type DKind = 'def' | 'thm' | 'derived' | 'rule' | 'ax';
export type DCard = { name: string; tex: string; kind: DKind; essence: string; from?: string; steps?: { t?: string; x: string }[]; when?: string };
export type DeriveSet = { hint: string; intro: string; cards: DCard[] };
/** Phần bổ sung theo bài và tên thẻ: nguồn gốc, lúc dùng, và chứng minh đủ bước cho thẻ còn ngắn. */
export type Deepen = Record<string, Record<string, Partial<Pick<DCard, 'from' | 'when' | 'steps'>>>>;

import { DERIVE10 } from './derive10';
import { DERIVE11 } from './derive11';
import { DERIVE12 } from './derive12';
import { DEEPEN10 } from './deepen10';
import { DEEPEN11 } from './deepen11';
import { DEEPEN12 } from './deepen12';

const DEEP: Deepen = { ...DEEPEN10, ...DEEPEN11, ...DEEPEN12 };
/** Giữ nguyên nội dung đã soạn; chỉ điền chỗ còn trống, và thay phần chứng minh khi bản bổ sung có nhiều bước hơn. */
function merge(all: Record<string, DeriveSet>): Record<string, DeriveSet> {
  return Object.fromEntries(Object.entries(all).map(([id, s]) => [id, { ...s, cards: s.cards.map(c => {
    const d = DEEP[id]?.[c.name];
    if (!d) return c;
    const steps = d.steps && d.steps.length > (c.steps?.length ?? 0) ? d.steps : c.steps;
    return { ...c, from: c.from ?? d.from, when: c.when ?? d.when, steps };
  }) }]));
}
export const DERIVE: Record<string, DeriveSet> = merge({ ...DERIVE10, ...DERIVE11, ...DERIVE12 });
export const DEEPEN_ALL = DEEP;
