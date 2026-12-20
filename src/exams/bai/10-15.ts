import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-15",
 "lid": "10-15",
 "g": 10,
 "t": "Đề luyện sau Bài 15: Hàm số",
 "sub": "Khái niệm hàm số, tập xác định, tập giá trị, đồ thị, đồng biến và nghịch biến",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Tập xác định của hàm số \\(y = \\sqrt{x - 2}\\) là",
   "opts": [
    "[2;\\,+\\infty)",
    "(2;\\,+\\infty)",
    "(-\\infty;\\,2]",
    "\\mathbb R"
   ],
   "ans": 0,
   "sol": "Cần \\(x - 2 \\ge 0\\)."
  },
  {
   "lv": "NB",
   "q": "Cho hàm số \\(f(x) = 2x^2 - 3x + 1\\). Giá trị \\(f(-1)\\) bằng",
   "opts": [
    "6",
    "0",
    "-4",
    "2"
   ],
   "ans": 0,
   "sol": "\\(2 + 3 + 1 = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Tập xác định của hàm số \\(y = \\dfrac{x + 1}{x^2 - 4}\\) là",
   "opts": [
    "\\mathbb R \\setminus \\{-2;\\,2\\}",
    "\\mathbb R \\setminus \\{2\\}",
    "\\mathbb R \\setminus \\{-1\\}",
    "(2;\\,+\\infty)"
   ],
   "ans": 0,
   "sol": "Cần \\(x^2 - 4 \\ne 0\\)."
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây thuộc đồ thị hàm số \\(y = \\dfrac{2x - 1}{x + 1}\\)?",
   "opts": [
    "(2;\\,1)",
    "(1;\\,1)",
    "(0;\\,1)",
    "(-2;\\,3)"
   ],
   "ans": 0,
   "sol": "\\(y(2) = \\tfrac33 = 1\\). Kiểm các điểm còn lại: \\(y(1) = \\tfrac12\\), \\(y(0) = -1\\), \\(y(-2) = 5\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = -3x + 5\\)",
   "opts": [
    "\\text{nghịch biến trên $\\mathbb R$}",
    "\\text{đồng biến trên $\\mathbb R$}",
    "\\text{đồng biến trên $(0;\\,+\\infty)$}",
    "\\text{là hàm hằng}"
   ],
   "ans": 0,
   "sol": "Hệ số của \\(x\\) âm."
  },
  {
   "lv": "TH",
   "q": "Cho hàm số có đồ thị như hình bên. Hàm số đồng biến trên khoảng nào?",
   "opts": [
    "(1;\\,+\\infty)",
    "(-\\infty;\\,1)",
    "(-2;\\,+\\infty)",
    "(-1;\\,3)"
   ],
   "ans": 0,
   "sol": "Đồ thị đi lên khi \\(x > 1\\).",
   "fig": "b10-15-dothi"
  },
  {
   "lv": "TH",
   "q": "Với hàm số có đồ thị ở câu 6, tập giá trị của hàm số là",
   "opts": [
    "[-2;\\,+\\infty)",
    "[1;\\,+\\infty)",
    "(-2;\\,+\\infty)",
    "\\mathbb R"
   ],
   "ans": 0,
   "sol": "Điểm thấp nhất của đồ thị có tung độ \\(-2\\).",
   "fig": "b10-15-dothi"
  },
  {
   "lv": "VD",
   "q": "Tập xác định của hàm số \\(y = \\sqrt{3 - x} + \\dfrac{1}{\\sqrt{x + 1}}\\) là",
   "opts": [
    "(-1;\\,3]",
    "[-1;\\,3]",
    "(-1;\\,3)",
    "[-1;\\,3)"
   ],
   "ans": 0,
   "sol": "Cần \\(3 - x \\ge 0\\) và \\(x + 1 > 0\\)."
  },
  {
   "lv": "VD",
   "q": "Giá cước taxi: 12 nghìn đồng cho 1 km đầu, 15 nghìn đồng mỗi km từ km thứ 2 đến km thứ 30, và 11 nghìn đồng mỗi km từ km thứ 31 trở đi. Đi 40 km phải trả",
   "opts": [
    "\\text{557 nghìn đồng}",
    "\\text{547 nghìn đồng}",
    "\\text{600 nghìn đồng}",
    "\\text{462 nghìn đồng}"
   ],
   "ans": 0,
   "sol": "\\(12 + 29 \\cdot 15 + 10 \\cdot 11 = 12 + 435 + 110 = 557\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m\\) để hàm số \\(y = \\sqrt{x - m} + \\sqrt{6 - x}\\) có tập xác định là một đoạn có độ dài không nhỏ hơn 2?",
   "opts": [
    "\\text{vô số}",
    "4",
    "5",
    "0"
   ],
   "ans": 0,
   "sol": "Tập xác định \\([m;\\,6]\\) khi \\(m \\le 6\\). Độ dài \\(6 - m \\ge 2 \\Leftrightarrow m \\le 4\\): vô số số nguyên."
  },
  {
   "lv": "VDC",
   "q": "Tìm \\(m\\) để hàm số \\(y = (m - 2)x + m^2 - 1\\) nghịch biến trên \\(\\mathbb R\\) và đồ thị cắt trục tung tại điểm có tung độ bằng 3.",
   "opts": [
    "m = -2",
    "m = 2",
    "m = \\pm 2",
    "m = 3"
   ],
   "ans": 0,
   "sol": "Nghịch biến: \\(m < 2\\). Tung độ gốc \\(m^2 - 1 = 3\\), \\(m = \\pm 2\\). Vậy \\(m = -2\\)."
  },
  {
   "lv": "VDC",
   "q": "Tập xác định của hàm số \\(y = \\sqrt{\\dfrac{x - 1}{4 - x}}\\) chứa bao nhiêu số nguyên?",
   "opts": [
    "3",
    "4",
    "2",
    "5"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{x - 1}{4 - x} \\ge 0 \\Leftrightarrow 1 \\le x < 4\\): các số 1, 2, 3."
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
   "q": "Cho hàm số \\(f(x) = \\begin{cases} 2x + 1 & \\text{khi } x \\ge 0 \\\\ x^2 & \\text{khi } x < 0 \\end{cases}\\).",
   "it": [
    [
     "\\(f(1) = 3\\).",
     true
    ],
    [
     "\\(f(-2) = -3\\).",
     false
    ],
    [
     "Phương trình \\(f(x) = 4\\) có ba nghiệm.",
     false
    ],
    [
     "Hàm số đồng biến trên \\(\\mathbb R\\).",
     false
    ]
   ],
   "sol": "b) \\(f(-2) = 4\\). c) Sai: \\(x \\ge 0\\): \\(2x + 1 = 4\\), \\(x = 1{,}5\\); \\(x < 0\\): \\(x^2 = 4\\), \\(x = -2\\). d) Trên \\((-\\infty;\\,0)\\) hàm \\(x^2\\) nghịch biến."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một bể nước có 200 lít, mỗi phút vòi chảy thêm vào 15 lít. Gọi \\(V(t)\\) là thể tích nước (lít) sau \\(t\\) phút, bể chứa tối đa 800 lít.",
   "it": [
    [
     "\\(V(t) = 200 + 15t\\).",
     true
    ],
    [
     "Sau 20 phút bể có 300 lít.",
     false
    ],
    [
     "Bể đầy sau 50 phút.",
     false
    ],
    [
     "Tập xác định thích hợp của hàm số là \\([0;\\,40]\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Sau 20 phút bể có 500 lít. c) \\(200 + 15t = 800\\) cho \\(t = 40\\). d) Sau 40 phút bể đầy."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\sqrt{4 - x^2}\\).",
   "it": [
    [
     "Tập xác định là \\((-2;\\,2)\\).",
     false
    ],
    [
     "Tập giá trị là \\([0;\\,2]\\).",
     true
    ],
    [
     "Đồ thị hàm số là nửa đường tròn tâm \\(O\\) bán kính 2 nằm phía trên trục hoành.",
     true
    ],
    [
     "Hàm số đồng biến trên \\([0;\\,2]\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Tập xác định là \\([-2;\\,2]\\). c) \\(y \\ge 0\\) và \\(x^2 + y^2 = 4\\). d) Trên \\([0;\\,2]\\) giá trị giảm từ 2 về 0."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(f(x) = |x - 1| + |x + 3|\\).",
   "it": [
    [
     "\\(f(0) = 2\\).",
     false
    ],
    [
     "\\(f(x) = 4\\) với mọi \\(x \\in [-3;\\,1]\\).",
     true
    ],
    [
     "Giá trị nhỏ nhất của hàm số là 2.",
     false
    ],
    [
     "Phương trình \\(f(x) = 10\\) có đúng hai nghiệm.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(f(0) = 4\\). b) Với \\(-3 \\le x \\le 1\\): \\(1 - x + x + 3 = 4\\). c) Nhỏ nhất bằng 4. d) \\(x > 1\\): \\(2x + 2 = 10\\), \\(x = 4\\); \\(x < -3\\): \\(-2x - 2 = 10\\), \\(x = -6\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(f(x) = \\dfrac{x^2 + 1}{x - 1}\\). Tính \\(f(3)\\).",
   "ans": 5.0,
   "sol": "\\(\\tfrac{10}{2} = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Tập xác định của hàm số \\(y = \\sqrt{x + 3} + \\sqrt{5 - 2x}\\) chứa bao nhiêu số nguyên?",
   "ans": 6.0,
   "sol": "\\(-3 \\le x \\le 2{,}5\\): các số \\(-3; -2; \\ldots; 2\\), có 6 số."
  },
  {
   "lv": "VD",
   "q": "Một hãng điện thoại tính cước: 30 nghìn đồng mỗi tháng nếu gọi không quá 100 phút; mỗi phút vượt thêm tính 500 đồng. Tháng này một người gọi 160 phút. Số tiền phải trả là bao nhiêu nghìn đồng?",
   "ans": 60.0,
   "sol": "\\(30 + 60 \\cdot 0{,}5 = 60\\) nghìn đồng."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10;\\,10]\\) để hàm số \\(y = (2m - 3)x + 4\\) đồng biến trên \\(\\mathbb R\\)?",
   "ans": 9.0,
   "sol": "\\(2m - 3 > 0 \\Leftrightarrow m > 1{,}5\\): \\(m = 2; \\ldots; 10\\), có 9 số."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để hàm số \\(y = \\dfrac{x + 1}{x - 2m + 1}\\) xác định trên khoảng \\((0;\\,1)\\) và \\(m\\) là số nguyên dương nhỏ nhất.",
   "ans": 1.0,
   "sol": "Cần \\(2m - 1 \\notin (0;\\,1)\\), tức \\(m \\le \\tfrac12\\) hoặc \\(m \\ge 1\\). Số nguyên dương nhỏ nhất là \\(m = 1\\)."
  },
  {
   "lv": "VDC",
   "q": "Một cửa hàng in áo tính giá: mỗi áo 80 nghìn đồng nếu in dưới 50 áo, 70 nghìn đồng mỗi áo nếu in từ 50 áo trở lên (giá áp dụng cho cả đơn). Lớp 10A cần ít nhất 44 áo. Số áo nhiều nhất mà lớp có thể đặt sao cho số tiền không vượt quá số tiền in đúng 44 áo là bao nhiêu?",
   "ans": 50,
   "sol": "In 44 áo hết \\(44 \\cdot 80 = 3520\\) nghìn đồng. Với \\(n \\ge 50\\): \\(70n \\le 3520 \\Leftrightarrow n \\le 50{,}2\\), nên \\(n = 50\\) chỉ tốn 3500 nghìn đồng. Nhiều nhất 50 áo."
  }
 ]
};
export default E;
