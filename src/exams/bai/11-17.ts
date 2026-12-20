import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-17",
 "lid": "11-17",
 "g": 11,
 "t": "Đề luyện sau Bài 17: Hàm số liên tục",
 "sub": "Hàm số liên tục tại một điểm, trên một khoảng và ứng dụng chứng minh phương trình có nghiệm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hàm số \\(y = f(x)\\) liên tục tại \\(x_0\\) nếu",
   "opts": [
    "\\lim\\limits_{x \\to x_0}f(x) = f(x_0)",
    "\\text{$f$ xác định tại $x_0$}",
    "\\text{Tồn tại $\\lim\\limits_{x \\to x_0}f(x)$}",
    "\\lim\\limits_{x \\to x_0^+}f(x) = f(x_0)"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Hàm số đa thức liên tục trên",
   "opts": [
    "\\mathbb R",
    "(0; +\\infty)",
    "[0; +\\infty)",
    "\\mathbb R \\setminus \\{0\\}"
   ],
   "ans": 0,
   "sol": "Tính chất của hàm đa thức."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = \\dfrac{1}{x - 1}\\) liên tục trên",
   "opts": [
    "\\text{$(-\\infty; 1)$ và $(1; +\\infty)$}",
    "\\mathbb R",
    "(-\\infty; 1]",
    "[1; +\\infty)"
   ],
   "ans": 0,
   "sol": "Hàm phân thức liên tục trên từng khoảng của tập xác định."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = \\tan x\\) gián đoạn tại điểm nào sau đây?",
   "opts": [
    "x = \\dfrac{\\pi}{2}",
    "x = 0",
    "x = \\pi",
    "x = \\dfrac{\\pi}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\tan x\\) không xác định tại \\(\\dfrac{\\pi}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho hàm số \\(f(x) = \\begin{cases} \\dfrac{x^2 - 1}{x - 1} & \\text{khi } x \\ne 1 \\\\ a & \\text{khi } x = 1 \\end{cases}\\). Hàm số liên tục tại \\(x = 1\\) khi",
   "opts": [
    "a = 2",
    "a = 1",
    "a = 0",
    "a = -1"
   ],
   "ans": 0,
   "sol": "\\(\\lim\\limits_{x \\to 1}f(x) = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số nào sau đây liên tục trên \\(\\mathbb R\\)?",
   "opts": [
    "y = x^3 - x + 1",
    "y = \\dfrac{1}{x}",
    "y = \\sqrt x",
    "y = \\tan x"
   ],
   "ans": 0,
   "sol": "Hàm đa thức."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = \\sqrt{x - 2}\\) liên tục trên",
   "opts": [
    "[2; +\\infty)",
    "\\mathbb R",
    "(-\\infty; 2]",
    "\\text{$(2; +\\infty)$ nhưng không liên tục tại 2 từ bên phải}"
   ],
   "ans": 0,
   "sol": "Hàm căn thức liên tục trên tập xác định \\([2; +\\infty)\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình \\(x^3 + x - 1 = 0\\) chắc chắn có nghiệm thuộc khoảng nào sau đây?",
   "opts": [
    "(0; 1)",
    "(1; 2)",
    "(-1; 0)",
    "(2; 3)"
   ],
   "ans": 0,
   "sol": "\\(f(0) = -1 < 0\\), \\(f(1) = 1 > 0\\) và \\(f\\) liên tục."
  },
  {
   "lv": "VD",
   "q": "Cho hàm số \\(f(x) = \\begin{cases} x^2 + m & \\text{khi } x \\le 2 \\\\ 3x - 1 & \\text{khi } x > 2 \\end{cases}\\). Hàm số liên tục tại \\(x = 2\\) khi \\(m\\) bằng",
   "opts": [
    "1",
    "5",
    "-1",
    "0"
   ],
   "ans": 0,
   "sol": "\\(4 + m = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Số điểm gián đoạn của hàm số \\(y = \\dfrac{x + 1}{x^2 - 4}\\) là",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "Hàm không xác định tại \\(x = \\pm 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hàm số \\(f(x) = \\begin{cases} \\dfrac{\\sqrt{x + 3} - 2}{x - 1} & \\text{khi } x \\ne 1 \\\\ m & \\text{khi } x = 1 \\end{cases}\\). Hàm số liên tục tại \\(x = 1\\) khi \\(m\\) bằng",
   "opts": [
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "2",
    "4"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{\\sqrt{x + 3} + 2} \\to \\dfrac{1}{4}\\)."
  },
  {
   "lv": "VDC",
   "q": "Dựa vào tính liên tục, phương trình \\(x^5 - 3x + 1 = 0\\) có ít nhất bao nhiêu nghiệm thực?",
   "opts": [
    "3",
    "1",
    "2",
    "5"
   ],
   "ans": 0,
   "sol": "\\(f(-2) = -25\\), \\(f(0) = 1\\), \\(f(1) = -1\\), \\(f(2) = 27\\): ba lần đổi dấu trên ba khoảng rời nhau."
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
   "q": "Cho hàm số \\(f(x) = \\begin{cases} x + 1 & \\text{khi } x < 1 \\\\ 2x & \\text{khi } x \\ge 1 \\end{cases}\\).",
   "it": [
    [
     "\\(f(1) = 2\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to 1^-}f(x) = 1\\).",
     false
    ],
    [
     "Hàm số liên tục tại \\(x = 1\\).",
     true
    ],
    [
     "Hàm số liên tục tại \\(x = 0\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\lim\\limits_{x \\to 1^-}f(x) = 2\\). d) Trên \\((-\\infty; 1)\\), \\(f(x) = x + 1\\) liên tục."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(f(x) = \\begin{cases} x^2 - 1 & \\text{khi } x \\le 0 \\\\ x - 2 & \\text{khi } x > 0 \\end{cases}\\).",
   "it": [
    [
     "\\(\\lim\\limits_{x \\to 0^-}f(x) = -1\\).",
     true
    ],
    [
     "\\(\\lim\\limits_{x \\to 0^+}f(x) = -2\\).",
     true
    ],
    [
     "Hàm số liên tục tại \\(x = 0\\).",
     false
    ],
    [
     "Hàm số gián đoạn tại \\(x = 1\\).",
     false
    ]
   ],
   "sol": "c) Hai giới hạn một bên khác nhau. d) Sai, đúng là: Hàm số liên tục trên \\((0; +\\infty)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(f(x) = x^3 - 3x + 1\\).",
   "it": [
    [
     "\\(f\\) gián đoạn tại \\(x = 0\\).",
     false
    ],
    [
     "\\(f(0) \\cdot f(1) > 0\\).",
     false
    ],
    [
     "Phương trình \\(f(x) = 0\\) có nghiệm thuộc \\((1; 2)\\).",
     true
    ],
    [
     "Phương trình \\(f(x) = 0\\) có đúng ba nghiệm.",
     true
    ]
   ],
   "sol": "\\(f(-2) = -1\\), \\(f(-1) = 3\\), \\(f(0) = 1\\), \\(f(1) = -1\\), \\(f(2) = 3\\): có ba lần đổi dấu, phương trình bậc ba có đúng ba nghiệm. a) Sai, đúng là: \\(f\\) liên tục trên \\(\\mathbb R\\). b) Sai, đúng là: \\(f(0) \\cdot f(1) < 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Giá cước taxi (nghìn đồng) khi đi \\(x\\) km là \\(f(x) = \\begin{cases} 15 & \\text{khi } 0 < x \\le 1 \\\\ 15 + 12(x - 1) & \\text{khi } 1 < x \\le 20 \\\\ 243 + 10(x - 20) & \\text{khi } x > 20 \\end{cases}\\).",
   "it": [
    [
     "\\(f(1) = 15\\).",
     true
    ],
    [
     "\\(f(10) = 123\\).",
     true
    ],
    [
     "Hàm số liên tục tại \\(x = 20\\).",
     true
    ],
    [
     "Đi 25 km hết 300 nghìn đồng.",
     false
    ]
   ],
   "sol": "c) \\(15 + 12 \\cdot 19 = 243\\). d) \\(243 + 50 = 293\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\dfrac{x^2 - 4}{x - 2} & \\text{khi } x \\ne 2 \\\\ a & \\text{khi } x = 2 \\end{cases}\\) liên tục tại \\(x = 2\\).",
   "ans": 4.0,
   "sol": "\\(\\lim\\limits_{x \\to 2}(x + 2) = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} 2x + m & \\text{khi } x < 1 \\\\ x^2 + 3 & \\text{khi } x \\ge 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
   "ans": 2.0,
   "sol": "\\(2 + m = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = \\dfrac{x - 1}{x^3 - x}\\) có bao nhiêu điểm gián đoạn?",
   "ans": 3.0,
   "sol": "\\(x^3 - x = x(x - 1)(x + 1)\\), hàm không xác định tại \\(-1, 0, 1\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\dfrac{x^2 + x - 2}{x - 1} & \\text{khi } x \\ne 1 \\\\ m & \\text{khi } x = 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
   "ans": 3.0,
   "sol": "\\(\\lim\\limits_{x \\to 1}(x + 2) = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\dfrac{\\sqrt{x + 1} - 1}{x} & \\text{khi } x \\ne 0 \\\\ a & \\text{khi } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
   "ans": 0.5,
   "sol": "\\(\\dfrac{1}{\\sqrt{x + 1} + 1} \\to \\dfrac{1}{2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hàm số \\(f(x) = \\begin{cases} \\dfrac{x^2 + ax + b}{x - 1} & \\text{khi } x \\ne 1 \\\\ 3 & \\text{khi } x = 1 \\end{cases}\\) liên tục tại \\(x = 1\\). Tìm \\(b\\).",
   "ans": -2.0,
   "sol": "Cần \\(1 + a + b = 0\\); khi đó tử bằng \\((x - 1)(x + 1 + a)\\), giới hạn \\(2 + a = 3\\). Vậy \\(a = 1\\), \\(b = -2\\)."
  }
 ]
};
export default E;
