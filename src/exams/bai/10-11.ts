import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-11",
 "lid": "10-11",
 "g": 10,
 "t": "Đề luyện sau Bài 11: Tích vô hướng của hai vectơ",
 "sub": "Góc giữa hai vectơ, tích vô hướng, biểu thức tọa độ, ứng dụng tính góc, độ dài, công",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho hai vectơ \\(\\vec a, \\vec b\\) khác \\(\\vec 0\\). Tích vô hướng \\(\\vec a \\cdot \\vec b\\) bằng",
   "opts": [
    "|\\vec a|\\,|\\vec b|\\cos(\\vec a, \\vec b)",
    "|\\vec a|\\,|\\vec b|\\sin(\\vec a, \\vec b)",
    "|\\vec a| + |\\vec b|",
    "|\\vec a|\\,|\\vec b|"
   ],
   "ans": 0,
   "sol": "Theo định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Cho \\(\\vec a = (2;\\,-1)\\), \\(\\vec b = (3;\\,4)\\). Tích vô hướng \\(\\vec a \\cdot \\vec b\\) bằng",
   "opts": [
    "2",
    "10",
    "-2",
    "11"
   ],
   "ans": 0,
   "sol": "\\(2 \\cdot 3 + (-1) \\cdot 4 = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác đều \\(ABC\\) cạnh \\(a\\). Tích \\(\\overrightarrow{AB} \\cdot \\overrightarrow{BC}\\) bằng",
   "opts": [
    "-\\dfrac{a^2}{2}",
    "\\dfrac{a^2}{2}",
    "a^2",
    "-\\dfrac{a^2\\sqrt3}{2}"
   ],
   "ans": 0,
   "sol": "Góc giữa \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{BC}\\) bằng \\(120^\\circ\\), nên tích bằng \\(a \\cdot a \\cdot \\cos 120^\\circ\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\vec u = (1;\\,m)\\) và \\(\\vec v = (4;\\,-2)\\). Giá trị của \\(m\\) để \\(\\vec u \\perp \\vec v\\) là",
   "opts": [
    "2",
    "-2",
    "\\dfrac12",
    "-4"
   ],
   "ans": 0,
   "sol": "\\(4 - 2m = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Góc giữa hai vectơ \\(\\vec a = (1;\\,1)\\) và \\(\\vec b = (-2;\\,0)\\) bằng",
   "opts": [
    "135^\\circ",
    "45^\\circ",
    "120^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\tfrac{-2 + 0}{\\sqrt2 \\cdot 2} = -\\tfrac{\\sqrt2}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho hình vuông \\(ABCD\\) cạnh \\(a\\). Tích \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\) bằng",
   "opts": [
    "a^2",
    "a^2\\sqrt2",
    "\\dfrac{a^2}{2}",
    "0"
   ],
   "ans": 0,
   "sol": "\\(a \\cdot a\\sqrt2 \\cdot \\cos 45^\\circ = a^2\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(|\\vec a| = 3\\), \\(|\\vec b| = 4\\), \\(\\vec a \\cdot \\vec b = 6\\). Góc giữa \\(\\vec a\\) và \\(\\vec b\\) là",
   "opts": [
    "60^\\circ",
    "30^\\circ",
    "120^\\circ",
    "45^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\tfrac{6}{12} = \\tfrac12\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(|\\vec a| = 2\\), \\(|\\vec b| = 3\\), góc giữa hai vectơ bằng \\(120^\\circ\\). Độ dài \\(|\\vec a + \\vec b|\\) là",
   "opts": [
    "\\sqrt7",
    "\\sqrt{19}",
    "5",
    "1"
   ],
   "ans": 0,
   "sol": "\\(|\\vec a + \\vec b|^2 = 4 + 9 + 2 \\cdot 2 \\cdot 3 \\cdot \\left(-\\tfrac12\\right) = 7\\)."
  },
  {
   "lv": "VD",
   "q": "Một người kéo một thùng hàng bằng lực có độ lớn 50 N, hợp với phương ngang góc \\(60^\\circ\\), làm thùng dịch chuyển 10 m theo phương ngang. Công của lực đó là",
   "opts": [
    "250 \\text{ J}",
    "500 \\text{ J}",
    "250\\sqrt3 \\text{ J}",
    "100 \\text{ J}"
   ],
   "ans": 0,
   "sol": "\\(A = \\vec F \\cdot \\vec d = 50 \\cdot 10 \\cdot \\cos 60^\\circ = 250\\) J."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(1;\\,1)\\), \\(B(4;\\,5)\\), \\(C(5;\\,-2)\\). Số đo góc \\(\\widehat{BAC}\\) là",
   "opts": [
    "90^\\circ",
    "60^\\circ",
    "45^\\circ",
    "120^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (3;\\,4)\\), \\(\\overrightarrow{AC} = (4;\\,-3)\\), tích vô hướng \\(12 - 12 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác \\(ABC\\) có \\(AB = 2\\), \\(AC = 3\\), \\(\\widehat{BAC} = 60^\\circ\\), \\(M\\) là trung điểm \\(BC\\). Độ dài \\(AM\\) là",
   "opts": [
    "\\dfrac{\\sqrt{19}}{2}",
    "\\dfrac{\\sqrt7}{2}",
    "\\sqrt{19}",
    "\\dfrac52"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AM} = \\tfrac12(\\overrightarrow{AB} + \\overrightarrow{AC})\\), \\(AM^2 = \\tfrac14(4 + 9 + 2 \\cdot 3) = \\tfrac{19}{4}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A(1;\\,2)\\), \\(B(3;\\,1)\\). Điểm \\(C\\) trên trục \\(Oy\\) sao cho tam giác \\(ABC\\) vuông tại \\(A\\) có tung độ là",
   "opts": [
    "0",
    "1",
    "-1",
    "4"
   ],
   "ans": 0,
   "sol": "\\(C(0;\\,c)\\): \\(\\overrightarrow{AB} = (2;\\,-1)\\), \\(\\overrightarrow{AC} = (-1;\\,c - 2)\\). \\(-2 - (c - 2) = 0\\) cho \\(c = 0\\)."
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
   "q": "Cho \\(\\vec a = (3;\\,4)\\), \\(\\vec b = (4;\\,-3)\\).",
   "it": [
    [
     "\\(\\vec a \\cdot \\vec b = 0\\).",
     true
    ],
    [
     "\\(|\\vec a| = |\\vec b| = 7\\).",
     false
    ],
    [
     "\\(|\\vec a + \\vec b| = 5\\sqrt2\\).",
     true
    ],
    [
     "\\((\\vec a + \\vec b) \\perp (\\vec a - \\vec b)\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(|\\vec a| = |\\vec b| = 5\\). c) \\(|\\vec a + \\vec b|^2 = 25 + 25 + 0 = 50\\). d) \\((\\vec a + \\vec b)\\cdot(\\vec a - \\vec b) = |\\vec a|^2 - |\\vec b|^2 = 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) có \\(AB = 4\\), \\(AC = 6\\), \\(\\widehat{BAC} = 120^\\circ\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -12\\).",
     true
    ],
    [
     "\\(BC = 2\\sqrt{19}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 28\\).",
     false
    ],
    [
     "Gọi \\(D\\) là chân đường phân giác trong góc \\(A\\); khi đó \\(AD = 4{,}8\\).",
     false
    ]
   ],
   "sol": "b) \\(BC^2 = 16 + 36 + 24 = 76\\). c) \\(\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = \\overrightarrow{AB}\\cdot(\\overrightarrow{AC} - \\overrightarrow{AB}) = -12 - 16 = -28\\). d) Sai: \\(\\overrightarrow{AD} = \\tfrac{6\\overrightarrow{AB} + 4\\overrightarrow{AC}}{10}\\), \\(AD^2 = \\tfrac{36 \\cdot 16 + 16 \\cdot 36 + 48 \\cdot (-12)}{100} = 5{,}76\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1;\\,2)\\), \\(B(-2;\\,6)\\), \\(C(9;\\,8)\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} = (3;\\,-4)\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 48\\).",
     false
    ],
    [
     "Tam giác \\(ABC\\) vuông tại \\(A\\) nhưng không cân.",
     true
    ],
    [
     "Diện tích tam giác \\(ABC\\) bằng 25.",
     true
    ]
   ],
   "sol": "\\(\\overrightarrow{AC} = (8;\\,6)\\). a) Sai, đúng là: \\(\\overrightarrow{AB} = (-3;\\,4)\\). b) Sai: \\(-24 + 24 = 0\\). c) \\(AB = 5\\), \\(AC = 10\\), không cân. d) \\(\\tfrac12 \\cdot 5 \\cdot 10 = 25\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình vuông \\(ABCD\\) cạnh 2, \\(M\\) là trung điểm \\(BC\\), \\(N\\) là trung điểm \\(CD\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AM} = \\overrightarrow{AB} + \\tfrac12\\overrightarrow{AD}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AM} \\cdot \\overrightarrow{AN} = 4\\).",
     true
    ],
    [
     "\\(\\cos\\widehat{MAN} = \\tfrac35\\).",
     false
    ]
   ],
   "sol": "c) \\(\\left(\\overrightarrow{AB} + \\tfrac12\\overrightarrow{AD}\\right)\\cdot\\left(\\overrightarrow{AD} + \\tfrac12\\overrightarrow{AB}\\right) = \\tfrac12 \\cdot 4 + \\tfrac12 \\cdot 4 = 4\\). d) \\(AM = AN = \\sqrt5\\), \\(\\cos = \\tfrac45\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(\\vec a = (1;\\,2)\\), \\(\\vec b = (3;\\,-1)\\). Tính \\((2\\vec a - \\vec b)\\cdot\\vec b\\).",
   "ans": -8.0,
   "sol": "\\(2\\vec a - \\vec b = (-1;\\,5)\\), tích \\(-3 - 5 = -8\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(|\\vec a| = 3\\), \\(|\\vec b| = 5\\), \\(|\\vec a - \\vec b| = 7\\). Tính góc giữa \\(\\vec a\\) và \\(\\vec b\\) (đơn vị độ).",
   "ans": 120.0,
   "sol": "\\(49 = 9 + 25 - 2\\vec a\\cdot\\vec b\\), \\(\\vec a\\cdot\\vec b = -7{,}5\\), \\(\\cos = -\\tfrac12\\)."
  },
  {
   "lv": "VD",
   "q": "Một xe goòng được kéo bởi lực 100 N hợp với phương chuyển động góc \\(30^\\circ\\), đi được 20 m. Tính công của lực (đơn vị J, làm tròn đến hàng đơn vị).",
   "ans": 1732.0,
   "sol": "\\(A = 100 \\cdot 20 \\cdot \\cos 30^\\circ = 1000\\sqrt3 \\approx 1732\\) J."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(-2;\\,1)\\), \\(B(3;\\,2)\\). Điểm \\(M\\) trên trục \\(Oy\\) có tung độ dương sao cho \\(\\widehat{AMB} = 90^\\circ\\). Tìm tung độ của \\(M\\).",
   "ans": 4.0,
   "sol": "\\(M(0;\\,y)\\): \\(\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = -6 + (1 - y)(2 - y) = y^2 - 3y - 4 = 0\\), nên \\(y = 4\\) hoặc \\(y = -1\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\) có \\(AB = 3\\), \\(AC = 4\\), \\(BC = 4\\). Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).",
   "ans": 4.5,
   "sol": "\\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\tfrac{AB^2 + AC^2 - BC^2}{2} = \\tfrac{9}{2} = 4{,}5\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 4\\), \\(AD = 2\\). Điểm \\(M\\) thay đổi trên cạnh \\(CD\\). Tìm giá trị nhỏ nhất của \\(\\overrightarrow{MA} \\cdot \\overrightarrow{MB}\\).",
   "ans": 0.0,
   "sol": "Đặt \\(A(0;\\,0)\\), \\(B(4;\\,0)\\), \\(M(x;\\,2)\\) với \\(0 \\le x \\le 4\\). \\(\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = (-x)(4 - x) + 4 = (x - 2)^2\\). Nhỏ nhất bằng 0 khi \\(x = 2\\)."
  }
 ]
};
export default E;
