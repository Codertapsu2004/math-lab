import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-13",
 "lid": "12-13",
 "g": 12,
 "t": "Đề luyện sau Bài 13: Ứng dụng hình học của tích phân",
 "sub": "Diện tích hình phẳng và thể tích vật thể, khối tròn xoay",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Diện tích hình phẳng giới hạn bởi đồ thị \\(y = f(x)\\), trục \\(Ox\\) và các đường thẳng \\(x = a\\), \\(x = b\\) (\\(a < b\\)) là",
   "opts": [
    "\\displaystyle\\int_a^b |f(x)|\\,dx",
    "\\displaystyle\\int_a^b f(x)\\,dx",
    "\\pi\\displaystyle\\int_a^b f^2(x)\\,dx",
    "\\text{$\\left|\\displaystyle\\int_b^a f(x)\\,dx\\right|$ với mọi $f$}"
   ],
   "ans": 0,
   "sol": "Công thức diện tích."
  },
  {
   "lv": "NB",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = f(x)\\), \\(Ox\\), \\(x = a\\), \\(x = b\\) quanh trục \\(Ox\\) là",
   "opts": [
    "\\pi\\displaystyle\\int_a^b f^2(x)\\,dx",
    "\\displaystyle\\int_a^b f^2(x)\\,dx",
    "\\pi\\displaystyle\\int_a^b |f(x)|\\,dx",
    "2\\pi\\displaystyle\\int_a^b f(x)\\,dx"
   ],
   "ans": 0,
   "sol": "Công thức thể tích khối tròn xoay."
  },
  {
   "lv": "TH",
   "q": "Diện tích hình phẳng giới hạn bởi \\(y = x^2\\), trục \\(Ox\\), \\(x = 0\\), \\(x = 3\\) là",
   "opts": [
    "9",
    "27",
    "3",
    "6"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{x^3}{3}\\Big|_0^3\\)."
  },
  {
   "lv": "TH",
   "q": "Diện tích hình phẳng giới hạn bởi hai đồ thị \\(y = x^2\\) và \\(y = x\\) là",
   "opts": [
    "\\dfrac{1}{6}",
    "\\dfrac{1}{3}",
    "\\dfrac{1}{2}",
    "\\dfrac{5}{6}"
   ],
   "ans": 0,
   "sol": "\\(\\displaystyle\\int_0^1 (x - x^2)\\,dx\\)."
  },
  {
   "lv": "TH",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = x\\), \\(Ox\\), \\(x = 0\\), \\(x = 1\\) quanh \\(Ox\\) là",
   "opts": [
    "\\dfrac{\\pi}{3}",
    "\\dfrac{\\pi}{2}",
    "\\pi",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\pi\\displaystyle\\int_0^1 x^2\\,dx\\) (khối nón)."
  },
  {
   "lv": "TH",
   "q": "Diện tích hình phẳng giới hạn bởi \\(y = \\sin x\\), trục \\(Ox\\), \\(x = 0\\), \\(x = \\pi\\) là",
   "opts": [
    "2",
    "1",
    "0",
    "\\pi"
   ],
   "ans": 0,
   "sol": "\\(\\displaystyle\\int_0^{\\pi}\\sin x\\,dx\\)."
  },
  {
   "lv": "TH",
   "q": "Diện tích hình phẳng giới hạn bởi \\(y = x^2\\) và \\(y = 2x\\) là",
   "opts": [
    "\\dfrac{4}{3}",
    "\\dfrac{8}{3}",
    "4",
    "\\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\displaystyle\\int_0^2 (2x - x^2)\\,dx\\)."
  },
  {
   "lv": "VD",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = \\sqrt x\\), \\(Ox\\), \\(x = 4\\) quanh \\(Ox\\) là",
   "opts": [
    "8\\pi",
    "16\\pi",
    "4\\pi",
    "\\dfrac{16\\pi}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\pi\\displaystyle\\int_0^4 x\\,dx\\)."
  },
  {
   "lv": "VD",
   "q": "Diện tích hình phẳng giới hạn bởi \\(y = x^3 - x\\) và trục \\(Ox\\) là",
   "opts": [
    "\\dfrac{1}{2}",
    "\\dfrac{1}{4}",
    "0",
    "1"
   ],
   "ans": 0,
   "sol": "Giao điểm \\(-1, 0, 1\\); diện tích \\(2\\displaystyle\\int_0^1 (x - x^3)\\,dx\\)."
  },
  {
   "lv": "VD",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = \\sqrt{4 - x^2}\\) và trục \\(Ox\\) quanh \\(Ox\\) là",
   "opts": [
    "\\dfrac{32\\pi}{3}",
    "\\dfrac{16\\pi}{3}",
    "8\\pi",
    "\\dfrac{4\\pi}{3}"
   ],
   "ans": 0,
   "sol": "Khối cầu bán kính 2."
  },
  {
   "lv": "VDC",
   "q": "Diện tích hình phẳng giới hạn bởi \\(y = e^x\\), \\(y = 1\\) và \\(x = 1\\) là",
   "opts": [
    "e - 2",
    "e - 1",
    "e",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\displaystyle\\int_0^1 (e^x - 1)\\,dx\\)."
  },
  {
   "lv": "VDC",
   "q": "Một vật thể nằm giữa hai mặt phẳng \\(x = 0\\) và \\(x = 3\\). Thiết diện của vật thể khi cắt bởi mặt phẳng vuông góc với \\(Ox\\) tại \\(x\\) là hình vuông cạnh \\(x\\). Thể tích vật thể là",
   "opts": [
    "9",
    "27",
    "3",
    "9\\pi"
   ],
   "ans": 0,
   "sol": "\\(\\displaystyle\\int_0^3 x^2\\,dx\\)."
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
   "q": "Cho hình phẳng giới hạn bởi đồ thị \\(y = x^2 - 2x\\) và trục \\(Ox\\).",
   "it": [
    [
     "Đồ thị cắt trục \\(Ox\\) tại \\(x = 0\\) và \\(x = 2\\).",
     true
    ],
    [
     "Diện tích hình phẳng bằng \\(-\\dfrac{4}{3}\\).",
     false
    ],
    [
     "Trên \\([0; 2]\\), \\(y \\le 0\\).",
     true
    ],
    [
     "Khi quay hình phẳng quanh \\(Ox\\), thể tích khối tròn xoay là \\(\\dfrac{4\\pi}{3}\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Diện tích hình phẳng bằng \\(\\dfrac{4}{3}\\). d) \\(\\pi\\displaystyle\\int_0^2 (x^2 - 2x)^2\\,dx = \\dfrac{16\\pi}{15}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình phẳng giới hạn bởi \\(y = \\sqrt x\\), trục \\(Ox\\) và \\(x = 4\\).",
   "it": [
    [
     "Diện tích hình phẳng bằng 8.",
     false
    ],
    [
     "Thể tích khối tròn xoay khi quay quanh \\(Ox\\) bằng \\(8\\pi\\).",
     true
    ],
    [
     "Phần hình phẳng ứng với \\(x \\in [0; 1]\\) quay quanh \\(Ox\\) tạo khối có thể tích \\(\\dfrac{\\pi}{2}\\).",
     true
    ],
    [
     "Phần hình phẳng ứng với \\(x \\in [0; 1]\\) có diện tích \\(\\dfrac{2}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Diện tích hình phẳng bằng \\(\\dfrac{16}{3}\\). d) \\(\\displaystyle\\int_0^1 \\sqrt x\\,dx = \\dfrac{2}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình phẳng giới hạn bởi \\(y = x\\) và \\(y = x^2\\).",
   "it": [
    [
     "Hai đồ thị cắt nhau tại \\(x = 0\\) và \\(x = 1\\).",
     true
    ],
    [
     "Diện tích hình phẳng bằng \\(\\dfrac{1}{6}\\).",
     true
    ],
    [
     "Trên \\((0; 1)\\), \\(x < x^2\\).",
     false
    ],
    [
     "Thể tích khối tròn xoay khi quay hình phẳng quanh \\(Ox\\) bằng \\(\\dfrac{2\\pi}{15}\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Trên \\((0; 1)\\), \\(x > x^2\\). d) \\(\\pi\\displaystyle\\int_0^1 (x^2 - x^4)\\,dx = \\dfrac{2\\pi}{15}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một cổng có dạng parabol, chân cổng rộng 4 m và đỉnh cao 4 m. Chọn hệ trục sao cho cổng là hình phẳng giới hạn bởi \\(y = 4 - x^2\\) và trục \\(Ox\\).",
   "it": [
    [
     "Diện tích cổng là \\(\\dfrac{16}{3}\\) m².",
     false
    ],
    [
     "Diện tích cổng xấp xỉ 10,67 m².",
     true
    ],
    [
     "Sơn mặt cổng với giá 50 nghìn đồng/m² hết khoảng 800 nghìn đồng.",
     false
    ],
    [
     "Một cổng hình chữ nhật rộng 4 m, cao 4 m có diện tích nhỏ hơn cổng parabol.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Diện tích cổng là \\(\\dfrac{32}{3}\\) m². c) Sai: \\(\\dfrac{32}{3} \\cdot 50 \\approx 533\\). d) Hình chữ nhật có diện tích 16 m²."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính diện tích hình phẳng giới hạn bởi \\(y = x^2 + 1\\), trục \\(Ox\\), \\(x = 0\\), \\(x = 3\\).",
   "ans": 12.0,
   "sol": "\\(\\displaystyle\\int_0^3 (x^2 + 1)\\,dx = 9 + 3 = 12\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích hình phẳng giới hạn bởi \\(y = x^2\\) và \\(y = 3x\\).",
   "ans": 4.5,
   "sol": "\\(\\displaystyle\\int_0^3 (3x - x^2)\\,dx = \\dfrac{27}{2} - 9 = \\dfrac{9}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = \\sqrt x\\), \\(Ox\\), \\(x = 4\\) quanh \\(Ox\\) là \\(a\\pi\\). Tìm \\(a\\).",
   "ans": 8.0,
   "sol": "\\(\\displaystyle\\int_0^4 x\\,dx = 8\\)."
  },
  {
   "lv": "VD",
   "q": "Một cổng parabol có chân rộng 4 m, đỉnh cao 4 m. Tính diện tích cổng (m², làm tròn đến hàng phần mười).",
   "ans": 10.7,
   "sol": "\\(\\dfrac{32}{3} \\approx 10{,}7\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích hình phẳng giới hạn bởi \\(y = x^3 - 9x\\) và trục \\(Ox\\).",
   "ans": 40.5,
   "sol": "Nghiệm \\(-3; 0; 3\\), \\(S = 2\\displaystyle\\int_0^3 (9x - x^3)\\,dx = 2\\left(\\dfrac{81}{2} - \\dfrac{81}{4}\\right) = \\dfrac{81}{2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \\(y = \\sqrt{9 - x^2}\\) và trục \\(Ox\\) quanh \\(Ox\\) là \\(a\\pi\\). Tìm \\(a\\).",
   "ans": 36.0,
   "sol": "\\(\\displaystyle\\int_{-3}^3 (9 - x^2)\\,dx = 36\\), đúng bằng thể tích khối cầu bán kính 3 chia cho \\(\\pi\\)."
  }
 ]
};
export default E;
