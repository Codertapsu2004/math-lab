import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-1",
 "lid": "12-1",
 "g": 12,
 "t": "Đề luyện sau Bài 1: Tính đơn điệu và cực trị của hàm số",
 "sub": "Xét tính đồng biến, nghịch biến; điểm cực trị và giá trị cực trị",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho hàm số \\(y = f(x)\\) có đạo hàm trên khoảng \\(K\\). Nếu \\(f^{\\prime}(x) > 0\\) với mọi \\(x \\in K\\) thì",
   "opts": [
    "\\text{Hàm số đồng biến trên $K$}",
    "\\text{Hàm số nghịch biến trên $K$}",
    "\\text{Hàm số không đổi trên $K$}",
    "\\text{Hàm số có cực trị trên $K$}"
   ],
   "ans": 0,
   "sol": "Định lí về tính đơn điệu."
  },
  {
   "lv": "NB",
   "q": "Hàm số \\(y = x^3 - 3x\\) đạt cực đại tại",
   "opts": [
    "x = -1",
    "x = 1",
    "x = 0",
    "x = 2"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 3x^2 - 3\\) đổi dấu từ dương sang âm tại \\(x = -1\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = x^3 - 3x^2 + 1\\) nghịch biến trên khoảng",
   "opts": [
    "(0; 2)",
    "(-\\infty; 0)",
    "(2; +\\infty)",
    "(-1; 1)"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 3x(x - 2) < 0\\) trên \\((0; 2)\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = x^4 - 2x^2\\) có bao nhiêu điểm cực trị?",
   "opts": [
    "3",
    "1",
    "2",
    "0"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 4x(x^2 - 1)\\) đổi dấu tại ba điểm."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = \\dfrac{2x - 1}{x + 1}\\)",
   "opts": [
    "\\text{Đồng biến trên mỗi khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$}",
    "\\text{Nghịch biến trên mỗi khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$}",
    "\\text{Đồng biến trên $\\mathbb R$}",
    "\\text{Có một điểm cực trị}"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = \\dfrac{3}{(x + 1)^2} > 0\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị cực tiểu của hàm số \\(y = x^3 - 3x + 2\\) là",
   "opts": [
    "0",
    "4",
    "1",
    "2"
   ],
   "ans": 0,
   "sol": "Cực tiểu tại \\(x = 1\\): \\(1 - 3 + 2\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = f(x)\\) có đạo hàm \\(f^{\\prime}(x) = (x - 1)(x + 2)^2\\). Số điểm cực trị của hàm số là",
   "opts": [
    "1",
    "2",
    "3",
    "0"
   ],
   "ans": 0,
   "sol": "\\(f^{\\prime}\\) chỉ đổi dấu tại \\(x = 1\\); tại \\(x = -2\\) không đổi dấu."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = -x^3 + 3x^2 + 9x + 1\\) đồng biến trên khoảng",
   "opts": [
    "(-1; 3)",
    "(-\\infty; -1)",
    "(3; +\\infty)",
    "(-3; 1)"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = -3x^2 + 6x + 9 = -3(x + 1)(x - 3) > 0\\) trên \\((-1; 3)\\)."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = x^3 - 3mx + 1\\) có hai điểm cực trị khi và chỉ khi",
   "opts": [
    "m > 0",
    "m < 0",
    "m \\ge 0",
    "m \\ne 0"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 3x^2 - 3m\\) có hai nghiệm phân biệt khi \\(m > 0\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để hàm số \\(y = x^3 - 3x^2 + mx\\) đồng biến trên \\(\\mathbb R\\)?",
   "opts": [
    "8",
    "7",
    "10",
    "9"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 3x^2 - 6x + m \\ge 0\\) với mọi \\(x\\) khi \\(\\Delta^{\\prime} = 9 - 3m \\le 0\\), tức \\(m \\ge 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm \\(m\\) để tổng giá trị cực đại và giá trị cực tiểu của hàm số \\(y = x^3 - 3x^2 + m\\) bằng 0.",
   "opts": [
    "m = 2",
    "m = 4",
    "m = -2",
    "m = 0"
   ],
   "ans": 0,
   "sol": "Cực đại \\(y(0) = m\\), cực tiểu \\(y(2) = m - 4\\). \\(2m - 4 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Hàm số \\(y = xe^{-x}\\) đạt cực đại tại",
   "opts": [
    "x = 1",
    "x = 0",
    "x = -1",
    "x = e"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = (1 - x)e^{-x}\\) đổi dấu từ dương sang âm tại \\(x = 1\\)."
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
   "q": "Cho hàm số \\(y = x^3 - 3x^2 + 2\\).",
   "it": [
    [
     "\\(y^{\\prime} = 3x^2 - 6x\\).",
     true
    ],
    [
     "Hàm số đồng biến trên \\((0; 2)\\).",
     false
    ],
    [
     "Hàm số đạt cực đại tại \\(x = 0\\), giá trị cực đại bằng 2.",
     true
    ],
    [
     "Giá trị cực tiểu của hàm số bằng \\(-1\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Hàm số đồng biến trên \\((2; +\\infty)\\). d) \\(y(2) = 8 - 12 + 2 = -2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = x^4 - 2x^2 + 3\\).",
   "it": [
    [
     "Hàm số có 1 điểm cực trị.",
     false
    ],
    [
     "Hàm số đạt cực tiểu tại \\(x = \\pm 1\\).",
     true
    ],
    [
     "Giá trị cực đại của hàm số bằng 3.",
     true
    ],
    [
     "Hàm số nghịch biến trên \\((0; 1)\\).",
     true
    ]
   ],
   "sol": "\\(y^{\\prime} = 4x(x^2 - 1)\\). a) Sai, đúng là: Hàm số có 3 điểm cực trị. d) Trên \\((0; 1)\\): \\(x > 0\\), \\(x^2 - 1 < 0\\) nên \\(y^{\\prime} < 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\dfrac{x + 1}{x - 2}\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R \\setminus \\{2\\}\\).",
     true
    ],
    [
     "\\(y^{\\prime} = \\dfrac{-3}{(x - 2)^2}\\).",
     true
    ],
    [
     "Hàm số đồng biến trên mỗi khoảng xác định.",
     false
    ],
    [
     "Hàm số không có điểm cực trị.",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Hàm số nghịch biến trên mỗi khoảng xác định. d) \\(y^{\\prime}\\) không đổi dấu, hàm số không có cực trị."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Lợi nhuận (triệu đồng) của một xưởng khi sản xuất \\(x\\) trăm sản phẩm là \\(P(x) = -x^3 + 6x^2 + 15x\\) với \\(0 \\le x \\le 8\\).",
   "it": [
    [
     "\\(P^{\\prime}(x) = -3x^2 + 6x + 15\\).",
     false
    ],
    [
     "\\(P\\) đồng biến trên \\((0; 5)\\).",
     true
    ],
    [
     "\\(P\\) đạt cực đại tại \\(x = -1\\).",
     false
    ],
    [
     "Giá trị cực đại của \\(P\\) là 120 triệu đồng.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(P^{\\prime}(x) = -3x^2 + 12x + 15\\). b) \\(P^{\\prime} = -3(x + 1)(x - 5)\\). c) Sai, đúng là: \\(P\\) đạt cực đại tại \\(x = 5\\). d) \\(P(5) = -125 + 150 + 75 = 100\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm giá trị cực đại của hàm số \\(y = x^3 - 3x\\).",
   "ans": 2.0,
   "sol": "Tại \\(x = -1\\): \\(-1 + 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị cực tiểu của hàm số \\(y = x^4 - 8x^2 + 1\\).",
   "ans": -15.0,
   "sol": "Cực tiểu tại \\(x = \\pm 2\\)."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = x^3 - 6x^2 + 9x\\) nghịch biến trên khoảng \\((a; b)\\). Tính \\(a + b\\).",
   "ans": 4.0,
   "sol": "\\(y^{\\prime} = 3(x - 1)(x - 3)\\), nghịch biến trên \\((1; 3)\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m\\) để hàm số \\(y = -x^3 + mx^2 - 3x + 2\\) nghịch biến trên \\(\\mathbb R\\)?",
   "ans": 7.0,
   "sol": "\\(y^{\\prime} = -3x^2 + 2mx - 3 \\le 0\\) với mọi \\(x\\) khi \\(m^2 - 9 \\le 0\\), tức \\(-3 \\le m \\le 3\\): 7 số nguyên."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để tổng giá trị cực đại và giá trị cực tiểu của hàm số \\(y = x^3 - 3x + m\\) bằng 6.",
   "ans": 3.0,
   "sol": "\\(y_{\\text{CĐ}} = y(-1) = m + 2\\), \\(y_{\\text{CT}} = y(1) = m - 2\\); \\(2m = 6\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm \\(m\\) để hàm số \\(y = x^3 - 3x^2 - 9x + m\\) có giá trị cực tiểu bằng \\(-20\\).",
   "ans": 7.0,
   "sol": "\\(y^{\\prime} = 3(x + 1)(x - 3)\\), cực tiểu tại \\(x = 3\\): \\(27 - 27 - 27 + m = -20\\)."
  }
 ]
};
export default E;
