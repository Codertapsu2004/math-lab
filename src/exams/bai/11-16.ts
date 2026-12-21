import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-16",
 "lid": "11-16",
 "g": 11,
 "t": "Đề luyện sau Bài 16: Giới hạn của hàm số",
 "sub": "Giới hạn hữu hạn, giới hạn một bên, giới hạn tại vô cực và giới hạn vô cực",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "\\(\\lim\\limits_{x \\to 1}(2x^2 - x + 4)\\) bằng",
   "opts": [
    "5",
    "7",
    "4",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "Thay \\(x = 1\\): \\(2 - 1 + 4\\)."
  },
  {
   "lv": "NB",
   "q": "\\(\\lim\\limits_{x \\to +\\infty}\\dfrac{1}{x}\\) bằng",
   "opts": [
    "0",
    "1",
    "+\\infty",
    "-\\infty"
   ],
   "ans": 0,
   "sol": "Giới hạn đặc biệt."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\limits_{x \\to -1}\\dfrac{x^2 - 1}{x + 1}\\) bằng",
   "opts": [
    "-2",
    "0",
    "2",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "Rút gọn còn \\(x - 1\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\limits_{x \\to +\\infty}\\dfrac{2x + 3}{x - 1}\\) bằng",
   "opts": [
    "2",
    "-3",
    "1",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "Chia tử và mẫu cho \\(x\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\limits_{x \\to 2^+}\\dfrac{1}{x - 2}\\) bằng",
   "opts": [
    "+\\infty",
    "-\\infty",
    "0",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Mẫu dương và dần về 0."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\limits_{x \\to -\\infty}(x^3 - 2x)\\) bằng",
   "opts": [
    "-\\infty",
    "+\\infty",
    "0",
    "1"
   ],
   "ans": 0,
   "sol": "\\(x^3\\left(1 - \\dfrac{2}{x^2}\\right)\\), \\(x^3 \\to -\\infty\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{x + 4} - 2}{x}\\) bằng",
   "opts": [
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "0",
    "4"
   ],
   "ans": 0,
   "sol": "Nhân liên hợp: \\(\\dfrac{1}{\\sqrt{x + 4} + 2} \\to \\dfrac{1}{4}\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\lim\\limits_{x \\to +\\infty}\\left(\\sqrt{x^2 + x} - x\\right)\\) bằng",
   "opts": [
    "\\dfrac{1}{2}",
    "0",
    "1",
    "+\\infty"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{x}{\\sqrt{x^2 + x} + x} \\to \\dfrac{1}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\lim\\limits_{x \\to -\\infty}\\dfrac{\\sqrt{x^2 + 1}}{x}\\) bằng",
   "opts": [
    "-1",
    "1",
    "0",
    "-\\infty"
   ],
   "ans": 0,
   "sol": "Với \\(x < 0\\): \\(\\sqrt{x^2 + 1} = -x\\sqrt{1 + \\dfrac{1}{x^2}}\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\lim\\limits_{x \\to 1}\\dfrac{x^3 - 1}{x^2 - 1}\\) bằng",
   "opts": [
    "\\dfrac{3}{2}",
    "1",
    "\\dfrac{2}{3}",
    "3"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{x^2 + x + 1}{x + 1} \\to \\dfrac{3}{2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hàm số \\(f(x) = \\begin{cases} x^2 + 1 & \\text{khi } x \\ge 1 \\\\ 2x + m & \\text{khi } x < 1 \\end{cases}\\). Hàm số có giới hạn tại \\(x = 1\\) khi",
   "opts": [
    "m = 0",
    "m = 1",
    "m = 2",
    "m = -1"
   ],
   "ans": 0,
   "sol": "Giới hạn phải bằng 2, giới hạn trái bằng \\(2 + m\\)."
  },
  {
   "lv": "VDC",
   "q": "Biết \\(\\lim\\limits_{x \\to 2}\\dfrac{x^2 + ax + b}{x - 2} = 5\\). Giá trị \\(a + b\\) bằng",
   "opts": [
    "-5",
    "5",
    "-7",
    "1"
   ],
   "ans": 0,
   "sol": "Tử phải có nghiệm \\(x = 2\\): \\(4 + 2a + b = 0\\). Khi đó \\(x^2 + ax + b = (x - 2)(x + 2 + a)\\), giới hạn bằng \\(4 + a = 5\\). Vậy \\(a = 1\\), \\(b = -6\\)."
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
   "q": "Cho hàm số \\(f(x) = \\dfrac{x^2 - 4}{x - 2}\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R \\setminus \\{2\\}\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to 2}f(x)\\) không tồn tại.",
     false
    ],
    [
     "\\(\\lim\\limits_{x \\to +\\infty}f(x) = +\\infty\\).",
     true
    ],
    [
     "\\(f(2) = 4\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\lim\\limits_{x \\to 2}f(x) = 4\\). d) \\(f\\) không xác định tại \\(x = 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các giới hạn liên quan đến hàm số \\(y = \\dfrac{1}{x}\\).",
   "it": [
    [
     "\\(\\lim\\limits_{x \\to 0^+}\\dfrac{1}{x} = -\\infty\\).",
     false
    ],
    [
     "\\(\\lim\\limits_{x \\to 0^-}\\dfrac{1}{x} = -\\infty\\).",
     true
    ],
    [
     "Không tồn tại \\(\\lim\\limits_{x \\to 0}\\dfrac{1}{x}\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to 0}\\dfrac{1}{x^2} = +\\infty\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\lim\\limits_{x \\to 0^+}\\dfrac{1}{x} = +\\infty\\). d) \\(\\lim\\limits_{x \\to 0}\\dfrac{1}{x^2} = +\\infty\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(f(x) = \\dfrac{3x^2 - x}{x^2 + 2}\\).",
   "it": [
    [
     "\\(\\lim\\limits_{x \\to +\\infty}f(x) = 3\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to -\\infty}f(x) = 3\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to 0}f(x) = -\\dfrac{1}{2}\\).",
     false
    ],
    [
     "\\(\\lim\\limits_{x \\to 1}f(x) = \\dfrac{2}{3}\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: \\(\\lim\\limits_{x \\to 0}f(x) = 0\\). d) \\(f(1) = \\dfrac{2}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chi phí trung bình (nghìn đồng) để sản xuất mỗi sản phẩm khi sản xuất \\(x\\) sản phẩm là \\(C(x) = \\dfrac{50x + 2000}{x}\\).",
   "it": [
    [
     "\\(C(100) = 52\\).",
     false
    ],
    [
     "\\(\\lim\\limits_{x \\to +\\infty}C(x) = 50\\).",
     true
    ],
    [
     "\\(C(x)\\) tăng khi \\(x\\) tăng.",
     false
    ],
    [
     "Có số \\(x > 0\\) để \\(C(x) < 50\\).",
     false
    ]
   ],
   "sol": "\\(C(x) = 50 + \\dfrac{2000}{x} > 50\\) và giảm dần về 50. a) Sai, đúng là: \\(C(100) = 70\\). c) Sai, đúng là: \\(C(x)\\) giảm khi \\(x\\) tăng."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(\\lim\\limits_{x \\to 3}\\dfrac{x^2 - 9}{x - 3}\\).",
   "ans": 6.0,
   "sol": "\\(x + 3 \\to 6\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\limits_{x \\to +\\infty}\\dfrac{4x^2 - 1}{2x^2 + x}\\).",
   "ans": 2.0,
   "sol": "Chia tử và mẫu cho \\(x^2\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{1 + 2x} - 1}{x}\\).",
   "ans": 1.0,
   "sol": "\\(\\dfrac{2}{\\sqrt{1 + 2x} + 1} \\to 1\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\limits_{x \\to +\\infty}\\left(\\sqrt{x^2 + 6x} - x\\right)\\).",
   "ans": 3.0,
   "sol": "\\(\\dfrac{6x}{\\sqrt{x^2 + 6x} + x} \\to 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\lim\\limits_{x \\to 1}\\dfrac{x^2 + 2x - 3}{x - 1}\\).",
   "ans": 4.0,
   "sol": "\\(x + 3 \\to 4\\)."
  },
  {
   "lv": "VDC",
   "q": "Tính \\(\\lim\\limits_{x \\to 0}\\dfrac{\\sqrt{1 + 4x} - \\sqrt[3]{1 + 6x}}{x^2}\\).",
   "ans": 2.0,
   "sol": "Viết \\(\\sqrt{1 + 4x} - \\sqrt[3]{1 + 6x} = \\left(\\sqrt{1 + 4x} - (1 + 2x)\\right) + \\left((1 + 2x) - \\sqrt[3]{1 + 6x}\\right)\\). Nhân liên hợp từng phần: phần đầu chia \\(x^2\\) dần về \\(-2\\), phần sau chia \\(x^2\\) dần về \\(4\\). Tổng bằng 2."
  }
 ]
};
export default E;
