import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-10",
 "lid": "12-10",
 "g": 12,
 "t": "Đề luyện sau Bài 10: Phương sai và độ lệch chuẩn",
 "sub": "Phương sai, độ lệch chuẩn của mẫu số liệu ghép nhóm và ý nghĩa",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Phương sai của mẫu số liệu ghép nhóm với giá trị đại diện \\(c_i\\), tần số \\(n_i\\), cỡ mẫu \\(n\\), số trung bình \\(\\bar x\\) là",
   "opts": [
    "s^2 = \\dfrac{1}{n}\\sum n_i(c_i - \\bar x)^2",
    "s^2 = \\dfrac{1}{n}\\sum n_i(c_i - \\bar x)",
    "s^2 = \\sum n_ic_i^2",
    "s^2 = \\dfrac{1}{n}\\sum (c_i - \\bar x)^2"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Độ lệch chuẩn bằng",
   "opts": [
    "\\text{Căn bậc hai số học của phương sai}",
    "\\text{Bình phương của phương sai}",
    "\\text{Một nửa phương sai}",
    "\\text{Phương sai chia cho cỡ mẫu}"
   ],
   "ans": 0,
   "sol": "\\(s = \\sqrt{s^2}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Số trung bình của mẫu số liệu là",
   "opts": [
    "22{,}5",
    "20",
    "25",
    "21{,}5"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{5 \\cdot 5 + 15 \\cdot 10 + 25 \\cdot 15 + 35 \\cdot 10}{40} = \\dfrac{900}{40}\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 10)",
     "[10; 20)",
     "[20; 30)",
     "[30; 40)"
    ],
    [
     "Tần số",
     "5",
     "10",
     "15",
     "10"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Phương sai của mẫu số liệu là",
   "opts": [
    "93{,}75",
    "9{,}68",
    "600",
    "506{,}25"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{40}\\sum n_ic_i^2 - \\bar x^2 = 600 - 506{,}25\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 10)",
     "[10; 20)",
     "[20; 30)",
     "[30; 40)"
    ],
    [
     "Tần số",
     "5",
     "10",
     "15",
     "10"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Độ lệch chuẩn của mẫu số liệu xấp xỉ",
   "opts": [
    "9{,}68",
    "93{,}75",
    "22{,}5",
    "8{,}5"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{93{,}75}\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 10)",
     "[10; 20)",
     "[20; 30)",
     "[30; 40)"
    ],
    [
     "Tần số",
     "5",
     "10",
     "15",
     "10"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Nếu cộng thêm 5 vào mọi giá trị của một mẫu số liệu thì phương sai",
   "opts": [
    "\\text{Không đổi}",
    "\\text{Tăng thêm 5}",
    "\\text{Tăng thêm 25}",
    "\\text{Gấp 5 lần}"
   ],
   "ans": 0,
   "sol": "Độ lệch so với trung bình không đổi."
  },
  {
   "lv": "TH",
   "q": "Nếu nhân mọi giá trị của một mẫu số liệu với 2 thì độ lệch chuẩn",
   "opts": [
    "\\text{Gấp 2 lần}",
    "\\text{Không đổi}",
    "\\text{Gấp 4 lần}",
    "\\text{Tăng thêm 2}"
   ],
   "ans": 0,
   "sol": "Phương sai gấp 4, độ lệch chuẩn gấp 2."
  },
  {
   "lv": "VD",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Số trung bình của mẫu số liệu là",
   "opts": [
    "22{,}375",
    "22{,}5",
    "23",
    "21{,}75"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{12{,}5 \\cdot 4 + 17{,}5 \\cdot 9 + 22{,}5 \\cdot 15 + 27{,}5 \\cdot 8 + 32{,}5 \\cdot 4}{40} = \\dfrac{895}{40}\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)",
     "[25; 30)",
     "[30; 35)"
    ],
    [
     "Số học sinh",
     "4",
     "9",
     "15",
     "8",
     "4"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Độ lệch chuẩn của mẫu số liệu xấp xỉ",
   "opts": [
    "5{,}53",
    "30{,}61",
    "7{,}03",
    "4{,}03"
   ],
   "ans": 0,
   "sol": "\\(s^2 = \\dfrac{1}{40}\\sum n_ic_i^2 - \\bar x^2 \\approx 30{,}61\\), \\(s \\approx 5{,}53\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)",
     "[25; 30)",
     "[30; 35)"
    ],
    [
     "Số học sinh",
     "4",
     "9",
     "15",
     "8",
     "4"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Hai giống lúa có cùng năng suất trung bình. Độ lệch chuẩn năng suất của giống A là 0,4 tấn/ha, của giống B là 0,9 tấn/ha. Khẳng định nào hợp lí?",
   "opts": [
    "\\text{Giống A cho năng suất ổn định hơn}",
    "\\text{Giống B cho năng suất ổn định hơn}",
    "\\text{Giống A cho năng suất cao hơn}",
    "\\text{Không so sánh được}"
   ],
   "ans": 0,
   "sol": "Độ lệch chuẩn nhỏ hơn thì số liệu ít phân tán hơn."
  },
  {
   "lv": "VDC",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Phương sai của mẫu là",
   "opts": [
    "1{,}96",
    "1{,}4",
    "2{,}8",
    "9{,}8"
   ],
   "ans": 0,
   "sol": "\\(\\bar x = 2{,}8\\); \\(\\dfrac{3 \\cdot 1 + 5 \\cdot 9 + 2 \\cdot 25}{10} - 2{,}8^2 = 9{,}8 - 7{,}84\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 2)",
     "[2; 4)",
     "[4; 6)"
    ],
    [
     "Tần số",
     "3",
     "5",
     "2"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Với mẫu số liệu ở câu 11, độ lệch chuẩn là",
   "opts": [
    "1{,}4",
    "1{,}96",
    "0{,}98",
    "2{,}8"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{1{,}96}\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 2)",
     "[2; 4)",
     "[4; 6)"
    ],
    [
     "Tần số",
     "3",
     "5",
     "2"
    ]
   ]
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
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. ",
   "it": [
    [
     "Số trung bình bằng 22,5.",
     true
    ],
    [
     "Phương sai bằng 506,25.",
     false
    ],
    [
     "Độ lệch chuẩn xấp xỉ 9,68.",
     true
    ],
    [
     "Phương sai xấp xỉ 9,68.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Phương sai bằng 93,75. d) 9,68 là độ lệch chuẩn.",
   "tab": [
    [
     "Nhóm",
     "[0; 10)",
     "[10; 20)",
     "[20; 30)",
     "[30; 40)"
    ],
    [
     "Tần số",
     "5",
     "10",
     "15",
     "10"
    ]
   ]
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các tính chất của phương sai và độ lệch chuẩn.",
   "it": [
    [
     "Phương sai có thể nhận giá trị âm.",
     false
    ],
    [
     "Độ lệch chuẩn bằng 0 khi mọi giá trị của mẫu bằng nhau.",
     true
    ],
    [
     "Cộng thêm cùng một số vào mọi giá trị thì độ lệch chuẩn không đổi.",
     true
    ],
    [
     "Nhân mọi giá trị với 3 thì phương sai gấp 9 lần.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Phương sai luôn không âm. d) Phương sai gấp 9 lần."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho mẫu số liệu ghép nhóm trong bảng.",
   "it": [
    [
     "Cỡ mẫu là 10.",
     true
    ],
    [
     "Số trung bình bằng 2,8.",
     true
    ],
    [
     "Phương sai bằng 1,4.",
     false
    ],
    [
     "Độ lệch chuẩn bằng 1,4.",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Phương sai bằng 1,96. d) \\(s = 1{,}4\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 2)",
     "[2; 4)",
     "[4; 6)"
    ],
    [
     "Tần số",
     "3",
     "5",
     "2"
    ]
   ]
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hai giống lúa có cùng năng suất trung bình 6 tấn/ha. Độ lệch chuẩn năng suất của giống A là 0,4 tấn/ha, của giống B là 0,9 tấn/ha.",
   "it": [
    [
     "Giống B cho năng suất ổn định hơn.",
     false
    ],
    [
     "Phương sai năng suất giống A là 0,16.",
     true
    ],
    [
     "Phương sai năng suất giống B là 0,9.",
     false
    ],
    [
     "Phương sai năng suất giống B nhỏ hơn giống A.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Giống A cho năng suất ổn định hơn. c) Sai, đúng là: Phương sai năng suất giống B là 0,81. d) \\(0{,}81 > 0{,}16\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Thời gian chạy 1 km của 30 học sinh được cho trong bảng. Tính số trung bình (phút).",
   "ans": 7.2,
   "sol": "\\(\\dfrac{5{,}5 \\cdot 3 + 6{,}5 \\cdot 9 + 7{,}5 \\cdot 12 + 8{,}5 \\cdot 6}{30} = \\dfrac{216}{30} = 7{,}2\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[5; 6)",
     "[6; 7)",
     "[7; 8)",
     "[8; 9)"
    ],
    [
     "Số học sinh",
     "3",
     "9",
     "12",
     "6"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Thời gian chạy 1 km của 30 học sinh được cho trong bảng. Tính độ lệch chuẩn (làm tròn đến hàng phần trăm).",
   "ans": 0.9,
   "sol": "\\(s^2 = \\dfrac{1}{30}\\sum n_ic_i^2 - 7{,}2^2 = 0{,}81\\), \\(s \\approx 0{,}9\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[5; 6)",
     "[6; 7)",
     "[7; 8)",
     "[8; 9)"
    ],
    [
     "Số học sinh",
     "3",
     "9",
     "12",
     "6"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Tính phương sai.",
   "ans": 6.4,
   "sol": "\\(\\bar x = 6\\); \\(s^2 = \\dfrac{2 \\cdot 16 + 6 \\cdot 0 + 2 \\cdot 16}{10} = 6{,}4\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 4)",
     "[4; 8)",
     "[8; 12)"
    ],
    [
     "Tần số",
     "2",
     "6",
     "2"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Tính độ lệch chuẩn (làm tròn đến hàng phần trăm).",
   "ans": 2.53,
   "sol": "\\(s = \\sqrt{6{,}4} \\approx 2{,}53\\).",
   "tab": [
    [
     "Nhóm",
     "[0; 4)",
     "[4; 8)",
     "[8; 12)"
    ],
    [
     "Tần số",
     "2",
     "6",
     "2"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Thời gian chạy 1 km của 30 học sinh được cho trong bảng. Tính phương sai (làm tròn đến hàng phần trăm).",
   "ans": 0.81,
   "sol": "\\(s^2 = \\dfrac{1}{30}\\sum n_ic_i^2 - \\bar x^2 \\approx 0{,}81\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[5; 6)",
     "[6; 7)",
     "[7; 8)",
     "[8; 9)"
    ],
    [
     "Số học sinh",
     "3",
     "9",
     "12",
     "6"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Nếu thời gian tập của mỗi học sinh đều gấp đôi thì phương sai của mẫu mới bằng bao nhiêu (làm tròn đến hàng đơn vị)?",
   "ans": 122.0,
   "sol": "Phương sai gấp 4 lần: \\(4 \\cdot 30{,}61 \\approx 122\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)",
     "[25; 30)",
     "[30; 35)"
    ],
    [
     "Số học sinh",
     "4",
     "9",
     "15",
     "8",
     "4"
    ]
   ]
  }
 ]
};
export default E;
