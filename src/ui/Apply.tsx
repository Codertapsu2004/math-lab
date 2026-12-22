import { createContext, useContext } from 'react';
import type { ApplySet } from '../data/apply';
import { Rich } from './Quiz';
import type { Part } from './Lesson';

export const ApplyCtx = createContext<ApplySet | undefined>(undefined);
export const useApply = () => useContext(ApplyCtx);

export function ApplyStem({ s }: { s: string }) {
  return <div className="ap-stem"><b className="ap-tag">Bài toán</b><p><Rich s={s} /></p><p className="ap-hint">Đọc kĩ đề, rồi chọn Đúng hoặc Sai cho từng ý a, b, c, d dưới đây.</p></div>;
}

/** Bọc phần Ứng dụng để bảng Đúng/Sai trong đó dùng bài toán của bài học. */
export function withApply(parts: Part[], set?: ApplySet): Part[] {
  if (!set) return parts;
  return parts.map(p => p.id === 'ung-dung' ? { ...p, el: <ApplyCtx.Provider value={set}>{p.el}</ApplyCtx.Provider> } : p);
}
