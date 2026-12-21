import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-29",
 "lid": "11-29",
 "g": 11,
 "t": "Đề luyện sau Bài 29: Công thức cộng xác suất",
 "sub": "Công thức cộng cho hai biến cố xung khắc và hai biến cố bất kì",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nếu \\(A\\) và \\(B\\) là hai biến cố xung khắc thì \\(P(A \\cup B)\\) bằng",
   "opts": [
    "P(A) + P(B)",
    "P(A) \\cdot P(B)",
    "P(A) - P(B)",
    "1 - P(A)P(B)"
   ],
   "ans": 0,
   "sol": "Công thức cộng cho hai biến cố xung khắc."
  },
  {
   "lv": "NB",
   "q": "Với hai biến cố bất kì \\(A\\), \\(B\\), \\(P(A \\cup B)\\) bằng",
   "opts": [
    "P(A) + P(B) - P(AB)",
    "P(A) + P(B)",
    "P(A) + P(B) + P(AB)",
    "P(A)P(B)"
   ],
   "ans": 0,
   "sol": "Công thức cộng xác suất."
  },
  {
   "lv": "TH",
   "q": "Cho hai biến cố xung khắc \\(A\\), \\(B\\) với \\(P(A) = 0{,}4\\), \\(P(B) = 0{,}3\\). Khi đó \\(P(A \\cup B)\\) bằng",
   "opts": [
    "0{,}7",
    "0{,}12",
    "0{,}58",
    "0{,}1"
   ],
   "ans": 0,
   "sol": "\\(0{,}4 + 0{,}3\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(P(A) = 0{,}5\\), \\(P(B) = 0{,}4\\), \\(P(AB) = 0{,}2\\). Khi đó \\(P(A \\cup B)\\) bằng",
   "opts": [
    "0{,}7",
    "0{,}9",
    "1{,}1",
    "0{,}2"
   ],
   "ans": 0,
   "sol": "\\(0{,}5 + 0{,}4 - 0{,}2\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc. Xác suất để số chấm là số chẵn hoặc không nhỏ hơn 5 là",
   "opts": [
    "\\dfrac{2}{3}",
    "\\dfrac{5}{6}",
    "\\dfrac{1}{2}",
    "\\dfrac{1}{6}"
   ],
   "ans": 0,
   "sol": "Các kết quả 2, 4, 5, 6."
  },
  {
   "lv": "TH",
   "q": "Chọn ngẫu nhiên một số từ 1 đến 20. Xác suất để số đó chia hết cho 2 hoặc cho 3 là",
   "opts": [
    "\\dfrac{13}{20}",
    "\\dfrac{4}{5}",
    "\\dfrac{1}{2}",
    "\\dfrac{3}{10}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{10 + 6 - 3}{20}\\)."
  },
  {
   "lv": "TH",
   "q": "Với biến cố \\(A\\) bất kì, \\(P(\\overline A)\\) bằng",
   "opts": [
    "1 - P(A)",
    "P(A)",
    "1 + P(A)",
    "P(A) - 1"
   ],
   "ans": 0,
   "sol": "Công thức xác suất của biến cố đối."
  },
  {
   "lv": "VD",
   "q": "Một hộp có 4 bi đỏ, 5 bi xanh và 3 bi vàng. Lấy ngẫu nhiên 2 bi. Xác suất để 2 bi cùng màu là",
   "opts": [
    "\\dfrac{19}{66}",
    "\\dfrac{1}{3}",
    "\\dfrac{47}{66}",
    "\\dfrac{5}{33}"
   ],
   "ans": 0,
   "sol": "Ba biến cố \"cùng đỏ\", \"cùng xanh\", \"cùng vàng\" xung khắc: \\(\\dfrac{6 + 10 + 3}{66}\\)."
  },
  {
   "lv": "VD",
   "q": "Lớp 11A có 40 học sinh, trong đó 25 bạn thích Toán, 20 bạn thích Văn, 10 bạn thích cả hai. Chọn ngẫu nhiên một bạn. Xác suất bạn đó thích ít nhất một trong hai môn là",
   "opts": [
    "\\dfrac{7}{8}",
    "\\dfrac{9}{8}",
    "\\dfrac{1}{4}",
    "\\dfrac{5}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{25 + 20 - 10}{40}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(P(A \\cup B) = 0{,}8\\), \\(P(A) = 0{,}5\\), \\(P(B) = 0{,}6\\). Khi đó \\(P(AB)\\) bằng",
   "opts": [
    "0{,}3",
    "0{,}1",
    "0{,}2",
    "0{,}4"
   ],
   "ans": 0,
   "sol": "\\(0{,}5 + 0{,}6 - 0{,}8\\)."
  },
  {
   "lv": "VDC",
   "q": "Gieo hai con xúc xắc. Xác suất để tổng số chấm bằng 7 hoặc có ít nhất một con ra mặt 6 chấm là",
   "opts": [
    "\\dfrac{5}{12}",
    "\\dfrac{17}{36}",
    "\\dfrac{1}{3}",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{6}{36} + \\dfrac{11}{36} - \\dfrac{2}{36}\\)."
  },
  {
   "lv": "VDC",
   "q": "Chọn ngẫu nhiên 3 học sinh từ một nhóm gồm 5 nam và 4 nữ. Xác suất để 3 bạn được chọn có cả nam và nữ là",
   "opts": [
    "\\dfrac{5}{6}",
    "\\dfrac{1}{6}",
    "\\dfrac{2}{3}",
    "\\dfrac{10}{21}"
   ],
   "ans": 0,
   "sol": "\\(1 - \\dfrac{C_5^3 + C_4^3}{C_9^3} = 1 - \\dfrac{14}{84}\\)."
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
   "q": "Gieo hai con xúc xắc. Gọi \\(A\\) là biến cố \"tổng số chấm bằng 7\", \\(B\\) là biến cố \"hai con ra số chấm bằng nhau\".",
   "it": [
    [
     "\\(n(A) = 6\\).",
     true
    ],
    [
     "\\(n(B) = 12\\).",
     false
    ],
    [
     "\\(A\\) và \\(B\\) xung khắc.",
     true
    ],
    [
     "\\(P(A \\cup B) = \\dfrac{1}{3}\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(n(B) = 6\\). c) Hai số bằng nhau có tổng chẵn. d) \\(\\dfrac{6 + 6}{36} = \\dfrac{1}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hai biến cố \\(A\\), \\(B\\) với \\(P(A) = 0{,}6\\), \\(P(B) = 0{,}5\\), \\(P(A \\cup B) = 0{,}8\\).",
   "it": [
    [
     "\\(P(AB) = 0{,}3\\).",
     true
    ],
    [
     "\\(A\\) và \\(B\\) độc lập.",
     true
    ],
    [
     "\\(P(\\overline A) = 0{,}6\\).",
     false
    ],
    [
     "\\(A\\) và \\(B\\) xung khắc.",
     false
    ]
   ],
   "sol": "b) \\(P(AB) = 0{,}3 = 0{,}6 \\cdot 0{,}5\\). c) Sai, đúng là: \\(P(\\overline A) = 0{,}4\\). d) \\(P(AB) \\ne 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chọn ngẫu nhiên một thẻ từ 20 thẻ đánh số từ 1 đến 20.",
   "it": [
    [
     "Xác suất số trên thẻ chia hết cho 4 là \\(\\dfrac{1}{5}\\).",
     false
    ],
    [
     "Xác suất số trên thẻ chia hết cho 5 là \\(\\dfrac{1}{4}\\).",
     false
    ],
    [
     "Xác suất số trên thẻ chia hết cho cả 4 và 5 là \\(\\dfrac{1}{20}\\).",
     true
    ],
    [
     "Xác suất số trên thẻ chia hết cho 4 hoặc 5 là \\(\\dfrac{2}{5}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất số trên thẻ chia hết cho 4 là \\(\\dfrac{1}{4}\\). b) Sai, đúng là: Xác suất số trên thẻ chia hết cho 5 là \\(\\dfrac{1}{5}\\). d) \\(\\dfrac{5 + 4 - 1}{20} = \\dfrac{2}{5}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Trong một khu dân cư, 60% số hộ đọc báo A, 40% đọc báo B và 20% đọc cả hai. Chọn ngẫu nhiên một hộ.",
   "it": [
    [
     "Xác suất hộ đó đọc ít nhất một loại báo là 0,8.",
     true
    ],
    [
     "Xác suất hộ đó không đọc loại báo nào là 0,2.",
     true
    ],
    [
     "Xác suất hộ đó chỉ đọc báo A là 0,4.",
     true
    ],
    [
     "Xác suất hộ đó chỉ đọc đúng một loại báo là 0,4.",
     false
    ]
   ],
   "sol": "d) Chỉ đọc A: 0,4; chỉ đọc B: 0,2; tổng 0,6."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hai biến cố xung khắc \\(A\\), \\(B\\) với \\(P(A) = 0{,}35\\), \\(P(B) = 0{,}45\\). Tính \\(P(A \\cup B)\\).",
   "ans": 0.8,
   "sol": "\\(0{,}35 + 0{,}45\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(P(A) = 0{,}7\\), \\(P(B) = 0{,}5\\), \\(P(A \\cup B) = 0{,}9\\). Tính \\(P(AB)\\).",
   "ans": 0.3,
   "sol": "\\(0{,}7 + 0{,}5 - 0{,}9\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một số từ 1 đến 50. Tính xác suất số đó chia hết cho 4 hoặc 6.",
   "ans": 0.32,
   "sol": "Chia hết cho 4: 12 số; cho 6: 8 số; cho 12: 4 số. \\(\\dfrac{12 + 8 - 4}{50} = 0{,}32\\)."
  },
  {
   "lv": "VD",
   "q": "Một hộp có 3 bi đỏ, 4 bi xanh và 5 bi vàng. Lấy ngẫu nhiên 3 bi. Tính xác suất 3 bi cùng màu (làm tròn đến hàng phần trăm).",
   "ans": 0.07,
   "sol": "\\(\\dfrac{C_3^3 + C_4^3 + C_5^3}{C_{12}^3} = \\dfrac{15}{220} \\approx 0{,}07\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên 4 học sinh từ 6 nam và 3 nữ. Tính xác suất để có ít nhất một nữ (làm tròn đến hàng phần trăm).",
   "ans": 0.88,
   "sol": "\\(1 - \\dfrac{C_6^4}{C_9^4} = 1 - \\dfrac{15}{126} \\approx 0{,}88\\)."
  },
  {
   "lv": "VDC",
   "q": "Gieo hai con xúc xắc. Tính xác suất để tổng số chấm chia hết cho 3 hoặc có ít nhất một con ra mặt 1 chấm (làm tròn đến hàng phần trăm).",
   "ans": 0.53,
   "sol": "Tổng chia hết cho 3: 12 kết quả; có mặt 1: 11 kết quả; cả hai: \\((1; 2), (2; 1), (1; 5), (5; 1)\\) là 4 kết quả. \\(P = \\dfrac{12 + 11 - 4}{36} = \\dfrac{19}{36} \\approx 0{,}53\\)."
  }
 ]
};
export default E;
