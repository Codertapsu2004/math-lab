import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-18",
 "lid": "10-18",
 "g": 10,
 "t": "Đề luyện sau Bài 18: Phương trình quy về phương trình bậc hai",
 "sub": "Phương trình dạng √(ax²+bx+c) = √(dx²+ex+f) và √(ax²+bx+c) = dx + e",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nghiệm của phương trình \\(\\sqrt{2x - 3} = 3\\) là",
   "opts": [
    "6",
    "3",
    "\\dfrac32",
    "-6"
   ],
   "ans": 0,
   "sol": "\\(2x - 3 = 9\\)."
  },
  {
   "lv": "NB",
   "q": "Tập nghiệm của phương trình \\(\\sqrt{x^2 - 3x + 4} = \\sqrt{2x}\\) là",
   "opts": [
    "\\{1;\\,4\\}",
    "\\{1\\}",
    "\\{4\\}",
    "\\varnothing"
   ],
   "ans": 0,
   "sol": "\\(x^2 - 5x + 4 = 0\\): \\(x = 1\\) hoặc \\(x = 4\\); cả hai đều thỏa \\(2x \\ge 0\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình \\(\\sqrt{x + 2} = x\\) có nghiệm là",
   "opts": [
    "2",
    "-1",
    "2 \\text{ và } -1",
    "1"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x \\ge 0\\). \\(x + 2 = x^2\\): \\(x = 2\\) hoặc \\(x = -1\\) (loại)."
  },
  {
   "lv": "TH",
   "q": "Khi giải phương trình \\(\\sqrt{x^2 + 1} = x - 1\\), bước làm nào đúng?",
   "opts": [
    "\\text{Điều kiện $x \\ge 1$, bình phương được $x^2 + 1 = x^2 - 2x + 1$}",
    "\\text{Bình phương hai vế, không cần điều kiện}",
    "\\text{Điều kiện $x^2 + 1 \\ge 0$ là đủ}",
    "\\text{Điều kiện $x \\le 1$}"
   ],
   "ans": 0,
   "sol": "Vế phải phải không âm. Giải ra \\(x = 0\\), không thỏa \\(x \\ge 1\\), nên phương trình vô nghiệm."
  },
  {
   "lv": "TH",
   "q": "Số nghiệm của phương trình \\(\\sqrt{x^2 - 4x + 5} = \\sqrt{x + 1}\\) là",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(x^2 - 5x + 4 = 0\\): \\(x = 1, 4\\), đều thỏa \\(x + 1 \\ge 0\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình \\(\\sqrt{2x^2 - 3x - 1} = x - 1\\) có tập nghiệm là",
   "opts": [
    "\\{2\\}",
    "\\{-1;\\,2\\}",
    "\\{-1\\}",
    "\\varnothing"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x \\ge 1\\). \\(2x^2 - 3x - 1 = x^2 - 2x + 1 \\Leftrightarrow x^2 - x - 2 = 0\\): \\(x = 2\\) hoặc \\(x = -1\\) (loại)."
  },
  {
   "lv": "TH",
   "q": "Tổng các nghiệm của phương trình \\(\\sqrt{x^2 + 2x + 4} = \\sqrt{2 - x}\\) là",
   "opts": [
    "-3",
    "3",
    "-2",
    "1"
   ],
   "ans": 0,
   "sol": "\\(x^2 + 3x + 2 = 0\\): \\(x = -1, -2\\), đều thỏa \\(2 - x \\ge 0\\). Tổng \\(-3\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình \\(\\sqrt{3x + 1} = x + 1\\) có bao nhiêu nghiệm?",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x \\ge -1\\). \\(3x + 1 = x^2 + 2x + 1 \\Leftrightarrow x^2 - x = 0\\): \\(x = 0, 1\\)."
  },
  {
   "lv": "VD",
   "q": "Một chiếc thang dài 5 m dựa vào tường, chân thang cách tường \\(x\\) m, đỉnh thang cao hơn chân thang \\(x + 1\\) m. Giá trị \\(x\\) là",
   "opts": [
    "3",
    "4",
    "2",
    "2{,}5"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{25 - x^2} = x + 1\\): \\(25 - x^2 = x^2 + 2x + 1 \\Leftrightarrow x^2 + x - 12 = 0\\), \\(x = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để phương trình \\(\\sqrt{x^2 - 2x + m} = x - 1\\) có nghiệm.",
   "opts": [
    "m = 1",
    "m \\le 1",
    "m \\ge 1",
    "m < 1"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x \\ge 1\\). Bình phương: \\(x^2 - 2x + m = x^2 - 2x + 1 \\Leftrightarrow m = 1\\). Khi \\(m = 1\\) mọi \\(x \\ge 1\\) đều là nghiệm; khi \\(m \\ne 1\\) phương trình vô nghiệm."
  },
  {
   "lv": "VDC",
   "q": "Tập hợp các giá trị của \\(m\\) để phương trình \\(\\sqrt{x^2 + mx + 2} = 2x + 1\\) có hai nghiệm phân biệt là",
   "opts": [
    "\\left[\\tfrac92;\\,+\\infty\\right)",
    "\\left(\\tfrac92;\\,+\\infty\\right)",
    "(4;\\,+\\infty)",
    "\\mathbb R"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x \\ge -\\tfrac12\\). Bình phương: \\(f(x) = 3x^2 + (4 - m)x - 1 = 0\\). Vì \\(ac < 0\\) nên luôn có hai nghiệm trái dấu \\(x_1 < 0 < x_2\\). Cần \\(x_1 \\ge -\\tfrac12\\), tức \\(f\\left(-\\tfrac12\\right) = \\tfrac{m}{2} - \\tfrac94 \\ge 0 \\Leftrightarrow m \\ge \\tfrac92\\)."
  },
  {
   "lv": "VDC",
   "q": "Phương trình \\(\\sqrt{x^2 - 2x + 3} = \\sqrt{2x^2 + mx + 3}\\) có hai nghiệm phân biệt khi và chỉ khi",
   "opts": [
    "m \\ne -2",
    "m > -2",
    "m < -2",
    "m = -2"
   ],
   "ans": 0,
   "sol": "Bình phương: \\(x^2 + (m + 2)x = 0\\): \\(x = 0\\) hoặc \\(x = -(m + 2)\\). Biểu thức \\(x^2 - 2x + 3 > 0\\) với mọi \\(x\\), nên chỉ cần hai nghiệm khác nhau: \\(m \\ne -2\\)."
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
   "q": "Cho phương trình \\(\\sqrt{x^2 - 5x + 7} = \\sqrt{2x - 3}\\).",
   "it": [
    [
     "Điều kiện chung là \\(x \\ge \\tfrac23\\).",
     false
    ],
    [
     "Bình phương hai vế được \\(x^2 - 7x + 10 = 0\\).",
     true
    ],
    [
     "Phương trình có hai nghiệm \\(x = 2\\) và \\(x = 5\\).",
     true
    ],
    [
     "Tích các nghiệm bằng 7.",
     false
    ]
   ],
   "sol": "a) Sai: \\(x^2 - 5x + 7 > 0\\) luôn đúng, chỉ cần \\(2x - 3 \\ge 0\\). d) Tích bằng 10."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho phương trình \\(\\sqrt{x + 4} = x - 2\\).",
   "it": [
    [
     "Điều kiện để phương trình có nghĩa và vế phải không âm là \\(x \\ge 2\\).",
     true
    ],
    [
     "Bình phương được \\(x^2 - 3x = 0\\).",
     false
    ],
    [
     "Phương trình có hai nghiệm \\(x = 0\\) và \\(x = 5\\).",
     false
    ],
    [
     "Nghiệm của phương trình là một số nguyên tố.",
     true
    ]
   ],
   "sol": "b) Sai: \\(x + 4 = x^2 - 4x + 4\\). c) \\(x = 0\\) không thỏa \\(x \\ge 2\\). d) \\(x = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hai địa điểm \\(A, B\\) cách nhau 6 km trên một bờ biển thẳng. Một hòn đảo \\(C\\) cách bờ 3 km, hình chiếu của \\(C\\) lên bờ là \\(A\\). Một người đi xe từ \\(B\\) dọc bờ đến điểm \\(M\\) (giữa \\(A\\) và \\(B\\), \\(AM = x\\) km), rồi đi thuyền thẳng từ \\(M\\) ra \\(C\\).",
   "it": [
    [
     "Quãng đường đi thuyền là \\(\\sqrt{x^2 + 3}\\) km.",
     false
    ],
    [
     "Quãng đường đi xe là \\(6 - x\\) km.",
     true
    ],
    [
     "Nếu quãng đường đi thuyền bằng quãng đường đi xe thì \\(x = 3\\).",
     false
    ],
    [
     "Khi \\(x = 4\\) thì quãng đường đi thuyền là 5 km.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Quãng đường đi thuyền là \\(\\sqrt{x^2 + 9}\\) km. c) Sai: \\(\\sqrt{x^2 + 9} = 6 - x \\Leftrightarrow x^2 + 9 = 36 - 12x + x^2 \\Leftrightarrow x = 2{,}25\\). d) \\(\\sqrt{16 + 9} = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho phương trình \\(\\sqrt{x^2 - 2x + m} = x + 1\\) (\\(m\\) là tham số).",
   "it": [
    [
     "Khi \\(m = 1\\), phương trình có nghiệm \\(x = 0\\).",
     true
    ],
    [
     "Phương trình tương đương với \\(x \\ge -1\\) và \\(4x = m + 1\\).",
     false
    ],
    [
     "Phương trình có nghiệm khi và chỉ khi \\(m \\ge 1\\).",
     false
    ],
    [
     "Khi \\(m = 9\\), nghiệm của phương trình là \\(x = 3\\).",
     false
    ]
   ],
   "sol": "b) Sai: Bình phương: \\(x^2 - 2x + m = x^2 + 2x + 1\\). c) Sai: \\(x = \\tfrac{m - 1}{4} \\ge -1\\). d) \\(x = 2\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Giải phương trình \\(\\sqrt{x^2 + 9} = \\sqrt{6x}\\).",
   "ans": 3.0,
   "sol": "\\(x^2 - 6x + 9 = 0\\), \\(x = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng các nghiệm của phương trình \\(\\sqrt{2x^2 + x - 3} = \\sqrt{x^2 + 2x + 3}\\) là bao nhiêu?",
   "ans": 1.0,
   "sol": "\\(x^2 - x - 6 = 0\\): \\(x = 3\\) hoặc \\(x = -2\\); cả hai cho \\(x^2 + 2x + 3 > 0\\) nên đều là nghiệm. Tổng 1."
  },
  {
   "lv": "VD",
   "q": "Giải phương trình \\(\\sqrt{2x + 7} = x + 2\\).",
   "ans": 1.0,
   "sol": "Điều kiện \\(x \\ge -2\\). \\(x^2 + 2x - 3 = 0\\): \\(x = 1\\) hoặc \\(x = -3\\) (loại)."
  },
  {
   "lv": "VD",
   "q": "Một tam giác vuông có cạnh huyền dài hơn một cạnh góc vuông 2 cm và cạnh góc vuông còn lại dài 6 cm. Tính độ dài cạnh huyền (cm).",
   "ans": 10.0,
   "sol": "Gọi cạnh góc vuông là \\(x\\): \\(\\sqrt{x^2 + 36} = x + 2\\), \\(4x + 4 = 36\\), \\(x = 8\\). Cạnh huyền 10 cm."
  },
  {
   "lv": "VD",
   "q": "Nghiệm của phương trình \\(\\sqrt{x^2 + 3x + 1} = 2x - 1\\) là bao nhiêu (làm tròn đến hàng phần trăm)?",
   "ans": 2.33,
   "sol": "Điều kiện \\(x \\ge \\tfrac12\\). \\(3x^2 - 7x = 0\\): \\(x = 0\\) (loại) hoặc \\(x = \\tfrac73 \\approx 2{,}33\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10;\\,10]\\) để phương trình \\(\\sqrt{x^2 - 2x + 4} = x + m\\) có nghiệm?",
   "ans": 11,
   "sol": "Bình phương với điều kiện \\(x \\ge -m\\): \\((2m + 2)x = 4 - m^2\\). \\(m = -1\\): vô nghiệm. \\(m \\ne -1\\): \\(x = \\tfrac{4 - m^2}{2m + 2}\\), cần \\(x + m = \\tfrac{m^2 + 2m + 4}{2(m + 1)} \\ge 0\\); tử luôn dương nên cần \\(m > -1\\). Các số nguyên \\(m = 0; 1; \\ldots; 10\\): có 11 số."
  }
 ]
};
export default E;
