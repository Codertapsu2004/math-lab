import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-14",
 "lid": "10-14",
 "g": 10,
 "t": "Đề luyện sau Bài 14: Các số đặc trưng đo độ phân tán",
 "sub": "Khoảng biến thiên, khoảng tứ phân vị, giá trị bất thường, phương sai, độ lệch chuẩn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Khoảng biến thiên của mẫu số liệu 12; 5; 9; 20; 7; 15 là",
   "opts": [
    "15",
    "20",
    "13",
    "8"
   ],
   "ans": 0,
   "sol": "\\(20 - 5 = 15\\)."
  },
  {
   "lv": "NB",
   "q": "Phương sai của mẫu số liệu 2; 4; 6; 8; 10 là",
   "opts": [
    "8",
    "2\\sqrt2",
    "6",
    "40"
   ],
   "ans": 0,
   "sol": "Trung bình 6. \\(s^2 = \\tfrac{16 + 4 + 0 + 4 + 16}{5} = 8\\)."
  },
  {
   "lv": "TH",
   "q": "Độ lệch chuẩn của mẫu số liệu 2; 4; 6; 8; 10 là",
   "opts": [
    "2\\sqrt2",
    "8",
    "4",
    "\\sqrt6"
   ],
   "ans": 0,
   "sol": "\\(s = \\sqrt8 = 2\\sqrt2\\)."
  },
  {
   "lv": "TH",
   "q": "Khoảng tứ phân vị của mẫu số liệu 2; 4; 5; 7; 9; 10; 12; 15 là",
   "opts": [
    "6{,}5",
    "8",
    "13",
    "4{,}5"
   ],
   "ans": 0,
   "sol": "\\(Q_1 = 4{,}5\\), \\(Q_3 = 11\\), \\(\\Delta_Q = 6{,}5\\)."
  },
  {
   "lv": "TH",
   "q": "Hai lớp có cùng điểm trung bình môn Toán; lớp 10A có độ lệch chuẩn 0,8, lớp 10B có độ lệch chuẩn 1,6. Nhận xét nào đúng?",
   "opts": [
    "\\text{Điểm của lớp 10A đồng đều hơn}",
    "\\text{Điểm của lớp 10B đồng đều hơn}",
    "\\text{Lớp 10B học giỏi hơn}",
    "\\text{Hai lớp có điểm đồng đều như nhau}"
   ],
   "ans": 0,
   "sol": "Độ lệch chuẩn nhỏ hơn thì số liệu ít phân tán hơn."
  },
  {
   "lv": "TH",
   "q": "Khi nhân mỗi giá trị của mẫu số liệu với 3 thì độ lệch chuẩn",
   "opts": [
    "\\text{tăng gấp 3 lần}",
    "\\text{tăng gấp 9 lần}",
    "\\text{không đổi}",
    "\\text{tăng thêm 3}"
   ],
   "ans": 0,
   "sol": "Phương sai tăng 9 lần, độ lệch chuẩn tăng 3 lần."
  },
  {
   "lv": "TH",
   "q": "Cho mẫu số liệu 1; 2; 3; 4; 5; 6; 30. Giá trị bất thường của mẫu (nằm ngoài đoạn \\([Q_1 - 1{,}5\\Delta_Q;\\,Q_3 + 1{,}5\\Delta_Q]\\)) là",
   "opts": [
    "30",
    "1",
    "6",
    "\\text{không có}"
   ],
   "ans": 0,
   "sol": "\\(Q_1 = 2\\), \\(Q_3 = 6\\), \\(\\Delta_Q = 4\\). Đoạn \\([-4;\\,12]\\), chỉ 30 nằm ngoài."
  },
  {
   "lv": "VD",
   "q": "Một mẫu số liệu có phương sai bằng 0 khi và chỉ khi",
   "opts": [
    "\\text{mọi giá trị trong mẫu bằng nhau}",
    "\\text{số trung bình bằng 0}",
    "\\text{trung vị bằng 0}",
    "\\text{mẫu có đúng một mốt}"
   ],
   "ans": 0,
   "sol": "\\(s^2 = 0\\) khi mọi độ lệch \\(x_i - \\bar x\\) bằng 0."
  },
  {
   "lv": "VD",
   "q": "Độ lệch chuẩn của mẫu số liệu 7; 8; 8; 9; 9; 9; 10; 12 gần nhất với giá trị nào?",
   "opts": [
    "1{,}41",
    "1{,}22",
    "2{,}00",
    "1{,}73"
   ],
   "ans": 0,
   "sol": "\\(\\bar x = 9\\). \\(s^2 = \\tfrac{4 + 1 + 1 + 0 + 0 + 0 + 1 + 9}{8} = 2\\), \\(s \\approx 1{,}41\\)."
  },
  {
   "lv": "VD",
   "q": "Cho mẫu số liệu gồm \\(n\\) giá trị có \\(\\bar x = 10\\) và \\(\\tfrac1n\\sum x_i^2 = 109\\). Độ lệch chuẩn của mẫu là",
   "opts": [
    "3",
    "9",
    "\\sqrt{109}",
    "1"
   ],
   "ans": 0,
   "sol": "\\(s^2 = \\tfrac1n\\sum x_i^2 - \\bar x^2 = 109 - 100 = 9\\)."
  },
  {
   "lv": "VDC",
   "q": "Một mẫu số liệu có số trung bình 20 và độ lệch chuẩn 4. Nếu mỗi giá trị được biến đổi thành \\(y_i = 2x_i - 5\\) thì số trung bình và độ lệch chuẩn của mẫu mới lần lượt là",
   "opts": [
    "35;\\,8",
    "35;\\,3",
    "40;\\,8",
    "35;\\,16"
   ],
   "ans": 0,
   "sol": "\\(\\bar y = 2 \\cdot 20 - 5 = 35\\), \\(s_y = |2| \\cdot 4 = 8\\)."
  },
  {
   "lv": "VDC",
   "q": "Thêm một giá trị \\(x\\) vào mẫu số liệu 1; 3; 5; 7; 9. Giá trị \\(x\\) để phương sai của mẫu mới nhỏ nhất là",
   "opts": [
    "5",
    "0",
    "9",
    "1"
   ],
   "ans": 0,
   "sol": "Mẫu cũ có trung bình 5. Thêm \\(x\\) đúng bằng số trung bình thì tổng bình phương độ lệch không tăng mà số giá trị tăng, phương sai nhỏ nhất. Tính trực tiếp: \\(s^2(x) = \\tfrac{40 + \\frac56(x - 5)^2}{6}\\), nhỏ nhất khi \\(x = 5\\)."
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
   "q": "Nhiệt độ cao nhất (\\(^\\circ\\)C) của 7 ngày ở hai thành phố: Thành phố A: 24; 26; 25; 27; 25; 24; 24. Thành phố B: 20; 30; 22; 28; 25; 26; 24.",
   "it": [
    [
     "Nhiệt độ trung bình của hai thành phố bằng nhau.",
     true
    ],
    [
     "Khoảng biến thiên nhiệt độ của thành phố B là 30.",
     false
    ],
    [
     "Phương sai nhiệt độ của thành phố A nhỏ hơn của thành phố B.",
     true
    ],
    [
     "Độ lệch chuẩn nhiệt độ của thành phố A lớn hơn 1.",
     true
    ]
   ],
   "sol": "a) Trung bình A là \\(25\\), B là \\(25\\). b) Sai, đúng là: Khoảng biến thiên nhiệt độ của thành phố B là 10. c) \\(s_A^2 = \\dfrac{8}{7}\\), \\(s_B^2 = 10\\). d) \\(s_A \\approx 1{,}07\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho mẫu số liệu: 10; 12; 13; 15; 16; 18; 20; 40.",
   "it": [
    [
     "Trung vị bằng 15.",
     false
    ],
    [
     "Khoảng tứ phân vị bằng 7.",
     false
    ],
    [
     "40 là giá trị bất thường.",
     true
    ],
    [
     "Nếu bỏ giá trị 40 thì khoảng biến thiên giảm 20.",
     true
    ]
   ],
   "sol": "\\(Q_1 = 12{,}5\\), \\(Q_2 = 15{,}5\\), \\(Q_3 = 19\\), \\(\\Delta_Q = 6{,}5\\). \\(Q_3 + 1{,}5\\Delta_Q = 28{,}75 < 40\\). a) Sai, đúng là: Trung vị bằng \\(15{,}5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hai xạ thủ mỗi người bắn 5 phát. Điểm của An: 8; 9; 10; 9; 9. Điểm của Bình: 10; 7; 10; 8; 10.",
   "it": [
    [
     "Điểm trung bình của hai bạn bằng nhau.",
     true
    ],
    [
     "Phương sai điểm của An là \\(0{,}4\\).",
     true
    ],
    [
     "Phương sai điểm của Bình là \\(1{,}5\\).",
     false
    ],
    [
     "Bình bắn ổn định hơn An.",
     false
    ]
   ],
   "sol": "Cả hai trung bình 9. An: \\(s^2 = \\tfrac{1 + 0 + 1 + 0 + 0}{5} = 0{,}4\\). Bình: \\(s^2 = \\tfrac{1 + 4 + 1 + 1 + 1}{5} = 1{,}6\\). d) Sai, đúng là: An bắn ổn định hơn Bình."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một mẫu số liệu gồm 5 số: 2; 4; 6; 8; \\(x\\).",
   "it": [
    [
     "Khi \\(x = 10\\), độ lệch chuẩn bằng \\(2\\sqrt2\\).",
     true
    ],
    [
     "Khi \\(x = 5\\), phương sai nhỏ hơn 5.",
     true
    ],
    [
     "Khoảng biến thiên bằng 6 với mọi \\(x \\in [2;\\,8]\\).",
     true
    ],
    [
     "Phương sai nhỏ nhất khi \\(x = 4\\).",
     false
    ]
   ],
   "sol": "b) \\(x = 5\\): trung bình 5, \\(s^2 = \\tfrac{9 + 1 + 1 + 9 + 0}{5} = 4\\). d) Phương sai nhỏ nhất khi \\(x\\) bằng trung bình của bốn số còn lại, tức \\(x = 5\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính phương sai của mẫu số liệu: 1; 3; 5; 7; 9.",
   "ans": 8.0,
   "sol": "Trung bình 5; \\(s^2 = \\tfrac{16 + 4 + 0 + 4 + 16}{5} = 8\\)."
  },
  {
   "lv": "VD",
   "q": "Tính khoảng tứ phân vị của mẫu số liệu: 4; 7; 8; 10; 12; 13; 15; 18; 20.",
   "ans": 9.0,
   "sol": "Trung vị 12. Nửa dưới 4; 7; 8; 10 có \\(Q_1 = 7{,}5\\); nửa trên 13; 15; 18; 20 có \\(Q_3 = 16{,}5\\). \\(\\Delta_Q = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Tính độ lệch chuẩn của mẫu số liệu: 6; 7; 8; 9; 10 (làm tròn đến hàng phần trăm).",
   "ans": 1.41,
   "sol": "Trung bình 8, \\(s^2 = \\tfrac{4 + 1 + 0 + 1 + 4}{5} = 2\\), \\(s = \\sqrt2 \\approx 1{,}41\\)."
  },
  {
   "lv": "VD",
   "q": "Thời gian đi từ nhà đến trường của 30 học sinh được cho trong bảng. Tính phương sai của mẫu số liệu (làm tròn đến hàng phần mười).",
   "ans": 34.1,
   "sol": "Trung bình \\(\\tfrac{60 + 175 + 300 + 210 + 160}{30} = \\tfrac{905}{30} \\approx 30{,}17\\). Phương sai \\(\\tfrac{1}{30}\\sum n_ix_i^2 - \\bar x^2 \\approx 34{,}1\\).",
   "tab": [
    [
     "Thời gian (phút)",
     "20",
     "25",
     "30",
     "35",
     "40"
    ],
    [
     "Số học sinh",
     "3",
     "7",
     "10",
     "6",
     "4"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Một mẫu số liệu có 10 giá trị với số trung bình 8 và phương sai 4. Thêm vào mẫu giá trị 8. Tính phương sai của mẫu mới (làm tròn đến hàng phần trăm).",
   "ans": 3.64,
   "sol": "Tổng bình phương độ lệch so với trung bình là \\(10 \\cdot 4 = 40\\). Thêm 8 thì trung bình vẫn là 8, tổng vẫn 40, số giá trị 11: \\(s^2 = \\tfrac{40}{11} \\approx 3{,}64\\)."
  },
  {
   "lv": "VDC",
   "q": "Mẫu số liệu gồm 5 số: 4; 6; 8; \\(a\\); \\(b\\) có số trung bình bằng 6 và phương sai bằng 2. Tính \\(a \\cdot b\\).",
   "ans": 35.0,
   "sol": "\\(a + b = 30 - 18 = 12\\). Tổng bình phương độ lệch: \\(4 + 0 + 4 + (a - 6)^2 + (b - 6)^2 = 10\\), nên \\((a - 6)^2 + (b - 6)^2 = 2\\). Với \\(b - 6 = -(a - 6)\\): \\((a - 6)^2 = 1\\), \\(a, b\\) là 5 và 7, tích bằng 35."
  }
 ]
};
export default E;
