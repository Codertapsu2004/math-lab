import type { ExamDef } from '../ui/Exam';
/** Danh mục đề: thông tin để hiện thẻ ở trang Luyện thi; nội dung đề nạp khi mở. */
export type ExamMeta = { id: string; g: number; t: string; sub: string; load: () => Promise<ExamDef> };
export const EXAMS: ExamMeta[] = [
  { id: '10-hk1', g: 10, t: 'Đề cuối học kì I', sub: 'Chương I đến V', load: () => import('./g10').then(m => m.E10_HK1) },
  { id: '10-hk2', g: 10, t: 'Đề cuối học kì II', sub: 'Chương VI đến IX', load: () => import('./g10').then(m => m.E10_HK2) },
  { id: '11-hk1', g: 11, t: 'Đề cuối học kì I', sub: 'Chương I đến IV', load: () => import('./g11').then(m => m.E11_HK1) },
  { id: '11-hk2', g: 11, t: 'Đề cuối học kì II', sub: 'Chương V đến IX', load: () => import('./g11').then(m => m.E11_HK2) },
  { id: '12-hk1', g: 12, t: 'Đề cuối học kì I', sub: 'Chương I đến III', load: () => import('./g12').then(m => m.E12_HK1) },
  { id: '12-hk2', g: 12, t: 'Đề cuối học kì II', sub: 'Chương IV đến VI', load: () => import('./g12').then(m => m.E12_HK2) },
  { id: 'tn-1', g: 12, t: 'Đề thi thử tốt nghiệp số 1', sub: 'Kiến thức lớp 11 và lớp 12', load: () => import('./tn').then(m => m.TN_1) },
];
