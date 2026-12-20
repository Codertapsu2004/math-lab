import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-5",
 "lid": "10-5",
 "g": 10,
 "t": "Đề luyện sau Bài 5: Giá trị lượng giác của một góc từ 0° đến 180°",
 "sub": "Giá trị lượng giác, dấu, góc bù nhau, hệ thức cơ bản",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Giá trị của \\(\\sin 150^\\circ\\) là",
   "opts": [
    "\\dfrac{1}{2}",
    "-\\dfrac{1}{2}",
    "\\dfrac{\\sqrt3}{2}",
    "-\\dfrac{\\sqrt3}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = \\sin 30^\\circ = \\tfrac12\\)."
  },
  {
   "lv": "NB",
   "q": "Giá trị của \\(\\cos 120^\\circ\\) là",
   "opts": [
    "-\\dfrac{1}{2}",
    "\\dfrac{1}{2}",
    "-\\dfrac{\\sqrt3}{2}",
    "\\dfrac{\\sqrt3}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\cos 120^\\circ = -\\cos 60^\\circ = -\\tfrac12\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\alpha\\) là góc tù. Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{$\\sin\\alpha > 0$ và $\\cos\\alpha < 0$}",
    "\\text{$\\sin\\alpha < 0$ và $\\cos\\alpha > 0$}",
    "\\tan\\alpha > 0",
    "\\cot\\alpha > 0"
   ],
   "ans": 0,
   "sol": "Với \\(90^\\circ < \\alpha < 180^\\circ\\), điểm \\(M\\) trên nửa đường tròn đơn vị có hoành độ âm, tung độ dương."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\sin\\alpha = \\tfrac35\\) với \\(90^\\circ < \\alpha < 180^\\circ\\). Giá trị của \\(\\cos\\alpha\\) là",
   "opts": [
    "-\\dfrac{4}{5}",
    "\\dfrac{4}{5}",
    "-\\dfrac{3}{5}",
    "\\dfrac{3}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\cos^2\\alpha = 1 - \\tfrac{9}{25} = \\tfrac{16}{25}\\); góc tù nên \\(\\cos\\alpha = -\\tfrac45\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của biểu thức \\(\\sin 30^\\circ\\cos 60^\\circ + \\sin 60^\\circ\\cos 30^\\circ\\) là",
   "opts": [
    "1",
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt3}{2}",
    "0"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac12\\cdot\\tfrac12 + \\tfrac{\\sqrt3}{2}\\cdot\\tfrac{\\sqrt3}{2} = \\tfrac14 + \\tfrac34 = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\tan\\alpha = -2\\) với \\(0^\\circ < \\alpha < 180^\\circ\\). Giá trị của \\(\\cos\\alpha\\) là",
   "opts": [
    "-\\dfrac{\\sqrt5}{5}",
    "\\dfrac{\\sqrt5}{5}",
    "-\\dfrac{2\\sqrt5}{5}",
    "\\dfrac{2\\sqrt5}{5}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{1}{\\cos^2\\alpha} = 1 + \\tan^2\\alpha = 5\\); \\(\\tan\\alpha < 0\\) nên \\(\\alpha\\) tù, \\(\\cos\\alpha = -\\tfrac{1}{\\sqrt5} = -\\tfrac{\\sqrt5}{5}\\)."
  },
  {
   "lv": "TH",
   "q": "Với mọi góc \\(\\alpha\\) (\\(0^\\circ \\le \\alpha \\le 180^\\circ\\)), \\(\\sin(180^\\circ - \\alpha)\\) bằng",
   "opts": [
    "\\sin\\alpha",
    "-\\sin\\alpha",
    "\\cos\\alpha",
    "-\\cos\\alpha"
   ],
   "ans": 0,
   "sol": "Hai góc bù nhau có sin bằng nhau."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\sin\\alpha + \\cos\\alpha = \\tfrac12\\). Giá trị của \\(\\sin\\alpha\\cos\\alpha\\) là",
   "opts": [
    "-\\dfrac{3}{8}",
    "\\dfrac{3}{8}",
    "-\\dfrac{3}{4}",
    "\\dfrac{1}{8}"
   ],
   "ans": 0,
   "sol": "Bình phương: \\(1 + 2\\sin\\alpha\\cos\\alpha = \\tfrac14\\), nên \\(\\sin\\alpha\\cos\\alpha = -\\tfrac38\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của tổng \\(S = \\cos 0^\\circ + \\cos 20^\\circ + \\cos 40^\\circ + \\cdots + \\cos 160^\\circ + \\cos 180^\\circ\\) là",
   "opts": [
    "0",
    "1",
    "-1",
    "2"
   ],
   "ans": 0,
   "sol": "\\(\\cos(180^\\circ - x) = -\\cos x\\), nên các cặp \\((0^\\circ, 180^\\circ), (20^\\circ, 160^\\circ), \\ldots, (80^\\circ, 100^\\circ)\\) có tổng bằng 0."
  },
  {
   "lv": "VD",
   "q": "Điểm \\(M\\) trên nửa đường tròn đơn vị sao cho \\(\\widehat{xOM} = 135^\\circ\\) có tọa độ là",
   "opts": [
    "\\left(-\\tfrac{\\sqrt2}{2};\\,\\tfrac{\\sqrt2}{2}\\right)",
    "\\left(\\tfrac{\\sqrt2}{2};\\,-\\tfrac{\\sqrt2}{2}\\right)",
    "\\left(\\tfrac{\\sqrt2}{2};\\,\\tfrac{\\sqrt2}{2}\\right)",
    "\\left(-\\tfrac12;\\,\\tfrac{\\sqrt3}{2}\\right)"
   ],
   "ans": 0,
   "sol": "\\(M(\\cos 135^\\circ;\\,\\sin 135^\\circ)\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho góc \\(\\alpha\\) với \\(0^\\circ < \\alpha < 180^\\circ\\) thỏa mãn \\(\\sin\\alpha + \\cos\\alpha = \\tfrac15\\). Giá trị của \\(\\tan\\alpha\\) là",
   "opts": [
    "-\\dfrac{4}{3}",
    "-\\dfrac{3}{4}",
    "\\dfrac{4}{3}",
    "\\dfrac{3}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\sin\\alpha\\cos\\alpha = \\tfrac12\\left(\\tfrac1{25} - 1\\right) = -\\tfrac{12}{25}\\). Nên \\(\\sin\\alpha, \\cos\\alpha\\) là nghiệm của \\(t^2 - \\tfrac15 t - \\tfrac{12}{25} = 0\\), tức \\(\\tfrac45\\) và \\(-\\tfrac35\\). Vì \\(\\sin\\alpha > 0\\): \\(\\sin\\alpha = \\tfrac45\\), \\(\\cos\\alpha = -\\tfrac35\\), \\(\\tan\\alpha = -\\tfrac43\\)."
  },
  {
   "lv": "VDC",
   "q": "Giá trị lớn nhất của biểu thức \\(P = 3\\sin\\alpha + 4\\cos\\alpha\\) với \\(0^\\circ \\le \\alpha \\le 180^\\circ\\) là",
   "opts": [
    "5",
    "7",
    "4",
    "3"
   ],
   "ans": 0,
   "sol": "\\((3\\sin\\alpha + 4\\cos\\alpha)^2 \\le (3^2 + 4^2)(\\sin^2\\alpha + \\cos^2\\alpha) = 25\\), nên \\(P \\le 5\\). Dấu bằng khi \\(\\sin\\alpha = \\tfrac35\\), \\(\\cos\\alpha = \\tfrac45\\), góc này có trong \\([0^\\circ;\\,180^\\circ]\\)."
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
   "q": "Cho góc \\(\\alpha = 120^\\circ\\).",
   "it": [
    [
     "\\(\\sin\\alpha = \\tfrac{\\sqrt3}{2}\\).",
     true
    ],
    [
     "\\(\\cos\\alpha = \\tfrac12\\).",
     false
    ],
    [
     "\\(\\tan\\alpha = -\\sqrt3\\).",
     true
    ],
    [
     "\\(\\sin^2\\alpha - \\cos^2\\alpha = \\tfrac12\\).",
     true
    ]
   ],
   "sol": "b) \\(\\cos 120^\\circ = -\\tfrac12\\). d) \\(\\tfrac34 - \\tfrac14 = \\tfrac12\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(\\cos\\alpha = -\\tfrac13\\) với \\(0^\\circ < \\alpha < 180^\\circ\\).",
   "it": [
    [
     "\\(\\alpha\\) là góc tù.",
     true
    ],
    [
     "\\(\\sin\\alpha = \\tfrac{2\\sqrt2}{3}\\).",
     true
    ],
    [
     "\\(\\tan\\alpha = 2\\sqrt2\\).",
     false
    ],
    [
     "\\(\\cot\\alpha = \\tfrac{\\sqrt2}{4}\\).",
     false
    ]
   ],
   "sol": "b) \\(\\sin^2\\alpha = 1 - \\tfrac19 = \\tfrac89\\), \\(\\sin\\alpha > 0\\). c) Sai: \\(\\tan\\alpha = \\tfrac{2\\sqrt2/3}{-1/3} = -2\\sqrt2\\). d) \\(\\cot\\alpha = -\\tfrac{1}{2\\sqrt2} = -\\tfrac{\\sqrt2}{4}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\).",
   "it": [
    [
     "\\(\\sin A = -\\sin(B + C)\\).",
     false
    ],
    [
     "\\(\\cos A = \\cos(B + C)\\).",
     false
    ],
    [
     "Nếu \\(\\hat A = 120^\\circ\\) thì \\(\\cos B > 0\\).",
     true
    ],
    [
     "Nếu \\(\\cos A = -0{,}6\\) thì \\(\\sin(B + C) = 0{,}8\\).",
     true
    ]
   ],
   "sol": "a), a) Sai, đúng là: \\(\\sin A = \\sin(B + C)\\). b) \\(A = 180^\\circ - (B + C)\\): sin bằng nhau, cos đối nhau. c) \\(\\hat B < 60^\\circ\\) là góc nhọn. d) \\(\\sin(B + C) = \\sin A = \\sqrt{1 - 0{,}36} = 0{,}8\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Điểm \\(M(x_0;\\,y_0)\\) nằm trên nửa đường tròn đơn vị (phía trên trục hoành), \\(\\alpha = \\widehat{xOM}\\).",
   "it": [
    [
     "\\(y_0 = \\sin\\alpha\\).",
     true
    ],
    [
     "\\(x_0 < 0\\) khi \\(\\alpha\\) là góc tù.",
     true
    ],
    [
     "Nếu \\(x_0 = -\\tfrac12\\) thì \\(\\alpha = 120^\\circ\\).",
     true
    ],
    [
     "Khi \\(\\alpha\\) tăng từ \\(0^\\circ\\) đến \\(180^\\circ\\) thì \\(\\cos\\alpha\\) tăng dần.",
     false
    ]
   ],
   "sol": "b) Khi \\(\\alpha\\) tù, \\(x_0 = \\cos\\alpha < 0\\). d) Sai: Hoành độ của \\(M\\) giảm từ 1 xuống \\(-1\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(4\\sin^2 45^\\circ + 2\\cos 60^\\circ\\).",
   "ans": 3.0,
   "sol": "\\(4 \\cdot \\tfrac12 + 2 \\cdot \\tfrac12 = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\cos\\alpha = -0{,}6\\) với \\(0^\\circ < \\alpha < 180^\\circ\\). Tính \\(10\\sin\\alpha + 3\\tan\\alpha\\).",
   "ans": 4.0,
   "sol": "\\(\\sin\\alpha = 0{,}8\\), \\(\\tan\\alpha = -\\tfrac43\\). Giá trị \\(8 - 4 = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\sin\\alpha = \\tfrac13\\) với \\(\\alpha\\) là góc tù. Tính \\(9\\cos^2\\alpha + 3\\sin\\alpha\\).",
   "ans": 9.0,
   "sol": "\\(\\cos^2\\alpha = \\tfrac89\\), giá trị \\(8 + 1 = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\tan\\alpha = 3\\). Tính \\(P = \\dfrac{\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}\\).",
   "ans": 2.0,
   "sol": "Chia tử và mẫu cho \\(\\cos\\alpha \\ne 0\\): \\(P = \\tfrac{3 + 1}{3 - 1} = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\sin\\alpha - \\cos\\alpha = \\tfrac15\\) với \\(0^\\circ < \\alpha < 180^\\circ\\). Tính \\(25\\sin\\alpha\\cos\\alpha\\).",
   "ans": 12.0,
   "sol": "\\(1 - 2\\sin\\alpha\\cos\\alpha = \\tfrac1{25}\\), nên \\(\\sin\\alpha\\cos\\alpha = \\tfrac{12}{25}\\)."
  },
  {
   "lv": "VDC",
   "q": "Biểu thức \\(P = \\sin\\alpha + \\sqrt3\\cos\\alpha\\), với \\(0^\\circ \\le \\alpha \\le 180^\\circ\\), đạt giá trị lớn nhất khi \\(\\alpha\\) bằng bao nhiêu độ?",
   "ans": 30.0,
   "sol": "\\(P = 2\\left(\\tfrac12\\sin\\alpha + \\tfrac{\\sqrt3}2\\cos\\alpha\\right) = 2(\\cos 60^\\circ\\sin\\alpha + \\sin 60^\\circ\\cos\\alpha)\\). Theo bất đẳng thức \\((ab + cd)^2 \\le (a^2 + c^2)(b^2 + d^2)\\): \\(P \\le 2\\), dấu bằng khi \\(\\sin\\alpha : \\cos\\alpha = \\tfrac12 : \\tfrac{\\sqrt3}{2}\\), tức \\(\\tan\\alpha = \\tfrac1{\\sqrt3}\\), \\(\\alpha = 30^\\circ\\)."
  }
 ]
};
export default E;
