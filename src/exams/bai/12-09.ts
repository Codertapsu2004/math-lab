import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-9",
 "lid": "12-9",
 "g": 12,
 "t": "Đề luyện sau Bài 9: Khoảng biến thiên và khoảng tứ phân vị",
 "sub": "Khoảng biến thiên, khoảng tứ phân vị của mẫu số liệu ghép nhóm và ý nghĩa",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Khoảng biến thiên của mẫu số liệu ghép nhóm bằng",
   "opts": [
    "\\text{Đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu}",
    "\\text{Tần số lớn nhất trừ tần số nhỏ nhất}",
    "\\text{Tứ phân vị thứ ba trừ tứ phân vị thứ nhất}",
    "\\text{Độ dài một nhóm}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm được tính bằng",
   "opts": [
    "\\Delta_Q = Q_3 - Q_1",
    "\\Delta_Q = Q_3 + Q_1",
    "\\Delta_Q = Q_2 - Q_1",
    "\\Delta_Q = \\dfrac{Q_1 + Q_3}{2}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Khoảng biến thiên của mẫu số liệu là",
   "opts": [
    "25",
    "20",
    "35",
    "15"
   ],
   "ans": 0,
   "sol": "\\(35 - 10\\).",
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
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Nhóm chứa tứ phân vị thứ nhất là",
   "opts": [
    "[15; 20)",
    "[10; 15)",
    "[20; 25)",
    "[25; 30)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{4} = 10\\); tần số tích lũy 4 rồi 13.",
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
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Nhóm chứa tứ phân vị thứ ba là",
   "opts": [
    "[25; 30)",
    "[20; 25)",
    "[30; 35)",
    "[15; 20)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{3n}{4} = 30\\); tần số tích lũy 13, 28 rồi 36.",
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
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Tứ phân vị thứ nhất xấp xỉ",
   "opts": [
    "18{,}33",
    "17{,}5",
    "16{,}67",
    "19{,}17"
   ],
   "ans": 0,
   "sol": "\\(Q_1 = 15 + \\dfrac{10 - 4}{9} \\cdot 5\\).",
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
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Tứ phân vị thứ ba bằng",
   "opts": [
    "26{,}25",
    "27{,}5",
    "25{,}5",
    "28{,}75"
   ],
   "ans": 0,
   "sol": "\\(Q_3 = 25 + \\dfrac{30 - 28}{8} \\cdot 5\\).",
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
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Khoảng tứ phân vị xấp xỉ",
   "opts": [
    "7{,}92",
    "8{,}75",
    "9{,}17",
    "7{,}08"
   ],
   "ans": 0,
   "sol": "\\(26{,}25 - 18{,}33\\).",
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
   "q": "Khoảng tứ phân vị đo",
   "opts": [
    "\\text{Mức độ phân tán của khoảng 50\\% số liệu nằm ở giữa mẫu}",
    "\\text{Giá trị trung bình của mẫu}",
    "\\text{Mức độ phân tán của toàn bộ mẫu kể cả giá trị ngoại lệ}",
    "\\text{Số nhóm của mẫu}"
   ],
   "ans": 0,
   "sol": "Ý nghĩa của khoảng tứ phân vị."
  },
  {
   "lv": "VD",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Một giá trị được coi là ngoại lệ nếu lớn hơn \\(Q_3 + 1{,}5\\Delta_Q\\). Ngưỡng này xấp xỉ",
   "opts": [
    "38{,}12",
    "34{,}17",
    "40{,}5",
    "30{,}25"
   ],
   "ans": 0,
   "sol": "\\(26{,}25 + 1{,}5 \\cdot 7{,}92\\).",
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
   "lv": "VDC",
   "q": "Hai lớp có cùng điểm trung bình môn Toán. Lớp 12A có khoảng tứ phân vị 1,2; lớp 12B có khoảng tứ phân vị 2,5. Khẳng định nào hợp lí?",
   "opts": [
    "\\text{Điểm của nửa giữa lớp 12A đồng đều hơn lớp 12B}",
    "\\text{Điểm của lớp 12B đồng đều hơn lớp 12A}",
    "\\text{Hai lớp đồng đều như nhau}",
    "\\text{Lớp 12A có điểm cao hơn lớp 12B}"
   ],
   "ans": 0,
   "sol": "Khoảng tứ phân vị nhỏ hơn thì số liệu ở giữa tập trung hơn."
  },
  {
   "lv": "VDC",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Khoảng tứ phân vị của mẫu số liệu là",
   "opts": [
    "15",
    "10",
    "20",
    "30"
   ],
   "ans": 0,
   "sol": "\\(Q_1 = 10 + \\dfrac{10 - 5}{10} \\cdot 10 = 15\\), \\(Q_3 = 20 + \\dfrac{30 - 15}{15} \\cdot 10 = 30\\).",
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
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. ",
   "it": [
    [
     "Khoảng biến thiên bằng 25.",
     true
    ],
    [
     "\\(Q_1 \\approx 18{,}33\\).",
     true
    ],
    [
     "\\(Q_3 = 26{,}25\\).",
     true
    ],
    [
     "Khoảng tứ phân vị xấp xỉ 9,5.",
     false
    ]
   ],
   "sol": "d) \\(\\Delta_Q \\approx 7{,}92\\).",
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
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. ",
   "it": [
    [
     "Cỡ mẫu là 40.",
     true
    ],
    [
     "\\(Q_1 = 15\\).",
     true
    ],
    [
     "\\(Q_3 = 30\\).",
     true
    ],
    [
     "Khoảng biến thiên bằng 30.",
     false
    ]
   ],
   "sol": "d) \\(40 - 0 = 40\\).",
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
   "q": "Xét các đặc trưng đo mức độ phân tán.",
   "it": [
    [
     "Khoảng biến thiên dễ bị ảnh hưởng bởi giá trị ngoại lệ.",
     true
    ],
    [
     "Khoảng tứ phân vị ít bị ảnh hưởng bởi giá trị ngoại lệ hơn khoảng biến thiên.",
     true
    ],
    [
     "Khoảng tứ phân vị luôn không âm.",
     true
    ],
    [
     "Khoảng tứ phân vị luôn lớn hơn khoảng biến thiên.",
     false
    ]
   ],
   "sol": "d) \\(Q_1\\) và \\(Q_3\\) nằm trong khoảng giá trị của mẫu nên \\(\\Delta_Q \\le R\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hai xạ thủ có điểm bắn được ghép nhóm. Xạ thủ A có khoảng tứ phân vị 1,2 và khoảng biến thiên 4; xạ thủ B có khoảng tứ phân vị 2,5 và khoảng biến thiên 3.",
   "it": [
    [
     "Theo khoảng tứ phân vị, xạ thủ A bắn ổn định hơn.",
     true
    ],
    [
     "Theo khoảng biến thiên, xạ thủ B bắn ổn định hơn.",
     true
    ],
    [
     "Hai đặc trưng có thể cho kết luận khác nhau.",
     true
    ],
    [
     "Khoảng tứ phân vị của A lớn hơn của B.",
     false
    ]
   ],
   "sol": "d) \\(1{,}2 < 2{,}5\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Tính khoảng biến thiên.",
   "ans": 25.0,
   "sol": "\\(35 - 10\\).",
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
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Tính tứ phân vị thứ nhất (làm tròn đến hàng phần mười).",
   "ans": 18.3,
   "sol": "\\(15 + \\dfrac{6}{9} \\cdot 5 \\approx 18{,}3\\).",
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
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Tính tứ phân vị thứ ba.",
   "ans": 30.0,
   "sol": "\\(20 + \\dfrac{15}{15} \\cdot 10\\).",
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
   "lv": "VD",
   "q": "Thời gian tập thể dục mỗi ngày của 40 học sinh được cho trong bảng. Tính khoảng tứ phân vị (làm tròn đến hàng phần mười).",
   "ans": 7.9,
   "sol": "\\(26{,}25 - 18{,}33 \\approx 7{,}9\\).",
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
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Tính ngưỡng \\(Q_3 + 1{,}5\\Delta_Q\\) để xác định giá trị ngoại lệ.",
   "ans": 52.5,
   "sol": "\\(30 + 1{,}5 \\cdot 15 = 52{,}5\\).",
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
   "lv": "VDC",
   "q": "Cho mẫu số liệu ghép nhóm trong bảng. Tính khoảng tứ phân vị.",
   "ans": 15.0,
   "sol": "\\(30 - 15\\).",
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
  }
 ]
};
export default E;
