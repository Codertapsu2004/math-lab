import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-18",
 "lid": "12-18",
 "g": 12,
 "t": "Đề luyện sau Bài 18: Xác suất có điều kiện",
 "sub": "Định nghĩa, công thức tính xác suất có điều kiện và công thức nhân xác suất",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Với \\(P(B) > 0\\), xác suất của \\(A\\) với điều kiện \\(B\\) là",
   "opts": [
    "P(A \\mid B) = \\dfrac{P(AB)}{P(B)}",
    "P(A \\mid B) = \\dfrac{P(AB)}{P(A)}",
    "P(A \\mid B) = P(A)P(B)",
    "P(A \\mid B) = P(A) + P(B)"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Công thức nhân xác suất là",
   "opts": [
    "P(AB) = P(B) \\cdot P(A \\mid B)",
    "P(AB) = P(A) + P(B)",
    "P(AB) = \\dfrac{P(A)}{P(B)}",
    "P(AB) = P(A \\mid B)"
   ],
   "ans": 0,
   "sol": "Từ định nghĩa xác suất có điều kiện."
  },
  {
   "lv": "TH",
   "q": "Cho \\(P(AB) = 0{,}2\\), \\(P(B) = 0{,}5\\). Khi đó \\(P(A \\mid B)\\) bằng",
   "opts": [
    "0{,}4",
    "0{,}1",
    "0{,}7",
    "2{,}5"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}2}{0{,}5}\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc. Biết số chấm là số chẵn, xác suất để ra mặt 6 chấm là",
   "opts": [
    "\\dfrac{1}{3}",
    "\\dfrac{1}{6}",
    "\\dfrac{1}{2}",
    "\\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "Ba khả năng 2, 4, 6."
  },
  {
   "lv": "TH",
   "q": "Một hộp có 5 bi đỏ và 3 bi xanh. Lấy lần lượt hai bi không hoàn lại. Biết lần đầu lấy được bi đỏ, xác suất lần hai lấy được bi đỏ là",
   "opts": [
    "\\dfrac{4}{7}",
    "\\dfrac{5}{8}",
    "\\dfrac{5}{7}",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Còn 4 bi đỏ trong 7 bi."
  },
  {
   "lv": "TH",
   "q": "Lớp 12A có 40 học sinh, 25 bạn thích Toán, 10 bạn thích cả Toán và Văn. Chọn một bạn thích Toán, xác suất bạn đó cũng thích Văn là",
   "opts": [
    "\\dfrac{2}{5}",
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "\\dfrac{5}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{10}{25}\\)."
  },
  {
   "lv": "TH",
   "q": "Với hộp bi ở câu 5, xác suất cả hai lần đều lấy được bi đỏ là",
   "opts": [
    "\\dfrac{5}{14}",
    "\\dfrac{25}{64}",
    "\\dfrac{4}{7}",
    "\\dfrac{5}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{5}{8} \\cdot \\dfrac{4}{7}\\)."
  },
  {
   "lv": "VD",
   "q": "Gieo hai con xúc xắc. Biết tổng số chấm bằng 8, xác suất để có ít nhất một con ra mặt 6 chấm là",
   "opts": [
    "\\dfrac{2}{5}",
    "\\dfrac{11}{36}",
    "\\dfrac{1}{5}",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "Các kết quả \\((2; 6), (3; 5), (4; 4), (5; 3), (6; 2)\\); có 2 kết quả chứa 6."
  },
  {
   "lv": "VD",
   "q": "Hai biến cố \\(A\\), \\(B\\) với \\(P(B) > 0\\) là độc lập khi và chỉ khi",
   "opts": [
    "P(A \\mid B) = P(A)",
    "P(A \\mid B) = P(B)",
    "P(A \\mid B) = 0",
    "P(A \\mid B) = 1"
   ],
   "ans": 0,
   "sol": "\\(P(AB) = P(A)P(B)\\)."
  },
  {
   "lv": "VD",
   "q": "Một gia đình có hai con. Biết gia đình có ít nhất một con trai, xác suất cả hai con đều là trai là (coi khả năng sinh trai, gái như nhau)",
   "opts": [
    "\\dfrac{1}{3}",
    "\\dfrac{1}{2}",
    "\\dfrac{1}{4}",
    "\\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "Ba khả năng như nhau: TT, TG, GT."
  },
  {
   "lv": "VDC",
   "q": "Một kho hàng có 60% sản phẩm của máy I và 40% của máy II. Tỉ lệ phế phẩm của máy I là 5%. Lấy ngẫu nhiên một sản phẩm, xác suất sản phẩm đó do máy I sản xuất và là phế phẩm là",
   "opts": [
    "0{,}03",
    "0{,}05",
    "0{,}6",
    "0{,}02"
   ],
   "ans": 0,
   "sol": "\\(0{,}6 \\cdot 0{,}05\\)."
  },
  {
   "lv": "VDC",
   "q": "Rút lần lượt hai thẻ, không hoàn lại, từ 9 thẻ đánh số 1 đến 9. Biết thẻ đầu ghi số chẵn, xác suất tổng hai số là số chẵn là",
   "opts": [
    "\\dfrac{3}{8}",
    "\\dfrac{4}{9}",
    "\\dfrac{1}{2}",
    "\\dfrac{5}{8}"
   ],
   "ans": 0,
   "sol": "Thẻ thứ hai phải chẵn: còn 3 thẻ chẵn trong 8 thẻ."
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
   "q": "Lớp 12A có 40 học sinh, 25 bạn thích Toán, 20 bạn thích Văn, 10 bạn thích cả hai. Chọn ngẫu nhiên một bạn; \\(A\\) là biến cố \"thích Toán\", \\(B\\) là biến cố \"thích Văn\".",
   "it": [
    [
     "\\(P(A) = \\dfrac{1}{2}\\).",
     false
    ],
    [
     "\\(P(AB) = \\dfrac{1}{4}\\).",
     true
    ],
    [
     "\\(P(B \\mid A) = \\dfrac{2}{5}\\).",
     true
    ],
    [
     "\\(P(A \\mid B) = \\dfrac{2}{5}\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(P(A) = \\dfrac{5}{8}\\). d) \\(\\dfrac{10}{20} = \\dfrac{1}{2}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một hộp có 5 bi đỏ và 3 bi xanh. Lấy lần lượt hai bi không hoàn lại.",
   "it": [
    [
     "Xác suất lần đầu lấy được bi đỏ là \\(\\dfrac{5}{8}\\).",
     true
    ],
    [
     "Biết lần đầu đỏ, xác suất lần hai đỏ là \\(\\dfrac{5}{8}\\).",
     false
    ],
    [
     "Xác suất cả hai bi đều đỏ là \\(\\dfrac{25}{64}\\).",
     false
    ],
    [
     "Biết lần đầu đỏ, xác suất lần hai xanh là \\(\\dfrac{3}{7}\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Biết lần đầu đỏ, xác suất lần hai đỏ là \\(\\dfrac{4}{7}\\). c) Sai, đúng là: Xác suất cả hai bi đều đỏ là \\(\\dfrac{5}{14}\\). d) Còn 3 bi xanh trong 7 bi: \\(\\dfrac{3}{7}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Gieo hai con xúc xắc. Gọi \\(A\\) là biến cố \"tổng số chấm bằng 8\", \\(B\\) là biến cố \"có ít nhất một con ra mặt 6 chấm\".",
   "it": [
    [
     "\\(n(A) = 6\\).",
     false
    ],
    [
     "\\(n(AB) = 2\\).",
     true
    ],
    [
     "\\(P(B \\mid A) = \\dfrac{2}{11}\\).",
     false
    ],
    [
     "\\(P(A \\mid B) = \\dfrac{2}{11}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(n(A) = 5\\). c) Sai, đúng là: \\(P(B \\mid A) = \\dfrac{2}{5}\\). d) \\(n(B) = 11\\), \\(P(A \\mid B) = \\dfrac{2}{11}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ở một trường, 60% học sinh đi học bằng xe đạp. Trong số học sinh đi xe đạp, 30% từng đi học muộn; trong số học sinh không đi xe đạp, 10% từng đi học muộn. Chọn ngẫu nhiên một học sinh.",
   "it": [
    [
     "Xác suất học sinh đó đi xe đạp và từng đi muộn là 0,18.",
     true
    ],
    [
     "Xác suất học sinh đó không đi xe đạp và từng đi muộn là 0,1.",
     false
    ],
    [
     "Biết học sinh đó đi xe đạp, xác suất từng đi muộn là 0,18.",
     false
    ],
    [
     "Xác suất học sinh đó từng đi học muộn là 0,3.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Xác suất học sinh đó không đi xe đạp và từng đi muộn là 0,04. c) Sai, đúng là: Biết học sinh đó đi xe đạp, xác suất từng đi muộn là 0,3. d) \\(0{,}18 + 0{,}04 = 0{,}22\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(P(AB) = 0{,}12\\), \\(P(A) = 0{,}4\\). Tính \\(P(B \\mid A)\\).",
   "ans": 0.3,
   "sol": "\\(\\dfrac{0{,}12}{0{,}4} = 0{,}3\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(P(B) = 0{,}6\\), \\(P(A \\mid B) = 0{,}5\\). Tính \\(P(AB)\\).",
   "ans": 0.3,
   "sol": "\\(0{,}6 \\cdot 0{,}5\\)."
  },
  {
   "lv": "VD",
   "q": "Gieo một con xúc xắc. Biết số chấm là số chẵn, tính xác suất số chấm không nhỏ hơn 4 (làm tròn đến hàng phần trăm).",
   "ans": 0.67,
   "sol": "\\(\\{4; 6\\}\\) trong \\(\\{2; 4; 6\\}\\)."
  },
  {
   "lv": "VD",
   "q": "Gia đình có ba con, biết có ít nhất một con gái. Tính xác suất cả ba con đều là gái (làm tròn đến hàng phần trăm, coi khả năng sinh trai, gái như nhau).",
   "ans": 0.14,
   "sol": "\\(\\dfrac{1/8}{7/8} = \\dfrac{1}{7}\\)."
  },
  {
   "lv": "VD",
   "q": "Một hộp có 5 bi đỏ và 3 bi xanh. Lấy lần lượt hai bi không hoàn lại. Tính xác suất cả hai bi đều đỏ (làm tròn đến hàng phần trăm).",
   "ans": 0.36,
   "sol": "\\(\\dfrac{5}{14}\\)."
  },
  {
   "lv": "VDC",
   "q": "Gieo hai con xúc xắc. Biết có ít nhất một con ra mặt 6 chấm, tính xác suất tổng số chấm bằng 8 (làm tròn đến hàng phần trăm).",
   "ans": 0.18,
   "sol": "\\(\\dfrac{2}{11}\\)."
  }
 ]
};
export default E;
