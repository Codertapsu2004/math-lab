/** Bộ câu bổ sung của từng bài: các dạng đọc hình, đọc đồ thị, đọc bảng biến thiên mà đề kiểm tra 15 phút chưa có. Lời giải chi tiết ở scripts/giai/noi-dung/them-<mã>.txt. */
import type { Q } from '../../ui/Quiz';
export const THEM: Record<string, { ten: string; load: () => Promise<Q[]> }> = {
  '10-3': { ten: 'Đọc hình, nhiều bờ', load: () => import('./l10-3').then(m => m.default) },
  '10-4': { ten: 'Miền nghiệm nhiều đường thẳng', load: () => import('./l10-4').then(m => m.default) },
};
