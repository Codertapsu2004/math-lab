import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-15",
 "lid": "11-15",
 "g": 11,
 "t": "Đề luyện sau Bài 15: Giới hạn của dãy số",
 "sub": "Giới hạn hữu hạn, giới hạn vô cực, cấp số nhân lùi vô hạn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "\\(\\lim\\dfrac{1}{n}\\) bằng",
   "opts": [
    "0",
    "1",
    "+\\infty",
    "\\text{Không tồn tại}"
   ],
   "ans": 0,
   "sol": "Giới hạn đặc biệt."
  },
  {
   "lv": "NB",
   "q": "\\(\\lim\\dfrac{3n - 1}{n + 2}\\) bằng",
   "opts": [
    "3",
    "-\\dfrac{1}{2}",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "Chia tử và mẫu cho \\(n\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\dfrac{3n^2 - n}{1 - 2n^2}\\) bằng",
   "opts": [
    "-\\dfrac{3}{2}",
    "\\dfrac{3}{2}",
    "3",
    "-3"
   ],
   "ans": 0,
   "sol": "Chia tử và mẫu cho \\(n^2\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\left(\\dfrac{1}{2}\\right)^n\\) bằng",
   "opts": [
    "0",
    "\\dfrac{1}{2}",
    "1",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "\\(\\lim q^n = 0\\) khi \\(|q| < 1\\)."
  },
  {
   "lv": "TH",
   "q": "Tổng \\(1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dots\\) bằng",
   "opts": [
    "2",
    "1",
    "\\dfrac{3}{2}",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "Cấp số nhân lùi vô hạn: \\(\\dfrac{1}{1 - 1/2}\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim(n^2 + 1)\\) bằng",
   "opts": [
    "+\\infty",
    "-\\infty",
    "0",
    "1"
   ],
   "ans": 0,
   "sol": "\\(n^2 \\to +\\infty\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\dfrac{2 \\cdot 3^n - 1}{3^n + 2}\\) bằng",
   "opts": [
    "2",
    "\\dfrac{1}{2}",
    "3",
    "-\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Chia tử và mẫu cho \\(3^n\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\lim\\left(\\sqrt{n^2 + 2n} - n\\right)\\) bằng",
   "opts": [
    "1",
    "0",
    "2",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "Nhân liên hợp: \\(\\dfrac{2n}{\\sqrt{n^2 + 2n} + n} \\to \\dfrac{2}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Số thập phân vô hạn tuần hoàn \\(0{,}272727\\dots\\) viết dưới dạng phân số tối giản là",
   "opts": [
    "\\dfrac{3}{11}",
    "\\dfrac{27}{100}",
    "\\dfrac{3}{10}",
    "\\dfrac{2}{7}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{27}{100} + \\dfrac{27}{100^2} + \\dots = \\dfrac{27/100}{1 - 1/100} = \\dfrac{27}{99}\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\lim\\dfrac{1 + 2 + 3 + \\dots + n}{n^2}\\) bằng",
   "opts": [
    "\\dfrac{1}{2}",
    "1",
    "0",
    "2"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n(n + 1)}{2n^2} \\to \\dfrac{1}{2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Tổng \\(S = 2 - \\dfrac{2}{3} + \\dfrac{2}{9} - \\dfrac{2}{27} + \\dots\\) bằng",
   "opts": [
    "\\dfrac{3}{2}",
    "3",
    "\\dfrac{2}{3}",
    "1"
   ],
   "ans": 0,
   "sol": "\\(u_1 = 2\\), \\(q = -\\dfrac{1}{3}\\): \\(S = \\dfrac{2}{1 + 1/3}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình vuông cạnh 4. Nối trung điểm các cạnh được hình vuông thứ hai, cứ tiếp tục mãi như vậy. Tổng diện tích của tất cả các hình vuông là",
   "opts": [
    "32",
    "16",
    "64",
    "24"
   ],
   "ans": 0,
   "sol": "Diện tích lập cấp số nhân lùi vô hạn \\(16; 8; 4; \\dots\\), tổng \\(\\dfrac{16}{1 - 1/2}\\)."
  }
 ],
 "p2": [
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các giới hạn sau.",
   "it": [
    [
     "\\(\\lim\\dfrac{n + 1}{n} = 0\\).",
     false
    ],
    [
     "\\(\\lim\\dfrac{(-1)^n}{n} = 0\\).",
     true
    ],
    [
     "\\(\\lim 2^n = +\\infty\\).",
     true
    ],
    [
     "\\(\\lim\\left(\\dfrac{5}{4}\\right)^n = 0\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\lim\\dfrac{n + 1}{n} = 1\\). d) \\(\\dfrac{5}{4} > 1\\) nên \\(\\left(\\dfrac{5}{4}\\right)^n \\to +\\infty\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho dãy số \\(u_n = \\dfrac{2n^2 + 3}{n^2 + 1}\\).",
   "it": [
    [
     "\\(\\lim u_n = 2\\).",
     true
    ],
    [
     "\\(u_n > 3\\) với mọi \\(n \\ge 1\\).",
     false
    ],
    [
     "\\(u_1 = 2\\).",
     false
    ],
    [
     "\\(\\lim(u_n - 2) = 0\\).",
     true
    ]
   ],
   "sol": "\\(u_n = 2 + \\dfrac{1}{n^2 + 1}\\). b) Sai, đúng là: \\(u_n < 3\\) với mọi \\(n \\ge 1\\). c) Sai, đúng là: \\(u_1 = \\dfrac{5}{2}\\). d) Giới hạn bằng 0."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho cấp số nhân lùi vô hạn có \\(u_1 = 6\\), \\(q = \\dfrac{1}{3}\\).",
   "it": [
    [
     "\\(|q| > 1\\).",
     false
    ],
    [
     "Tổng của cấp số nhân là 9.",
     true
    ],
    [
     "\\(u_3 = 2\\).",
     false
    ],
    [
     "Tổng ba số hạng đầu bằng \\(\\dfrac{26}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(|q| < 1\\). b) \\(\\dfrac{6}{1 - 1/3}\\). c) Sai, đúng là: \\(u_3 = \\dfrac{2}{3}\\). d) \\(6 + 2 + \\dfrac{2}{3} = \\dfrac{26}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một quả bóng rơi từ độ cao 12 m. Mỗi lần chạm đất bóng nảy lên bằng một nửa độ cao lần rơi trước.",
   "it": [
    [
     "Lần nảy thứ nhất bóng lên cao 6 m.",
     true
    ],
    [
     "Lần nảy thứ \\(n\\) bóng lên cao \\(12 \\cdot \\left(\\dfrac{1}{2}\\right)^{n - 1}\\) m.",
     false
    ],
    [
     "Tổng quãng đường bóng đi được đến khi dừng là 24 m.",
     false
    ],
    [
     "Tổng quãng đường bóng đi được lớn hơn 40 m.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Lần nảy thứ \\(n\\) bóng lên cao \\(12 \\cdot \\left(\\dfrac{1}{2}\\right)^n\\) m. c) Sai: \\(12 + 2(6 + 3 + 1{,}5 + \\dots) = 12 + 2 \\cdot \\dfrac{6}{1 - 1/2} = 36\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(\\lim\\dfrac{6n + 5}{2n - 1}\\).",
   "ans": 3.0,
   "sol": "Chia tử và mẫu cho \\(n\\): \\(\\dfrac{6}{2} = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\left(\\sqrt{n^2 + 6n} - n\\right)\\).",
   "ans": 3.0,
   "sol": "\\(\\dfrac{6n}{\\sqrt{n^2 + 6n} + n} \\to 3\\)."
  },
  {
   "lv": "VD",
   "q": "Số \\(0{,}666\\dots\\) viết dưới dạng phân số tối giản \\(\\dfrac{a}{b}\\). Tính \\(a + b\\).",
   "ans": 5.0,
   "sol": "\\(0{,}666\\dots = \\dfrac{6/10}{1 - 1/10} = \\dfrac{2}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng \\(1 + \\dfrac{1}{4} + \\dfrac{1}{16} + \\dfrac{1}{64} + \\dots\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.33,
   "sol": "\\(\\dfrac{1}{1 - 1/4} = \\dfrac{4}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\dfrac{2^{n+1} + 3^{n+1}}{2^n + 3^n}\\).",
   "ans": 3.0,
   "sol": "Chia tử và mẫu cho \\(3^n\\): \\(\\dfrac{2 \\cdot (2/3)^n + 3}{(2/3)^n + 1} \\to 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác đều cạnh 2. Nối trung điểm các cạnh được tam giác đều thứ hai, cứ tiếp tục mãi. Tính tổng chu vi của tất cả các tam giác.",
   "ans": 12.0,
   "sol": "Chu vi lập cấp số nhân \\(6; 3; 1{,}5; \\dots\\), tổng \\(\\dfrac{6}{1 - 1/2} = 12\\)."
  }
 ]
};
export default E;
