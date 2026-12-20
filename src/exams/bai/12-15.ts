import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-15",
 "lid": "12-15",
 "g": 12,
 "t": "Đề luyện sau Bài 15: Phương trình đường thẳng trong không gian",
 "sub": "Phương trình tham số, chính tắc; vị trí tương đối của đường thẳng với đường thẳng và mặt phẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đường thẳng \\(d: \\dfrac{x - 1}{2} = \\dfrac{y + 1}{-1} = \\dfrac{z}{3}\\) có một vectơ chỉ phương là",
   "opts": [
    "(2; -1; 3)",
    "(1; -1; 0)",
    "(-1; 1; 0)",
    "(2; 1; 3)"
   ],
   "ans": 0,
   "sol": "Các mẫu số."
  },
  {
   "lv": "NB",
   "q": "Đường thẳng \\(d: \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3t \\end{cases}\\) đi qua điểm",
   "opts": [
    "(1; -1; 0)",
    "(2; 1; 3)",
    "(1; 1; 0)",
    "(0; 0; 0)"
   ],
   "ans": 0,
   "sol": "Ứng với \\(t = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Đường thẳng đi qua \\(A(1; 2; 3)\\) và \\(B(3; 3; 1)\\) có một vectơ chỉ phương là",
   "opts": [
    "(2; 1; -2)",
    "(4; 5; 4)",
    "(1; 2; 3)",
    "(2; 1; 2)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB}\\)."
  },
  {
   "lv": "TH",
   "q": "Đường thẳng đi qua \\(M(1; 0; 2)\\) và vuông góc với mặt phẳng \\((P): x - 2y + z = 0\\) có phương trình",
   "opts": [
    "\\dfrac{x - 1}{1} = \\dfrac{y}{-2} = \\dfrac{z - 2}{1}",
    "\\dfrac{x + 1}{1} = \\dfrac{y}{-2} = \\dfrac{z + 2}{1}",
    "\\dfrac{x - 1}{1} = \\dfrac{y}{2} = \\dfrac{z - 2}{1}",
    "\\dfrac{x - 1}{2} = \\dfrac{y}{1} = \\dfrac{z - 2}{1}"
   ],
   "ans": 0,
   "sol": "Vectơ chỉ phương là vectơ pháp tuyến của \\((P)\\)."
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây thuộc đường thẳng \\(\\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3t \\end{cases}\\)?",
   "opts": [
    "(2; 1; 3)",
    "(2; 3; 3)",
    "(1; 2; 3)",
    "(0; 3; 3)"
   ],
   "ans": 0,
   "sol": "Với \\(t = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Hai đường thẳng phân biệt có vectơ chỉ phương cùng phương thì",
   "opts": [
    "\\text{Song song với nhau}",
    "\\text{Cắt nhau}",
    "\\text{Chéo nhau}",
    "\\text{Vuông góc với nhau}"
   ],
   "ans": 0,
   "sol": "Hai đường thẳng phân biệt có cùng phương thì song song."
  },
  {
   "lv": "TH",
   "q": "Giao điểm của đường thẳng \\(\\begin{cases} x = t \\\\ y = t \\\\ z = t \\end{cases}\\) và mặt phẳng \\(x + y + z - 3 = 0\\) là",
   "opts": [
    "(1; 1; 1)",
    "(3; 3; 3)",
    "(0; 0; 0)",
    "(1; 0; 2)"
   ],
   "ans": 0,
   "sol": "\\(3t - 3 = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Hai đường thẳng \\(d_1: \\dfrac{x - 1}{1} = \\dfrac{y}{2} = \\dfrac{z}{-1}\\) và \\(d_2: \\begin{cases} x = 2 + 2t \\\\ y = 1 + 4t \\\\ z = 1 - 2t \\end{cases}\\)",
   "opts": [
    "\\text{Song song}",
    "\\text{Trùng nhau}",
    "\\text{Cắt nhau}",
    "\\text{Chéo nhau}"
   ],
   "ans": 0,
   "sol": "Hai vectơ chỉ phương cùng phương; điểm \\((2; 1; 1)\\) của \\(d_2\\) không thuộc \\(d_1\\) vì \\(\\dfrac{1}{1} \\ne \\dfrac{1}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Đường thẳng \\(\\begin{cases} x = 1 + t \\\\ y = 2t \\\\ z = -1 + t \\end{cases}\\) và mặt phẳng \\(x - y + z = 0\\)",
   "opts": [
    "\\text{Đường thẳng nằm trong mặt phẳng}",
    "\\text{Song song}",
    "\\text{Cắt nhau tại một điểm}",
    "\\text{Vuông góc}"
   ],
   "ans": 0,
   "sol": "\\(\\vec u \\cdot \\vec n = 1 - 2 + 1 = 0\\) và điểm \\((1; 0; -1)\\) thuộc mặt phẳng."
  },
  {
   "lv": "VD",
   "q": "Khoảng cách từ \\(A(1; 2; 3)\\) đến trục \\(Ox\\) bằng",
   "opts": [
    "\\sqrt{13}",
    "\\sqrt{14}",
    "1",
    "\\sqrt 5"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{2^2 + 3^2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Hai đường thẳng \\(d_1: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = t \\end{cases}\\) và \\(d_2: \\begin{cases} x = 2s \\\\ y = 1 + s \\\\ z = 3 - s \\end{cases}\\)",
   "opts": [
    "\\text{Chéo nhau}",
    "\\text{Song song}",
    "\\text{Cắt nhau}",
    "\\text{Trùng nhau}"
   ],
   "ans": 0,
   "sol": "Hai vectơ chỉ phương không cùng phương; hệ phương trình giao điểm vô nghiệm (\\(t = 1 - s\\) và \\(t = 3 - s\\) mâu thuẫn)."
  },
  {
   "lv": "VDC",
   "q": "Hình chiếu vuông góc của \\(A(3; 1; 0)\\) trên đường thẳng \\(\\begin{cases} x = 1 + t \\\\ y = t \\\\ z = t \\end{cases}\\) là",
   "opts": [
    "(2; 1; 1)",
    "(1; 0; 0)",
    "(3; 2; 2)",
    "(3; 1; 0)"
   ],
   "ans": 0,
   "sol": "\\(H(1 + t; t; t)\\), \\(\\overrightarrow{HA} \\cdot (1; 1; 1) = 3 - 3t = 0\\)."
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
   "q": "Cho đường thẳng \\(d: \\dfrac{x - 1}{2} = \\dfrac{y + 1}{1} = \\dfrac{z - 2}{-2}\\).",
   "it": [
    [
     "\\(d\\) có vectơ chỉ phương \\((1; -1; 2)\\).",
     false
    ],
    [
     "Điểm \\(M(1; -1; 2)\\) thuộc \\(d\\).",
     true
    ],
    [
     "Phương trình tham số của \\(d\\) là \\(x = 1 + 2t\\), \\(y = -1 + t\\), \\(z = 2 - 2t\\).",
     true
    ],
    [
     "Điểm \\(N(3; 0; 1)\\) thuộc \\(d\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(d\\) có vectơ chỉ phương \\((2; 1; -2)\\). d) Với \\(x = 3\\) thì \\(t = 1\\), điểm là \\((3; 0; 0)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(2; -2; 3)\\) và mặt phẳng \\((P): x - 2y + 2z - 3 = 0\\). Gọi \\(\\Delta\\) là đường thẳng qua \\(A\\) vuông góc với \\((P)\\), \\(H\\) là giao điểm của \\(\\Delta\\) và \\((P)\\).",
   "it": [
    [
     "\\(\\Delta\\) có vectơ chỉ phương \\((1; -2; 2)\\).",
     true
    ],
    [
     "\\(H(3; -4; 5)\\).",
     false
    ],
    [
     "Khoảng cách từ \\(A\\) đến \\((P)\\) bằng 9.",
     false
    ],
    [
     "Điểm đối xứng với \\(A\\) qua \\((P)\\) là \\((0; 2; -1)\\).",
     true
    ]
   ],
   "sol": "b) Sai: \\(H(2 + t; -2 - 2t; 3 + 2t)\\), thay vào \\((P)\\): \\(9 + 9t = 0\\). c) Sai, đúng là: Khoảng cách từ \\(A\\) đến \\((P)\\) bằng 3. d) \\(2H - A = (0; 2; -1)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(d_1: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = t \\end{cases}\\) và \\(d_2: \\begin{cases} x = 2s \\\\ y = 1 + s \\\\ z = 3 - s \\end{cases}\\).",
   "it": [
    [
     "\\(d_1\\) có vectơ chỉ phương \\((1; 2; 0)\\).",
     false
    ],
    [
     "\\(d_1\\) và \\(d_2\\) không song song.",
     true
    ],
    [
     "\\(d_1\\) và \\(d_2\\) cắt nhau.",
     false
    ],
    [
     "\\(d_1\\) và \\(d_2\\) chéo nhau.",
     true
    ]
   ],
   "sol": "Hai đường thẳng chéo nhau (cũng vuông góc vì \\(1 \\cdot 2 - 1 \\cdot 1 - 1 \\cdot 1 = 0\\)). a) Sai, đúng là: \\(d_1\\) có vectơ chỉ phương \\((1; -1; 1)\\). c) Sai, đúng là: \\(d_1\\) và \\(d_2\\) không có điểm chung."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một drone xuất phát từ \\(A(1; 2; 0)\\) và bay thẳng theo hướng \\(\\vec u = (2; 1; 2)\\); sau mỗi giây drone đi được đúng vectơ \\(\\vec u\\) (đơn vị mét).",
   "it": [
    [
     "Sau \\(t\\) giây drone ở điểm \\((1 + 2t; 2 + t; 2t)\\).",
     true
    ],
    [
     "Sau 2 giây drone ở điểm \\((4; 2; 4)\\).",
     false
    ],
    [
     "Drone đạt độ cao 10 m sau 10 giây.",
     false
    ],
    [
     "Sau 4 giây drone cách \\(A\\) 15 m.",
     false
    ]
   ],
   "sol": "\\(|\\vec u| = 3\\) nên sau 4 giây drone cách \\(A\\) là 12 m. b) Sai, đúng là: Sau 2 giây drone ở điểm \\((5; 4; 4)\\). c) Sai, đúng là: Drone đạt độ cao 10 m sau 5 giây."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Giao điểm của đường thẳng \\(x = t, y = t, z = t\\) với mặt phẳng \\(x + y + z - 3 = 0\\) là \\(M(a; b; c)\\). Tính \\(a + b + c\\).",
   "ans": 3.0,
   "sol": "\\(M(1; 1; 1)\\)."
  },
  {
   "lv": "VD",
   "q": "Tính khoảng cách từ \\(A(3; -4; 5)\\) đến trục \\(Oz\\).",
   "ans": 5.0,
   "sol": "Hình chiếu của \\(A\\) trên \\(Oz\\) là \\((0; 0; 5)\\), khoảng cách \\(\\sqrt{9 + 16} = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Hình chiếu vuông góc của \\(A(3; 1; 0)\\) trên đường thẳng \\(x = 1 + t, y = t, z = t\\) là \\(H(a; b; c)\\). Tính \\(a + b + c\\).",
   "ans": 4.0,
   "sol": "\\(H(2; 1; 1)\\)."
  },
  {
   "lv": "VD",
   "q": "Tính khoảng cách từ \\(A(2; -2; 3)\\) đến mặt phẳng \\(x - 2y + 2z - 3 = 0\\).",
   "ans": 3.0,
   "sol": "\\(\\dfrac{|2 + 4 + 6 - 3|}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để đường thẳng \\(x = 1 + t, y = 2 + mt, z = 3 - t\\) vuông góc với mặt phẳng \\(2x + 4y - 2z + 1 = 0\\).",
   "ans": 2.0,
   "sol": "\\((1; m; -1)\\) cùng phương với \\((2; 4; -2)\\)."
  },
  {
   "lv": "VDC",
   "q": "Tính khoảng cách từ \\(A(3; 1; 0)\\) đến đường thẳng \\(x = 1 + t, y = t, z = t\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.41,
   "sol": "\\(AH = \\sqrt 2\\) với \\(H(2; 1; 1)\\)."
  }
 ]
};
export default E;
