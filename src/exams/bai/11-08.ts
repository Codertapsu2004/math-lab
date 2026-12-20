import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-8",
 "lid": "11-8",
 "g": 11,
 "t": "Đề luyện sau Bài 8: Mẫu số liệu ghép nhóm",
 "sub": "Nhóm số liệu, độ dài nhóm, giá trị đại diện, tần số và tần số tích lũy",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Mẫu số liệu có bao nhiêu nhóm?",
   "opts": [
    "5",
    "4",
    "6",
    "40"
   ],
   "ans": 0,
   "sol": "Năm nhóm.",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Độ dài mỗi nhóm là",
   "opts": [
    "\\text{5 kg}",
    "\\text{40 kg}",
    "\\text{4 kg}",
    "\\text{10 kg}"
   ],
   "ans": 0,
   "sol": "\\(45 - 40 = 5\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Giá trị đại diện của nhóm \\([50; 55)\\) là",
   "opts": [
    "52{,}5",
    "50",
    "55",
    "52"
   ],
   "ans": 0,
   "sol": "Trung điểm \\(\\dfrac{50 + 55}{2}\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Số học sinh nặng từ 45 kg đến dưới 50 kg là",
   "opts": [
    "12",
    "5",
    "14",
    "17"
   ],
   "ans": 0,
   "sol": "Tần số nhóm \\([45; 50)\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Số học sinh nặng dưới 50 kg là",
   "opts": [
    "17",
    "12",
    "5",
    "31"
   ],
   "ans": 0,
   "sol": "\\(5 + 12\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tần số tích lũy của nhóm \\([50; 55)\\) là",
   "opts": [
    "31",
    "14",
    "26",
    "37"
   ],
   "ans": 0,
   "sol": "\\(5 + 12 + 14\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tỉ lệ học sinh nặng từ 55 kg trở lên là",
   "opts": [
    "22{,}5\\%",
    "15\\%",
    "7{,}5\\%",
    "77{,}5\\%"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{6 + 3}{40} = 0{,}225\\).",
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
   "q": "Thời gian (phút) đi đến trường của 10 bạn là: 12, 15, 18, 21, 22, 25, 27, 30, 31, 35. Ghép thành các nhóm \\([10; 20)\\), \\([20; 30)\\), \\([30; 40)\\). Tần số của nhóm \\([20; 30)\\) là",
   "opts": [
    "4",
    "3",
    "5",
    "2"
   ],
   "ans": 0,
   "sol": "Các giá trị 21, 22, 25, 27. Giá trị 30 thuộc nhóm \\([30; 40)\\)."
  },
  {
   "lv": "VD",
   "q": "Một nhóm số liệu có giá trị đại diện là 27,5 và độ dài 5. Nhóm đó là",
   "opts": [
    "[25; 30)",
    "[27{,}5; 32{,}5)",
    "[22{,}5; 27{,}5)",
    "[25; 27{,}5)"
   ],
   "ans": 0,
   "sol": "Đầu mút cách giá trị đại diện \\(2{,}5\\)."
  },
  {
   "lv": "VD",
   "q": "Khẳng định nào sau đây đúng về mẫu số liệu ghép nhóm?",
   "opts": [
    "\\text{Không biết được chính xác từng giá trị trong mỗi nhóm}",
    "\\text{Luôn biết được giá trị lớn nhất của mẫu}",
    "\\text{Các nhóm luôn có độ dài khác nhau}",
    "\\text{Giá trị đại diện luôn là một giá trị của mẫu}"
   ],
   "ans": 0,
   "sol": "Khi ghép nhóm, ta chỉ biết số giá trị rơi vào mỗi nhóm, không biết từng giá trị."
  },
  {
   "lv": "VDC",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Nếu ghép lại thành các nhóm \\([40; 50)\\), \\([50; 60)\\), \\([60; 70)\\) thì tần số của nhóm \\([50; 60)\\) là",
   "opts": [
    "20",
    "14",
    "17",
    "26"
   ],
   "ans": 0,
   "sol": "\\(14 + 6\\).",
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
   "lv": "VDC",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tần số tương đối của nhóm \\([40; 45)\\) là",
   "opts": [
    "12{,}5\\%",
    "5\\%",
    "10\\%",
    "15\\%"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{5}{40}\\).",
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
 "p2": [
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
     "Cỡ mẫu là 40.",
     true
    ],
    [
     "Giá trị đại diện của nhóm \\([60; 65)\\) là 60.",
     false
    ],
    [
     "Tần số tích lũy của nhóm \\([55; 60)\\) là 37.",
     true
    ],
    [
     "Có 23 học sinh nặng từ 50 kg trở lên.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Giá trị đại diện của nhóm \\([60; 65)\\) là 62,5. c) \\(5 + 12 + 14 + 6\\). d) \\(14 + 6 + 3 = 23\\).",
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
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chiều cao của một nhóm người được cho trong bảng.",
   "it": [
    [
     "Cỡ mẫu là 36.",
     true
    ],
    [
     "Độ dài mỗi nhóm là 5 cm.",
     true
    ],
    [
     "Có 32 người cao dưới 165 cm.",
     false
    ],
    [
     "Tỉ lệ người cao từ 170 cm trở lên là 15%.",
     false
    ]
   ],
   "sol": "c) Sai: \\(3 + 8 + 12\\). d) \\(\\dfrac{4}{36} \\approx 11{,}1\\%\\).",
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
   "q": "Điểm kiểm tra của 20 học sinh là: 3, 5, 5, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 8, 9, 9, 9, 10, 10. Ghép thành các nhóm \\([3; 5)\\), \\([5; 7)\\), \\([7; 9)\\), \\([9; 11)\\).",
   "it": [
    [
     "Tần số của nhóm \\([7; 9)\\) là 4.",
     false
    ],
    [
     "Tần số của nhóm \\([5; 7)\\) là 3.",
     false
    ],
    [
     "Giá trị đại diện của nhóm \\([9; 11)\\) là 10.",
     true
    ],
    [
     "Tần số tích lũy của nhóm \\([7; 9)\\) là 15.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Tần số của nhóm \\([7; 9)\\) là 9. b) Sai, đúng là: Tần số của nhóm \\([5; 7)\\) là 5. d) \\(1 + 5 + 9 = 15\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Thời gian chạy 100 m của một nhóm học sinh được cho trong bảng.",
   "it": [
    [
     "Cỡ mẫu là 24.",
     true
    ],
    [
     "Giá trị đại diện của nhóm \\([12; 14)\\) là 13.",
     true
    ],
    [
     "Tần số tương đối của nhóm \\([14; 16)\\) xấp xỉ 29,2%.",
     true
    ],
    [
     "Có 17 học sinh chạy dưới 14 giây.",
     false
    ]
   ],
   "sol": "c) \\(\\dfrac{7}{24} \\approx 0{,}292\\). d) \\(4 + 10 = 14\\).",
   "tab": [
    [
     "Thời gian (giây)",
     "[10; 12)",
     "[12; 14)",
     "[14; 16)",
     "[16; 18)"
    ],
    [
     "Số học sinh",
     "4",
     "10",
     "7",
     "3"
    ]
   ]
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Tìm giá trị đại diện của nhóm \\([55; 60)\\).",
   "ans": 57.5,
   "sol": "\\(\\dfrac{55 + 60}{2}\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Có bao nhiêu học sinh nặng từ 50 kg trở lên?",
   "ans": 23.0,
   "sol": "\\(14 + 6 + 3 = 23\\).",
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
   "q": "Cân nặng của 40 học sinh lớp 11 được cho trong bảng. Bao nhiêu phần trăm học sinh nặng từ 45 kg đến dưới 55 kg?",
   "ans": 65.0,
   "sol": "\\(\\dfrac{26}{40} = 65\\%\\).",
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
   "q": "Ghép mẫu số liệu 18, 22, 25, 31, 33, 35, 36, 38, 41, 44, 47, 52 thành các nhóm \\([15; 25)\\), \\([25; 35)\\), \\([35; 45)\\), \\([45; 55)\\). Tìm tần số của nhóm \\([35; 45)\\).",
   "ans": 5.0,
   "sol": "Các giá trị 35, 36, 38, 41, 44."
  },
  {
   "lv": "VD",
   "q": "Nhóm \\([a; b)\\) có giá trị đại diện 47,5 và độ dài 5. Tìm \\(b\\).",
   "ans": 50.0,
   "sol": "\\(b = 47{,}5 + 2{,}5\\)."
  },
  {
   "lv": "VDC",
   "q": "Một mẫu số liệu có cỡ mẫu 80 được ghép thành bốn nhóm \\([0; 2)\\), \\([2; 4)\\), \\([4; 6)\\), \\([6; 8)\\) với tần số tương đối lần lượt là 10%, 25%, \\(x\\)%, 20%. Tìm tần số của nhóm \\([4; 6)\\).",
   "ans": 36.0,
   "sol": "\\(x = 100 - 10 - 25 - 20 = 45\\), tần số \\(80 \\cdot 0{,}45 = 36\\)."
  }
 ]
};
export default E;
