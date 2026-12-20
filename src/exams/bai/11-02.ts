import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-2",
 "lid": "11-2",
 "g": 11,
 "t": "Đề luyện sau Bài 2: Công thức lượng giác",
 "sub": "Công thức cộng, nhân đôi, hạ bậc, biến đổi tích thành tổng và tổng thành tích",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Khẳng định nào sau đây đúng?",
   "opts": [
    "\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b",
    "\\cos(a + b) = \\cos a\\cos b + \\sin a\\sin b",
    "\\cos(a + b) = \\sin a\\cos b + \\cos a\\sin b",
    "\\cos(a + b) = \\cos a + \\cos b"
   ],
   "ans": 0,
   "sol": "Công thức cộng."
  },
  {
   "lv": "NB",
   "q": "Với mọi \\(a\\), \\(\\sin 2a\\) bằng",
   "opts": [
    "2\\sin a\\cos a",
    "\\sin a\\cos a",
    "2\\sin a",
    "\\cos^2 a - \\sin^2 a"
   ],
   "ans": 0,
   "sol": "Công thức nhân đôi."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\sin 75^\\circ\\) là",
   "opts": [
    "\\dfrac{\\sqrt 6 + \\sqrt 2}{4}",
    "\\dfrac{\\sqrt 6 - \\sqrt 2}{4}",
    "\\dfrac{\\sqrt 3}{2}",
    "\\dfrac{\\sqrt 2 + \\sqrt 3}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\sin(45^\\circ + 30^\\circ) = \\dfrac{\\sqrt 2}{2} \\cdot \\dfrac{\\sqrt 3}{2} + \\dfrac{\\sqrt 2}{2} \\cdot \\dfrac{1}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\cos^2 15^\\circ - \\sin^2 15^\\circ\\) là",
   "opts": [
    "\\dfrac{\\sqrt 3}{2}",
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 2}{2}",
    "1"
   ],
   "ans": 0,
   "sol": "Bằng \\(\\cos 30^\\circ\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\cos a = \\dfrac{1}{3}\\). Giá trị của \\(\\cos 2a\\) là",
   "opts": [
    "-\\dfrac{7}{9}",
    "\\dfrac{7}{9}",
    "\\dfrac{2}{3}",
    "-\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\cos 2a = 2\\cos^2 a - 1 = \\dfrac{2}{9} - 1\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\tan x = 2\\). Giá trị của \\(\\tan\\left(x + \\dfrac{\\pi}{4}\\right)\\) là",
   "opts": [
    "-3",
    "3",
    "-\\dfrac{1}{3}",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{\\tan x + 1}{1 - \\tan x} = \\dfrac{3}{-1}\\)."
  },
  {
   "lv": "TH",
   "q": "Biểu thức \\(\\sin x\\cos x\\cos 2x\\) bằng",
   "opts": [
    "\\dfrac{1}{4}\\sin 4x",
    "\\dfrac{1}{2}\\sin 4x",
    "\\sin 4x",
    "\\dfrac{1}{8}\\sin 4x"
   ],
   "ans": 0,
   "sol": "\\(\\sin x\\cos x = \\dfrac{1}{2}\\sin 2x\\), rồi \\(\\dfrac{1}{2}\\sin 2x\\cos 2x = \\dfrac{1}{4}\\sin 4x\\)."
  },
  {
   "lv": "VD",
   "q": "Biểu thức \\(\\cos 3x + \\cos x\\) bằng",
   "opts": [
    "2\\cos 2x\\cos x",
    "2\\sin 2x\\sin x",
    "\\cos 4x",
    "2\\cos 4x\\cos 2x"
   ],
   "ans": 0,
   "sol": "Tổng thành tích: \\(\\cos a + \\cos b = 2\\cos\\dfrac{a + b}{2}\\cos\\dfrac{a - b}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\sin a = \\dfrac{3}{5}\\), \\(\\cos b = \\dfrac{5}{13}\\) với \\(a, b \\in \\left(0; \\dfrac{\\pi}{2}\\right)\\). Giá trị của \\(\\sin(a + b)\\) là",
   "opts": [
    "\\dfrac{63}{65}",
    "\\dfrac{33}{65}",
    "\\dfrac{16}{65}",
    "\\dfrac{56}{65}"
   ],
   "ans": 0,
   "sol": "\\(\\cos a = \\dfrac{4}{5}\\), \\(\\sin b = \\dfrac{12}{13}\\). \\(\\sin(a + b) = \\dfrac{3}{5} \\cdot \\dfrac{5}{13} + \\dfrac{4}{5} \\cdot \\dfrac{12}{13} = \\dfrac{15 + 48}{65}\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của \\(A = \\sin 10^\\circ\\sin 50^\\circ\\sin 70^\\circ\\) là",
   "opts": [
    "\\dfrac{1}{8}",
    "\\dfrac{1}{4}",
    "\\dfrac{1}{16}",
    "\\dfrac{\\sqrt 3}{8}"
   ],
   "ans": 0,
   "sol": "\\(A = \\cos 80^\\circ\\cos 40^\\circ\\cos 20^\\circ\\). Nhân với \\(8\\sin 20^\\circ\\) và dùng nhân đôi ba lần: \\(8\\sin 20^\\circ \\cdot A = \\sin 160^\\circ = \\sin 20^\\circ\\), nên \\(A = \\dfrac{1}{8}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(a, b\\) là hai góc nhọn với \\(\\tan a = \\dfrac{1}{2}\\), \\(\\tan b = \\dfrac{1}{3}\\). Khi đó \\(a + b\\) bằng",
   "opts": [
    "\\dfrac{\\pi}{4}",
    "\\dfrac{\\pi}{3}",
    "\\dfrac{\\pi}{6}",
    "\\dfrac{3\\pi}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\tan(a + b) = \\dfrac{1/2 + 1/3}{1 - 1/6} = 1\\) và \\(0 < a + b < \\pi\\)."
  },
  {
   "lv": "VDC",
   "q": "Giá trị lớn nhất của biểu thức \\(y = 3\\sin x + 4\\cos x\\) là",
   "opts": [
    "5",
    "7",
    "1",
    "25"
   ],
   "ans": 0,
   "sol": "\\(y = 5\\sin(x + \\varphi)\\) với \\(\\cos\\varphi = \\dfrac{3}{5}\\), \\(\\sin\\varphi = \\dfrac{4}{5}\\), nên \\(y \\le 5\\)."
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
   "q": "Cho \\(\\sin a = \\dfrac{4}{5}\\) với \\(\\dfrac{\\pi}{2} < a < \\pi\\).",
   "it": [
    [
     "\\(\\cos a = -\\dfrac{3}{5}\\).",
     true
    ],
    [
     "\\(\\sin 2a = \\dfrac{24}{25}\\).",
     false
    ],
    [
     "\\(\\cos 2a = -\\dfrac{7}{25}\\).",
     true
    ],
    [
     "\\(\\tan 2a = \\dfrac{24}{7}\\).",
     true
    ]
   ],
   "sol": "b) \\(\\sin 2a = 2 \\cdot \\dfrac{4}{5} \\cdot \\left(-\\dfrac{3}{5}\\right) = -\\dfrac{24}{25}\\). c) \\(1 - 2\\sin^2 a = 1 - \\dfrac{32}{25}\\). d) \\(\\dfrac{-24/25}{-7/25}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các đẳng thức sau với mọi \\(x\\).",
   "it": [
    [
     "\\(\\cos 5x + \\cos 3x = 2\\cos 4x\\cos x\\).",
     true
    ],
    [
     "\\(\\sin 5x - \\sin 3x = 2\\cos 4x\\sin x\\).",
     true
    ],
    [
     "\\(2\\sin x\\cos 3x = \\sin 4x + \\sin 2x\\).",
     false
    ],
    [
     "\\(\\cos x - \\cos 3x = -2\\sin 2x\\sin x\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(2\\sin x\\cos 3x = \\sin 4x - \\sin 2x\\). d) \\(\\cos a - \\cos b = -2\\sin\\dfrac{a + b}{2}\\sin\\dfrac{a - b}{2} = -2\\sin 2x\\sin(-x) = 2\\sin 2x\\sin x\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho biểu thức \\(A = \\sin^4 x + \\cos^4 x\\).",
   "it": [
    [
     "\\(A = 1 - 2\\sin^2 x\\cos^2 x\\).",
     true
    ],
    [
     "\\(A = 1 - \\dfrac{1}{2}\\sin^2 2x\\).",
     true
    ],
    [
     "\\(A = \\dfrac{3 + \\cos 4x}{4}\\).",
     true
    ],
    [
     "Giá trị nhỏ nhất của \\(A\\) là 0.",
     false
    ]
   ],
   "sol": "c) \\(\\sin^2 2x = \\dfrac{1 - \\cos 4x}{2}\\). d) \\(A \\ge 1 - \\dfrac{1}{2} = \\dfrac{1}{2}\\), đạt khi \\(\\sin^2 2x = 1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(\\tan x = 2\\).",
   "it": [
    [
     "\\(\\tan 2x = \\dfrac{4}{3}\\).",
     false
    ],
    [
     "\\(\\sin 2x = \\dfrac{2}{5}\\).",
     false
    ],
    [
     "\\(\\cos 2x = -\\dfrac{3}{5}\\).",
     true
    ],
    [
     "\\(\\tan\\left(x + \\dfrac{\\pi}{4}\\right) = -3\\).",
     true
    ]
   ],
   "sol": "a) Sai: \\(\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x} = -\\dfrac{4}{3}\\). b) Sai: \\(\\sin 2x = \\dfrac{2\\tan x}{1 + \\tan^2 x} = \\dfrac{4}{5}\\). c) \\(\\cos 2x = \\dfrac{1 - \\tan^2 x}{1 + \\tan^2 x} = -\\dfrac{3}{5}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(\\sin a = 0{,}6\\). Tính \\(\\cos 2a\\).",
   "ans": 0.28,
   "sol": "\\(\\cos 2a = 1 - 2\\sin^2 a = 1 - 0{,}72\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\sin 15^\\circ\\cos 15^\\circ\\).",
   "ans": 0.25,
   "sol": "\\(\\dfrac{1}{2}\\sin 30^\\circ = \\dfrac{1}{4}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(8\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ\\).",
   "ans": 1.0,
   "sol": "Nhân với \\(\\sin 20^\\circ\\) và dùng nhân đôi liên tiếp: \\(8\\sin 20^\\circ\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ = \\sin 160^\\circ = \\sin 20^\\circ\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\tan a = 3\\). Tính \\(\\cos 2a\\).",
   "ans": -0.8,
   "sol": "\\(\\cos 2a = \\dfrac{1 - \\tan^2 a}{1 + \\tan^2 a} = \\dfrac{-8}{10}\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị lớn nhất của \\(y = \\sin x + \\sqrt 3\\cos x + 1\\).",
   "ans": 3.0,
   "sol": "\\(\\sin x + \\sqrt 3\\cos x = 2\\sin\\left(x + \\dfrac{\\pi}{3}\\right) \\le 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hai góc \\(a, b\\) thỏa mãn \\(\\sin a + \\sin b = 1\\) và \\(\\cos a + \\cos b = \\dfrac{1}{2}\\). Tính \\(8\\cos(a - b)\\).",
   "ans": -3.0,
   "sol": "Bình phương rồi cộng: \\(2 + 2(\\cos a\\cos b + \\sin a\\sin b) = 1 + \\dfrac{1}{4}\\), nên \\(\\cos(a - b) = -\\dfrac{3}{8}\\)."
  }
 ]
};
export default E;
