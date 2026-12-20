import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-4",
 "lid": "12-4",
 "g": 12,
 "t": "Đề luyện sau Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
 "sub": "Đồ thị hàm bậc ba, bậc bốn trùng phương, phân thức; đọc đồ thị và biện luận số nghiệm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Tâm đối xứng của đồ thị hàm số \\(y = x^3 - 3x^2 + 2\\) là",
   "opts": [
    "(1; 0)",
    "(0; 2)",
    "(2; -2)",
    "(1; 2)"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime\\prime} = 6x - 6 = 0\\) tại \\(x = 1\\), \\(y(1) = 0\\)."
  },
  {
   "lv": "NB",
   "q": "Đồ thị hàm số \\(y = \\dfrac{ax + b}{cx + d}\\) (\\(c \\ne 0\\), \\(ad - bc \\ne 0\\)) nhận điểm nào làm tâm đối xứng?",
   "opts": [
    "\\text{Giao điểm của hai đường tiệm cận}",
    "\\text{Gốc tọa độ}",
    "\\text{Giao điểm của đồ thị với trục tung}",
    "\\text{Giao điểm của đồ thị với trục hoành}"
   ],
   "ans": 0,
   "sol": "Tính chất của đồ thị hàm phân thức bậc nhất trên bậc nhất."
  },
  {
   "lv": "TH",
   "q": "Đồ thị trong hình là của hàm số nào?",
   "opts": [
    "y = x^3 - 3x + 1",
    "y = -x^3 + 3x + 1",
    "y = x^3 - 3x - 1",
    "y = x^3 + 3x + 1"
   ],
   "ans": 0,
   "sol": "Đồ thị đi qua \\((0; 1)\\), cực đại tại \\((-1; 3)\\), cực tiểu tại \\((1; -1)\\), hệ số \\(a > 0\\).",
   "fig": "b12-bac3"
  },
  {
   "lv": "TH",
   "q": "Dựa vào đồ thị trong hình, số nghiệm của phương trình \\(x^3 - 3x + 1 = 0\\) là",
   "opts": [
    "3",
    "2",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "Đồ thị cắt trục hoành tại ba điểm.",
   "fig": "b12-bac3"
  },
  {
   "lv": "TH",
   "q": "Dựa vào đồ thị trong hình, số nghiệm của phương trình \\(x^3 - 3x + 1 = 3\\) là",
   "opts": [
    "2",
    "3",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "Đường thẳng \\(y = 3\\) tiếp xúc tại điểm cực đại và cắt đồ thị thêm một điểm.",
   "fig": "b12-bac3"
  },
  {
   "lv": "TH",
   "q": "Dựa vào đồ thị trong hình, phương trình \\(x^3 - 3x + 1 = m\\) có ba nghiệm phân biệt khi",
   "opts": [
    "-1 < m < 3",
    "-1 \\le m \\le 3",
    "m > 3",
    "m < -1"
   ],
   "ans": 0,
   "sol": "Đường thẳng \\(y = m\\) nằm giữa giá trị cực tiểu và cực đại.",
   "fig": "b12-bac3"
  },
  {
   "lv": "TH",
   "q": "Đồ thị hàm số \\(y = x^4 - 2x^2\\) nhận đường thẳng nào làm trục đối xứng?",
   "opts": [
    "\\text{Trục tung}",
    "\\text{Trục hoành}",
    "y = x",
    "x = 1"
   ],
   "ans": 0,
   "sol": "Hàm số chẵn."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = \\dfrac{2x + 1}{x - 1}\\) cắt trục hoành tại điểm",
   "opts": [
    "\\left(-\\dfrac{1}{2}; 0\\right)",
    "(1; 0)",
    "(0; -1)",
    "(2; 0)"
   ],
   "ans": 0,
   "sol": "\\(2x + 1 = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Số giao điểm của đồ thị hàm số \\(y = x^3 - 3x\\) với đường thẳng \\(y = x\\) là",
   "opts": [
    "3",
    "2",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "\\(x^3 - 4x = 0\\) có ba nghiệm \\(0, \\pm 2\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m\\) để phương trình \\(x^4 - 2x^2 = m\\) có bốn nghiệm phân biệt?",
   "opts": [
    "0",
    "1",
    "2",
    "3"
   ],
   "ans": 0,
   "sol": "Cần \\(-1 < m < 0\\), không có số nguyên nào."
  },
  {
   "lv": "VDC",
   "q": "Phương trình tiếp tuyến của đồ thị \\(y = x^3 - 3x^2 + 2\\) tại tâm đối xứng là",
   "opts": [
    "y = -3x + 3",
    "y = 3x - 3",
    "y = -3x",
    "y = 0"
   ],
   "ans": 0,
   "sol": "Tại \\(I(1; 0)\\), \\(y^{\\prime}(1) = -3\\)."
  },
  {
   "lv": "VDC",
   "q": "Đường thẳng \\(y = x + m\\) và đồ thị hàm số \\(y = \\dfrac{x + 1}{x - 1}\\)",
   "opts": [
    "\\text{Luôn cắt nhau tại hai điểm phân biệt với mọi $m$}",
    "\\text{Chỉ cắt nhau khi $m > 0$}",
    "\\text{Không cắt nhau khi $m = 0$}",
    "\\text{Luôn cắt nhau tại đúng một điểm}"
   ],
   "ans": 0,
   "sol": "Phương trình hoành độ \\(x^2 + (m - 2)x - m - 1 = 0\\) có \\(\\Delta = m^2 + 8 > 0\\) và không có nghiệm \\(x = 1\\)."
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
   "q": "Cho hàm số có đồ thị như hình vẽ, biết đó là đồ thị của \\(y = x^3 - 3x + 1\\).",
   "it": [
    [
     "Hàm số đạt cực đại tại \\(x = -1\\).",
     true
    ],
    [
     "Giá trị cực tiểu của hàm số là \\(3\\).",
     false
    ],
    [
     "Đồ thị cắt trục tung tại \\((0; 1)\\).",
     true
    ],
    [
     "Hàm số đồng biến trên \\((-1; 1)\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Giá trị cực tiểu của hàm số là \\(-1\\). d) Trên \\((-1; 1)\\) hàm số nghịch biến.",
   "fig": "b12-bac3"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\dfrac{x - 1}{x + 1}\\).",
   "it": [
    [
     "Đồ thị có tiệm cận đứng \\(x = 1\\).",
     false
    ],
    [
     "Đồ thị có tiệm cận ngang \\(y = 1\\).",
     true
    ],
    [
     "Hàm số đồng biến trên mỗi khoảng xác định.",
     true
    ],
    [
     "Đồ thị cắt trục hoành tại \\((1; 0)\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Đồ thị có tiệm cận đứng \\(x = -1\\). c) \\(y^{\\prime} = \\dfrac{2}{(x + 1)^2}\\). d) Cắt tại \\((1; 0)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = -x^4 + 2x^2 + 1\\).",
   "it": [
    [
     "Hàm số có 3 điểm cực trị.",
     true
    ],
    [
     "Hàm số đạt cực đại tại \\(x = \\pm 1\\) với giá trị cực đại bằng 2.",
     true
    ],
    [
     "Đồ thị nhận gốc tọa độ làm tâm đối xứng.",
     false
    ],
    [
     "Phương trình \\(-x^4 + 2x^2 + 1 = 1\\) có đúng 3 nghiệm.",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Đồ thị nhận trục tung làm trục đối xứng. d) \\(x^2(2 - x^2) = 0\\) có ba nghiệm \\(0, \\pm\\sqrt 2\\)."
  },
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
     "\\(y^{\\prime\\prime} = 6x - 3\\).",
     false
    ],
    [
     "Đồ thị có tâm đối xứng \\(I(1; 0)\\).",
     true
    ],
    [
     "Đồ thị cắt trục hoành tại đúng hai điểm.",
     false
    ],
    [
     "Phương trình \\(x^3 - 3x^2 + 2 = m\\) có ba nghiệm phân biệt khi \\(-2 < m < 3\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(y^{\\prime\\prime} = 6x - 6\\). c) Sai: Nghiệm \\(1\\) và \\(1 \\pm \\sqrt 3\\). d) Giá trị cực đại 2, cực tiểu \\(-2\\): cần \\(-2 < m < 2\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Có bao nhiêu số nguyên \\(m\\) để phương trình \\(x^3 - 3x + 1 = m\\) có ba nghiệm phân biệt?",
   "ans": 3.0,
   "sol": "\\(-1 < m < 3\\): \\(m \\in \\{0; 1; 2\\}\\).",
   "fig": "b12-bac3"
  },
  {
   "lv": "VD",
   "q": "Tâm đối xứng của đồ thị hàm số \\(y = x^3 - 3x^2 + 2\\) là \\(I(a; b)\\). Tính \\(a + b\\).",
   "ans": 1.0,
   "sol": "\\(I(1; 0)\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm số giao điểm của đồ thị hàm số \\(y = x^3 - 3x\\) và đường thẳng \\(y = 2\\).",
   "ans": 2.0,
   "sol": "\\(x^3 - 3x - 2 = (x + 1)^2(x - 2) = 0\\) nên \\(x = -1\\) hoặc \\(x = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = x^4 - 2x^2\\) cắt trục hoành tại bao nhiêu điểm?",
   "ans": 3.0,
   "sol": "\\(x^2(x^2 - 2) = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm hệ số góc của tiếp tuyến với đồ thị \\(y = x^3 - 3x^2 + 2\\) tại tâm đối xứng của nó.",
   "ans": -3.0,
   "sol": "\\(y^{\\prime}(1) = 3 - 6\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10; 10]\\) để phương trình \\(x^4 - 2x^2 - m = 0\\) có đúng hai nghiệm?",
   "ans": 11.0,
   "sol": "Hàm \\(y = x^4 - 2x^2\\) có cực tiểu \\(-1\\) tại \\(x = \\pm 1\\), cực đại 0 tại \\(x = 0\\). Đúng hai nghiệm khi \\(m > 0\\) hoặc \\(m = -1\\): \\(1 + 10 = 11\\) giá trị."
  }
 ]
};
export default E;
