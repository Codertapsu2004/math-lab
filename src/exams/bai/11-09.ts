import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-9",
 "lid": "11-9",
 "g": 11,
 "t": "Đề luyện sau Bài 9: Các số đặc trưng đo xu thế trung tâm",
 "sub": "Số trung bình, trung vị, tứ phân vị và mốt của mẫu số liệu ghép nhóm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Nhóm chứa trung vị là",
   "opts": [
    "[50; 55)",
    "[45; 50)",
    "[55; 60)",
    "[40; 45)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{2} = 20\\). Tần số tích lũy: 5, 17, 31, nên giá trị thứ 20 thuộc \\([50; 55)\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "NB",
   "q": "Mẫu số liệu ghép nhóm có các nhóm với giá trị đại diện \\(c_1, c_2, \\dots, c_k\\) và tần số \\(n_1, n_2, \\dots, n_k\\), cỡ mẫu \\(n\\). Số trung bình được tính bằng",
   "opts": [
    "\\dfrac{n_1c_1 + n_2c_2 + \\dots + n_kc_k}{n}",
    "\\dfrac{c_1 + c_2 + \\dots + c_k}{k}",
    "\\dfrac{n_1 + n_2 + \\dots + n_k}{k}",
    "\\dfrac{c_1 + c_2 + \\dots + c_k}{n}"
   ],
   "ans": 0,
   "sol": "Công thức số trung bình của mẫu ghép nhóm."
  },
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Số trung bình của mẫu số liệu là",
   "opts": [
    "51{,}25",
    "52{,}5",
    "50",
    "51"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{42{,}5 \\cdot 5 + 47{,}5 \\cdot 12 + 52{,}5 \\cdot 14 + 57{,}5 \\cdot 6 + 62{,}5 \\cdot 3}{40} = \\dfrac{2050}{40}\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Nhóm chứa tứ phân vị thứ nhất là",
   "opts": [
    "[45; 50)",
    "[40; 45)",
    "[50; 55)",
    "[55; 60)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{4} = 10\\), tần số tích lũy 5 rồi 17.",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Mốt của mẫu số liệu là",
   "opts": [
    "51",
    "52{,}5",
    "50{,}5",
    "14"
   ],
   "ans": 0,
   "sol": "Nhóm \\([50; 55)\\) có tần số lớn nhất. \\(M_o = 50 + \\dfrac{14 - 12}{(14 - 12) + (14 - 6)} \\cdot 5 = 51\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Trung vị của mẫu số liệu xấp xỉ",
   "opts": [
    "51{,}07",
    "52{,}5",
    "51{,}25",
    "50{,}36"
   ],
   "ans": 0,
   "sol": "\\(M_e = 50 + \\dfrac{20 - 17}{14} \\cdot 5 \\approx 51{,}07\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Nhóm chứa tứ phân vị thứ ba là",
   "opts": [
    "[50; 55)",
    "[55; 60)",
    "[45; 50)",
    "[60; 65)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{3n}{4} = 30\\), tần số tích lũy 17 rồi 31.",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tứ phân vị thứ nhất xấp xỉ",
   "opts": [
    "47{,}08",
    "45{,}42",
    "47{,}5",
    "46{,}25"
   ],
   "ans": 0,
   "sol": "\\(Q_1 = 45 + \\dfrac{10 - 5}{12} \\cdot 5 \\approx 47{,}08\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tứ phân vị thứ ba xấp xỉ",
   "opts": [
    "54{,}64",
    "55{,}71",
    "57{,}5",
    "53{,}93"
   ],
   "ans": 0,
   "sol": "\\(Q_3 = 50 + \\dfrac{30 - 17}{14} \\cdot 5 \\approx 54{,}64\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Thời gian tự học mỗi ngày của 40 học sinh được cho trong bảng. Số trung bình của mẫu số liệu là",
   "opts": [
    "\\text{44 phút}",
    "\\text{40 phút}",
    "\\text{50 phút}",
    "\\text{48 phút}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{10 \\cdot 6 + 30 \\cdot 14 + 50 \\cdot 10 + 70 \\cdot 6 + 90 \\cdot 4}{40} = \\dfrac{1760}{40}\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[0; 20)",
     "[20; 40)",
     "[40; 60)",
     "[60; 80)",
     "[80; 100)"
    ],
    [
     "Số học sinh",
     "6",
     "14",
     "10",
     "6",
     "4"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Thời gian tự học mỗi ngày của 40 học sinh được cho trong bảng. Mốt của mẫu số liệu xấp xỉ",
   "opts": [
    "33{,}33",
    "30",
    "36{,}67",
    "40"
   ],
   "ans": 0,
   "sol": "\\(M_o = 20 + \\dfrac{14 - 6}{(14 - 6) + (14 - 10)} \\cdot 20 \\approx 33{,}33\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[0; 20)",
     "[20; 40)",
     "[40; 60)",
     "[60; 80)",
     "[80; 100)"
    ],
    [
     "Số học sinh",
     "6",
     "14",
     "10",
     "6",
     "4"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Thời gian tự học mỗi ngày của 40 học sinh được cho trong bảng. Trung vị của mẫu số liệu là",
   "opts": [
    "40",
    "30",
    "44",
    "50"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{2} = 20\\), tần số tích lũy đến hết nhóm \\([20; 40)\\) vừa bằng 20: \\(M_e = 20 + \\dfrac{20 - 6}{14} \\cdot 20 = 40\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "[0; 20)",
     "[20; 40)",
     "[40; 60)",
     "[60; 80)",
     "[80; 100)"
    ],
    [
     "Số học sinh",
     "6",
     "14",
     "10",
     "6",
     "4"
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
   "q": "Thời gian tự học mỗi ngày của 40 học sinh được cho trong bảng. ",
   "it": [
    [
     "Cỡ mẫu là 5.",
     false
    ],
    [
     "Số trung bình là 44 phút.",
     true
    ],
    [
     "Nhóm chứa mốt là \\([20; 40)\\).",
     true
    ],
    [
     "Trung vị là 45 phút.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Cỡ mẫu là 40. d) Trung vị bằng 40 phút.",
   "tab": [
    [
     "Thời gian (phút)",
     "[0; 20)",
     "[20; 40)",
     "[40; 60)",
     "[60; 80)",
     "[80; 100)"
    ],
    [
     "Số học sinh",
     "6",
     "14",
     "10",
     "6",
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
   "q": "Chiều cao của một nhóm người được cho trong bảng.",
   "it": [
    [
     "Số trung bình xấp xỉ 162,9 cm.",
     true
    ],
    [
     "Trung vị xấp xỉ 165 cm.",
     false
    ],
    [
     "Mốt xấp xỉ 167,5 cm.",
     false
    ],
    [
     "Tứ phân vị thứ nhất xấp xỉ 158,8 cm.",
     true
    ]
   ],
   "sol": "a) \\(\\dfrac{457{,}5 + 1260 + 1950 + 1507{,}5 + 690}{36} \\approx 162{,}92\\). b) Sai: \\(160 + \\dfrac{18 - 11}{12} \\cdot 5 \\approx 162{,}92\\). c) Sai: \\(160 + \\dfrac{4}{4 + 3} \\cdot 5 \\approx 162{,}86\\). d) \\(Q_1 = 155 + \\dfrac{9 - 3}{8} \\cdot 5 = 158{,}75\\).",
   "tab": [
    [
     "Chiều cao (cm)",
     "[150; 155)",
     "[155; 160)",
     "[160; 165)",
     "[165; 170)",
     "[170; 175)"
    ],
    [
     "Số người",
     "3",
     "8",
     "12",
     "9",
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
   "q": "Thu nhập hằng tháng của 50 công nhân một xưởng được cho trong bảng.",
   "it": [
    [
     "Thu nhập trung bình là 10 triệu đồng.",
     false
    ],
    [
     "Mốt xấp xỉ 9,33 triệu đồng.",
     true
    ],
    [
     "Trung vị xấp xỉ 10,24 triệu đồng.",
     false
    ],
    [
     "Tứ phân vị thứ ba xấp xỉ 10,71 triệu đồng.",
     true
    ]
   ],
   "sol": "a) Sai: \\(\\dfrac{6 \\cdot 8 + 8 \\cdot 15 + 10 \\cdot 17 + 12 \\cdot 7 + 14 \\cdot 3}{50} = \\dfrac{464}{50}\\). b) \\(9 + \\dfrac{2}{2 + 10} \\cdot 2\\). c) Sai: \\(9 + \\dfrac{25 - 23}{17} \\cdot 2\\). d) \\(\\dfrac{3n}{4} = 37{,}5\\) thuộc nhóm \\([9; 11)\\): \\(Q_3 = 9 + \\dfrac{37{,}5 - 23}{17} \\cdot 2 \\approx 10{,}71\\).",
   "tab": [
    [
     "Thu nhập (triệu đồng)",
     "[5; 7)",
     "[7; 9)",
     "[9; 11)",
     "[11; 13)",
     "[13; 15)"
    ],
    [
     "Số công nhân",
     "8",
     "15",
     "17",
     "7",
     "3"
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. ",
   "it": [
    [
     "Số trung bình lớn hơn trung vị.",
     true
    ],
    [
     "Mốt lớn hơn trung vị.",
     false
    ],
    [
     "Khoảng 25% học sinh nặng dưới 45 kg.",
     false
    ],
    [
     "Khoảng 75% học sinh nặng dưới 52,5 kg.",
     false
    ]
   ],
   "sol": "Số trung bình 51,25; trung vị xấp xỉ 51,07; mốt 51. b) Sai, đúng là: Mốt nhỏ hơn trung vị. c) Sai: \\(Q_1 \\approx 47{,}08\\). d) \\(Q_3 \\approx 54{,}64\\).",
   "tab": [
    [
     "Cân nặng (kg)",
     "[40; 45)",
     "[45; 50)",
     "[50; 55)",
     "[55; 60)",
     "[60; 65)"
    ],
    [
     "Số học sinh",
     "5",
     "12",
     "14",
     "6",
     "3"
    ]
   ]
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Quãng đường đi xe đạp trong một tuần của 50 học sinh được cho trong bảng. Tính số trung bình của mẫu số liệu (km).",
   "ans": 11.7,
   "sol": "\\(\\dfrac{2{,}5 \\cdot 7 + 7{,}5 \\cdot 13 + 12{,}5 \\cdot 16 + 17{,}5 \\cdot 9 + 22{,}5 \\cdot 5}{50} = \\dfrac{585}{50} = 11{,}7\\).",
   "tab": [
    [
     "Quãng đường (km)",
     "[0; 5)",
     "[5; 10)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)"
    ],
    [
     "Số học sinh",
     "7",
     "13",
     "16",
     "9",
     "5"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Quãng đường đi xe đạp trong một tuần của 50 học sinh được cho trong bảng. Tìm mốt của mẫu số liệu.",
   "ans": 11.5,
   "sol": "Nhóm \\([10; 15)\\) có tần số lớn nhất. \\(M_o = 10 + \\dfrac{16 - 13}{(16 - 13) + (16 - 9)} \\cdot 5 = 11{,}5\\).",
   "tab": [
    [
     "Quãng đường (km)",
     "[0; 5)",
     "[5; 10)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)"
    ],
    [
     "Số học sinh",
     "7",
     "13",
     "16",
     "9",
     "5"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Chiều cao của một nhóm người được cho trong bảng. Tìm trung vị (làm tròn đến hàng đơn vị, đơn vị cm).",
   "ans": 163.0,
   "sol": "\\(M_e = 160 + \\dfrac{18 - 11}{12} \\cdot 5 \\approx 162{,}9\\).",
   "tab": [
    [
     "Chiều cao (cm)",
     "[150; 155)",
     "[155; 160)",
     "[160; 165)",
     "[165; 170)",
     "[170; 175)"
    ],
    [
     "Số người",
     "3",
     "8",
     "12",
     "9",
     "4"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Quãng đường đi xe đạp trong một tuần của 50 học sinh được cho trong bảng. Tìm tứ phân vị thứ nhất (làm tròn đến hàng phần mười).",
   "ans": 7.1,
   "sol": "\\(\\dfrac{n}{4} = 12{,}5\\): \\(Q_1 = 5 + \\dfrac{12{,}5 - 7}{13} \\cdot 5 \\approx 7{,}1\\).",
   "tab": [
    [
     "Quãng đường (km)",
     "[0; 5)",
     "[5; 10)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)"
    ],
    [
     "Số học sinh",
     "7",
     "13",
     "16",
     "9",
     "5"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Quãng đường đi xe đạp trong một tuần của 50 học sinh được cho trong bảng. Tìm tứ phân vị thứ ba (làm tròn đến hàng phần mười).",
   "ans": 15.8,
   "sol": "\\(\\dfrac{3n}{4} = 37{,}5\\): \\(Q_3 = 15 + \\dfrac{37{,}5 - 36}{9} \\cdot 5 \\approx 15{,}8\\).",
   "tab": [
    [
     "Quãng đường (km)",
     "[0; 5)",
     "[5; 10)",
     "[10; 15)",
     "[15; 20)",
     "[20; 25)"
    ],
    [
     "Số học sinh",
     "7",
     "13",
     "16",
     "9",
     "5"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Một mẫu số liệu ghép nhóm có các nhóm \\([0; 10)\\), \\([10; 20)\\), \\([20; 30)\\), \\([30; 40)\\) với tần số lần lượt 5, \\(x\\), 10, 5. Biết số trung bình bằng 20, tìm \\(x\\).",
   "ans": 10.0,
   "sol": "\\(\\dfrac{25 + 15x + 250 + 175}{20 + x} = 20 \\Leftrightarrow 450 + 15x = 400 + 20x\\).",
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
     "\\(x\\)",
     "10",
     "5"
    ]
   ]
  }
 ]
};
export default E;
