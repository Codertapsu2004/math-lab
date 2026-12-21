import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-13",
 "lid": "10-13",
 "g": 10,
 "t": "Đề luyện sau Bài 13: Các số đặc trưng đo xu thế trung tâm",
 "sub": "Số trung bình, trung vị, tứ phân vị, mốt của mẫu số liệu không ghép nhóm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Điểm kiểm tra của 8 bạn là: 7; 8; 6; 9; 10; 8; 7; 8. Mốt của mẫu số liệu là",
   "opts": [
    "8",
    "7",
    "7{,}875",
    "10"
   ],
   "ans": 0,
   "sol": "Giá trị 8 xuất hiện nhiều nhất (3 lần)."
  },
  {
   "lv": "NB",
   "q": "Số trung bình của mẫu số liệu 7; 8; 6; 9; 10; 8; 7; 8 là",
   "opts": [
    "7{,}875",
    "8",
    "7{,}5",
    "9"
   ],
   "ans": 0,
   "sol": "Tổng bằng 63, chia cho 8 được \\(7{,}875\\)."
  },
  {
   "lv": "TH",
   "q": "Thời gian chạy 100 m (giây) của 6 bạn là: 12; 9; 14; 8; 11; 16. Trung vị của mẫu số liệu là",
   "opts": [
    "11{,}5",
    "11",
    "12",
    "14"
   ],
   "ans": 0,
   "sol": "Sắp xếp: 8; 9; 11; 12; 14; 16. Trung vị \\(\\tfrac{11 + 12}{2} = 11{,}5\\)."
  },
  {
   "lv": "TH",
   "q": "Tứ phân vị thứ nhất \\(Q_1\\) của mẫu số liệu 3; 5; 6; 7; 8; 9; 11; 13 là",
   "opts": [
    "5{,}5",
    "5",
    "6",
    "7{,}5"
   ],
   "ans": 0,
   "sol": "Nửa dưới 3; 5; 6; 7 có trung vị \\(5{,}5\\)."
  },
  {
   "lv": "TH",
   "q": "Khi cộng thêm 2 điểm cho tất cả các bạn trong lớp thì",
   "opts": [
    "\\text{số trung bình và trung vị đều tăng 2}",
    "\\text{số trung bình tăng 2, trung vị không đổi}",
    "\\text{số trung bình không đổi, trung vị tăng 2}",
    "\\text{số trung bình và trung vị đều tăng gấp đôi}"
   ],
   "ans": 0,
   "sol": "Mỗi số liệu tăng 2 thì vị trí sắp xếp không đổi, các số đặc trưng đo xu thế trung tâm đều tăng 2."
  },
  {
   "lv": "TH",
   "q": "Số lần đến thư viện trong tháng của 8 bạn là: 1; 2; 2; 3; 3; 3; 4; 50. Số đặc trưng nào phản ánh tốt nhất mức đến thư viện thông thường của nhóm?",
   "opts": [
    "\\text{Trung vị}",
    "\\text{Số trung bình}",
    "\\text{Giá trị lớn nhất}",
    "\\text{Tổng các giá trị}"
   ],
   "ans": 0,
   "sol": "Giá trị 50 rất lớn so với các số còn lại làm số trung bình (\\(8{,}5\\)) bị kéo lên; trung vị bằng 3 phản ánh tốt hơn."
  },
  {
   "lv": "TH",
   "q": "Cho mẫu số liệu 5; 6; 6; 7; 8; 9; 10. Các tứ phân vị \\(Q_1, Q_2, Q_3\\) lần lượt là",
   "opts": [
    "6;\\,7;\\,9",
    "6;\\,7;\\,8",
    "5{,}5;\\,7;\\,9",
    "6;\\,8;\\,9"
   ],
   "ans": 0,
   "sol": "Trung vị \\(Q_2 = 7\\). Nửa dưới 5; 6; 6 có \\(Q_1 = 6\\); nửa trên 8; 9; 10 có \\(Q_3 = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Số trung bình của 5 số là 12. Thêm số thứ sáu thì số trung bình của 6 số là 13. Số thứ sáu là",
   "opts": [
    "18",
    "13",
    "15",
    "25"
   ],
   "ans": 0,
   "sol": "\\(6 \\cdot 13 - 5 \\cdot 12 = 78 - 60 = 18\\)."
  },
  {
   "lv": "VD",
   "q": "Bảng tần số điểm của 20 học sinh: điểm 5, 6, 7, 8, 9 có tần số lần lượt 2, 5, 6, 4, 3. Trung vị là",
   "opts": [
    "7",
    "6{,}5",
    "7{,}5",
    "8"
   ],
   "ans": 0,
   "sol": "Giá trị thứ 10 và 11 khi sắp xếp đều là 7.",
   "tab": [
    [
     "Điểm",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    [
     "Số học sinh",
     "2",
     "5",
     "6",
     "4",
     "3"
    ]
   ]
  },
  {
   "lv": "VD",
   "q": "Với bảng tần số ở câu 9, số trung bình của mẫu số liệu là",
   "opts": [
    "7{,}05",
    "7",
    "6{,}95",
    "7{,}2"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{10 + 30 + 42 + 32 + 27}{20} = \\tfrac{141}{20} = 7{,}05\\).",
   "tab": [
    [
     "Điểm",
     "5",
     "6",
     "7",
     "8",
     "9"
    ],
    [
     "Số học sinh",
     "2",
     "5",
     "6",
     "4",
     "3"
    ]
   ]
  },
  {
   "lv": "VDC",
   "q": "Mẫu số liệu gồm 5 số nguyên dương có số trung bình 6, trung vị 7 và mốt duy nhất là 8. Giá trị nhỏ nhất của mẫu số liệu có thể lớn nhất bằng bao nhiêu?",
   "opts": [
    "3",
    "2",
    "4",
    "1"
   ],
   "ans": 0,
   "sol": "Sắp xếp \\(a \\le b \\le 7 \\le d \\le e\\). Mốt duy nhất là 8 nên \\(d = e = 8\\). Tổng bằng 30 nên \\(a + b = 7\\); \\(a \\ne b\\) (nếu bằng thì có hai mốt) và \\(b \\ne 7\\). Các cặp \\((1;\\,6), (2;\\,5), (3;\\,4)\\), nên \\(a\\) lớn nhất bằng 3."
  },
  {
   "lv": "VDC",
   "q": "Một cửa hàng ghi số áo bán được trong 7 ngày: 12; 15; 10; \\(x\\); 18; 20; 14. Biết trung vị bằng 15. Số giá trị nguyên dương có thể có của \\(x\\) là",
   "opts": [
    "\\text{vô số}",
    "0",
    "1",
    "5"
   ],
   "ans": 0,
   "sol": "Sắp xếp sáu số đã biết: 10; 12; 14; 15; 18; 20. Trung vị của 7 số là số thứ 4. Trung vị bằng 15 khi \\(x \\ge 15\\). Có vô số giá trị nguyên."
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
   "q": "Số giờ tự học trong một tuần của 10 bạn là: 4; 6; 6; 7; 8; 8; 8; 9; 10; 14.",
   "it": [
    [
     "Mốt của mẫu số liệu là 8.",
     true
    ],
    [
     "Số trung bình là 8,5.",
     false
    ],
    [
     "Trung vị là 8.",
     true
    ],
    [
     "Tứ phân vị thứ ba \\(Q_3 = 10\\).",
     false
    ]
   ],
   "sol": "b) Sai: Tổng 80. c) Số thứ 5 và 6 đều là 8. d) Nửa trên 8; 8; 9; 10; 14 có trung vị 9."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Điểm thi của một nhóm: 5; 7; 8; 8; 9; \\(x\\), trong đó \\(x\\) là số nguyên từ 0 đến 10.",
   "it": [
    [
     "Khi \\(x = 9\\), mẫu số liệu có đúng một mốt.",
     false
    ],
    [
     "Khi \\(x = 5\\), trung vị bằng \\(7{,}5\\).",
     true
    ],
    [
     "Có đúng một giá trị \\(x\\) để số trung bình bằng 7.",
     true
    ],
    [
     "Trung vị bằng 8 khi và chỉ khi \\(x \\ge 8\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Khi \\(x = 9\\), mẫu số liệu có hai mốt. c) \\(\\tfrac{37 + x}{6} = 7\\) cho \\(x = 5\\). d) Với \\(x \\ge 8\\) hai giá trị đứng giữa đều là 8; với \\(x \\le 7\\) trung vị nhỏ hơn 8."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một công ty có 10 nhân viên. Lương tháng (triệu đồng) của 9 nhân viên là 8; 9; 9; 10; 10; 10; 11; 12; 12 và của giám đốc là 60.",
   "it": [
    [
     "Lương trung bình của cả 10 người là 15,1 triệu đồng.",
     true
    ],
    [
     "Trung vị của lương là 10 triệu đồng.",
     true
    ],
    [
     "Lương trung bình phản ánh tốt mức lương thông thường của nhân viên.",
     false
    ],
    [
     "Nếu không tính giám đốc thì lương trung bình của 9 nhân viên còn lại khoảng 10,1 triệu đồng.",
     true
    ]
   ],
   "sol": "a) Tổng 151. b) Số thứ 5 và 6 đều là 10. c) Lương giám đốc rất cao kéo số trung bình lên. d) \\(\\tfrac{91}{9} \\approx 10{,}1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho bảng tần số về số con trong mỗi gia đình của một tổ dân phố.",
   "it": [
    [
     "Tổ dân phố có 45 gia đình.",
     false
    ],
    [
     "Mốt là 2.",
     true
    ],
    [
     "Trung vị là 1.",
     false
    ],
    [
     "Số con trung bình mỗi gia đình là 2.",
     false
    ]
   ],
   "sol": "Tổng tần số 40. a) Sai, đúng là: Tổ dân phố có 40 gia đình. b) 2 có tần số lớn nhất. c) Số thứ 20 và 21 đều là 2, nên trung vị bằng 2. d) Sai: \\(\\tfrac{10 + 36 + 18 + 8}{40} = 1{,}8\\).",
   "tab": [
    [
     "Số con",
     "0",
     "1",
     "2",
     "3",
     "4"
    ],
    [
     "Số gia đình",
     "4",
     "10",
     "18",
     "6",
     "2"
    ]
   ]
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Số trung bình của mẫu số liệu 3; 5; 7; \\(x\\); 10 bằng 6. Tìm \\(x\\).",
   "ans": 5.0,
   "sol": "\\(25 + x = 30\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm trung vị của mẫu số liệu: 12; 7; 15; 9; 20; 11; 18; 14.",
   "ans": 13.0,
   "sol": "Sắp xếp: 7; 9; 11; 12; 14; 15; 18; 20. Trung vị \\(\\tfrac{12 + 14}{2} = 13\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm tứ phân vị thứ ba \\(Q_3\\) của mẫu số liệu: 2; 4; 5; 7; 8; 10; 12; 13; 15.",
   "ans": 12.5,
   "sol": "Trung vị là 8. Nửa trên 10; 12; 13; 15 có trung vị \\(\\tfrac{12 + 13}{2} = 12{,}5\\)."
  },
  {
   "lv": "VD",
   "q": "Một lớp có 25 nữ với điểm trung bình môn Toán là 7,2 và 15 nam với điểm trung bình là 6,4. Tính điểm trung bình môn Toán của cả lớp.",
   "ans": 6.9,
   "sol": "\\(\\tfrac{25 \\cdot 7{,}2 + 15 \\cdot 6{,}4}{40} = \\tfrac{276}{40} = 6{,}9\\)."
  },
  {
   "lv": "VD",
   "q": "Bạn An có điểm các bài kiểm tra: 7; 8; 6; 9. Bài thứ năm phải đạt ít nhất bao nhiêu điểm để điểm trung bình 5 bài không dưới 8?",
   "ans": 10.0,
   "sol": "Cần tổng \\(\\ge 40\\), bốn bài đầu được 30, nên bài thứ năm \\(\\ge 10\\)."
  },
  {
   "lv": "VDC",
   "q": "Một mẫu số liệu gồm 7 số nguyên dương đôi một khác nhau, có số trung bình bằng 10 và trung vị bằng 8. Giá trị lớn nhất của mẫu có thể lớn nhất bằng bao nhiêu?",
   "ans": 37.0,
   "sol": "Sắp xếp \\(a_1 < a_2 < a_3 < 8 < a_5 < a_6 < a_7\\), tổng bằng 70. Để \\(a_7\\) lớn nhất, các số khác phải nhỏ nhất: \\(a_1, a_2, a_3 = 1, 2, 3\\) và \\(a_5 = 9\\), \\(a_6 = 10\\). Khi đó \\(a_7 = 70 - 6 - 8 - 19 = 37\\)."
  }
 ]
};
export default E;
