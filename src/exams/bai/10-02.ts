import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-2",
 "lid": "10-2",
 "g": 10,
 "t": "Đề luyện sau Bài 2: Tập hợp và các phép toán trên tập hợp",
 "sub": "Tập hợp con, giao, hợp, hiệu, phần bù, khoảng và đoạn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho tập hợp \\(A = \\{x \\in \\mathbb N \\mid x < 4\\}\\). Liệt kê các phần tử của \\(A\\) ta được",
   "opts": [
    "\\{0;\\,1;\\,2;\\,3\\}",
    "\\{1;\\,2;\\,3\\}",
    "\\{0;\\,1;\\,2;\\,3;\\,4\\}",
    "\\{1;\\,2;\\,3;\\,4\\}"
   ],
   "ans": 0,
   "sol": "Số tự nhiên nhỏ hơn 4 là 0, 1, 2, 3."
  },
  {
   "lv": "NB",
   "q": "Cho \\(A = [-2;\\,3)\\) và \\(B = (1;\\,5]\\). Tập hợp \\(A \\cap B\\) là",
   "opts": [
    "(1;\\,3)",
    "[-2;\\,5]",
    "(1;\\,3]",
    "[-2;\\,1]"
   ],
   "ans": 0,
   "sol": "Phần chung của hai khoảng là \\((1;\\,3)\\)."
  },
  {
   "lv": "TH",
   "q": "Tập hợp \\(\\{a;\\,b;\\,c\\}\\) có bao nhiêu tập hợp con?",
   "opts": [
    "8",
    "6",
    "7",
    "3"
   ],
   "ans": 0,
   "sol": "Tập có 3 phần tử có \\(2^3 = 8\\) tập con, kể cả \\(\\varnothing\\) và chính nó."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A = \\{1;\\,2;\\,3;\\,4;\\,5\\}\\), \\(B = \\{2;\\,4;\\,6;\\,8\\}\\). Tập hợp \\(A \\setminus B\\) là",
   "opts": [
    "\\{1;\\,3;\\,5\\}",
    "\\{6;\\,8\\}",
    "\\{2;\\,4\\}",
    "\\{1;\\,3;\\,5;\\,6;\\,8\\}"
   ],
   "ans": 0,
   "sol": "Phần tử thuộc \\(A\\) mà không thuộc \\(B\\): 1, 3, 5."
  },
  {
   "lv": "TH",
   "q": "Phần bù của tập \\(A = (-\\infty;\\,2]\\) trong \\(\\mathbb R\\) là",
   "opts": [
    "(2;\\,+\\infty)",
    "[2;\\,+\\infty)",
    "(-\\infty;\\,2)",
    "(-2;\\,+\\infty)"
   ],
   "ans": 0,
   "sol": "\\(C_{\\mathbb R}A = \\mathbb R \\setminus A = (2;\\,+\\infty)\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A = (-3;\\,2]\\), \\(B = [0;\\,4)\\). Tập hợp \\(A \\cup B\\) là",
   "opts": [
    "(-3;\\,4)",
    "[0;\\,2]",
    "(-3;\\,0)",
    "(2;\\,4)"
   ],
   "ans": 0,
   "sol": "Hợp hai khoảng chồng lên nhau: \\((-3;\\,4)\\)."
  },
  {
   "lv": "TH",
   "q": "Lớp 10A có 40 học sinh, trong đó 25 bạn thích bóng đá, 18 bạn thích cầu lông và 8 bạn thích cả hai môn. Số học sinh không thích môn nào trong hai môn đó là",
   "opts": [
    "5",
    "13",
    "3",
    "10"
   ],
   "ans": 0,
   "sol": "Số bạn thích ít nhất một môn: \\(25 + 18 - 8 = 35\\). Không thích môn nào: \\(40 - 35 = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A = [m;\\,m + 2]\\) và \\(B = (1;\\,6)\\). Tập hợp các giá trị của \\(m\\) để \\(A \\subset B\\) là",
   "opts": [
    "(1;\\,4)",
    "[1;\\,4]",
    "(1;\\,6)",
    "(-1;\\,4)"
   ],
   "ans": 0,
   "sol": "Cần \\(m > 1\\) và \\(m + 2 < 6\\), tức \\(1 < m < 4\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A = \\{x \\in \\mathbb R \\mid x^2 - 5x + 4 = 0\\}\\) và \\(B = \\{x \\in \\mathbb N \\mid x \\le 3\\}\\). Số phần tử của tập \\(A \\cup B\\) là",
   "opts": [
    "5",
    "4",
    "6",
    "2"
   ],
   "ans": 0,
   "sol": "\\(A = \\{1;\\,4\\}\\), \\(B = \\{0;\\,1;\\,2;\\,3\\}\\). \\(A \\cup B = \\{0;\\,1;\\,2;\\,3;\\,4\\}\\) có 5 phần tử."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A = (-\\infty;\\,m)\\) và \\(B = [3m - 4;\\,+\\infty)\\). Tập hợp các giá trị của \\(m\\) để \\(A \\cap B \\ne \\varnothing\\) là",
   "opts": [
    "(-\\infty;\\,2)",
    "(2;\\,+\\infty)",
    "[2;\\,+\\infty)",
    "(-\\infty;\\,2]"
   ],
   "ans": 0,
   "sol": "\\(A \\cap B \\ne \\varnothing \\Leftrightarrow 3m - 4 < m \\Leftrightarrow m < 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Trong một nhóm 30 học sinh có 15 bạn học thêm Toán, 12 bạn học thêm Văn, 10 bạn học thêm Anh; 5 bạn học cả Toán và Văn, 4 bạn học cả Toán và Anh, 3 bạn học cả Văn và Anh, 2 bạn học cả ba môn. Số bạn không học thêm môn nào là",
   "opts": [
    "3",
    "1",
    "5",
    "7"
   ],
   "ans": 0,
   "sol": "Số bạn học ít nhất một môn: \\(15 + 12 + 10 - 5 - 4 - 3 + 2 = 27\\). Không học môn nào: \\(30 - 27 = 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A = [-1;\\,3]\\) và \\(B = [m - 1;\\,m + 2]\\). Có bao nhiêu số nguyên \\(m\\) để \\(A \\cap B\\) là một đoạn có độ dài bằng 2?",
   "opts": [
    "2",
    "1",
    "3",
    "0"
   ],
   "ans": 0,
   "sol": "\\(A \\cap B = [\\max(-1, m - 1);\\,\\min(3, m + 2)]\\). Độ dài bằng 2 khi \\(m + 2 - (-1) = 2\\) (\\(m = -1\\), lúc đó \\(m - 1 = -2 < -1\\), đúng) hoặc \\(3 - (m - 1) = 2\\) (\\(m = 2\\), lúc đó \\(m + 2 = 4 > 3\\), đúng). Với \\(0 \\le m \\le 1\\) giao là cả \\(B\\), dài 3. Có 2 giá trị."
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
   "q": "Cho hai tập hợp \\(A = \\{x \\in \\mathbb Z \\mid -2 \\le x < 3\\}\\) và \\(B = \\{x \\in \\mathbb R \\mid x^2 - 4 = 0\\}\\).",
   "it": [
    [
     "\\(A = \\{-2;\\,-1;\\,0;\\,1;\\,2\\}\\).",
     true
    ],
    [
     "\\(A \\subset B\\).",
     false
    ],
    [
     "\\(A \\setminus B\\) có 3 phần tử.",
     true
    ],
    [
     "Số tập hợp \\(X\\) thỏa \\(B \\subset X \\subset A\\) là 8.",
     true
    ]
   ],
   "sol": "b) Sai: \\(B = \\{-2;\\,2\\} \\subset A\\). c) \\(A \\setminus B = \\{-1;\\,0;\\,1\\}\\) có 3 phần tử. d) \\(X = B \\cup Y\\) với \\(Y\\) là tập con bất kì của \\(\\{-1;\\,0;\\,1\\}\\): có \\(2^3 = 8\\) cách."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A = (-1;\\,4]\\) và \\(B = [2;\\,7)\\).",
   "it": [
    [
     "\\(A \\cap B = [2;\\,4)\\).",
     false
    ],
    [
     "\\(A \\cup B = (-1;\\,7]\\).",
     false
    ],
    [
     "\\(C_{\\mathbb R}(A \\cup B) = (-\\infty;\\,-1] \\cup [7;\\,+\\infty)\\).",
     true
    ],
    [
     "Tập \\(A \\setminus B\\) chứa đúng 2 số nguyên.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(A \\cap B = [2;\\,4]\\). b) \\(A \\cup B = (-1;\\,7)\\) vì 7 không thuộc \\(B\\). c) Phần bù của \\((-1;\\,7)\\). d) \\(A \\setminus B = (-1;\\,2)\\) chứa đúng hai số nguyên 0 và 1."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Kết quả khảo sát 50 học sinh: 30 bạn đọc truyện, 25 bạn chơi thể thao, 10 bạn không đọc truyện cũng không chơi thể thao.",
   "it": [
    [
     "Có 40 bạn đọc truyện hoặc chơi thể thao.",
     true
    ],
    [
     "Có 15 bạn vừa đọc truyện vừa chơi thể thao.",
     true
    ],
    [
     "Có 20 bạn chỉ đọc truyện mà không chơi thể thao.",
     false
    ],
    [
     "Chọn ngẫu nhiên một bạn, xác suất bạn đó chỉ chơi thể thao là 0,5.",
     false
    ]
   ],
   "sol": "a) \\(50 - 10 = 40\\). b) \\(30 + 25 - 40 = 15\\). c) Chỉ đọc truyện: \\(30 - 15 = 15\\). d) Sai: Chỉ chơi thể thao: \\(25 - 15 = 10\\), xác suất \\(\\tfrac{10}{50} = 0{,}2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A = [m;\\,m + 3]\\) và \\(B = [-2;\\,5]\\), với \\(m\\) là tham số.",
   "it": [
    [
     "Khi \\(m = 0\\) thì \\(A \\subset B\\).",
     true
    ],
    [
     "\\(A \\subset B\\) khi và chỉ khi \\(-2 \\le m \\le 2\\).",
     true
    ],
    [
     "\\(A \\cap B = \\varnothing\\) khi và chỉ khi \\(m > 5\\) hoặc \\(m < -5\\).",
     true
    ],
    [
     "Có đúng 10 số nguyên \\(m\\) để \\(A \\cap B \\ne \\varnothing\\).",
     false
    ]
   ],
   "sol": "b) \\(m \\ge -2\\) và \\(m + 3 \\le 5\\). c) Rỗng khi \\(m > 5\\) hoặc \\(m + 3 < -2 \\Leftrightarrow m < -5\\). d) Sai: Khác rỗng khi \\(-5 \\le m \\le 5\\): 11 số nguyên."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(A = \\{x \\in \\mathbb N \\mid x \\text{ là ước của } 36\\}\\). Tập \\(A\\) có bao nhiêu phần tử?",
   "ans": 9.0,
   "sol": "Ước của 36: 1, 2, 3, 4, 6, 9, 12, 18, 36."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A = [-3;\\,5)\\) và \\(B = (m;\\,+\\infty)\\). Có bao nhiêu số nguyên \\(m\\) để \\(A \\setminus B\\) chứa đúng 4 số nguyên?",
   "ans": 1.0,
   "sol": "\\(A \\setminus B = [-3;\\,5) \\cap (-\\infty;\\,m]\\). Các số nguyên trong đó là \\(-3, -2, \\ldots\\) đến \\(\\min(m, 4)\\) khi \\(m\\) nguyên. Có đúng 4 số khi chứa \\(-3; -2; -1; 0\\) mà không chứa 1, tức \\(0 \\le m < 1\\): chỉ \\(m = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Lớp 10B có 45 học sinh, mỗi bạn giỏi ít nhất một trong hai môn Toán và Lí. Có 30 bạn giỏi Toán và 25 bạn giỏi Lí. Hỏi có bao nhiêu bạn giỏi cả hai môn?",
   "ans": 10.0,
   "sol": "\\(30 + 25 - 45 = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A = (0;\\,2m)\\) và \\(B = (m + 1;\\,10)\\) với \\(m > 0\\). Tổng các giá trị nguyên của \\(m\\) để \\(A \\cap B\\) là một khoảng có độ dài bằng 3 là bao nhiêu?",
   "ans": 10.0,
   "sol": "Giao là \\((m + 1;\\,\\min(2m, 10))\\). Nếu \\(2m \\le 10\\): độ dài \\(m - 1 = 3\\), \\(m = 4\\). Nếu \\(2m > 10\\): độ dài \\(10 - (m + 1) = 3\\), \\(m = 6\\). Tổng \\(4 + 6 = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Trong 100 người khách của một quán, 60 người gọi cà phê, 45 người gọi bánh, 25 người gọi trà; 20 người gọi cà phê và bánh, 10 người gọi bánh và trà, 8 người gọi cà phê và trà, 5 người gọi cả ba. Có bao nhiêu người không gọi món nào trong ba món trên?",
   "ans": 3.0,
   "sol": "Số người gọi ít nhất một món: \\(60 + 45 + 25 - 20 - 10 - 8 + 5 = 97\\). Không gọi món nào: 3."
  },
  {
   "lv": "VDC",
   "q": "Cho các tập \\(A = [1;\\,10]\\), \\(B = [m;\\,m + 4]\\) và \\(C = [2m;\\,+\\infty)\\). Có bao nhiêu số nguyên \\(m\\) để \\(B \\subset A\\) và \\(B \\cap C \\ne \\varnothing\\)?",
   "ans": 4.0,
   "sol": "\\(B \\subset A \\Leftrightarrow 1 \\le m \\le 6\\). \\(B \\cap C \\ne \\varnothing \\Leftrightarrow 2m \\le m + 4 \\Leftrightarrow m \\le 4\\). Vậy \\(m \\in \\{1; 2; 3; 4\\}\\)."
  }
 ]
};
export default E;
