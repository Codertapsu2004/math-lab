import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-21",
 "lid": "10-21",
 "g": 10,
 "t": "Đề luyện sau Bài 21: Đường tròn trong mặt phẳng tọa độ",
 "sub": "Phương trình đường tròn, tâm và bán kính, tiếp tuyến của đường tròn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đường tròn \\((x - 2)^2 + (y + 3)^2 = 16\\) có tâm và bán kính là",
   "opts": [
    "\\text{$I(2;\\,-3)$, $R = 4$}",
    "\\text{$I(-2;\\,3)$, $R = 4$}",
    "\\text{$I(2;\\,-3)$, $R = 16$}",
    "\\text{$I(-2;\\,3)$, $R = 16$}"
   ],
   "ans": 0,
   "sol": "Theo dạng \\((x - a)^2 + (y - b)^2 = R^2\\)."
  },
  {
   "lv": "NB",
   "q": "Phương trình nào sau đây là phương trình đường tròn?",
   "opts": [
    "x^2 + y^2 - 4x + 2y - 4 = 0",
    "x^2 + 2y^2 - 4x = 0",
    "x^2 - y^2 + 1 = 0",
    "x^2 + y^2 + 2x + 4y + 10 = 0"
   ],
   "ans": 0,
   "sol": "Cần hệ số \\(x^2, y^2\\) bằng nhau và \\(a^2 + b^2 - c > 0\\): \\(4 + 1 + 4 = 9 > 0\\). Phương án cuối có \\(1 + 4 - 10 < 0\\)."
  },
  {
   "lv": "TH",
   "q": "Đường tròn tâm \\(I(1;\\,-2)\\) đi qua \\(M(4;\\,2)\\) có bán kính",
   "opts": [
    "5",
    "25",
    "\\sqrt{13}",
    "7"
   ],
   "ans": 0,
   "sol": "\\(IM = \\sqrt{9 + 16}\\)."
  },
  {
   "lv": "TH",
   "q": "Tâm và bán kính của đường tròn \\(x^2 + y^2 - 6x + 8y = 0\\) là",
   "opts": [
    "\\text{$I(3;\\,-4)$, $R = 5$}",
    "\\text{$I(-3;\\,4)$, $R = 5$}",
    "\\text{$I(3;\\,-4)$, $R = 25$}",
    "\\text{$I(6;\\,-8)$, $R = 10$}"
   ],
   "ans": 0,
   "sol": "\\(a = 3\\), \\(b = -4\\), \\(R = \\sqrt{9 + 16}\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình đường tròn đường kính \\(AB\\) với \\(A(-1;\\,2)\\), \\(B(3;\\,4)\\) là",
   "opts": [
    "(x - 1)^2 + (y - 3)^2 = 5",
    "(x - 1)^2 + (y - 3)^2 = 20",
    "(x + 1)^2 + (y + 3)^2 = 5",
    "(x - 1)^2 + (y - 3)^2 = \\sqrt5"
   ],
   "ans": 0,
   "sol": "Tâm là trung điểm \\((1;\\,3)\\), \\(R = \\tfrac{AB}{2} = \\tfrac{\\sqrt{20}}{2} = \\sqrt5\\)."
  },
  {
   "lv": "TH",
   "q": "Đường tròn tâm \\(I(2;\\,1)\\) tiếp xúc với đường thẳng \\(3x - 4y + 8 = 0\\) có bán kính",
   "opts": [
    "2",
    "10",
    "1",
    "\\dfrac{14}{5}"
   ],
   "ans": 0,
   "sol": "\\(R = \\tfrac{|6 - 4 + 8|}{5} = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình tiếp tuyến của đường tròn \\(x^2 + y^2 = 25\\) tại \\(M(3;\\,4)\\) là",
   "opts": [
    "3x + 4y - 25 = 0",
    "4x - 3y = 0",
    "3x + 4y + 25 = 0",
    "3x - 4y + 7 = 0"
   ],
   "ans": 0,
   "sol": "Tiếp tuyến vuông góc với \\(\\overrightarrow{OM} = (3;\\,4)\\) tại \\(M\\)."
  },
  {
   "lv": "VD",
   "q": "Vị trí tương đối của đường thẳng \\(x + y - 4 = 0\\) và đường tròn \\(x^2 + y^2 = 4\\) là",
   "opts": [
    "\\text{không cắt nhau}",
    "\\text{tiếp xúc}",
    "\\text{cắt nhau tại hai điểm}",
    "\\text{đường thẳng đi qua tâm}"
   ],
   "ans": 0,
   "sol": "\\(d(O, \\Delta) = \\tfrac{4}{\\sqrt2} = 2\\sqrt2 > 2\\)."
  },
  {
   "lv": "VD",
   "q": "Đường tròn đi qua ba điểm \\(A(0;\\,0)\\), \\(B(6;\\,0)\\), \\(C(0;\\,8)\\) có bán kính",
   "opts": [
    "5",
    "10",
    "7",
    "4"
   ],
   "ans": 0,
   "sol": "Tam giác vuông tại \\(A\\), tâm là trung điểm cạnh huyền \\(BC = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Một chiếc đu quay hình tròn có tâm \\(I(0;\\,12)\\), bán kính 10 (đơn vị mét, \\(Oy\\) thẳng đứng). Một cabin ở vị trí có hoành độ 6 và đang ở nửa trên. Độ cao của cabin là",
   "opts": [
    "20 \\text{ m}",
    "18 \\text{ m}",
    "4 \\text{ m}",
    "22 \\text{ m}"
   ],
   "ans": 0,
   "sol": "\\(36 + (y - 12)^2 = 100\\), \\(y = 12 + 8 = 20\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m\\) để \\(x^2 + y^2 - 2mx + 4y + 2m + 7 = 0\\) là phương trình đường tròn có bán kính nhỏ hơn 5?",
   "opts": [
    "6",
    "8",
    "4",
    "10"
   ],
   "ans": 0,
   "sol": "\\(R^2 = m^2 + 4 - 2m - 7 = m^2 - 2m - 3\\). Cần \\(0 < m^2 - 2m - 3 < 25\\): \\(m^2 - 2m - 3 > 0 \\Leftrightarrow m < -1\\) hoặc \\(m > 3\\); \\(m^2 - 2m - 28 < 0 \\Leftrightarrow 1 - \\sqrt{29} < m < 1 + \\sqrt{29}\\). Số nguyên: \\(-4, -3, -2, 4, 5, 6\\): có 6 số."
  },
  {
   "lv": "VDC",
   "q": "Cho đường tròn \\((C)\\colon x^2 + y^2 - 2x - 4y - 4 = 0\\) và điểm \\(M(4;\\,6)\\). Độ dài đoạn tiếp tuyến kẻ từ \\(M\\) đến \\((C)\\) là",
   "opts": [
    "4",
    "5",
    "3",
    "2\\sqrt5"
   ],
   "ans": 0,
   "sol": "Tâm \\(I(1;\\,2)\\), \\(R = 3\\), \\(IM = 5\\). Độ dài tiếp tuyến \\(\\sqrt{25 - 9} = 4\\)."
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
   "q": "Cho đường tròn \\((C)\\colon x^2 + y^2 - 4x + 6y - 12 = 0\\).",
   "it": [
    [
     "Tâm của \\((C)\\) là \\(I(2;\\,-3)\\).",
     true
    ],
    [
     "Bán kính của \\((C)\\) là \\(\\sqrt{12}\\).",
     false
    ],
    [
     "Điểm \\(A(5;\\,1)\\) nằm bên trong \\((C)\\).",
     false
    ],
    [
     "Tiếp tuyến của \\((C)\\) tại \\(A(5;\\,1)\\) có phương trình \\(3x + 4y - 19 = 0\\).",
     true
    ]
   ],
   "sol": "b) Sai: \\(\\sqrt{4 + 9 + 12} = 5\\). c) \\(25 + 1 - 20 + 6 - 12 = 0\\). d) Pháp tuyến \\(\\overrightarrow{IA} = (3;\\,4)\\): \\(3(x - 5) + 4(y - 1) = 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho đường tròn \\((C)\\colon (x - 1)^2 + (y - 1)^2 = 10\\) và đường thẳng \\(\\Delta\\colon x + 3y + m = 0\\).",
   "it": [
    [
     "Khi \\(m = 0\\), \\(\\Delta\\) tiếp xúc với \\((C)\\).",
     false
    ],
    [
     "Khi \\(m = 0\\), \\(\\Delta\\) cắt \\((C)\\) tại hai điểm.",
     true
    ],
    [
     "Có đúng hai giá trị \\(m\\) để \\(\\Delta\\) tiếp xúc \\((C)\\).",
     true
    ],
    [
     "Khi \\(m = -4\\), dây cung mà \\(\\Delta\\) cắt \\((C)\\) có độ dài \\(\\sqrt{10}\\).",
     false
    ]
   ],
   "sol": "\\(d(I, \\Delta) = \\tfrac{|4 + m|}{\\sqrt{10}}\\). a) Sai: \\(\\tfrac{10}{\\sqrt{10}} = \\sqrt{10}\\). b) \\(\\tfrac{4}{\\sqrt{10}} < \\sqrt{10}\\). c) \\(|4 + m| = 10\\): \\(m = 6\\) hoặc \\(-14\\). d) \\(1 + 3 - 4 = 0\\). Khi \\(m = -4\\) đường thẳng qua tâm nên dây là đường kính, dài \\(2\\sqrt{10}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một ngọn hải đăng đặt tại \\(H(0;\\,0)\\) chiếu sáng trong phạm vi bán kính 20 km. Một con tàu đi theo đường thẳng \\(\\Delta\\colon 3x + 4y - 75 = 0\\) (đơn vị km).",
   "it": [
    [
     "Vùng sáng được biểu diễn bởi hình tròn \\(x^2 + y^2 \\le 20\\).",
     false
    ],
    [
     "Khoảng cách từ hải đăng đến đường đi của tàu là 15 km.",
     true
    ],
    [
     "Tàu không bao giờ đi vào vùng sáng.",
     false
    ],
    [
     "Quãng đường tàu đi trong vùng sáng dài \\(10\\sqrt7\\) km.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Vùng sáng được biểu diễn bởi hình tròn \\(x^2 + y^2 \\le 400\\). b) \\(\\tfrac{75}{5} = 15\\). c) \\(15 < 20\\) nên có đi qua vùng sáng. d) \\(2\\sqrt{400 - 225} = 2\\sqrt{175} = 10\\sqrt7\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho ba điểm \\(A(-1;\\,0)\\), \\(B(3;\\,0)\\), \\(C(1;\\,4)\\).",
   "it": [
    [
     "Tam giác \\(ABC\\) cân tại \\(C\\).",
     true
    ],
    [
     "Tâm đường tròn ngoại tiếp tam giác nằm trên trục hoành.",
     false
    ],
    [
     "Tâm đường tròn ngoại tiếp là \\(I(1;\\,2)\\).",
     false
    ],
    [
     "Bán kính đường tròn ngoại tiếp bằng 2.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Tâm đường tròn ngoại tiếp tam giác nằm trên đường thẳng \\(x = 1\\). c) Sai: \\(I(1;\\,b)\\): \\(IA^2 = IC^2\\): \\(4 + b^2 = (4 - b)^2\\), \\(b = \\tfrac32\\). d) \\(R = \\sqrt{4 + \\tfrac94} = \\tfrac52\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính bán kính đường tròn \\(x^2 + y^2 + 4x - 2y - 20 = 0\\).",
   "ans": 5.0,
   "sol": "\\(R = \\sqrt{4 + 1 + 20} = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Đường tròn tâm \\(I(3;\\,-1)\\) tiếp xúc với trục tung. Tính bán kính.",
   "ans": 3.0,
   "sol": "\\(R = |x_I| = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Đường thẳng \\(x - y + 1 = 0\\) cắt đường tròn \\(x^2 + y^2 = 5\\) tại hai điểm \\(A, B\\). Tính độ dài \\(AB\\) (làm tròn đến hàng phần trăm).",
   "ans": 4.24,
   "sol": "\\(d(O, \\Delta) = \\tfrac{1}{\\sqrt2}\\), \\(AB = 2\\sqrt{5 - \\tfrac12} = 3\\sqrt2 \\approx 4{,}24\\)."
  },
  {
   "lv": "VD",
   "q": "Đường thẳng \\(3x + 4y + m = 0\\) tiếp xúc với đường tròn \\((x - 1)^2 + (y - 2)^2 = 4\\). Tìm giá trị lớn nhất của \\(m\\).",
   "ans": -1.0,
   "sol": "\\(\\tfrac{|3 + 8 + m|}{5} = 2\\): \\(m = -1\\) hoặc \\(m = -21\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm bán kính của đường tròn đi qua \\(A(1;\\,2)\\), \\(B(5;\\,2)\\) và tiếp xúc với trục hoành.",
   "ans": 2,
   "sol": "Tâm nằm trên trung trực \\(x = 3\\) của \\(AB\\): \\(I(3;\\,b)\\), tiếp xúc \\(Ox\\) nên \\(R = |b|\\). \\(IA^2 = 4 + (b - 2)^2 = b^2\\), \\(b = 2\\), \\(R = 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho đường tròn \\((C)\\colon x^2 + y^2 = 25\\) và điểm \\(M(1;\\,2)\\). Dây cung \\(AB\\) đi qua \\(M\\) có độ dài nhỏ nhất là bao nhiêu (làm tròn đến hàng phần trăm)?",
   "ans": 8.94,
   "sol": "Dây ngắn nhất khi \\(AB \\perp OM\\): \\(AB = 2\\sqrt{R^2 - OM^2} = 2\\sqrt{20} \\approx 8{,}94\\)."
  }
 ]
};
export default E;
