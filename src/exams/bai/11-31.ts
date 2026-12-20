import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-31",
 "lid": "11-31",
 "g": 11,
 "t": "Đề luyện sau Bài 31: Định nghĩa và ý nghĩa của đạo hàm",
 "sub": "Đạo hàm tại một điểm, ý nghĩa hình học và ý nghĩa vật lí",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đạo hàm của hàm số \\(y = f(x)\\) tại \\(x_0\\) là",
   "opts": [
    "\\text{$\\lim\\limits_{x \\to x_0}\\dfrac{f(x) - f(x_0)}{x - x_0}$ (nếu giới hạn tồn tại và hữu hạn)}",
    "\\dfrac{f(x) - f(x_0)}{x - x_0}",
    "\\lim\\limits_{x \\to x_0}f(x)",
    "f(x_0)"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Cho \\(f(x) = x^2\\). Giá trị \\(f^{\\prime}(3)\\) là",
   "opts": [
    "6",
    "9",
    "3",
    "2"
   ],
   "ans": 0,
   "sol": "\\(\\lim\\limits_{x \\to 3}\\dfrac{x^2 - 9}{x - 3} = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Hệ số góc của tiếp tuyến với đồ thị \\(y = x^2\\) tại điểm có hoành độ \\(x = 1\\) là",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime}(1) = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình tiếp tuyến của đồ thị \\(y = x^2\\) tại điểm \\((1; 1)\\) là",
   "opts": [
    "y = 2x - 1",
    "y = 2x + 1",
    "y = x",
    "y = 2x"
   ],
   "ans": 0,
   "sol": "\\(y = 2(x - 1) + 1\\)."
  },
  {
   "lv": "TH",
   "q": "Một vật chuyển động có quãng đường \\(s(t) = t^2\\) (m), \\(t\\) tính bằng giây. Vận tốc tức thời tại \\(t = 4\\) là",
   "opts": [
    "\\text{8 m/s}",
    "\\text{16 m/s}",
    "\\text{4 m/s}",
    "\\text{2 m/s}"
   ],
   "ans": 0,
   "sol": "\\(s^{\\prime}(4) = 8\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(f(x) = x^3\\). Giá trị \\(f^{\\prime}(2)\\) là",
   "opts": [
    "12",
    "8",
    "6",
    "4"
   ],
   "ans": 0,
   "sol": "\\(3x^2\\) tại 2."
  },
  {
   "lv": "TH",
   "q": "Nếu \\(s(t)\\) là quãng đường của một chuyển động thì \\(s^{\\prime}(t_0)\\) là",
   "opts": [
    "\\text{Vận tốc tức thời tại $t_0$}",
    "\\text{Gia tốc tại $t_0$}",
    "\\text{Quãng đường đi được đến $t_0$}",
    "\\text{Vận tốc trung bình}"
   ],
   "ans": 0,
   "sol": "Ý nghĩa vật lí."
  },
  {
   "lv": "VD",
   "q": "Cho \\(f(x) = \\dfrac{1}{x}\\). Giá trị \\(f^{\\prime}(2)\\) là",
   "opts": [
    "-\\dfrac{1}{4}",
    "\\dfrac{1}{4}",
    "-\\dfrac{1}{2}",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\lim\\limits_{x \\to 2}\\dfrac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} = \\lim\\limits_{x \\to 2}\\dfrac{-1}{2x}\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình tiếp tuyến của đồ thị \\(y = x^3\\) tại điểm có hoành độ 1 là",
   "opts": [
    "y = 3x - 2",
    "y = 3x + 2",
    "y = 3x - 1",
    "y = x"
   ],
   "ans": 0,
   "sol": "\\(y = 3(x - 1) + 1\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(f(x) = \\sqrt x\\). Giá trị \\(f^{\\prime}(4)\\) là",
   "opts": [
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "2",
    "\\dfrac{1}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\lim\\limits_{x \\to 4}\\dfrac{\\sqrt x - 2}{x - 4} = \\lim\\limits_{x \\to 4}\\dfrac{1}{\\sqrt x + 2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Hàm số nào sau đây không có đạo hàm tại \\(x = 0\\)?",
   "opts": [
    "y = |x|",
    "y = x^2",
    "y = x^3 + x",
    "y = \\sin x"
   ],
   "ans": 0,
   "sol": "Với \\(y = |x|\\), giới hạn trái bằng \\(-1\\), giới hạn phải bằng \\(1\\)."
  },
  {
   "lv": "VDC",
   "q": "Tiếp tuyến của đồ thị \\(y = x^2\\) song song với đường thẳng \\(y = 4x + 1\\) có phương trình là",
   "opts": [
    "y = 4x - 4",
    "y = 4x + 4",
    "y = 4x",
    "y = 4x - 2"
   ],
   "ans": 0,
   "sol": "\\(2x_0 = 4\\), \\(x_0 = 2\\), \\(y_0 = 4\\): \\(y = 4(x - 2) + 4\\)."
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
   "q": "Cho hàm số \\(f(x) = x^2 - 3x\\).",
   "it": [
    [
     "\\(f^{\\prime}(x) = 2x - 3\\).",
     true
    ],
    [
     "\\(f^{\\prime}(1) = -2\\).",
     false
    ],
    [
     "Tiếp tuyến tại điểm có hoành độ 2 là \\(y = x - 4\\).",
     true
    ],
    [
     "Tiếp tuyến tại điểm có hoành độ 0 có hệ số góc bằng 3.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(f^{\\prime}(1) = -1\\). c) \\(f(2) = -2\\), \\(f^{\\prime}(2) = 1\\). d) \\(f^{\\prime}(0) = -3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật rơi có quãng đường \\(s(t) = 5t^2\\) (m), \\(t\\) tính bằng giây.",
   "it": [
    [
     "Vận tốc tức thời \\(v(t) = 5t\\).",
     false
    ],
    [
     "\\(v(2) = 20\\) m/s.",
     true
    ],
    [
     "Vận tốc trung bình trong khoảng thời gian \\([1; 3]\\) là 20 m/s.",
     true
    ],
    [
     "\\(v(3) = 30\\) m/s.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Vận tốc tức thời \\(v(t) = 10t\\). c) \\(\\dfrac{s(3) - s(1)}{2} = \\dfrac{45 - 5}{2}\\). d) \\(v(3) = 30\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(f(x) = x^3\\).",
   "it": [
    [
     "\\(f^{\\prime}(x) = 3x^2\\).",
     true
    ],
    [
     "\\(f^{\\prime}(0) = 0\\).",
     true
    ],
    [
     "Tiếp tuyến tại gốc tọa độ là \\(y = x\\).",
     false
    ],
    [
     "Tiếp tuyến tại điểm có hoành độ \\(-1\\) là \\(y = 3x + 2\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Tiếp tuyến tại gốc tọa độ là \\(y = 0\\). d) \\(y = 3(x + 1) - 1 = 3x + 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chi phí (nghìn đồng) để sản xuất \\(x\\) sản phẩm là \\(C(x) = 0{,}01x^2 + 5x + 200\\).",
   "it": [
    [
     "\\(C^{\\prime}(x) = 0{,}01x + 5\\).",
     false
    ],
    [
     "\\(C^{\\prime}(100) = 7\\).",
     true
    ],
    [
     "Chi phí sản xuất thêm sản phẩm thứ 101 xấp xỉ \\(C(100)\\).",
     false
    ],
    [
     "\\(C(100) = 700\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(C^{\\prime}(x) = 0{,}02x + 5\\). c) Sai: \\(C(101) - C(100) = 7{,}01\\). d) \\(C(100) = 100 + 500 + 200 = 800\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(f(x) = x^2\\). Tính \\(f^{\\prime}(5)\\).",
   "ans": 10.0,
   "sol": "\\(2 \\cdot 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(f(x) = x^3 - x\\). Tính \\(f^{\\prime}(2)\\).",
   "ans": 11.0,
   "sol": "\\(3 \\cdot 4 - 1\\)."
  },
  {
   "lv": "VD",
   "q": "Tiếp tuyến của đồ thị \\(y = x^2 - 3x + 4\\) tại điểm có hoành độ 3 có phương trình \\(y = ax + b\\). Tính \\(a + b\\).",
   "ans": -2.0,
   "sol": "\\(y^{\\prime}(3) = 3\\), \\(y(3) = 4\\): \\(y = 3(x - 3) + 4 = 3x - 5\\)."
  },
  {
   "lv": "VD",
   "q": "Một vật chuyển động với quãng đường \\(s(t) = t^3 - 3t\\) (m). Tính vận tốc tức thời tại \\(t = 2\\) (m/s).",
   "ans": 9.0,
   "sol": "\\(3t^2 - 3\\) tại \\(t = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(f(x) = \\dfrac{1}{x}\\). Tính \\(f^{\\prime}(0{,}5)\\).",
   "ans": -4.0,
   "sol": "\\(-\\dfrac{1}{x^2}\\) tại \\(0{,}5\\)."
  },
  {
   "lv": "VDC",
   "q": "Tiếp tuyến của đồ thị \\(y = x^2 - 4x + 5\\) song song với đường thẳng \\(y = 2x\\) có phương trình \\(y = 2x + b\\). Tìm \\(b\\).",
   "ans": -4.0,
   "sol": "\\(2x_0 - 4 = 2\\), \\(x_0 = 3\\), \\(y_0 = 2\\): \\(y = 2(x - 3) + 2 = 2x - 4\\)."
  }
 ]
};
export default E;
