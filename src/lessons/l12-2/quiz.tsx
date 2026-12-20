import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'GTLN của \\(y = -x^2 + 4x\\) trên \\(\\mathbb R\\) là', opts: ['4', '2', '0', '8'], ans: 0, sol: 'y(2) = 4' },
  { q: 'GTNN của \\(y = x^2 - 2x + 3\\) trên \\([0;3]\\) là', opts: ['2', '3', '6', '0'], ans: 0, sol: 'y(1) = 2' },
  { q: 'GTLN của \\(y = x^3 - 3x\\) trên \\([0;2]\\) là', opts: ['2', '0', '-2', '4'], ans: 0, sol: 'y(0) = 0,\\ y(1) = -2,\\ y(2) = 2' },
  { q: 'GTNN của \\(y = x + \\tfrac{4}{x}\\) trên \\((0;+\\infty)\\) là', opts: ['4', '2', '5', '0'], ans: 0, sol: 'y(2) = 4' },
  { q: 'GTLN của \\(y = \\sin x\\) trên \\([0;\\pi]\\) là', opts: ['1', '0', '\\pi', '\\tfrac12'], ans: 0, sol: 'y\\left(\\tfrac\\pi2\\right) = 1' },
  { q: 'Hàm \\(y = \\tfrac1x\\) trên \\((0;1]\\)', opts: ['\\text{không có GTLN}', '\\text{không có GTNN}', '\\max = 1', '\\min = 0'], ans: 0, sol: '\\tfrac1x \\to +\\infty \\text{ khi } x \\to 0^+' },
  { q: 'GTNN của \\(y = x^4 - 2x^2 + 3\\) trên \\(\\mathbb R\\) là', opts: ['2', '3', '1', '0'], ans: 0, sol: 'y(\\pm1) = 2' },
  { q: 'Hình chữ nhật chu vi 20 có diện tích lớn nhất bằng', opts: ['25', '20', '24', '100'], ans: 0, sol: '\\text{Hình vuông cạnh } 5' },
  { q: 'GTLN của \\(y = \\tfrac{x - 1}{x + 1}\\) trên \\([0;2]\\) là', opts: ['\\tfrac13', '-1', '0', '1'], ans: 0, sol: 'y\' > 0 \\Rightarrow \\max = y(2) = \\tfrac13' },
  { q: 'GTLN của \\(y = x(6 - x)\\) trên \\([0;6]\\) là', opts: ['9', '6', '12', '36'], ans: 0, sol: 'y(3) = 9' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-2-best" />;
