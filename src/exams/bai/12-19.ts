import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-19",
 "lid": "12-19",
 "g": 12,
 "t": "Đề luyện sau Bài 19: Công thức xác suất toàn phần và công thức Bayes",
 "sub": "Công thức xác suất toàn phần, công thức Bayes và ứng dụng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Với \\(0 < P(B) < 1\\), công thức xác suất toàn phần là",
   "opts": [
    "P(A) = P(B)P(A \\mid B) + P(\\overline B)P(A \\mid \\overline B)",
    "P(A) = P(A \\mid B) + P(A \\mid \\overline B)",
    "P(A) = P(B)P(A \\mid B)",
    "P(A) = P(B) + P(\\overline B)"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "NB",
   "q": "Với \\(P(A) > 0\\), công thức Bayes là",
   "opts": [
    "P(B \\mid A) = \\dfrac{P(B)P(A \\mid B)}{P(A)}",
    "P(B \\mid A) = \\dfrac{P(A)P(B)}{P(A \\mid B)}",
    "P(B \\mid A) = P(A \\mid B)",
    "P(B \\mid A) = P(B)P(A)"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "TH",
   "q": "Một kho có 60% sản phẩm của máy I và 40% của máy II. Tỉ lệ phế phẩm của máy I là 5%, của máy II là 10%. Lấy ngẫu nhiên một sản phẩm. Xác suất lấy được phế phẩm là",
   "opts": [
    "0{,}07",
    "0{,}15",
    "0{,}075",
    "0{,}05"
   ],
   "ans": 0,
   "sol": "\\(0{,}6 \\cdot 0{,}05 + 0{,}4 \\cdot 0{,}1\\)."
  },
  {
   "lv": "TH",
   "q": "Một kho có 60% sản phẩm của máy I và 40% của máy II. Tỉ lệ phế phẩm của máy I là 5%, của máy II là 10%. Lấy ngẫu nhiên một sản phẩm. Biết sản phẩm lấy ra là phế phẩm, xác suất nó do máy I sản xuất là",
   "opts": [
    "\\dfrac{3}{7}",
    "\\dfrac{4}{7}",
    "0{,}6",
    "0{,}05"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}03}{0{,}07}\\)."
  },
  {
   "lv": "TH",
   "q": "Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 1 bi đỏ, 4 bi xanh. Chọn ngẫu nhiên một hộp rồi lấy ngẫu nhiên một bi. Xác suất lấy được bi đỏ là",
   "opts": [
    "0{,}4",
    "0{,}5",
    "0{,}8",
    "0{,}3"
   ],
   "ans": 0,
   "sol": "\\(0{,}5 \\cdot 0{,}6 + 0{,}5 \\cdot 0{,}2\\)."
  },
  {
   "lv": "TH",
   "q": "Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 1 bi đỏ, 4 bi xanh. Chọn ngẫu nhiên một hộp rồi lấy ngẫu nhiên một bi. Biết bi lấy ra màu đỏ, xác suất bi đó từ hộp I là",
   "opts": [
    "\\dfrac{3}{4}",
    "\\dfrac{3}{5}",
    "\\dfrac{1}{2}",
    "\\dfrac{1}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}3}{0{,}4}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(P(B) = 0{,}3\\), \\(P(A \\mid B) = 0{,}8\\), \\(P(A \\mid \\overline B) = 0{,}2\\). Khi đó \\(P(A)\\) bằng",
   "opts": [
    "0{,}38",
    "0{,}24",
    "1",
    "0{,}5"
   ],
   "ans": 0,
   "sol": "\\(0{,}3 \\cdot 0{,}8 + 0{,}7 \\cdot 0{,}2\\)."
  },
  {
   "lv": "VD",
   "q": "Với giả thiết của câu 7, \\(P(B \\mid A)\\) bằng",
   "opts": [
    "\\dfrac{12}{19}",
    "\\dfrac{7}{19}",
    "0{,}8",
    "0{,}24"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}24}{0{,}38}\\)."
  },
  {
   "lv": "VD",
   "q": "Một bệnh có tỉ lệ mắc trong cộng đồng là 1%. Xét nghiệm cho kết quả dương tính với 95% người mắc bệnh và với 5% người không mắc bệnh. Chọn ngẫu nhiên một người đi xét nghiệm. Xác suất người đó có kết quả dương tính là",
   "opts": [
    "0{,}059",
    "0{,}095",
    "0{,}05",
    "0{,}01"
   ],
   "ans": 0,
   "sol": "\\(0{,}01 \\cdot 0{,}95 + 0{,}99 \\cdot 0{,}05\\)."
  },
  {
   "lv": "VD",
   "q": "Một bệnh có tỉ lệ mắc trong cộng đồng là 1%. Xét nghiệm cho kết quả dương tính với 95% người mắc bệnh và với 5% người không mắc bệnh. Chọn ngẫu nhiên một người đi xét nghiệm. Biết người đó dương tính, xác suất người đó thực sự mắc bệnh xấp xỉ",
   "opts": [
    "0{,}161",
    "0{,}95",
    "0{,}5",
    "0{,}01"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}0095}{0{,}059} \\approx 0{,}161\\)."
  },
  {
   "lv": "VDC",
   "q": "Kết quả ở câu 10 cho thấy điều gì?",
   "opts": [
    "\\text{Với bệnh hiếm, phần lớn người dương tính lại không mắc bệnh}",
    "\\text{Xét nghiệm không có giá trị}",
    "\\text{Người dương tính chắc chắn mắc bệnh}",
    "\\text{Tỉ lệ mắc bệnh trong cộng đồng là 16\\%}"
   ],
   "ans": 0,
   "sol": "Số người không bệnh rất lớn nên 5% dương tính giả vẫn nhiều hơn số người bệnh thật."
  },
  {
   "lv": "VDC",
   "q": "Có 40% thư điện tử là thư rác. Từ \"khuyến mãi\" xuất hiện trong 60% thư rác và 5% thư thường. Một thư có từ \"khuyến mãi\"; xác suất đó là thư rác xấp xỉ",
   "opts": [
    "0{,}89",
    "0{,}6",
    "0{,}24",
    "0{,}4"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{0{,}24}{0{,}24 + 0{,}03}\\)."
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
   "q": "Một kho có 60% sản phẩm của máy I và 40% của máy II. Tỉ lệ phế phẩm của máy I là 5%, của máy II là 10%. Lấy ngẫu nhiên một sản phẩm. ",
   "it": [
    [
     "Xác suất lấy được phế phẩm là 0,07.",
     true
    ],
    [
     "Xác suất sản phẩm là phế phẩm biết nó do máy II sản xuất là 0,04.",
     false
    ],
    [
     "Biết lấy được phế phẩm, xác suất nó do máy I sản xuất là \\(\\dfrac{3}{7}\\).",
     true
    ],
    [
     "Biết lấy được phế phẩm, xác suất nó do máy II sản xuất là 0,4.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Xác suất sản phẩm là phế phẩm biết nó do máy II sản xuất là 0,1. d) \\(\\dfrac{0{,}04}{0{,}07} = \\dfrac{4}{7}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 1 bi đỏ, 4 bi xanh. Chọn ngẫu nhiên một hộp rồi lấy ngẫu nhiên một bi. ",
   "it": [
    [
     "Xác suất lấy được bi đỏ biết chọn hộp I là \\(\\dfrac{3}{10}\\).",
     false
    ],
    [
     "Xác suất lấy được bi đỏ là 0,4.",
     true
    ],
    [
     "Biết bi đỏ, xác suất bi từ hộp I là 0,75.",
     true
    ],
    [
     "Biết bi xanh, xác suất bi từ hộp II là \\(\\dfrac{2}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất lấy được bi đỏ biết chọn hộp I là \\(\\dfrac{3}{5}\\). d) \\(P(\\text{xanh}) = 0{,}6\\), \\(\\dfrac{0{,}5 \\cdot 0{,}8}{0{,}6} = \\dfrac{2}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một bệnh có tỉ lệ mắc trong cộng đồng là 1%. Xét nghiệm cho kết quả dương tính với 95% người mắc bệnh và với 5% người không mắc bệnh. Chọn ngẫu nhiên một người đi xét nghiệm. ",
   "it": [
    [
     "Xác suất người đó mắc bệnh là 0,01.",
     true
    ],
    [
     "Xác suất người đó dương tính là 0,059.",
     true
    ],
    [
     "Biết người đó dương tính, xác suất mắc bệnh xấp xỉ 0,95.",
     false
    ],
    [
     "Biết người đó âm tính, xác suất người đó không mắc bệnh lớn hơn 0,99.",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Biết người đó dương tính, xác suất mắc bệnh xấp xỉ 0,161. d) \\(\\dfrac{0{,}99 \\cdot 0{,}95}{0{,}941} \\approx 0{,}9995\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Có 40% thư điện tử là thư rác. Từ \"khuyến mãi\" xuất hiện trong 60% thư rác và 5% thư thường.",
   "it": [
    [
     "Xác suất một thư là thư rác và có từ \"khuyến mãi\" là 0,6.",
     false
    ],
    [
     "Xác suất một thư có từ \"khuyến mãi\" là 0,27.",
     true
    ],
    [
     "Biết thư có từ \"khuyến mãi\", xác suất đó là thư rác xấp xỉ 0,6.",
     false
    ],
    [
     "Biết thư không có từ \"khuyến mãi\", xác suất đó là thư rác lớn hơn 0,4.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất một thư là thư rác và có từ \"khuyến mãi\" là 0,24. c) Sai, đúng là: Biết thư có từ \"khuyến mãi\", xác suất đó là thư rác xấp xỉ 0,89. d) \\(\\dfrac{0{,}4 \\cdot 0{,}4}{0{,}73} \\approx 0{,}219\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Một nhà máy có hai dây chuyền: dây chuyền A làm 70% sản phẩm, dây chuyền B làm 30%. Tỉ lệ đạt chuẩn của A là 90%, của B là 80%. Lấy ngẫu nhiên một sản phẩm. Tính xác suất sản phẩm đạt chuẩn.",
   "ans": 0.87,
   "sol": "\\(0{,}7 \\cdot 0{,}9 + 0{,}3 \\cdot 0{,}8 = 0{,}87\\)."
  },
  {
   "lv": "VD",
   "q": "Một nhà máy có hai dây chuyền: dây chuyền A làm 70% sản phẩm, dây chuyền B làm 30%. Tỉ lệ đạt chuẩn của A là 90%, của B là 80%. Lấy ngẫu nhiên một sản phẩm. Biết sản phẩm không đạt chuẩn, tính xác suất nó do dây chuyền B làm (làm tròn đến hàng phần trăm).",
   "ans": 0.46,
   "sol": "\\(\\dfrac{0{,}3 \\cdot 0{,}2}{0{,}07 + 0{,}06} = \\dfrac{6}{13}\\)."
  },
  {
   "lv": "VD",
   "q": "Hộp I có 2 bi đỏ, 3 bi xanh; hộp II có 4 bi đỏ, 1 bi xanh. Gieo một con xúc xắc: nếu ra mặt 1 chấm thì lấy một bi từ hộp I, ngược lại lấy một bi từ hộp II. Tính xác suất lấy được bi đỏ (làm tròn đến hàng phần trăm).",
   "ans": 0.73,
   "sol": "\\(\\dfrac{1}{6} \\cdot \\dfrac{2}{5} + \\dfrac{5}{6} \\cdot \\dfrac{4}{5} = \\dfrac{11}{15}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(P(B) = 0{,}3\\), \\(P(A \\mid B) = 0{,}8\\), \\(P(A \\mid \\overline B) = 0{,}2\\). Tính \\(P(B \\mid A)\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.63,
   "sol": "\\(\\dfrac{0{,}24}{0{,}38}\\)."
  },
  {
   "lv": "VD",
   "q": "Một bệnh có tỉ lệ mắc 2%. Xét nghiệm dương tính với 90% người mắc bệnh và với 4% người không mắc bệnh. Biết một người dương tính, tính xác suất người đó mắc bệnh (làm tròn đến hàng phần trăm).",
   "ans": 0.31,
   "sol": "\\(\\dfrac{0{,}02 \\cdot 0{,}9}{0{,}018 + 0{,}98 \\cdot 0{,}04} = \\dfrac{0{,}018}{0{,}0572}\\)."
  },
  {
   "lv": "VDC",
   "q": "Có 30% thư điện tử là thư rác. Cụm từ \"trúng thưởng\" xuất hiện trong 50% thư rác và 2% thư thường. Biết một thư có cụm từ đó, tính xác suất đó là thư rác (làm tròn đến hàng phần trăm).",
   "ans": 0.91,
   "sol": "\\(\\dfrac{0{,}15}{0{,}15 + 0{,}7 \\cdot 0{,}02} = \\dfrac{0{,}15}{0{,}164}\\)."
  }
 ]
};
export default E;
