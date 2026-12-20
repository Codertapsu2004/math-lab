import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-3",
 "lid": "12-3",
 "g": 12,
 "t": "Đề luyện sau Bài 3: Đường tiệm cận của đồ thị hàm số",
 "sub": "Tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đường tiệm cận ngang của đồ thị hàm số \\(y = \\dfrac{2x + 1}{x - 1}\\) là",
   "opts": [
    "y = 2",
    "y = 1",
    "x = 1",
    "y = -1"
   ],
   "ans": 0,
   "sol": "\\(\\lim\\limits_{x \\to \\pm\\infty}y = 2\\)."
  },
  {
   "lv": "NB",
   "q": "Đường tiệm cận đứng của đồ thị hàm số \\(y = \\dfrac{2x + 1}{x - 1}\\) là",
   "opts": [
    "x = 1",
    "x = 2",
    "y = 2",
    "x = -\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Mẫu bằng 0 tại \\(x = 1\\), tử khác 0."
  },
  {
   "lv": "TH",
   "q": "Đường tiệm cận ngang của đồ thị hàm số \\(y = \\dfrac{3}{x + 2}\\) là",
   "opts": [
    "y = 0",
    "y = 3",
    "x = -2",
    "y = -2"
   ],
   "ans": 0,
   "sol": "Giới hạn tại vô cực bằng 0."
  },
  {
   "lv": "TH",
   "q": "Đồ thị hàm số \\(y = \\dfrac{x + 1}{x^2 - 4}\\) có bao nhiêu tiệm cận đứng?",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(x = \\pm 2\\), tử khác 0 tại cả hai điểm."
  },
  {
   "lv": "TH",
   "q": "Đường tiệm cận xiên của đồ thị hàm số \\(y = \\dfrac{x^2 + 1}{x}\\) là",
   "opts": [
    "y = x",
    "y = x + 1",
    "y = 1",
    "x = 0"
   ],
   "ans": 0,
   "sol": "\\(y = x + \\dfrac{1}{x}\\)."
  },
  {
   "lv": "TH",
   "q": "Đồ thị hàm số \\(y = \\dfrac{x - 1}{x^2 - 1}\\) có bao nhiêu tiệm cận đứng?",
   "opts": [
    "1",
    "2",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(y = \\dfrac{1}{x + 1}\\) với \\(x \\ne 1\\): chỉ \\(x = -1\\) là tiệm cận đứng."
  },
  {
   "lv": "TH",
   "q": "Đường tiệm cận ngang của đồ thị hàm số \\(y = \\dfrac{1 - 3x}{x + 2}\\) là",
   "opts": [
    "y = -3",
    "y = 1",
    "y = 3",
    "x = -2"
   ],
   "ans": 0,
   "sol": "Tỉ số hệ số của \\(x\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số \\(y = \\dfrac{2x - 1}{x^2 - 3x + 2}\\) là",
   "opts": [
    "3",
    "2",
    "1",
    "4"
   ],
   "ans": 0,
   "sol": "Tiệm cận đứng \\(x = 1\\), \\(x = 2\\); tiệm cận ngang \\(y = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Đường tiệm cận xiên của đồ thị hàm số \\(y = \\dfrac{x^2 + 2x}{x - 1}\\) là",
   "opts": [
    "y = x + 3",
    "y = x + 2",
    "y = x - 1",
    "y = x"
   ],
   "ans": 0,
   "sol": "\\(x^2 + 2x = (x - 1)(x + 3) + 3\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = \\dfrac{mx + 1}{x - 2}\\) có tiệm cận ngang là đường thẳng \\(y = 3\\) khi",
   "opts": [
    "m = 3",
    "m = 2",
    "m = -3",
    "m = 1"
   ],
   "ans": 0,
   "sol": "Tiệm cận ngang \\(y = m\\)."
  },
  {
   "lv": "VDC",
   "q": "Giao điểm hai đường tiệm cận của đồ thị hàm số \\(y = \\dfrac{2x - 3}{x + 1}\\) là",
   "opts": [
    "(-1; 2)",
    "(2; -1)",
    "(1; 2)",
    "(-1; -3)"
   ],
   "ans": 0,
   "sol": "Tiệm cận đứng \\(x = -1\\), tiệm cận ngang \\(y = 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Tổng số đường tiệm cận của đồ thị hàm số \\(y = \\dfrac{\\sqrt{x^2 + 1}}{x}\\) là",
   "opts": [
    "3",
    "2",
    "1",
    "4"
   ],
   "ans": 0,
   "sol": "Tiệm cận ngang \\(y = 1\\) (khi \\(x \\to +\\infty\\)) và \\(y = -1\\) (khi \\(x \\to -\\infty\\)); tiệm cận đứng \\(x = 0\\)."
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
   "q": "Cho hàm số \\(y = \\dfrac{2x + 1}{x - 1}\\).",
   "it": [
    [
     "Đồ thị có tiệm cận đứng \\(x = -1\\).",
     false
    ],
    [
     "Đồ thị có tiệm cận ngang \\(y = 2\\).",
     true
    ],
    [
     "Giao điểm hai tiệm cận là \\(I(1; 2)\\).",
     true
    ],
    [
     "Đồ thị có tiệm cận xiên.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Đồ thị có tiệm cận đứng \\(x = 1\\). d) Hàm phân thức bậc nhất trên bậc nhất không có tiệm cận xiên."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\dfrac{x^2 + x + 1}{x + 1}\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R \\setminus \\{-1\\}\\).",
     true
    ],
    [
     "Đồ thị có tiệm cận đứng \\(x = 1\\).",
     false
    ],
    [
     "Đồ thị có tiệm cận xiên \\(y = x + 1\\).",
     false
    ],
    [
     "Đồ thị không có tiệm cận ngang.",
     true
    ]
   ],
   "sol": "\\(y = x + \\dfrac{1}{x + 1}\\). b) Sai, đúng là: Đồ thị có tiệm cận đứng \\(x = -1\\). c) Sai, đúng là: Đồ thị có tiệm cận xiên \\(y = x\\). d) Không có tiệm cận ngang."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\dfrac{x - 2}{x^2 - 4}\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R \\setminus \\{2\\}\\).",
     false
    ],
    [
     "Đường thẳng \\(x = -2\\) là tiệm cận đứng.",
     true
    ],
    [
     "Đường thẳng \\(x = 2\\) là tiệm cận đứng.",
     false
    ],
    [
     "Đồ thị có tiệm cận ngang \\(y = 0\\).",
     true
    ]
   ],
   "sol": "Với \\(x \\ne \\pm 2\\), \\(y = \\dfrac{1}{x + 2}\\). a) Sai, đúng là: Tập xác định là \\(\\mathbb R \\setminus \\{-2; 2\\}\\). c) \\(\\lim\\limits_{x \\to 2}y = \\dfrac{1}{4}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chi phí trung bình (triệu đồng) cho mỗi sản phẩm khi sản xuất \\(x\\) sản phẩm là \\(\\overline C(x) = \\dfrac{2x + 50}{x}\\), \\(x > 0\\).",
   "it": [
    [
     "Đồ thị có tiệm cận ngang \\(y = 2\\).",
     true
    ],
    [
     "Đồ thị không có tiệm cận đứng.",
     false
    ],
    [
     "Chi phí trung bình tăng khi \\(x\\) tăng.",
     false
    ],
    [
     "Có lúc chi phí trung bình nhỏ hơn 2 triệu đồng.",
     false
    ]
   ],
   "sol": "\\(\\overline C(x) = 2 + \\dfrac{50}{x} > 2\\). b) Sai, đúng là: Đồ thị có tiệm cận đứng \\(x = 0\\). c) Sai, đúng là: Chi phí trung bình giảm khi \\(x\\) tăng."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Đồ thị hàm số \\(y = \\dfrac{4 - 2x}{x + 1}\\) có tiệm cận ngang \\(y = a\\). Tìm \\(a\\).",
   "ans": -2.0,
   "sol": "\\(\\lim\\limits_{x \\to \\pm\\infty} y = -2\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = \\dfrac{\\sqrt{x + 2} - 2}{x^2 - 4}\\) có bao nhiêu tiệm cận đứng?",
   "ans": 1.0,
   "sol": "Tập xác định \\([-2; +\\infty) \\setminus \\{2\\}\\). Tại \\(x = 2\\): \\(y = \\dfrac{1}{(\\sqrt{x + 2} + 2)(x + 2)} \\to \\dfrac{1}{16}\\), không có tiệm cận. Khi \\(x \\to -2^+\\): tử \\(\\to -2\\), mẫu \\(\\to 0^-\\) nên \\(y \\to +\\infty\\). Chỉ có tiệm cận đứng \\(x = -2\\)."
  },
  {
   "lv": "VD",
   "q": "Đồ thị hàm số \\(y = \\dfrac{x^2 + 2x}{x - 1}\\) có tiệm cận xiên \\(y = ax + b\\). Tính \\(a + b\\).",
   "ans": 4.0,
   "sol": "\\(y = x + 3 + \\dfrac{3}{x - 1}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng số đường tiệm cận đứng và ngang của đồ thị hàm số \\(y = \\dfrac{x + 1}{x^2 - 1}\\).",
   "ans": 2.0,
   "sol": "\\(y = \\dfrac{1}{x - 1}\\) khi \\(x \\ne -1\\): một tiệm cận đứng \\(x = 1\\) và tiệm cận ngang \\(y = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để đồ thị hàm số \\(y = \\dfrac{x + 1}{x - m}\\) có tiệm cận đứng \\(x = 4\\).",
   "ans": 4.0,
   "sol": "Mẫu bằng 0 tại \\(x = m\\), và tử \\(m + 1 \\ne 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Gọi \\(I\\) là giao điểm hai tiệm cận của đồ thị hàm số \\(y = \\dfrac{2x - 3}{x + 1}\\). Tính \\(OI\\) (làm tròn đến hàng phần trăm).",
   "ans": 2.24,
   "sol": "\\(I(-1; 2)\\), \\(OI = \\sqrt 5\\)."
  }
 ]
};
export default E;
