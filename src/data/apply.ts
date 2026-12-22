import { APPLY10 } from './apply10';
import { APPLY11 } from './apply11';
import { APPLY12 } from './apply12';

/** Bài toán ứng dụng: một đề bài và bốn mệnh đề Đúng/Sai đều nói về chính đề bài đó. */
export type ApplySet = { stem: string; items: [string, boolean, string][] };
export const APPLY: Record<string, ApplySet> = { ...APPLY10, ...APPLY11, ...APPLY12 };
