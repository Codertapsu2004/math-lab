import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-4",
 "lid": "11-4",
 "g": 11,
 "t": "Đề luyện sau Bài 4: Phương trình lượng giác cơ bản",
 "sub": "Phương trình sin, côsin, tang, côtang và bài toán thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nghiệm của phương trình \\(\\sin x = 0\\) là",
   "opts": [
    "x = k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb Z",
    "x = k2\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{2} + k2\\pi,\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "Phương trình đặc biệt."
  },
  {
   "lv": "NB",
   "q": "Nghiệm của phương trình \\(\\cos x = 1\\) là",
   "opts": [
    "x = k2\\pi,\\ k \\in \\mathbb Z",
    "x = k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{2} + k2\\pi,\\ k \\in \\mathbb Z",
    "x = \\pi + k2\\pi,\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "Phương trình đặc biệt."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(\\tan x = \\sqrt 3\\) là",
   "opts": [
    "x = \\dfrac{\\pi}{3} + k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{6} + k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{3} + k2\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{6} + k2\\pi,\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "\\(\\tan\\dfrac{\\pi}{3} = \\sqrt 3\\), chu kì \\(\\pi\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(\\sin x = \\dfrac{1}{2}\\) là",
   "opts": [
    "\\text{$x = \\dfrac{\\pi}{6} + k2\\pi$ và $x = \\dfrac{5\\pi}{6} + k2\\pi$, $k \\in \\mathbb Z$}",
    "x = \\pm\\dfrac{\\pi}{6} + k2\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{6} + k\\pi,\\ k \\in \\mathbb Z",
    "x = \\pm\\dfrac{\\pi}{3} + k2\\pi,\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "\\(\\sin x = \\sin\\dfrac{\\pi}{6}\\) cho hai họ \\(x = \\dfrac{\\pi}{6} + k2\\pi\\) và \\(x = \\pi - \\dfrac{\\pi}{6} + k2\\pi\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(\\cos 2x = 0\\) là",
   "opts": [
    "x = \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2},\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{4} + k\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{k\\pi}{2},\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "\\(2x = \\dfrac{\\pi}{2} + k\\pi\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình nào sau đây vô nghiệm?",
   "opts": [
    "\\sin x = \\dfrac{3}{2}",
    "\\cos x = -1",
    "\\tan x = 100",
    "\\sin x = -\\dfrac{\\sqrt 2}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{3}{2} > 1\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(\\cos x = \\cos\\dfrac{\\pi}{5}\\) là",
   "opts": [
    "x = \\pm\\dfrac{\\pi}{5} + k2\\pi,\\ k \\in \\mathbb Z",
    "x = \\dfrac{\\pi}{5} + k\\pi,\\ k \\in \\mathbb Z",
    "\\text{$x = \\dfrac{\\pi}{5} + k2\\pi$ và $x = \\dfrac{4\\pi}{5} + k2\\pi$, $k \\in \\mathbb Z$}",
    "x = \\pm\\dfrac{\\pi}{5} + k\\pi,\\ k \\in \\mathbb Z"
   ],
   "ans": 0,
   "sol": "\\(\\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi\\)."
  },
  {
   "lv": "VD",
   "q": "Số nghiệm của phương trình \\(\\sin x = \\dfrac{1}{2}\\) trên đoạn \\([0; 2\\pi]\\) là",
   "opts": [
    "2",
    "1",
    "3",
    "4"
   ],
   "ans": 0,
   "sol": "Hai nghiệm \\(\\dfrac{\\pi}{6}\\) và \\(\\dfrac{5\\pi}{6}\\)."
  },
  {
   "lv": "VD",
   "q": "Số nghiệm của phương trình \\(\\sin 2x = \\cos x\\) trên đoạn \\([0; \\pi]\\) là",
   "opts": [
    "3",
    "2",
    "4",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\cos x(2\\sin x - 1) = 0\\): \\(x = \\dfrac{\\pi}{2}\\), \\(x = \\dfrac{\\pi}{6}\\), \\(x = \\dfrac{5\\pi}{6}\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng các nghiệm của phương trình \\(\\cos 2x = \\dfrac{1}{2}\\) trên khoảng \\((0; \\pi)\\) là",
   "opts": [
    "\\pi",
    "\\dfrac{\\pi}{3}",
    "2\\pi",
    "\\dfrac{\\pi}{2}"
   ],
   "ans": 0,
   "sol": "\\(2x = \\pm\\dfrac{\\pi}{3} + k2\\pi\\) nên \\(x = \\dfrac{\\pi}{6}\\) hoặc \\(x = \\dfrac{5\\pi}{6}\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m\\) để phương trình \\(2\\sin x + m - 1 = 0\\) có nghiệm?",
   "opts": [
    "5",
    "4",
    "3",
    "6"
   ],
   "ans": 0,
   "sol": "\\(\\sin x = \\dfrac{1 - m}{2} \\in [-1; 1] \\Leftrightarrow -1 \\le m \\le 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Nghiệm dương nhỏ nhất của phương trình \\(\\sin x + \\cos x = 1\\) là",
   "opts": [
    "\\dfrac{\\pi}{2}",
    "2\\pi",
    "\\dfrac{\\pi}{4}",
    "\\pi"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt 2\\sin\\left(x + \\dfrac{\\pi}{4}\\right) = 1\\) cho \\(x = k2\\pi\\) hoặc \\(x = \\dfrac{\\pi}{2} + k2\\pi\\)."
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
   "q": "Cho phương trình \\(2\\cos x - 1 = 0\\).",
   "it": [
    [
     "Phương trình tương đương \\(\\cos x = \\dfrac{1}{2}\\).",
     true
    ],
    [
     "Nghiệm của phương trình là \\(x = \\pm\\dfrac{\\pi}{6} + k2\\pi,\\ k \\in \\mathbb Z\\).",
     false
    ],
    [
     "Trên đoạn \\([0; 2\\pi]\\) phương trình có 2 nghiệm.",
     true
    ],
    [
     "Nghiệm âm lớn nhất của phương trình là \\(-\\dfrac{\\pi}{6}\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Nghiệm của phương trình là \\(x = \\pm\\dfrac{\\pi}{3} + k2\\pi,\\ k \\in \\mathbb Z\\). c) \\(\\dfrac{\\pi}{3}\\) và \\(\\dfrac{5\\pi}{3}\\). d) Nghiệm âm lớn nhất là \\(-\\dfrac{\\pi}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho phương trình \\(\\tan\\left(x + \\dfrac{\\pi}{6}\\right) = 1\\).",
   "it": [
    [
     "Điều kiện xác định là \\(x \\ne \\dfrac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb Z\\).",
     false
    ],
    [
     "Nghiệm là \\(x = \\dfrac{\\pi}{12} + k\\pi,\\ k \\in \\mathbb Z\\).",
     true
    ],
    [
     "Trên khoảng \\((0; \\pi)\\) phương trình có đúng 1 nghiệm.",
     true
    ],
    [
     "Phương trình có một nghiệm thuộc khoảng \\(\\left(0; \\dfrac{\\pi}{2}\\right)\\).",
     true
    ]
   ],
   "sol": "a) Sai: \\(x + \\dfrac{\\pi}{6} \\ne \\dfrac{\\pi}{2} + k\\pi\\). b) \\(x + \\dfrac{\\pi}{6} = \\dfrac{\\pi}{4} + k\\pi\\). c) Chỉ có \\(\\dfrac{\\pi}{12}\\), vì \\(\\dfrac{13\\pi}{12} > \\pi\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho phương trình \\(\\sin 3x = \\sin x\\).",
   "it": [
    [
     "Phương trình có họ nghiệm \\(x = k\\pi,\\ k \\in \\mathbb Z\\).",
     true
    ],
    [
     "Phương trình có họ nghiệm \\(x = \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2},\\ k \\in \\mathbb Z\\).",
     true
    ],
    [
     "Trên đoạn \\([0; \\pi]\\) phương trình có 3 nghiệm.",
     false
    ],
    [
     "Tổng các nghiệm trên đoạn \\([0; \\pi]\\) bằng \\(2\\pi\\).",
     true
    ]
   ],
   "sol": "\\(3x = x + k2\\pi\\) hoặc \\(3x = \\pi - x + k2\\pi\\). Trên \\([0; \\pi]\\) có 4 nghiệm \\(0, \\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}, \\pi\\), tổng \\(2\\pi\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật dao động có li độ \\(x(t) = 4\\cos\\dfrac{\\pi t}{2}\\) (cm), \\(t\\) tính bằng giây.",
   "it": [
    [
     "Tại \\(t = 0\\) vật ở vị trí cân bằng.",
     false
    ],
    [
     "Vật qua vị trí cân bằng \\(x = 0\\) lần đầu tiên tại \\(t = 1\\).",
     true
    ],
    [
     "Trong khoảng thời gian \\([0; 4]\\), vật có li độ 2 cm đúng 4 lần.",
     false
    ],
    [
     "Lần đầu tiên vật có li độ \\(-2\\) cm là tại \\(t = 2\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Tại \\(t = 0\\) vật có li độ 4 cm. c) Sai: \\(\\cos\\dfrac{\\pi t}{2} = \\dfrac{1}{2}\\) cho \\(t = \\dfrac{2}{3}\\) và \\(t = \\dfrac{10}{3}\\). d) \\(\\dfrac{\\pi t}{2} = \\dfrac{2\\pi}{3}\\), tức \\(t = \\dfrac{4}{3}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Phương trình \\(\\cos x = 0\\) có bao nhiêu nghiệm thuộc đoạn \\([0; 10]\\)?",
   "ans": 3.0,
   "sol": "\\(x = \\dfrac{\\pi}{2} + k\\pi\\): các giá trị \\(1{,}57; 4{,}71; 7{,}85\\) thuộc đoạn, còn \\(11{,}0\\) thì không."
  },
  {
   "lv": "VD",
   "q": "Tìm nghiệm dương nhỏ nhất của phương trình \\(\\tan 2x = 1\\), tính bằng độ.",
   "ans": 22.5,
   "sol": "\\(2x = 45^\\circ + k180^\\circ\\), \\(x = 22{,}5^\\circ + k90^\\circ\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng các nghiệm của phương trình \\(\\sin x = -\\dfrac{1}{2}\\) trên đoạn \\([0; 2\\pi]\\) là \\(a\\pi\\). Tìm \\(a\\).",
   "ans": 3.0,
   "sol": "Hai nghiệm \\(\\dfrac{7\\pi}{6}\\) và \\(\\dfrac{11\\pi}{6}\\), tổng \\(3\\pi\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình \\(\\sin 2x = \\dfrac{1}{2}\\) có bao nhiêu nghiệm thuộc đoạn \\([0; 2\\pi]\\)?",
   "ans": 4.0,
   "sol": "\\(x = \\dfrac{\\pi}{12} + k\\pi\\) hoặc \\(x = \\dfrac{5\\pi}{12} + k\\pi\\): bốn nghiệm \\(\\dfrac{\\pi}{12}, \\dfrac{5\\pi}{12}, \\dfrac{13\\pi}{12}, \\dfrac{17\\pi}{12}\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để phương trình \\(\\cos x = m - 2\\) vô nghiệm?",
   "ans": 18.0,
   "sol": "Có nghiệm khi \\(1 \\le m \\le 3\\) (3 giá trị). Vô nghiệm: \\(21 - 3 = 18\\)."
  },
  {
   "lv": "VDC",
   "q": "Độ cao (m) của một cabin đu quay sau \\(t\\) phút là \\(h(t) = 28 - 25\\cos\\dfrac{\\pi t}{15}\\) với \\(0 \\le t \\le 30\\). Sau bao nhiêu phút thì cabin lần đầu đạt độ cao 40,5 m?",
   "ans": 10.0,
   "sol": "\\(\\cos\\dfrac{\\pi t}{15} = -\\dfrac{1}{2}\\), nghiệm nhỏ nhất \\(\\dfrac{\\pi t}{15} = \\dfrac{2\\pi}{3}\\), tức \\(t = 10\\)."
  }
 ]
};
export default E;
