import type { ExamDef } from '../ui/Exam';
import { titleOf } from '../data/curriculum';
/** Danh mục đề: thông tin để hiện thẻ ở trang Luyện thi; nội dung đề nạp khi mở. */
export type ExamMeta = { id: string; g: number; t: string; sub: string; load: () => Promise<ExamDef> };
export const EXAMS: ExamMeta[] = [
  { id: '10-gk1', g: 10, t: 'Đề giữa học kì I', sub: 'Chương I đến III', load: () => import('./gk10').then(m => m.E10_GK1) },
  { id: '10-gk2', g: 10, t: 'Đề giữa học kì II', sub: 'Chương VI và VII', load: () => import('./gk10').then(m => m.E10_GK2) },
  { id: '11-gk1', g: 11, t: 'Đề giữa học kì I', sub: 'Chương I và II', load: () => import('./gk11').then(m => m.E11_GK1) },
  { id: '11-gk2', g: 11, t: 'Đề giữa học kì II', sub: 'Chương VI và VII', load: () => import('./gk11').then(m => m.E11_GK2) },
  { id: '12-gk1', g: 12, t: 'Đề giữa học kì I', sub: 'Chương I và II', load: () => import('./gk12').then(m => m.E12_GK1) },
  { id: '12-gk2', g: 12, t: 'Đề giữa học kì II', sub: 'Chương IV và V', load: () => import('./gk12').then(m => m.E12_GK2) },
  { id: '10-hk1', g: 10, t: 'Đề cuối học kì I', sub: 'Chương I đến V', load: () => import('./g10').then(m => m.E10_HK1) },
  { id: '10-hk2', g: 10, t: 'Đề cuối học kì II', sub: 'Chương VI đến IX', load: () => import('./g10').then(m => m.E10_HK2) },
  { id: '11-hk1', g: 11, t: 'Đề cuối học kì I', sub: 'Chương I đến IV', load: () => import('./g11').then(m => m.E11_HK1) },
  { id: '11-hk2', g: 11, t: 'Đề cuối học kì II', sub: 'Chương V đến IX', load: () => import('./g11').then(m => m.E11_HK2) },
  { id: '12-hk1', g: 12, t: 'Đề cuối học kì I', sub: 'Chương I đến III', load: () => import('./g12').then(m => m.E12_HK1) },
  { id: '12-hk2', g: 12, t: 'Đề cuối học kì II', sub: 'Chương IV đến VI', load: () => import('./g12').then(m => m.E12_HK2) },
  { id: 'tn-1', g: 12, t: 'Đề thi thử tốt nghiệp số 1', sub: 'Kiến thức lớp 11 và lớp 12', load: () => import('./tn').then(m => m.TN_1) },
  { id: 'tn-2', g: 12, t: 'Đề thi thử tốt nghiệp số 2', sub: 'Kiến thức lớp 11 và lớp 12', load: () => import('./tn').then(m => m.TN_2) },
  { id: 'tn-3', g: 12, t: 'Đề thi thử tốt nghiệp số 3', sub: 'Kiến thức lớp 11 và lớp 12', load: () => import('./tn').then(m => m.TN_3) },
];

/** Đề luyện sau từng bài: mỗi tệp bai/G-NN.ts là một đề, tự nhận khi dựng. */
const BAI = import.meta.glob<{ default: ExamDef }>('./bai/*.ts');
for (const [p, f] of Object.entries(BAI).sort(([a], [b]) => a.localeCompare(b))) {
  const m = /(\d+)-(\d+)\.ts$/.exec(p)!, lid = `${+m[1]}-${+m[2]}`;
  EXAMS.push({ id: 'bai-' + lid, g: +m[1], t: `Đề luyện sau Bài ${+m[2]}`, sub: titleOf(lid), load: () => f().then(x => x.default) });
}
