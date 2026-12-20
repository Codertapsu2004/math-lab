import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Điểm uốn của đồ thị \\(y = x^3 - 3x^2 + 2\\) là', opts: ['(1;\\ 0)', '(0;\\ 2)', '(2;\\ -2)', '(-1;\\ -2)'], ans: 0, sol: 'y\'\' = 6x - 6 = 0 \\Rightarrow x = 1' },
  { q: 'Phương trình \\(x^3 - 3x = 1\\) có số nghiệm là', opts: ['3', '1', '2', '0'], ans: 0, sol: '-2 < 1 < 2' },
  { q: 'Đồ thị \\(y = \\tfrac{2x - 1}{x + 1}\\) có tâm đối xứng', opts: ['(-1;\\ 2)', '(1;\\ 2)', '(2;\\ -1)', '(-1;\\ -2)'], ans: 0, sol: 'x = -1,\\ y = 2' },
  { q: 'Đồ thị \\(y = x^4 - 4x^2 + 1\\) đối xứng qua', opts: ['Oy', 'Ox', 'O', 'y = x'], ans: 0, sol: '\\text{Hàm chẵn}' },
  { q: 'Đồ thị \\(y = -x^3 + 3x + 2\\) cắt trục tung tại', opts: ['(0;\\ 2)', '(2;\\ 0)', '(0;\\ -2)', '(0;\\ 3)'], ans: 0, sol: 'x = 0' },
  { q: 'Hàm \\(y = x^3 + 3x\\) có bao nhiêu cực trị?', opts: ['0', '1', '2', '3'], ans: 0, sol: 'y\' = 3x^2 + 3 > 0' },
  { q: '\\(x^4 - 2x^2 = m\\) có 4 nghiệm khi', opts: ['-1 < m < 0', 'm > 0', 'm = -1', 'm < -1'], ans: 0, sol: 'y_{\\text{CT}} = -1,\\ y_{\\text{CĐ}} = 0' },
  { q: 'Đồ thị bậc ba có \\(a > 0\\) và hai cực trị: khi \\(x \\to -\\infty\\) thì', opts: ['y \\to -\\infty', 'y \\to +\\infty', 'y \\to 0', 'y \\to a'], ans: 0, sol: 'ax^3 \\to -\\infty' },
  { q: 'Điểm nào thuộc đồ thị \\(y = \\tfrac{x+1}{x-1}\\)?', opts: ['(0;\\ -1)', '(0;\\ 1)', '(1;\\ 0)', '(2;\\ 1)'], ans: 0, sol: 'y(0) = -1' },
  { q: '\\(x^3 - 3x + 2 = 0\\) có số nghiệm phân biệt là', opts: ['2', '3', '1', '0'], ans: 0, sol: '(x - 1)^2(x + 2) = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-4-best" />;
