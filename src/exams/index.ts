import type { ExamDef } from '../ui/Exam';
/** Danh mục đề: thông tin để hiện thẻ ở trang Luyện thi; nội dung đề nạp khi mở. */
export type ExamMeta = { id: string; g: number; t: string; sub: string; load: () => Promise<ExamDef> };
export const EXAMS: ExamMeta[] = [
  { id: '10-hk1', g: 10, t: 'Đề cuối học kì I', sub: 'Chương I đến V', load: () => import('./g10').then(m => m.E10_HK1) },
  { id: '10-hk2', g: 10, t: 'Đề cuối học kì II', sub: 'Chương VI đến IX', load: () => import('./g10').then(m => m.E10_HK2) },
];
