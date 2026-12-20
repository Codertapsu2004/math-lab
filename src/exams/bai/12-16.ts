import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-16",
 "lid": "12-16",
 "g": 12,
 "t": "Đề luyện sau Bài 16: Công thức tính góc trong không gian",
 "sub": "Góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, giữa hai mặt phẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Góc \\(\\varphi\\) giữa hai đường thẳng có vectơ chỉ phương \\(\\vec u_1\\), \\(\\vec u_2\\) thỏa mãn",
   "opts": [
    "\\cos\\varphi = \\dfrac{|\\vec u_1 \\cdot \\vec u_2|}{|\\vec u_1| \\cdot |\\vec u_2|}",
    "\\sin\\varphi = \\dfrac{|\\vec u_1 \\cdot \\vec u_2|}{|\\vec u_1| \\cdot |\\vec u_2|}",
    "\\cos\\varphi = \\vec u_1 \\cdot \\vec u_2",
    "\\cos\\varphi = \\dfrac{\\vec u_1 \\cdot \\vec u_2}{|\\vec u_1| + |\\vec u_2|}"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "NB",
   "q": "Góc \\(\\varphi\\) giữa đường thẳng có vectơ chỉ phương \\(\\vec u\\) và mặt phẳng có vectơ pháp tuyến \\(\\vec n\\) thỏa mãn",
   "opts": [
    "\\sin\\varphi = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}",
    "\\cos\\varphi = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}",
    "\\tan\\varphi = \\dfrac{|\\vec u \\cdot \\vec n|}{|\\vec u| \\cdot |\\vec n|}",
    "\\sin\\varphi = \\vec u \\cdot \\vec n"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "TH",
   "q": "Góc giữa hai đường thẳng có vectơ chỉ phương \\((1; 0; 0)\\) và \\((0; 1; 0)\\) bằng",
   "opts": [
    "90^\\circ",
    "0^\\circ",
    "45^\\circ",
    "60^\\circ"
   ],
   "ans": 0,
   "sol": "Tích vô hướng bằng 0."
  },
  {
   "lv": "TH",
   "q": "Góc giữa hai đường thẳng có vectơ chỉ phương \\((1; 1; 0)\\) và \\((1; 0; 1)\\) bằng",
   "opts": [
    "60^\\circ",
    "45^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\dfrac{1}{\\sqrt 2 \\cdot \\sqrt 2}\\)."
  },
  {
   "lv": "TH",
   "q": "Góc giữa mặt phẳng \\((P): x - z = 0\\) và mặt phẳng \\((Oxy)\\) bằng",
   "opts": [
    "45^\\circ",
    "90^\\circ",
    "60^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\dfrac{|(1; 0; -1) \\cdot (0; 0; 1)|}{\\sqrt 2}\\)."
  },
  {
   "lv": "TH",
   "q": "Góc giữa đường thẳng có vectơ chỉ phương \\((0; 0; 1)\\) và mặt phẳng \\((Oxy)\\) bằng",
   "opts": [
    "90^\\circ",
    "0^\\circ",
    "45^\\circ",
    "60^\\circ"
   ],
   "ans": 0,
   "sol": "Đường thẳng vuông góc với mặt phẳng."
  },
  {
   "lv": "TH",
   "q": "Góc giữa đường thẳng có vectơ chỉ phương \\((1; 1; 0)\\) và mặt phẳng \\((Oxy)\\) bằng",
   "opts": [
    "0^\\circ",
    "45^\\circ",
    "90^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\vec u \\cdot \\vec k = 0\\): đường thẳng song song hoặc nằm trong mặt phẳng."
  },
  {
   "lv": "VD",
   "q": "Góc giữa đường thẳng có vectơ chỉ phương \\((1; 1; \\sqrt 2)\\) và mặt phẳng \\((Oxy)\\) bằng",
   "opts": [
    "45^\\circ",
    "30^\\circ",
    "60^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\sin = \\dfrac{\\sqrt 2}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Góc giữa hai mặt phẳng \\((P): x + y + z = 0\\) và \\((Q): x - y = 0\\) bằng",
   "opts": [
    "90^\\circ",
    "45^\\circ",
    "60^\\circ",
    "0^\\circ"
   ],
   "ans": 0,
   "sol": "Hai vectơ pháp tuyến vuông góc."
  },
  {
   "lv": "VD",
   "q": "Côsin góc giữa hai mặt phẳng \\((P): 2x + y + 2z = 0\\) và \\((Q): x + 2y + 2z = 0\\) bằng",
   "opts": [
    "\\dfrac{8}{9}",
    "\\dfrac{4}{9}",
    "\\dfrac{1}{9}",
    "\\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{2 + 2 + 4}{3 \\cdot 3}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) đặt trong hệ tọa độ với \\(A\\) là gốc và \\(C'(1; 1; 1)\\). Góc giữa đường chéo \\(AC'\\) và mặt đáy \\((ABCD)\\) xấp xỉ",
   "opts": [
    "35{,}3^\\circ",
    "45^\\circ",
    "54{,}7^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\sin = \\dfrac{1}{\\sqrt 3}\\)."
  },
  {
   "lv": "VDC",
   "q": "Góc giữa mặt phẳng \\((P): x + 2y + 2z - 1 = 0\\) và mặt phẳng \\((Oxy)\\) xấp xỉ",
   "opts": [
    "48{,}2^\\circ",
    "41{,}8^\\circ",
    "60^\\circ",
    "70{,}5^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\dfrac{2}{3}\\)."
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
   "q": "Cho hai đường thẳng \\(d_1\\), \\(d_2\\) có vectơ chỉ phương lần lượt \\(\\vec u_1 = (1; 2; 2)\\), \\(\\vec u_2 = (2; -1; 0)\\).",
   "it": [
    [
     "\\(d_1 \\perp d_2\\).",
     true
    ],
    [
     "\\(|\\vec u_1| = 5\\).",
     false
    ],
    [
     "Côsin góc giữa \\(d_1\\) và trục \\(Ox\\) bằng \\(\\dfrac{1}{3}\\).",
     true
    ],
    [
     "Góc giữa \\(d_1\\) và mặt phẳng \\((Oxy)\\) bằng \\(45^\\circ\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(|\\vec u_1| = 3\\). d) \\(\\sin = \\dfrac{2}{3}\\), góc xấp xỉ \\(41{,}8^\\circ\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\((P): x + y + z - 1 = 0\\) và \\((Q): x - y = 0\\).",
   "it": [
    [
     "Tích vô hướng hai vectơ pháp tuyến bằng 2.",
     false
    ],
    [
     "\\((P) \\perp (Q)\\).",
     true
    ],
    [
     "Côsin góc giữa \\((P)\\) và \\((Oxy)\\) bằng \\(\\dfrac{1}{\\sqrt 3}\\).",
     true
    ],
    [
     "\\((Q)\\) vuông góc với \\((Oxy)\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Tích vô hướng hai vectơ pháp tuyến bằng 0. d) \\((1; -1; 0) \\cdot (0; 0; 1) = 0\\) nên \\((Q) \\perp (Oxy)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 1 đặt trong hệ tọa độ với \\(A(0; 0; 0)\\), \\(B(1; 0; 0)\\), \\(D(0; 1; 0)\\), \\(A'(0; 0; 1)\\).",
   "it": [
    [
     "\\(C'(1; 1; 1)\\).",
     true
    ],
    [
     "Côsin góc giữa hai đường thẳng \\(AC'\\) và \\(AB\\) bằng \\(\\dfrac{\\sqrt 3}{3}\\).",
     true
    ],
    [
     "Sin góc giữa \\(AC'\\) và \\((ABCD)\\) bằng \\(\\dfrac{\\sqrt 6}{3}\\).",
     false
    ],
    [
     "Côsin góc giữa \\((A'BD)\\) và \\((ABCD)\\) bằng \\(\\dfrac{\\sqrt 3}{3}\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Sin góc giữa \\(AC'\\) và \\((ABCD)\\) bằng \\(\\dfrac{\\sqrt 3}{3}\\). d) \\((A'BD): x + y + z - 1 = 0\\), \\(\\cos = \\dfrac{1}{\\sqrt 3}\\), góc xấp xỉ \\(54{,}7^\\circ\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một con dốc được mô hình hóa bởi mặt phẳng \\((P): x - 2z = 0\\), mặt đất là mặt phẳng \\((Oxy)\\).",
   "it": [
    [
     "\\((P)\\) có vectơ pháp tuyến \\((1; -2; 0)\\).",
     false
    ],
    [
     "Côsin góc giữa mặt dốc và mặt đất bằng \\(\\dfrac{2\\sqrt 5}{5}\\).",
     true
    ],
    [
     "Góc dốc xấp xỉ \\(63{,}4^\\circ\\).",
     false
    ],
    [
     "Góc dốc lớn hơn \\(30^\\circ\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\((P)\\) có vectơ pháp tuyến \\((1; 0; -2)\\). c) Sai: \\(\\cos\\varphi = \\dfrac{2}{\\sqrt 5}\\), \\(\\varphi \\approx 26{,}6^\\circ\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính góc giữa hai đường thẳng có vectơ chỉ phương \\((1; 2; 2)\\) và \\((0; 3; 4)\\) (đơn vị độ, làm tròn đến hàng đơn vị).",
   "ans": 21.0,
   "sol": "\\(\\cos = \\dfrac{6 + 8}{3 \\cdot 5} = \\dfrac{14}{15}\\), góc \\(\\approx 21^\\circ\\)."
  },
  {
   "lv": "VD",
   "q": "Tính côsin góc giữa hai mặt phẳng \\(x + 2y - 2z = 0\\) và \\(2x - y + 2z + 3 = 0\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.44,
   "sol": "\\(\\dfrac{|2 - 2 - 4|}{3 \\cdot 3} = \\dfrac{4}{9}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính góc giữa đường thẳng có vectơ chỉ phương \\((1; 1; \\sqrt 6)\\) và mặt phẳng \\((Oxy)\\) (đơn vị độ).",
   "ans": 60.0,
   "sol": "\\(\\sin = \\dfrac{\\sqrt 6}{\\sqrt 8} = \\dfrac{\\sqrt 3}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính góc giữa mặt phẳng \\(2x + y + 2z = 0\\) và mặt phẳng \\((Oxz)\\) (đơn vị độ, làm tròn đến hàng phần mười).",
   "ans": 70.5,
   "sol": "\\((Oxz)\\) có vectơ pháp tuyến \\((0; 1; 0)\\), \\(\\cos = \\dfrac{1}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính góc giữa đường chéo \\(AC'\\) của hình lập phương và mặt đáy (đơn vị độ, làm tròn đến hàng phần mười).",
   "ans": 35.3,
   "sol": "\\(\\sin = \\dfrac{1}{\\sqrt 3}\\)."
  },
  {
   "lv": "VDC",
   "q": "Một con dốc là mặt phẳng \\(x - 2z = 0\\), mặt đất là \\((Oxy)\\). Tính góc dốc (đơn vị độ, làm tròn đến hàng phần mười).",
   "ans": 26.6,
   "sol": "\\(\\cos = \\dfrac{2}{\\sqrt 5}\\)."
  }
 ]
};
export default E;
