import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(A = [m;\,m + 2]\) và \(B = [-1;\,2]\). Có bao nhiêu số nguyên \(m\) để \(A \subset B\)?`, opts: ['2', '1', '3', '4'], ans: 0, sol: r`A \subset B \Leftrightarrow m \ge -1 \text{ và } m + 2 \le 2 \Leftrightarrow -1 \le m \le 0.` },
  { lv: 'VD', q: r`Cho \(A = \{x \in \mathbb{Z} \mid |x| \le 2\}\). Tập \(A\) có bao nhiêu tập con chứa phần tử 0?`, opts: ['16', '32', '8', '15'], ans: 0, sol: r`A = \{-2;-1;0;1;2\}. \text{ Giữ 0, bốn phần tử còn lại chọn tùy ý: } 2^4 = 16.` },
  { lv: 'VDC', q: r`Lớp 10A có 45 học sinh: 25 bạn giỏi Toán, 20 bạn giỏi Văn, 18 bạn giỏi Anh; 10 bạn giỏi cả Toán và Văn, 8 bạn giỏi cả Toán và Anh, 7 bạn giỏi cả Văn và Anh, 5 bạn giỏi cả ba môn. Có bao nhiêu bạn không giỏi môn nào trong ba môn đó?`, opts: ['2', '7', '12', '0'], ans: 0, sol: r`|T \cup V \cup A| = 25 + 20 + 18 - 10 - 8 - 7 + 5 = 43, \text{ nên còn } 45 - 43 = 2 \text{ bạn.}` },
  { q: 'Cho \\(A = \\{1;\\,2;\\,3;\\,4\\}\\), \\(B = \\{3;\\,4;\\,5\\}\\). Khi đó \\(A \\cap B\\) là', opts: ['\\{3;\\,4\\}', '\\{1;\\,2;\\,3;\\,4;\\,5\\}', '\\{1;\\,2\\}', '\\{5\\}'], ans: 0, sol: '\\text{Phần tử chung của hai tập là } 3 \\text{ và } 4.' },
  { q: 'Với \\(A, B\\) như câu trên, \\(A \\setminus B\\) là', opts: ['\\{5\\}', '\\{1;\\,2\\}', '\\{3;\\,4\\}', '\\{1;\\,2;\\,5\\}'], ans: 1, sol: '\\text{Phần tử thuộc } A \\text{ mà không thuộc } B: 1 \\text{ và } 2.' },
  { q: 'Tập \\(\\{x \\in \\mathbb{R} \\mid -2 \\le x < 5\\}\\) viết dưới dạng', opts: ['(-2;\\,5)', '[-2;\\,5]', '[-2;\\,5)', '(-2;\\,5]'], ans: 2, sol: '\\text{Lấy } -2 \\text{ (dấu } \\le) \\text{ và bỏ } 5 \\text{ (dấu } <).' },
  { q: '\\((-1;\\,3] \\cap [0;\\,5)\\) bằng', opts: ['[0;\\,3]', '(-1;\\,5)', '(0;\\,3)', '[0;\\,3)'], ans: 0, sol: '\\text{Phần chung bắt đầu tại } 0 \\text{ (thuộc } [0;5)) \\text{ và kết thúc tại } 3 \\text{ (thuộc } (-1;3]).' },
  { q: '\\((-\\infty;\\,2) \\cup [1;\\,4]\\) bằng', opts: ['[1;\\,2)', '(-\\infty;\\,4]', '(-\\infty;\\,4)', '(-\\infty;\\,1]'], ans: 1, sol: '\\text{Hai tập chồng lên nhau, hợp lại từ } -\\infty \\text{ đến } 4 \\text{, lấy cả } 4.' },
  { q: '\\(C_{\\mathbb{R}}[3;\\,+\\infty)\\) bằng', opts: ['(-\\infty;\\,3]', '(-\\infty;\\,3)', '(3;\\,+\\infty)', '\\{3\\}'], ans: 1, sol: '\\text{Phần bù gồm các số không thuộc } [3;+\\infty) \\text{, tức } x < 3.' },
  { q: 'Lớp có 40 học sinh, 25 bạn học thêm Toán, 18 bạn học thêm Anh, 7 bạn không học thêm môn nào. Số bạn học thêm cả hai môn là', opts: ['10', '8', '7', '11'], ans: 0, sol: 'n(T \\cup A) = 40 - 7 = 33;\\ n(T \\cap A) = 25 + 18 - 33 = 10.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-02-best" />;
