import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Cho \\(A = \\{x \\in \\mathbb{N} \\mid x < 4\\}\\). Liệt kê các phần tử của \\(A\\).', opts: ['\\{0;\\,1;\\,2;\\,3\\}', '\\{1;\\,2;\\,3\\}', '\\{0;\\,1;\\,2;\\,3;\\,4\\}', '\\{1;\\,2;\\,3;\\,4\\}'], ans: 0, sol: '\\mathbb{N} \\text{ chứa số } 0 \\text{ nên } A = \\{0;\\,1;\\,2;\\,3\\}.' },
  { q: 'Tập \\(\\{x \\in \\mathbb{R} \\mid x^2 + 1 = 0\\}\\) là', opts: ['\\{-1;\\,1\\}', '\\{1\\}', '\\varnothing', '\\{0\\}'], ans: 2, sol: 'x^2 + 1 \\ge 1 > 0 \\text{ nên phương trình vô nghiệm.}' },
  { q: 'Số tập con của tập \\(\\{a;\\,b;\\,c\\}\\) là', opts: ['3', '6', '7', '8'], ans: 3, sol: '\\text{Tập có } n \\text{ phần tử có } 2^n \\text{ tập con: } 2^3 = 8 \\text{ (kể cả } \\varnothing \\text{ và chính nó).}' },
  { q: 'Cho \\(A = \\{1;\\,2;\\,3;\\,4\\}\\), \\(B = \\{3;\\,4;\\,5\\}\\). Khi đó \\(A \\cap B\\) là', opts: ['\\{3;\\,4\\}', '\\{1;\\,2;\\,3;\\,4;\\,5\\}', '\\{1;\\,2\\}', '\\{5\\}'], ans: 0, sol: '\\text{Phần tử chung của hai tập là } 3 \\text{ và } 4.' },
  { q: 'Với \\(A, B\\) như câu trên, \\(A \\setminus B\\) là', opts: ['\\{5\\}', '\\{1;\\,2\\}', '\\{3;\\,4\\}', '\\{1;\\,2;\\,5\\}'], ans: 1, sol: '\\text{Phần tử thuộc } A \\text{ mà không thuộc } B: 1 \\text{ và } 2.' },
  { q: 'Tập \\(\\{x \\in \\mathbb{R} \\mid -2 \\le x < 5\\}\\) viết dưới dạng', opts: ['(-2;\\,5)', '[-2;\\,5]', '[-2;\\,5)', '(-2;\\,5]'], ans: 2, sol: '\\text{Lấy } -2 \\text{ (dấu } \\le) \\text{ và bỏ } 5 \\text{ (dấu } <).' },
  { q: '\\((-1;\\,3] \\cap [0;\\,5)\\) bằng', opts: ['[0;\\,3]', '(-1;\\,5)', '(0;\\,3)', '[0;\\,3)'], ans: 0, sol: '\\text{Phần chung bắt đầu tại } 0 \\text{ (thuộc } [0;5)) \\text{ và kết thúc tại } 3 \\text{ (thuộc } (-1;3]).' },
  { q: '\\((-\\infty;\\,2) \\cup [1;\\,4]\\) bằng', opts: ['[1;\\,2)', '(-\\infty;\\,4]', '(-\\infty;\\,4)', '(-\\infty;\\,1]'], ans: 1, sol: '\\text{Hai tập chồng lên nhau, hợp lại từ } -\\infty \\text{ đến } 4 \\text{, lấy cả } 4.' },
  { q: '\\(C_{\\mathbb{R}}[3;\\,+\\infty)\\) bằng', opts: ['(-\\infty;\\,3]', '(-\\infty;\\,3)', '(3;\\,+\\infty)', '\\{3\\}'], ans: 1, sol: '\\text{Phần bù gồm các số không thuộc } [3;+\\infty) \\text{, tức } x < 3.' },
  { q: 'Lớp có 40 học sinh, 25 bạn học thêm Toán, 18 bạn học thêm Anh, 7 bạn không học thêm môn nào. Số bạn học thêm cả hai môn là', opts: ['10', '8', '7', '11'], ans: 0, sol: 'n(T \\cup A) = 40 - 7 = 33;\\ n(T \\cap A) = 25 + 18 - 33 = 10.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-02-best" />;
