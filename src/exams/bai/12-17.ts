import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-17",
 "lid": "12-17",
 "g": 12,
 "t": "Đề luyện sau Bài 17: Phương trình mặt cầu",
 "sub": "Phương trình mặt cầu, vị trí tương đối của điểm, mặt phẳng với mặt cầu",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Mặt cầu \\((x - 1)^2 + (y + 2)^2 + z^2 = 9\\) có tâm và bán kính là",
   "opts": [
    "\\text{$I(1; -2; 0)$, $R = 3$}",
    "\\text{$I(-1; 2; 0)$, $R = 3$}",
    "\\text{$I(1; -2; 0)$, $R = 9$}",
    "\\text{$I(1; 2; 0)$, $R = 3$}"
   ],
   "ans": 0,
   "sol": "Dạng \\((x - a)^2 + (y - b)^2 + (z - c)^2 = R^2\\)."
  },
  {
   "lv": "NB",
   "q": "Mặt cầu tâm \\(O\\), bán kính 5 có phương trình",
   "opts": [
    "x^2 + y^2 + z^2 = 25",
    "x^2 + y^2 + z^2 = 5",
    "x + y + z = 5",
    "x^2 + y^2 = 25"
   ],
   "ans": 0,
   "sol": "\\(R^2 = 25\\)."
  },
  {
   "lv": "TH",
   "q": "Mặt cầu \\(x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0\\) có tâm và bán kính là",
   "opts": [
    "\\text{$I(1; -2; 3)$, $R = 4$}",
    "\\text{$I(-1; 2; -3)$, $R = 4$}",
    "\\text{$I(1; -2; 3)$, $R = 16$}",
    "\\text{$I(2; -4; 6)$, $R = 4$}"
   ],
   "ans": 0,
   "sol": "\\(R = \\sqrt{1 + 4 + 9 + 2}\\)."
  },
  {
   "lv": "TH",
   "q": "Mặt cầu tâm \\(I(1; 2; 3)\\) đi qua gốc \\(O\\) có phương trình",
   "opts": [
    "(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 14",
    "(x + 1)^2 + (y + 2)^2 + (z + 3)^2 = 14",
    "(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = \\sqrt{14}",
    "x^2 + y^2 + z^2 = 14"
   ],
   "ans": 0,
   "sol": "\\(R^2 = IO^2 = 14\\)."
  },
  {
   "lv": "TH",
   "q": "Mặt cầu đường kính \\(AB\\) với \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\) có tâm và bán kính là",
   "opts": [
    "\\text{$I(2; 1; 1)$, $R = \\sqrt 3$}",
    "\\text{$I(2; 1; 1)$, $R = 2\\sqrt 3$}",
    "\\text{$I(4; 2; 2)$, $R = \\sqrt 3$}",
    "\\text{$I(1; 1; -1)$, $R = 3$}"
   ],
   "ans": 0,
   "sol": "\\(AB = 2\\sqrt 3\\)."
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây nằm trong mặt cầu \\(x^2 + y^2 + z^2 = 9\\)?",
   "opts": [
    "(1; 2; 1)",
    "(2; 2; 2)",
    "(3; 0; 1)",
    "(0; 3; 0)"
   ],
   "ans": 0,
   "sol": "\\(1 + 4 + 1 = 6 < 9\\)."
  },
  {
   "lv": "TH",
   "q": "Mặt cầu tâm \\(I(1; 1; 1)\\) tiếp xúc với mặt phẳng \\(x + 2y + 2z + 4 = 0\\) có bán kính bằng",
   "opts": [
    "3",
    "9",
    "1",
    "\\sqrt 3"
   ],
   "ans": 0,
   "sol": "\\(R = \\dfrac{|1 + 2 + 2 + 4|}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt phẳng \\(z = 2\\) cắt mặt cầu tâm \\(O\\), bán kính 3 theo đường tròn có bán kính",
   "opts": [
    "\\sqrt 5",
    "1",
    "\\sqrt{13}",
    "3"
   ],
   "ans": 0,
   "sol": "\\(r = \\sqrt{9 - 4}\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình \\(x^2 + y^2 + z^2 - 2x + 2my + 4 = 0\\) là phương trình mặt cầu khi",
   "opts": [
    "m^2 > 3",
    "m^2 < 3",
    "m > 3",
    "m \\ne 0"
   ],
   "ans": 0,
   "sol": "Cần \\(1 + m^2 - 4 > 0\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt cầu tâm \\(I(2; -1; 3)\\) tiếp xúc với mặt phẳng \\((Oxy)\\) có bán kính bằng",
   "opts": [
    "3",
    "2",
    "1",
    "\\sqrt{14}"
   ],
   "ans": 0,
   "sol": "Bằng \\(|z_I|\\)."
  },
  {
   "lv": "VDC",
   "q": "Mặt cầu \\((x - 1)^2 + y^2 + (z - 2)^2 = 25\\) cắt mặt phẳng \\(2x - y + 2z + 3 = 0\\) theo đường tròn có bán kính",
   "opts": [
    "4",
    "3",
    "5",
    "\\sqrt{34}"
   ],
   "ans": 0,
   "sol": "\\(d = \\dfrac{|2 + 4 + 3|}{3} = 3\\), \\(r = \\sqrt{25 - 9}\\)."
  },
  {
   "lv": "VDC",
   "q": "Một trạm phát sóng đặt tại \\(I(2; 3; 0)\\) (km) phủ sóng trong bán kính 5 km. Điểm nào sau đây nằm trong vùng phủ sóng?",
   "opts": [
    "(5; 6; 1)",
    "(7; 3; 1)",
    "(2; 3; 6)",
    "(6; 7; 1)"
   ],
   "ans": 0,
   "sol": "Khoảng cách đến \\(I\\) là \\(\\sqrt{9 + 9 + 1} = \\sqrt{19} < 5\\)."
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
   "q": "Cho mặt cầu \\((S): x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0\\).",
   "it": [
    [
     "\\((S)\\) có tâm \\(I(1; -2; 3)\\).",
     true
    ],
    [
     "\\((S)\\) có bán kính \\(R = 2\\).",
     false
    ],
    [
     "Gốc \\(O\\) nằm trong \\((S)\\).",
     true
    ],
    [
     "\\((S)\\) cắt mặt phẳng \\((Oxy)\\) theo một đường tròn.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\((S)\\) có bán kính \\(R = 4\\). c) Thay \\(O\\): \\(-2 < 0\\). d) Khoảng cách từ \\(I\\) đến \\((Oxy)\\) là \\(3 < 4\\), mặt phẳng cắt mặt cầu."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\) và \\((S)\\) là mặt cầu đường kính \\(AB\\).",
   "it": [
    [
     "\\((S)\\) có tâm \\((2; 1; 1)\\).",
     true
    ],
    [
     "\\((S)\\) có bán kính \\(\\sqrt 3\\).",
     true
    ],
    [
     "Phương trình \\((S)\\) là \\((x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 12\\).",
     false
    ],
    [
     "Gốc \\(O\\) thuộc \\((S)\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: Phương trình \\((S)\\) là \\((x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 3\\). d) \\(4 + 1 + 1 = 6 \\ne 3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho mặt cầu \\((S): (x - 1)^2 + y^2 + (z - 2)^2 = 25\\) và mặt phẳng \\((P): 2x - y + 2z + 3 = 0\\).",
   "it": [
    [
     "\\((S)\\) có tâm \\(I(-1; 0; -2)\\) và bán kính 5.",
     false
    ],
    [
     "Khoảng cách từ \\(I\\) đến \\((P)\\) bằng 5.",
     false
    ],
    [
     "\\((P)\\) cắt \\((S)\\) theo đường tròn bán kính 4.",
     true
    ],
    [
     "Hình tròn giới hạn bởi đường tròn giao tuyến có diện tích \\(16\\pi\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\((S)\\) có tâm \\(I(1; 0; 2)\\) và bán kính 5. b) Sai, đúng là: Khoảng cách từ \\(I\\) đến \\((P)\\) bằng 3. d) \\(\\pi \\cdot 4^2 = 16\\pi\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một trạm phát sóng đặt tại \\(I(2; 3; 0)\\) (km) phủ sóng trong bán kính 5 km.",
   "it": [
    [
     "Biên vùng phủ sóng là mặt cầu \\((x - 2)^2 + (y - 3)^2 + z^2 = 25\\).",
     true
    ],
    [
     "Điểm \\((5; 7; 0)\\) nằm trên biên vùng phủ sóng.",
     true
    ],
    [
     "Điểm \\((5; 6; 1)\\) nằm trong vùng phủ sóng.",
     true
    ],
    [
     "Một máy bay ở độ cao 6 km ngay phía trên trạm vẫn nhận được sóng.",
     false
    ]
   ],
   "sol": "d) Khoảng cách 6 km lớn hơn 5 km."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính bán kính mặt cầu \\(x^2 + y^2 + z^2 - 2x - 4y - 4z = 0\\).",
   "ans": 3.0,
   "sol": "\\(\\sqrt{1 + 4 + 4}\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt cầu tâm \\(I(1; 2; 3)\\) đi qua \\(O\\) có bán kính \\(R\\). Tính \\(R^2\\).",
   "ans": 14.0,
   "sol": "\\(1 + 4 + 9\\)."
  },
  {
   "lv": "VD",
   "q": "Tính bán kính mặt cầu tâm \\(I(1; 1; 1)\\) tiếp xúc với mặt phẳng \\(x + 2y + 2z + 13 = 0\\).",
   "ans": 6.0,
   "sol": "\\(\\dfrac{|1 + 2 + 2 + 13|}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt cầu \\(x^2 + (y + 1)^2 + (z - 3)^2 = 13\\) cắt mặt phẳng \\(x + 2y + 2z - 1 = 0\\) theo đường tròn bán kính \\(r\\). Tìm \\(r\\) (làm tròn đến hàng phần trăm).",
   "ans": 3.46,
   "sol": "\\(d = \\dfrac{|0 - 2 + 6 - 1|}{3} = 1\\), \\(r = \\sqrt{13 - 1} = \\sqrt{12}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính bán kính mặt cầu đường kính \\(AB\\) với \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.73,
   "sol": "\\(\\sqrt 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để \\(x^2 + y^2 + z^2 - 2x + 2my + 4 = 0\\) là phương trình mặt cầu?",
   "ans": 18.0,
   "sol": "\\(m^2 > 3 \\Leftrightarrow |m| \\ge 2\\) với \\(m\\) nguyên."
  }
 ]
};
export default E;
