import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-17",
 "lid": "10-17",
 "g": 10,
 "t": "Đề luyện sau Bài 17: Dấu của tam thức bậc hai",
 "sub": "Định lí về dấu của tam thức bậc hai, bất phương trình bậc hai, bài toán có tham số",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Tam thức \\(f(x) = x^2 - 5x + 6\\) nhận giá trị âm khi",
   "opts": [
    "2 < x < 3",
    "x < 2",
    "x > 3",
    "x < 2 \\text{ hoặc } x > 3"
   ],
   "ans": 0,
   "sol": "Hai nghiệm 2 và 3, \\(a > 0\\): âm giữa hai nghiệm."
  },
  {
   "lv": "NB",
   "q": "Tam thức nào sau đây luôn dương với mọi \\(x\\)?",
   "opts": [
    "x^2 - 2x + 3",
    "x^2 - 4x + 4",
    "-x^2 + 2x - 3",
    "x^2 - 3x + 2"
   ],
   "ans": 0,
   "sol": "\\(\\Delta' = 1 - 3 < 0\\) và \\(a > 0\\)."
  },
  {
   "lv": "TH",
   "q": "Tập nghiệm của bất phương trình \\(-x^2 + 3x + 4 \\ge 0\\) là",
   "opts": [
    "[-1;\\,4]",
    "(-\\infty;\\,-1] \\cup [4;\\,+\\infty)",
    "(-1;\\,4)",
    "[-4;\\,1]"
   ],
   "ans": 0,
   "sol": "Nghiệm \\(-1\\) và 4, \\(a < 0\\): không âm trong đoạn giữa hai nghiệm."
  },
  {
   "lv": "TH",
   "q": "Tập nghiệm của bất phương trình \\(x^2 - 6x + 9 > 0\\) là",
   "opts": [
    "\\mathbb R \\setminus \\{3\\}",
    "\\mathbb R",
    "\\varnothing",
    "(3;\\,+\\infty)"
   ],
   "ans": 0,
   "sol": "\\((x - 3)^2 > 0 \\Leftrightarrow x \\ne 3\\)."
  },
  {
   "lv": "TH",
   "q": "Tam thức \\(f(x) = 2x^2 + 3x - 5\\) có dấu như thế nào trên khoảng \\((-1;\\,0)\\)?",
   "opts": [
    "\\text{Âm}",
    "\\text{Dương}",
    "\\text{Bằng 0}",
    "\\text{Đổi dấu}"
   ],
   "ans": 0,
   "sol": "Nghiệm \\(1\\) và \\(-\\tfrac52\\); \\((-1;\\,0)\\) nằm giữa hai nghiệm nên \\(f < 0\\)."
  },
  {
   "lv": "TH",
   "q": "Số nghiệm nguyên của bất phương trình \\(x^2 - 2x - 8 \\le 0\\) là",
   "opts": [
    "7",
    "6",
    "5",
    "8"
   ],
   "ans": 0,
   "sol": "\\(-2 \\le x \\le 4\\): 7 số nguyên."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(m\\) để \\(x^2 + 2x + m > 0\\) với mọi \\(x \\in \\mathbb R\\) là",
   "opts": [
    "m > 1",
    "m \\ge 1",
    "m < 1",
    "m > 0"
   ],
   "ans": 0,
   "sol": "\\(\\Delta' = 1 - m < 0\\)."
  },
  {
   "lv": "VD",
   "q": "Tập nghiệm của bất phương trình \\((x - 1)(x^2 - 4) \\ge 0\\) là",
   "opts": [
    "[-2;\\,1] \\cup [2;\\,+\\infty)",
    "(-\\infty;\\,-2] \\cup [1;\\,2]",
    "[-2;\\,2]",
    "[1;\\,+\\infty)"
   ],
   "ans": 0,
   "sol": "Lập bảng xét dấu với các nghiệm \\(-2, 1, 2\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình \\(x^2 - 2(m + 1)x + 9 = 0\\) vô nghiệm khi",
   "opts": [
    "-4 < m < 2",
    "m < -4 \\text{ hoặc } m > 2",
    "-2 < m < 4",
    "m > 2"
   ],
   "ans": 0,
   "sol": "\\(\\Delta' = (m + 1)^2 - 9 < 0 \\Leftrightarrow -3 < m + 1 < 3\\)."
  },
  {
   "lv": "VD",
   "q": "Độ cao (m) của một quả bóng sau \\(t\\) giây là \\(h(t) = -5t^2 + 20t\\). Khoảng thời gian bóng ở độ cao trên 15 m là",
   "opts": [
    "\\text{2 giây}",
    "\\text{1 giây}",
    "\\text{3 giây}",
    "\\text{4 giây}"
   ],
   "ans": 0,
   "sol": "\\(-5t^2 + 20t > 15 \\Leftrightarrow t^2 - 4t + 3 < 0 \\Leftrightarrow 1 < t < 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m\\) để bất phương trình \\(mx^2 - 2mx + 4 > 0\\) nghiệm đúng với mọi \\(x \\in \\mathbb R\\)?",
   "opts": [
    "4",
    "3",
    "5",
    "\\text{vô số}"
   ],
   "ans": 0,
   "sol": "\\(m = 0\\): \\(4 > 0\\), đúng. \\(m \\ne 0\\): cần \\(m > 0\\) và \\(\\Delta' = m^2 - 4m < 0 \\Leftrightarrow 0 < m < 4\\). Vậy \\(0 \\le m < 4\\): \\(m = 0, 1, 2, 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Tập hợp các giá trị \\(m\\) để bất phương trình \\(x^2 - 2mx + m + 2 \\le 0\\) vô nghiệm là",
   "opts": [
    "(-1;\\,2)",
    "[-1;\\,2]",
    "(-\\infty;\\,-1) \\cup (2;\\,+\\infty)",
    "(-2;\\,1)"
   ],
   "ans": 0,
   "sol": "Vô nghiệm khi \\(x^2 - 2mx + m + 2 > 0\\) với mọi \\(x\\): \\(\\Delta' = m^2 - m - 2 < 0 \\Leftrightarrow -1 < m < 2\\)."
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
   "q": "Cho tam thức \\(f(x) = x^2 - (m + 2)x + 2m\\).",
   "it": [
    [
     "\\(f(x) = (x - 2)(x - m)\\).",
     true
    ],
    [
     "Khi \\(m = 5\\), \\(f(x) < 0 \\Leftrightarrow x < 2\\) hoặc \\(x > 5\\).",
     false
    ],
    [
     "\\(f(x) \\ge 0\\) với mọi \\(x\\) khi và chỉ khi \\(m = 2\\).",
     true
    ],
    [
     "Khi \\(m = -1\\), bất phương trình \\(f(x) \\le 0\\) có 4 nghiệm nguyên.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Khi \\(m = 5\\), \\(f(x) < 0 \\Leftrightarrow 2 < x < 5\\). c) \\(\\Delta = (m - 2)^2 \\le 0\\). d) \\(-1 \\le x \\le 2\\): có 4 số nguyên \\(-1; 0; 1; 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một doanh nghiệp bán sản phẩm với giá \\(x\\) (nghìn đồng); lợi nhuận mỗi ngày (nghìn đồng) là \\(P(x) = -x^2 + 120x - 2000\\).",
   "it": [
    [
     "Doanh nghiệp có lãi khi \\(20 < x < 100\\).",
     true
    ],
    [
     "Bán giá 30 nghìn đồng thì lãi 700 nghìn đồng.",
     true
    ],
    [
     "Lợi nhuận đạt ít nhất 1500 nghìn đồng khi \\(40 \\le x \\le 80\\).",
     false
    ],
    [
     "Lợi nhuận lớn nhất là 1800 nghìn đồng.",
     false
    ]
   ],
   "sol": "a) Nghiệm 20 và 100. b) \\(-900 + 3600 - 2000 = 700\\). c) Sai: \\(-x^2 + 120x - 3500 \\ge 0 \\Leftrightarrow 50 \\le x \\le 70\\). d) Lớn nhất \\(P(60) = 1600\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho bất phương trình \\(x^2 - 4x + m \\le 0\\).",
   "it": [
    [
     "Khi \\(m = 3\\), tập nghiệm là \\([1;\\,3]\\).",
     true
    ],
    [
     "Bất phương trình có nghiệm khi và chỉ khi \\(m \\le 4\\).",
     true
    ],
    [
     "Khi \\(m = 4\\), tập nghiệm có đúng một phần tử.",
     true
    ],
    [
     "Tập nghiệm chứa đoạn \\([1;\\,2]\\) khi và chỉ khi \\(m \\le 4\\).",
     false
    ]
   ],
   "sol": "b) \\(\\Delta' = 4 - m \\ge 0\\). d) Cần \\(f(1) \\le 0\\) và \\(f(2) \\le 0\\): \\(m \\le 3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét dấu \\(f(x) = \\dfrac{x^2 - 3x + 2}{x + 1}\\).",
   "it": [
    [
     "\\(f(x) = 0 \\Leftrightarrow x = -1\\), \\(x = 1\\) hoặc \\(x = 2\\).",
     false
    ],
    [
     "\\(f(x) < 0\\) với mọi \\(x > 2\\).",
     false
    ],
    [
     "\\(f(0) > 0\\).",
     true
    ],
    [
     "Tập nghiệm của \\(f(x) \\le 0\\) là \\((-\\infty;\\,-1) \\cup [1;\\,2]\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(f(x) = 0 \\Leftrightarrow x = 1 \\text{ hoặc } x = 2\\). b) Sai, đúng là: \\(f(x) > 0\\) với mọi \\(x > 2\\). c) \\(f(0) = 2 > 0\\). d) Bảng xét dấu với các điểm \\(-1, 1, 2\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Bất phương trình \\(x^2 - x - 12 < 0\\) có bao nhiêu nghiệm nguyên?",
   "ans": 6.0,
   "sol": "\\(-3 < x < 4\\): các số \\(-2; \\ldots; 3\\), có 6 số."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị nguyên lớn nhất của \\(m\\) để \\(-x^2 + 2x + m - 5 < 0\\) với mọi \\(x \\in \\mathbb R\\).",
   "ans": 3.0,
   "sol": "\\(a < 0\\), cần \\(\\Delta' = 1 + m - 5 < 0 \\Leftrightarrow m < 4\\). Lớn nhất \\(m = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Một mảnh vườn hình chữ nhật có chu vi 40 m. Diện tích không nhỏ hơn 96 m². Chiều rộng nhỏ nhất có thể là bao nhiêu mét?",
   "ans": 8.0,
   "sol": "Chiều rộng \\(x \\le 10\\), dài \\(20 - x\\): \\(x(20 - x) \\ge 96 \\Leftrightarrow x^2 - 20x + 96 \\le 0 \\Leftrightarrow 8 \\le x \\le 12\\). Kết hợp \\(x \\le 10\\): nhỏ nhất 8 m."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10;\\,10]\\) để phương trình \\(x^2 - 2mx + 2m + 3 = 0\\) có hai nghiệm phân biệt?",
   "ans": 16.0,
   "sol": "\\(\\Delta' = m^2 - 2m - 3 > 0 \\Leftrightarrow m < -1\\) hoặc \\(m > 3\\). Từ \\(-10\\) đến \\(-2\\): 9 số; từ 4 đến 10: 7 số. Tổng 16."
  },
  {
   "lv": "VD",
   "q": "Tập nghiệm của bất phương trình \\(\\dfrac{x^2 - 9}{x^2 - 4x} \\le 0\\) chứa bao nhiêu số nguyên?",
   "ans": 4.0,
   "sol": "Xét dấu với các điểm \\(-3, 0, 3, 4\\): tập nghiệm \\([-3;\\,0) \\cup [3;\\,4)\\). Số nguyên: \\(-3, -2, -1, 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm số nguyên \\(m\\) nhỏ nhất để bất phương trình \\(x^2 - 2(m - 1)x + 4 \\ge 0\\) nghiệm đúng với mọi \\(x \\in [0;\\,2]\\) là sai, tức là tồn tại \\(x \\in [0;\\,2]\\) với \\(x^2 - 2(m - 1)x + 4 < 0\\).",
   "ans": 4,
   "sol": "Với \\(x \\in (0;\\,2]\\): \\(x^2 + 4 < 2(m - 1)x \\Leftrightarrow m - 1 > \\tfrac{x^2 + 4}{2x} = \\tfrac x2 + \\tfrac2x\\). Trên \\((0;\\,2]\\), \\(\\tfrac x2 + \\tfrac2x\\) nhỏ nhất bằng 2 tại \\(x = 2\\). Cần \\(m - 1 > 2\\), tức \\(m > 3\\). Số nguyên nhỏ nhất \\(m = 4\\)."
  }
 ]
};
export default E;
