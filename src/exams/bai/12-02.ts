import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-2",
 "lid": "12-2",
 "g": 12,
 "t": "Đề luyện sau Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
 "sub": "Tìm giá trị lớn nhất, nhỏ nhất trên đoạn, trên khoảng và bài toán thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Giá trị lớn nhất của hàm số \\(y = x^2\\) trên đoạn \\([-1; 2]\\) là",
   "opts": [
    "4",
    "1",
    "0",
    "2"
   ],
   "ans": 0,
   "sol": "Tại \\(x = 2\\)."
  },
  {
   "lv": "NB",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = x^3 - 3x\\) trên đoạn \\([0; 2]\\) là",
   "opts": [
    "-2",
    "0",
    "2",
    "-3"
   ],
   "ans": 0,
   "sol": "Tại \\(x = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị lớn nhất của hàm số \\(y = x^3 - 3x\\) trên đoạn \\([0; 2]\\) là",
   "opts": [
    "2",
    "0",
    "-2",
    "8"
   ],
   "ans": 0,
   "sol": "\\(y(0) = 0\\), \\(y(1) = -2\\), \\(y(2) = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = x + \\dfrac{4}{x}\\) trên \\((0; +\\infty)\\) là",
   "opts": [
    "4",
    "2",
    "5",
    "0"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 1 - \\dfrac{4}{x^2} = 0\\) tại \\(x = 2\\), \\(y(2) = 4\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị lớn nhất của hàm số \\(y = -x^2 + 4x\\) là",
   "opts": [
    "4",
    "2",
    "0",
    "8"
   ],
   "ans": 0,
   "sol": "Đỉnh parabol tại \\(x = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị lớn nhất của hàm số \\(y = \\dfrac{x - 1}{x + 1}\\) trên đoạn \\([0; 3]\\) là",
   "opts": [
    "\\dfrac{1}{2}",
    "-1",
    "1",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "Hàm số đồng biến, lớn nhất tại \\(x = 3\\): \\(\\dfrac{2}{4}\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = x^4 - 2x^2 + 3\\) là",
   "opts": [
    "2",
    "3",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "Tại \\(x = \\pm 1\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị lớn nhất của hàm số \\(y = \\sin x + \\cos x\\) là",
   "opts": [
    "\\sqrt 2",
    "2",
    "1",
    "\\dfrac{\\sqrt 2}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt 2\\sin\\left(x + \\dfrac{\\pi}{4}\\right)\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = x - 2\\ln x\\) trên \\((0; +\\infty)\\) là",
   "opts": [
    "2 - 2\\ln 2",
    "1",
    "2",
    "2 + 2\\ln 2"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 1 - \\dfrac{2}{x} = 0\\) tại \\(x = 2\\); \\(y\\) giảm trên \\((0; 2)\\), tăng trên \\((2; +\\infty)\\)."
  },
  {
   "lv": "VD",
   "q": "Một mảnh vườn hình chữ nhật có chu vi 40 m. Diện tích lớn nhất của mảnh vườn là",
   "opts": [
    "\\text{100 m²}",
    "\\text{400 m²}",
    "\\text{50 m²}",
    "\\text{200 m²}"
   ],
   "ans": 0,
   "sol": "\\(S = x(20 - x)\\) lớn nhất tại \\(x = 10\\)."
  },
  {
   "lv": "VDC",
   "q": "Từ một tấm bìa hình vuông cạnh 12 cm, cắt ở bốn góc bốn hình vuông cạnh \\(x\\) cm rồi gập thành hộp không nắp. Thể tích lớn nhất của hộp là",
   "opts": [
    "\\text{128 cm³}",
    "\\text{144 cm³}",
    "\\text{100 cm³}",
    "\\text{216 cm³}"
   ],
   "ans": 0,
   "sol": "\\(V = x(12 - 2x)^2\\), \\(V^{\\prime} = (12 - 2x)(12 - 6x) = 0\\) tại \\(x = 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Giá trị lớn nhất của hàm số \\(y = x\\sqrt{4 - x^2}\\) là",
   "opts": [
    "2",
    "4",
    "\\sqrt 2",
    "1"
   ],
   "ans": 0,
   "sol": "\\(y^2 = x^2(4 - x^2) \\le \\left(\\dfrac{x^2 + 4 - x^2}{2}\\right)^2 = 4\\), dấu bằng khi \\(x = \\sqrt 2\\)."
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
   "q": "Xét hàm số \\(f(x) = x^3 - 3x^2\\) trên đoạn \\([-1; 3]\\).",
   "it": [
    [
     "\\(f^{\\prime}(x) = 0\\) tại \\(x = 0\\) và \\(x = 2\\).",
     true
    ],
    [
     "Giá trị lớn nhất bằng 4.",
     false
    ],
    [
     "Giá trị nhỏ nhất bằng \\(-4\\).",
     true
    ],
    [
     "Giá trị nhỏ nhất đạt tại hai điểm \\(x = -1\\) và \\(x = 2\\).",
     true
    ]
   ],
   "sol": "\\(f(-1) = -4\\), \\(f(0) = 0\\), \\(f(2) = -4\\), \\(f(3) = 0\\). b) Sai, đúng là: Giá trị lớn nhất bằng 0. d) Cũng đạt tại \\(x = -1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét hàm số \\(y = x + \\dfrac{1}{x}\\) trên đoạn \\(\\left[\\dfrac{1}{2}; 3\\right]\\).",
   "it": [
    [
     "Giá trị nhỏ nhất bằng 2.",
     true
    ],
    [
     "Giá trị lớn nhất bằng \\(\\dfrac{10}{3}\\).",
     true
    ],
    [
     "Giá trị lớn nhất đạt tại \\(x = \\dfrac{1}{2}\\).",
     false
    ],
    [
     "Giá trị lớn nhất bằng \\(\\dfrac{5}{2}\\).",
     false
    ]
   ],
   "sol": "\\(y\\left(\\dfrac{1}{2}\\right) = \\dfrac{5}{2}\\), \\(y(1) = 2\\), \\(y(3) = \\dfrac{10}{3}\\). c) Sai, đúng là: Giá trị lớn nhất đạt tại \\(x = 3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét hàm số \\(y = 2\\sin x + 1\\).",
   "it": [
    [
     "Giá trị lớn nhất bằng 2.",
     false
    ],
    [
     "Giá trị nhỏ nhất bằng \\(-3\\).",
     false
    ],
    [
     "Giá trị lớn nhất đạt tại \\(x = \\dfrac{\\pi}{2}\\).",
     true
    ],
    [
     "Trên đoạn \\(\\left[0; \\dfrac{\\pi}{2}\\right]\\), giá trị nhỏ nhất bằng 1.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Giá trị lớn nhất bằng 3. b) Sai, đúng là: Giá trị nhỏ nhất bằng \\(-1\\). d) Trên đoạn đó \\(\\sin x \\ge 0\\), giá trị nhỏ nhất bằng 1."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Từ tấm bìa hình vuông cạnh 12 cm, cắt bốn góc bốn hình vuông cạnh \\(x\\) cm (\\(0 < x < 6\\)) rồi gập thành hộp không nắp.",
   "it": [
    [
     "Khi \\(x = 1\\), thể tích hộp là 100 cm³.",
     true
    ],
    [
     "\\(V^{\\prime}(x) = (12 - 2x)(12 - 6x)\\).",
     true
    ],
    [
     "Thể tích lớn nhất khi \\(x = 2\\).",
     true
    ],
    [
     "Thể tích lớn nhất bằng 144 cm³.",
     false
    ]
   ],
   "sol": "d) \\(V(2) = 2 \\cdot 64 = 128\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm giá trị lớn nhất của hàm số \\(y = x^3 - 3x^2 + 1\\) trên đoạn \\([-1; 1]\\).",
   "ans": 1.0,
   "sol": "\\(y(-1) = -3\\), \\(y(0) = 1\\), \\(y(1) = -1\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị nhỏ nhất của hàm số \\(y = x + \\dfrac{9}{x}\\) trên \\((0; +\\infty)\\).",
   "ans": 6.0,
   "sol": "Đạt tại \\(x = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị lớn nhất của hàm số \\(y = 4x - x^2 + 1\\).",
   "ans": 5.0,
   "sol": "Tại \\(x = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Từ tấm bìa hình vuông cạnh 24 cm, cắt bốn góc bốn hình vuông bằng nhau rồi gập thành hộp không nắp. Tính thể tích lớn nhất của hộp (cm³).",
   "ans": 1024.0,
   "sol": "\\(V = x(24 - 2x)^2\\), \\(V^{\\prime} = 0\\) tại \\(x = 4\\): \\(4 \\cdot 16^2 = 1024\\)."
  },
  {
   "lv": "VD",
   "q": "Một mảnh vườn hình chữ nhật có chu vi 20 m. Tính diện tích lớn nhất (m²).",
   "ans": 25.0,
   "sol": "Hình vuông cạnh 5."
  },
  {
   "lv": "VDC",
   "q": "Một vật chuyển động theo quy luật \\(s(t) = -\\dfrac{1}{3}t^3 + 6t^2\\) (m), \\(t\\) tính bằng giây. Tính vận tốc lớn nhất của vật trong 10 giây đầu (m/s).",
   "ans": 36.0,
   "sol": "\\(v(t) = -t^2 + 12t\\) lớn nhất tại \\(t = 6\\): 36."
  }
 ]
};
export default E;
