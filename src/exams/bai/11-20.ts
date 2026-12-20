import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-20",
 "lid": "11-20",
 "g": 11,
 "t": "Đề luyện sau Bài 20: Hàm số mũ và hàm số lôgarit",
 "sub": "Tập xác định, sự biến thiên và đồ thị của hàm số mũ, hàm số lôgarit",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Tập xác định của hàm số \\(y = \\log_2 x\\) là",
   "opts": [
    "(0; +\\infty)",
    "\\mathbb R",
    "[0; +\\infty)",
    "\\mathbb R \\setminus \\{0\\}"
   ],
   "ans": 0,
   "sol": "Cần \\(x > 0\\)."
  },
  {
   "lv": "NB",
   "q": "Hàm số \\(y = 2^x\\)",
   "opts": [
    "\\text{Đồng biến trên $\\mathbb R$}",
    "\\text{Nghịch biến trên $\\mathbb R$}",
    "\\text{Đồng biến trên $(0; +\\infty)$, nghịch biến trên $(-\\infty; 0)$}",
    "\\text{Không đổi}"
   ],
   "ans": 0,
   "sol": "Cơ số \\(2 > 1\\)."
  },
  {
   "lv": "TH",
   "q": "Tập xác định của hàm số \\(y = \\log(x - 3)\\) là",
   "opts": [
    "(3; +\\infty)",
    "[3; +\\infty)",
    "\\mathbb R",
    "(-\\infty; 3)"
   ],
   "ans": 0,
   "sol": "Cần \\(x - 3 > 0\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số nào sau đây nghịch biến trên \\(\\mathbb R\\)?",
   "opts": [
    "y = \\left(\\dfrac{1}{3}\\right)^x",
    "y = 3^x",
    "y = e^x",
    "y = (\\sqrt 2)^x"
   ],
   "ans": 0,
   "sol": "Cơ số \\(0 < \\dfrac{1}{3} < 1\\)."
  },
  {
   "lv": "TH",
   "q": "Với \\(0 < a \\ne 1\\), đồ thị hàm số \\(y = a^x\\) luôn đi qua điểm",
   "opts": [
    "(0; 1)",
    "(1; 0)",
    "(0; 0)",
    "(1; 1)"
   ],
   "ans": 0,
   "sol": "\\(a^0 = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Tập xác định của hàm số \\(y = \\ln(4 - x^2)\\) là",
   "opts": [
    "(-2; 2)",
    "[-2; 2]",
    "(-\\infty; -2) \\cup (2; +\\infty)",
    "\\mathbb R"
   ],
   "ans": 0,
   "sol": "Cần \\(4 - x^2 > 0\\)."
  },
  {
   "lv": "TH",
   "q": "Tập giá trị của hàm số \\(y = 2^x\\) là",
   "opts": [
    "(0; +\\infty)",
    "\\mathbb R",
    "[0; +\\infty)",
    "[1; +\\infty)"
   ],
   "ans": 0,
   "sol": "\\(2^x > 0\\) với mọi \\(x\\) và nhận mọi giá trị dương."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = \\log_{0{,}5}x\\)",
   "opts": [
    "\\text{Nghịch biến trên $(0; +\\infty)$}",
    "\\text{Đồng biến trên $(0; +\\infty)$}",
    "\\text{Đồng biến trên $\\mathbb R$}",
    "\\text{Nghịch biến trên $\\mathbb R$}"
   ],
   "ans": 0,
   "sol": "Cơ số \\(0 < 0{,}5 < 1\\), tập xác định \\((0; +\\infty)\\)."
  },
  {
   "lv": "VD",
   "q": "Tập xác định của hàm số \\(y = \\log_2(x^2 - 5x + 6)\\) là",
   "opts": [
    "(-\\infty; 2) \\cup (3; +\\infty)",
    "(2; 3)",
    "[2; 3]",
    "\\mathbb R \\setminus \\{2; 3\\}"
   ],
   "ans": 0,
   "sol": "Cần \\(x^2 - 5x + 6 > 0\\)."
  },
  {
   "lv": "VD",
   "q": "Khẳng định nào sau đây đúng?",
   "opts": [
    "\\log_3 5 > \\log_3 4",
    "\\log_3 5 < \\log_3 4",
    "\\log_{0{,}3} 5 > \\log_{0{,}3} 4",
    "\\log_3 5 < 1"
   ],
   "ans": 0,
   "sol": "Hàm \\(\\log_3\\) đồng biến; \\(\\log_{0{,}3}\\) nghịch biến; \\(\\log_3 5 > \\log_3 3 = 1\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để hàm số \\(y = \\ln(x^2 - 2x + m)\\) có tập xác định là \\(\\mathbb R\\)?",
   "opts": [
    "9",
    "10",
    "8",
    "11"
   ],
   "ans": 0,
   "sol": "Cần \\(x^2 - 2x + m > 0\\) với mọi \\(x\\): \\(\\Delta' = 1 - m < 0\\), tức \\(m > 1\\). Các số nguyên từ 2 đến 10."
  },
  {
   "lv": "VDC",
   "q": "Dân số một quốc gia được ước tính theo công thức \\(S = A \\cdot e^{rt}\\), với \\(A = 80\\) triệu người là dân số hiện nay và \\(r = 1{,}2\\%\\) mỗi năm. Sau 10 năm, dân số khoảng",
   "opts": [
    "\\text{90,2 triệu người}",
    "\\text{89,6 triệu người}",
    "\\text{96,0 triệu người}",
    "\\text{81,0 triệu người}"
   ],
   "ans": 0,
   "sol": "\\(80e^{0{,}12} \\approx 90{,}2\\)."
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
   "q": "Cho hàm số \\(y = \\log_3 x\\).",
   "it": [
    [
     "Tập xác định là \\((0; +\\infty)\\).",
     true
    ],
    [
     "Hàm số nghịch biến trên tập xác định.",
     false
    ],
    [
     "Đồ thị đi qua điểm \\((3; 1)\\).",
     true
    ],
    [
     "Tập giá trị là \\(\\mathbb R\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Hàm số đồng biến trên tập xác định. d) Tập giá trị của hàm lôgarit là \\(\\mathbb R\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = (0{,}5)^x\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R\\).",
     true
    ],
    [
     "Hàm số nghịch biến trên \\(\\mathbb R\\).",
     true
    ],
    [
     "\\(y < 1\\) với mọi \\(x\\).",
     false
    ],
    [
     "Đồ thị đi qua điểm \\((1; 2)\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(y > 0\\) với mọi \\(x\\). d) \\(y(1) = 0{,}5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét tập xác định của các hàm số sau.",
   "it": [
    [
     "\\(y = \\log(x + 1)\\) có tập xác định \\([-1; +\\infty)\\).",
     false
    ],
    [
     "\\(y = \\ln(x^2)\\) có tập xác định \\((0; +\\infty)\\).",
     false
    ],
    [
     "\\(y = \\log_2(x^2 + 1)\\) có tập xác định \\(\\mathbb R\\).",
     true
    ],
    [
     "\\(y = \\log(2 - x)\\) có tập xác định \\((-\\infty; 2)\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(y = \\log(x + 1)\\) có tập xác định \\((-1; +\\infty)\\). b) Sai, đúng là: \\(y = \\ln(x^2)\\) có tập xác định \\(\\mathbb R \\setminus \\{0\\}\\). d) Cần \\(2 - x > 0\\), tức \\(x < 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Khối lượng carbon-14 còn lại sau \\(t\\) năm là \\(m(t) = m_0\\left(\\dfrac{1}{2}\\right)^{\\frac{t}{5730}}\\).",
   "it": [
    [
     "Sau 5730 năm, khối lượng còn lại bằng một nửa ban đầu.",
     true
    ],
    [
     "Sau 11 460 năm, khối lượng còn lại bằng một phần tư ban đầu.",
     true
    ],
    [
     "\\(m(t)\\) là hàm số nghịch biến.",
     true
    ],
    [
     "Sau 1000 năm, còn lại hơn 90% khối lượng ban đầu.",
     false
    ]
   ],
   "sol": "d) \\(\\left(\\dfrac{1}{2}\\right)^{\\frac{1000}{5730}} \\approx 0{,}886\\), tức khoảng 88,6%."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính giá trị của hàm số \\(y = \\log_2 x\\) tại \\(x = 32\\).",
   "ans": 5.0,
   "sol": "\\(2^5 = 32\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên thuộc tập xác định của hàm số \\(y = \\log(9 - x^2)\\)?",
   "ans": 5.0,
   "sol": "\\(-3 < x < 3\\): các số \\(-2, -1, 0, 1, 2\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = a^x\\) (\\(0 < a \\ne 1\\)) đi qua điểm \\((2; 9)\\). Tìm \\(a\\).",
   "ans": 3.0,
   "sol": "\\(a^2 = 9\\), \\(a > 0\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = \\log_a x\\) (\\(0 < a \\ne 1\\)) đi qua điểm \\((8; 3)\\). Tìm \\(a\\).",
   "ans": 2.0,
   "sol": "\\(a^3 = 8\\)."
  },
  {
   "lv": "VD",
   "q": "Dân số một tỉnh hiện nay là 80 nghìn người và tăng theo công thức \\(S = 80e^{0{,}012t}\\) (nghìn người, \\(t\\) năm). Sau 10 năm dân số là bao nhiêu nghìn người (làm tròn đến hàng phần mười)?",
   "ans": 90.2,
   "sol": "\\(80e^{0{,}12} \\approx 90{,}2\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để hàm số \\(y = \\log(x^2 - 2mx + 4)\\) có tập xác định là \\(\\mathbb R\\)?",
   "ans": 3.0,
   "sol": "Cần \\(\\Delta' = m^2 - 4 < 0\\), tức \\(-2 < m < 2\\)."
  }
 ]
};
export default E;
