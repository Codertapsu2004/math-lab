import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-28",
 "lid": "11-28",
 "g": 11,
 "t": "Đề luyện sau Bài 28: Biến cố hợp, biến cố giao, biến cố độc lập",
 "sub": "Biến cố hợp, giao, xung khắc và hai biến cố độc lập",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Biến cố \\(A \\cup B\\) xảy ra khi",
   "opts": [
    "\\text{$A$ xảy ra hoặc $B$ xảy ra}",
    "\\text{Cả $A$ và $B$ cùng xảy ra}",
    "\\text{$A$ và $B$ đều không xảy ra}",
    "\\text{$A$ xảy ra và $B$ không xảy ra}"
   ],
   "ans": 0,
   "sol": "Định nghĩa biến cố hợp."
  },
  {
   "lv": "NB",
   "q": "Biến cố \\(A \\cap B\\) xảy ra khi",
   "opts": [
    "\\text{Cả $A$ và $B$ cùng xảy ra}",
    "\\text{$A$ xảy ra hoặc $B$ xảy ra}",
    "\\text{Ít nhất một trong hai biến cố không xảy ra}",
    "\\text{Chỉ $A$ xảy ra}"
   ],
   "ans": 0,
   "sol": "Định nghĩa biến cố giao."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc cân đối. Gọi \\(A\\) là biến cố \"số chấm chẵn\", \\(B\\) là biến cố \"số chấm không nhỏ hơn 4\". Biến cố \\(A \\cap B\\) là",
   "opts": [
    "\\{4; 6\\}",
    "\\{2; 4; 5; 6\\}",
    "\\{4; 5; 6\\}",
    "\\{6\\}"
   ],
   "ans": 0,
   "sol": "\\(\\{2; 4; 6\\} \\cap \\{4; 5; 6\\}\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc cân đối. Gọi \\(A\\) là biến cố \"số chấm chẵn\", \\(B\\) là biến cố \"số chấm không nhỏ hơn 4\". Biến cố \\(A \\cup B\\) là",
   "opts": [
    "\\{2; 4; 5; 6\\}",
    "\\{4; 6\\}",
    "\\{2; 4; 6\\}",
    "\\{1; 2; 3; 4; 5; 6\\}"
   ],
   "ans": 0,
   "sol": "\\(\\{2; 4; 6\\} \\cup \\{4; 5; 6\\}\\)."
  },
  {
   "lv": "TH",
   "q": "Hai biến cố \\(A\\) và \\(B\\) được gọi là xung khắc nếu",
   "opts": [
    "A \\cap B = \\varnothing",
    "A \\cup B = \\Omega",
    "P(AB) = P(A)P(B)",
    "\\text{$A = \\overline B$ và $A \\ne \\varnothing$}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "TH",
   "q": "Hai biến cố \\(A\\) và \\(B\\) được gọi là độc lập nếu",
   "opts": [
    "\\text{Việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng đến xác suất của biến cố kia}",
    "\\text{Chúng không cùng xảy ra}",
    "\\text{Hợp của chúng là biến cố chắc chắn}",
    "\\text{Chúng có cùng xác suất}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "TH",
   "q": "Gieo một đồng xu hai lần. Gọi \\(A\\) là biến cố \"lần đầu xuất hiện mặt sấp\", \\(B\\) là biến cố \"lần hai xuất hiện mặt sấp\". Khẳng định nào đúng?",
   "opts": [
    "\\text{$A$ và $B$ độc lập}",
    "\\text{$A$ và $B$ xung khắc}",
    "\\text{$A$ và $B$ đối nhau}",
    "\\text{$A \\cup B$ là biến cố chắc chắn}"
   ],
   "ans": 0,
   "sol": "Kết quả lần gieo này không ảnh hưởng lần gieo kia."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một thẻ từ 20 thẻ đánh số từ 1 đến 20. Gọi \\(A\\) là biến cố \"số trên thẻ chia hết cho 2\", \\(B\\) là biến cố \"số trên thẻ chia hết cho 3\". Số kết quả thuận lợi cho \\(A \\cap B\\) là",
   "opts": [
    "3",
    "2",
    "4",
    "13"
   ],
   "ans": 0,
   "sol": "Các số chia hết cho 6: 6, 12, 18."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một thẻ từ 20 thẻ đánh số từ 1 đến 20. Gọi \\(A\\) là biến cố \"số trên thẻ chia hết cho 2\", \\(B\\) là biến cố \"số trên thẻ chia hết cho 3\". Số kết quả thuận lợi cho \\(A \\cup B\\) là",
   "opts": [
    "13",
    "16",
    "10",
    "3"
   ],
   "ans": 0,
   "sol": "\\(10 + 6 - 3 = 13\\)."
  },
  {
   "lv": "VD",
   "q": "Nếu \\(A\\) và \\(B\\) là hai biến cố độc lập thì khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{$\\overline A$ và $B$ cũng độc lập}",
    "\\text{$A$ và $B$ xung khắc}",
    "\\text{$\\overline A$ và $B$ xung khắc}",
    "\\text{$A \\cup B$ là biến cố chắc chắn}"
   ],
   "ans": 0,
   "sol": "Tính chất của hai biến cố độc lập."
  },
  {
   "lv": "VDC",
   "q": "Gieo hai con xúc xắc cân đối. Gọi \\(A\\) là biến cố \"tổng số chấm bằng 7\", \\(B\\) là biến cố \"con thứ nhất ra mặt 1 chấm\". Khẳng định nào đúng?",
   "opts": [
    "\\text{$A$ và $B$ độc lập}",
    "\\text{$A$ và $B$ xung khắc}",
    "A \\subset B",
    "P(A \\cap B) = \\dfrac{1}{6}"
   ],
   "ans": 0,
   "sol": "\\(P(A) = P(B) = \\dfrac{1}{6}\\), \\(P(AB) = \\dfrac{1}{36} = P(A)P(B)\\)."
  },
  {
   "lv": "VDC",
   "q": "Một hộp có 5 bi đỏ và 3 bi xanh. Lấy lần lượt hai bi, không hoàn lại. Gọi \\(A\\) là biến cố \"bi lấy lần đầu màu đỏ\", \\(B\\) là biến cố \"bi lấy lần hai màu đỏ\". Khẳng định nào đúng?",
   "opts": [
    "\\text{$A$ và $B$ không độc lập}",
    "\\text{$A$ và $B$ độc lập}",
    "\\text{$A$ và $B$ xung khắc}",
    "\\text{$A$ và $B$ đối nhau}"
   ],
   "ans": 0,
   "sol": "Nếu \\(A\\) xảy ra thì xác suất của \\(B\\) là \\(\\dfrac{4}{7}\\), nếu \\(A\\) không xảy ra thì là \\(\\dfrac{5}{7}\\)."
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
   "q": "Gieo một con xúc xắc cân đối. Gọi \\(A\\) là biến cố \"số chấm chẵn\", \\(B\\) là biến cố \"số chấm không nhỏ hơn 4\". ",
   "it": [
    [
     "\\(A \\cap B = \\{4; 6\\}\\).",
     true
    ],
    [
     "\\(A \\cup B\\) có 4 kết quả.",
     true
    ],
    [
     "\\(A\\) và \\(B\\) xung khắc.",
     false
    ],
    [
     "Biến cố đối của \\(A\\) là \"số chấm lẻ\".",
     true
    ]
   ],
   "sol": "c) \\(A \\cap B \\ne \\varnothing\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Lớp 11A có 40 học sinh, trong đó 25 bạn thích Toán, 20 bạn thích Văn, 10 bạn thích cả hai môn. Gọi \\(A\\), \\(B\\) lần lượt là tập học sinh thích Toán, thích Văn.",
   "it": [
    [
     "\\(n(A \\cap B) = 10\\).",
     true
    ],
    [
     "\\(n(A \\cup B) = 45\\).",
     false
    ],
    [
     "Có 5 học sinh không thích môn nào trong hai môn.",
     true
    ],
    [
     "\\(A\\) và \\(B\\) xung khắc.",
     false
    ]
   ],
   "sol": "b) Sai: \\(25 + 20 - 10\\). d) Có 10 bạn thích cả hai môn."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Gieo một đồng xu ba lần. Gọi \\(A\\) là biến cố \"lần đầu xuất hiện mặt sấp\", \\(B\\) là biến cố \"có ít nhất hai lần xuất hiện mặt sấp\".",
   "it": [
    [
     "Không gian mẫu có 6 phần tử.",
     false
    ],
    [
     "\\(n(A) = 4\\).",
     true
    ],
    [
     "\\(n(A \\cap B) = 3\\).",
     true
    ],
    [
     "\\(A\\) và \\(B\\) không độc lập.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Không gian mẫu có 8 phần tử. c) \\(SSS, SSN, SNS\\). d) \\(P(AB) = \\dfrac{3}{8} \\ne \\dfrac{1}{2} \\cdot \\dfrac{1}{2}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hai xạ thủ cùng bắn vào một bia, mỗi người một viên, độc lập với nhau. Xác suất trúng của người thứ nhất và thứ hai lần lượt là 0,8 và 0,7.",
   "it": [
    [
     "Biến cố \"người thứ nhất trúng\" và biến cố \"người thứ hai trúng\" xung khắc.",
     false
    ],
    [
     "Xác suất cả hai cùng trúng là 0,56.",
     true
    ],
    [
     "Xác suất cả hai cùng trượt là 0,1.",
     false
    ],
    [
     "Xác suất chỉ có đúng một người trúng là 0,24.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Biến cố \"người thứ nhất trúng\" và \"người thứ hai trúng\" độc lập. c) Sai, đúng là: Xác suất cả hai cùng trượt là 0,06. d) \\(0{,}8 \\cdot 0{,}3 + 0{,}2 \\cdot 0{,}7 = 0{,}38\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Chọn ngẫu nhiên một thẻ từ 40 thẻ đánh số từ 1 đến 40. Gọi \\(A\\) là biến cố \"số trên thẻ chia hết cho 4\", \\(B\\) là biến cố \"số trên thẻ chia hết cho 5\". Có bao nhiêu kết quả thuận lợi cho \\(A \\cap B\\)?",
   "ans": 2.0,
   "sol": "Các số chia hết cho 20: 20, 40."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một thẻ từ 40 thẻ đánh số từ 1 đến 40. Gọi \\(A\\) là biến cố \"số trên thẻ chia hết cho 4\", \\(B\\) là biến cố \"số trên thẻ chia hết cho 5\". Có bao nhiêu kết quả thuận lợi cho \\(A \\cup B\\)?",
   "ans": 16.0,
   "sol": "\\(10 + 8 - 2\\)."
  },
  {
   "lv": "VD",
   "q": "Lớp 11B có 50 học sinh, trong đó 28 bạn thích bóng đá, 20 bạn thích cầu lông, 8 bạn thích cả hai môn. Có bao nhiêu học sinh không thích môn nào trong hai môn?",
   "ans": 10.0,
   "sol": "Số bạn thích ít nhất một môn: \\(28 + 20 - 8 = 40\\). Không thích môn nào: \\(50 - 40 = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Gieo một đồng xu ba lần. Gọi \\(A\\) là biến cố \"lần đầu xuất hiện mặt sấp\", \\(B\\) là biến cố \"có ít nhất hai lần xuất hiện mặt sấp\". Tính \\(n(A \\cup B)\\).",
   "ans": 5.0,
   "sol": "\\(4 + 4 - 3 = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hai biến cố độc lập \\(A\\), \\(B\\) với \\(P(A) = 0{,}6\\), \\(P(B) = 0{,}5\\). Tính \\(P(A \\cap B)\\).",
   "ans": 0.3,
   "sol": "\\(0{,}6 \\cdot 0{,}5\\)."
  },
  {
   "lv": "VDC",
   "q": "Hai xạ thủ cùng bắn vào một bia, độc lập, xác suất trúng lần lượt là 0,8 và 0,7. Tính xác suất có ít nhất một người bắn trúng.",
   "ans": 0.94,
   "sol": "\\(1 - 0{,}2 \\cdot 0{,}3 = 0{,}94\\)."
  }
 ]
};
export default E;
