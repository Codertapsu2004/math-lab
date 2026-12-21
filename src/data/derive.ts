/** Dữ liệu phần "Công thức từ đâu ra" và gợi hướng ở phần Khởi động của từng bài. */
export type DKind = 'def' | 'thm' | 'derived' | 'rule' | 'ax';
export type DCard = { name: string; tex: string; kind: DKind; essence: string; from?: string; steps?: { t?: string; x: string }[]; when?: string };
export type DeriveSet = { hint: string; intro: string; cards: DCard[] };

import { DERIVE10 } from './derive10';
import { DERIVE11 } from './derive11';
import { DERIVE12 } from './derive12';
export const DERIVE: Record<string, DeriveSet> = { ...DERIVE10, ...DERIVE11, ...DERIVE12 };
