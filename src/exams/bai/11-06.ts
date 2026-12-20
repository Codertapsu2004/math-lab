import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-6",
 "lid": "11-6",
 "g": 11,
 "t": "Đề luyện sau Bài 6: Cấp số cộng",
 "sub": "Định nghĩa, số hạng tổng quát và tổng n số hạng đầu của cấp số cộng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Dãy số nào sau đây là cấp số cộng?",
   "opts": [
    "1; 4; 7; 10",
    "1; 2; 4; 8",
    "1; 4; 9; 16",
    "1; -1; 1; -1"
   ],
   "ans": 0,
   "sol": "Hiệu hai số hạng liên tiếp luôn bằng 3."
  },
  {
   "lv": "NB",
   "q": "Cho cấp số cộng có \\(u_1 = 3\\), \\(d = 2\\). Số hạng \\(u_5\\) là",
   "opts": [
    "11",
    "13",
    "10",
    "9"
   ],
   "ans": 0,
   "sol": "\\(u_5 = 3 + 4 \\cdot 2\\)."
  },
  {
   "lv": "TH",
   "q": "Cho cấp số cộng có \\(u_1 = 2\\), \\(u_4 = 11\\). Công sai \\(d\\) là",
   "opts": [
    "3",
    "4",
    "\\dfrac{9}{4}",
    "2"
   ],
   "ans": 0,
   "sol": "\\(u_4 = u_1 + 3d\\)."
  },
  {
   "lv": "TH",
   "q": "Tổng 10 số hạng đầu của cấp số cộng có \\(u_1 = 1\\), \\(d = 2\\) là",
   "opts": [
    "100",
    "110",
    "90",
    "19"
   ],
   "ans": 0,
   "sol": "\\(S_{10} = \\dfrac{10}{2}(2 + 9 \\cdot 2)\\)."
  },
  {
   "lv": "TH",
   "q": "Ba số \\(x; 5; 9\\) theo thứ tự lập thành cấp số cộng khi \\(x\\) bằng",
   "opts": [
    "1",
    "2",
    "3",
    "-1"
   ],
   "ans": 0,
   "sol": "\\(x + 9 = 2 \\cdot 5\\)."
  },
  {
   "lv": "TH",
   "q": "Cho cấp số cộng có \\(u_3 = 7\\), \\(u_7 = 19\\). Số hạng đầu \\(u_1\\) là",
   "opts": [
    "1",
    "3",
    "4",
    "-2"
   ],
   "ans": 0,
   "sol": "\\(4d = 12\\), \\(d = 3\\), \\(u_1 = 7 - 2 \\cdot 3\\)."
  },
  {
   "lv": "TH",
   "q": "Tổng \\(1 + 3 + 5 + \\dots + 99\\) bằng",
   "opts": [
    "2500",
    "2550",
    "5000",
    "2450"
   ],
   "ans": 0,
   "sol": "Có 50 số hạng: \\(\\dfrac{50}{2}(1 + 99)\\)."
  },
  {
   "lv": "VD",
   "q": "Một cấp số cộng có tổng \\(n\\) số hạng đầu là \\(S_n = 3n^2 - n\\). Công sai của cấp số cộng đó là",
   "opts": [
    "6",
    "3",
    "5",
    "2"
   ],
   "ans": 0,
   "sol": "\\(u_n = S_n - S_{n-1} = 6n - 4\\), nên \\(d = 6\\)."
  },
  {
   "lv": "VD",
   "q": "Ba số lập thành cấp số cộng có tổng bằng 15 và tích bằng 105. Số lớn nhất trong ba số là",
   "opts": [
    "7",
    "9",
    "5",
    "6"
   ],
   "ans": 0,
   "sol": "Số giữa bằng 5, \\((5 - d) \\cdot 5 \\cdot (5 + d) = 105\\) nên \\(d^2 = 4\\). Ba số là 3, 5, 7."
  },
  {
   "lv": "VD",
   "q": "Một khán phòng có 15 hàng ghế. Hàng đầu có 20 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế. Khán phòng có tất cả bao nhiêu ghế?",
   "opts": [
    "510",
    "300",
    "450",
    "540"
   ],
   "ans": 0,
   "sol": "\\(S_{15} = \\dfrac{15}{2}(2 \\cdot 20 + 14 \\cdot 2) = 510\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho cấp số cộng có \\(u_1 + u_5 + u_9 = 24\\). Tổng 9 số hạng đầu của cấp số cộng là",
   "opts": [
    "72",
    "64",
    "81",
    "24"
   ],
   "ans": 0,
   "sol": "\\(u_1 + u_9 = 2u_5\\) nên \\(3u_5 = 24\\), \\(u_5 = 8\\). \\(S_9 = \\dfrac{9(u_1 + u_9)}{2} = 9u_5\\)."
  },
  {
   "lv": "VDC",
   "q": "Số tự nhiên \\(n\\) nhỏ nhất để \\(1 + 2 + 3 + \\dots + n > 1000\\) là",
   "opts": [
    "45",
    "44",
    "46",
    "32"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n(n + 1)}{2} > 1000\\). Với \\(n = 44\\) tổng là 990, với \\(n = 45\\) tổng là 1035."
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
   "q": "Cho cấp số cộng có \\(u_1 = -2\\) và công sai \\(d = 3\\).",
   "it": [
    [
     "\\(u_2 = -6\\).",
     false
    ],
    [
     "\\(u_n = 3n - 5\\).",
     true
    ],
    [
     "\\(u_{20} = 55\\).",
     true
    ],
    [
     "\\(S_{10} = 120\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(u_2 = 1\\). d) \\(S_{10} = \\dfrac{10}{2}(-4 + 27) = 115\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho cấp số cộng có \\(u_2 = 5\\) và \\(u_5 = 14\\).",
   "it": [
    [
     "Công sai \\(d = 3\\).",
     true
    ],
    [
     "\\(u_1 = 3\\).",
     false
    ],
    [
     "\\(S_{10} = 145\\).",
     false
    ],
    [
     "Số 101 là một số hạng của cấp số cộng.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(u_1 = 2\\). c) Sai: \\(\\dfrac{10}{2}(4 + 27)\\). d) \\(2 + 3(n - 1) = 101 \\Leftrightarrow n = 34\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một kĩ sư được trả lương năm đầu là 120 triệu đồng, mỗi năm sau tăng thêm 9 triệu đồng so với năm trước.",
   "it": [
    [
     "Lương năm thứ ba là 129 triệu đồng.",
     false
    ],
    [
     "Lương năm thứ \\(n\\) là \\(111 + 9n\\) triệu đồng.",
     true
    ],
    [
     "Tổng lương 10 năm đầu là 1650 triệu đồng.",
     false
    ],
    [
     "Lương năm thứ 15 thấp hơn 250 triệu đồng.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Lương năm thứ ba là 138 triệu đồng. c) Sai: \\(\\dfrac{10}{2}(240 + 81) = 1605\\). d) \\(111 + 135 = 246\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ba góc của một tam giác lập thành cấp số cộng và góc nhỏ nhất bằng \\(30^\\circ\\).",
   "it": [
    [
     "Góc có số đo ở giữa bằng \\(60^\\circ\\).",
     true
    ],
    [
     "Công sai bằng \\(60^\\circ\\).",
     false
    ],
    [
     "Tam giác đó là tam giác đều.",
     false
    ],
    [
     "Tam giác đó là tam giác cân.",
     false
    ]
   ],
   "sol": "a) Tổng ba góc \\(3u_2 = 180^\\circ\\). Ba góc là \\(30^\\circ, 60^\\circ, 90^\\circ\\). b) Sai, đúng là: Công sai bằng \\(30^\\circ\\). c) Sai, đúng là: Tam giác đó là tam giác vuông."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho cấp số cộng có \\(u_1 = 4\\), \\(d = -3\\). Tính \\(u_{10}\\).",
   "ans": -23.0,
   "sol": "\\(4 + 9 \\cdot (-3)\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng 20 số hạng đầu của cấp số cộng \\(5; 9; 13; \\dots\\)",
   "ans": 860.0,
   "sol": "\\(\\dfrac{20}{2}(10 + 19 \\cdot 4) = 860\\)."
  },
  {
   "lv": "VD",
   "q": "Cho cấp số cộng có \\(u_4 + u_6 = 20\\). Tính \\(u_5\\).",
   "ans": 10.0,
   "sol": "\\(u_4 + u_6 = 2u_5\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng các số tự nhiên có hai chữ số chia hết cho 3.",
   "ans": 1665.0,
   "sol": "Các số 12, 15, …, 99 lập cấp số cộng có 30 số hạng: \\(\\dfrac{30}{2}(12 + 99) = 1665\\)."
  },
  {
   "lv": "VD",
   "q": "Một đội khoan giếng tính giá: mét đầu tiên 80 nghìn đồng, mỗi mét sau đắt hơn mét trước 5 nghìn đồng. Khoan giếng sâu 20 m hết bao nhiêu triệu đồng?",
   "ans": 2.55,
   "sol": "\\(S_{20} = \\dfrac{20}{2}(160 + 19 \\cdot 5) = 2550\\) nghìn đồng."
  },
  {
   "lv": "VDC",
   "q": "Cho cấp số cộng có \\(u_1 = 3\\), \\(d = 4\\). Tìm số tự nhiên \\(n\\) nhỏ nhất để \\(S_n > 2000\\).",
   "ans": 32.0,
   "sol": "\\(S_n = \\dfrac{n}{2}(6 + 4(n - 1)) = n(2n + 1)\\). \\(S_{31} = 1953\\), \\(S_{32} = 2080\\)."
  }
 ]
};
export default E;
