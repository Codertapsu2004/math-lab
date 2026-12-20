import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-7",
 "lid": "11-7",
 "g": 11,
 "t": "Đề luyện sau Bài 7: Cấp số nhân",
 "sub": "Định nghĩa, số hạng tổng quát và tổng n số hạng đầu của cấp số nhân",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Dãy số nào sau đây là cấp số nhân?",
   "opts": [
    "2; 6; 18; 54",
    "2; 4; 6; 8",
    "1; 4; 9; 16",
    "1; 2; 3; 5"
   ],
   "ans": 0,
   "sol": "Mỗi số hạng gấp 3 lần số hạng đứng trước."
  },
  {
   "lv": "NB",
   "q": "Cho cấp số nhân có \\(u_1 = 3\\), \\(q = 2\\). Số hạng \\(u_4\\) là",
   "opts": [
    "24",
    "48",
    "12",
    "9"
   ],
   "ans": 0,
   "sol": "\\(u_4 = 3 \\cdot 2^3\\)."
  },
  {
   "lv": "TH",
   "q": "Cho cấp số nhân có \\(u_1 = 2\\), \\(u_3 = 18\\) và công bội dương. Công bội \\(q\\) là",
   "opts": [
    "3",
    "9",
    "6",
    "4"
   ],
   "ans": 0,
   "sol": "\\(q^2 = 9\\)."
  },
  {
   "lv": "TH",
   "q": "Tổng 5 số hạng đầu của cấp số nhân có \\(u_1 = 1\\), \\(q = 2\\) là",
   "opts": [
    "31",
    "32",
    "16",
    "63"
   ],
   "ans": 0,
   "sol": "\\(S_5 = \\dfrac{2^5 - 1}{2 - 1}\\)."
  },
  {
   "lv": "TH",
   "q": "Ba số dương \\(2; x; 8\\) theo thứ tự lập thành cấp số nhân khi \\(x\\) bằng",
   "opts": [
    "4",
    "5",
    "6",
    "16"
   ],
   "ans": 0,
   "sol": "\\(x^2 = 2 \\cdot 8\\)."
  },
  {
   "lv": "TH",
   "q": "Cho cấp số nhân có \\(u_2 = 6\\), \\(u_5 = 48\\). Số hạng đầu \\(u_1\\) là",
   "opts": [
    "3",
    "2",
    "6",
    "1"
   ],
   "ans": 0,
   "sol": "\\(q^3 = 8\\), \\(q = 2\\), \\(u_1 = \\dfrac{6}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Dãy số \\(u_n = 5 \\cdot 3^n\\) là cấp số nhân với công bội",
   "opts": [
    "3",
    "5",
    "15",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{u_{n+1}}{u_n} = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng \\(1 + 2 + 2^2 + \\dots + 2^{10}\\) bằng",
   "opts": [
    "2047",
    "2048",
    "1023",
    "4095"
   ],
   "ans": 0,
   "sol": "Cấp số nhân 11 số hạng: \\(2^{11} - 1\\)."
  },
  {
   "lv": "VD",
   "q": "Ba số lập thành cấp số nhân có tích bằng 216 và tổng bằng 26. Số lớn nhất trong ba số là",
   "opts": [
    "18",
    "12",
    "24",
    "9"
   ],
   "ans": 0,
   "sol": "Số giữa bằng \\(\\sqrt[3]{216} = 6\\). \\(\\dfrac{6}{q} + 6 + 6q = 26\\) cho \\(q = 3\\) hoặc \\(q = \\dfrac{1}{3}\\). Ba số là 2, 6, 18."
  },
  {
   "lv": "VD",
   "q": "Dân số một tỉnh là 2 triệu người và tăng đều 1,5% mỗi năm. Sau 10 năm dân số khoảng",
   "opts": [
    "\\text{2,32 triệu người}",
    "\\text{2,30 triệu người}",
    "\\text{2,35 triệu người}",
    "\\text{2,03 triệu người}"
   ],
   "ans": 0,
   "sol": "\\(2 \\cdot 1{,}015^{10} \\approx 2{,}321\\)."
  },
  {
   "lv": "VDC",
   "q": "Một quả bóng rơi từ độ cao 10 m. Mỗi lần chạm đất, bóng nảy lên bằng \\(\\dfrac{3}{4}\\) độ cao lần rơi trước. Tổng quãng đường bóng đi được cho đến khi dừng hẳn là",
   "opts": [
    "\\text{70 m}",
    "\\text{40 m}",
    "\\text{80 m}",
    "\\text{60 m}"
   ],
   "ans": 0,
   "sol": "Quãng đường \\(10 + 2(7{,}5 + 5{,}625 + \\dots) = 10 + 2 \\cdot \\dfrac{7{,}5}{1 - 0{,}75} = 70\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho cấp số nhân \\(1; 3; 9; \\dots\\) Số \\(n\\) nhỏ nhất để tổng \\(n\\) số hạng đầu lớn hơn 1000 là",
   "opts": [
    "7",
    "6",
    "8",
    "5"
   ],
   "ans": 0,
   "sol": "\\(S_n = \\dfrac{3^n - 1}{2} > 1000 \\Leftrightarrow 3^n > 2001\\). \\(3^6 = 729\\), \\(3^7 = 2187\\)."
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
   "q": "Cho cấp số nhân có \\(u_1 = 3\\) và công bội \\(q = -2\\).",
   "it": [
    [
     "\\(u_2 = 6\\).",
     false
    ],
    [
     "\\(u_n = 3 \\cdot (-2)^{n-1}\\).",
     true
    ],
    [
     "\\(u_5 = 48\\).",
     true
    ],
    [
     "\\(S_5 = 33\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(u_2 = -6\\). c) \\(u_5 = 3 \\cdot 16 = 48\\). d) \\(S_5 = \\dfrac{3(1 - (-2)^5)}{1 - (-2)} = 33\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho cấp số nhân có các số hạng dương, \\(u_2 = 4\\) và \\(u_4 = 16\\).",
   "it": [
    [
     "Công bội \\(q = 2\\).",
     true
    ],
    [
     "\\(u_1 = 1\\).",
     false
    ],
    [
     "\\(S_6 = 126\\).",
     true
    ],
    [
     "Số 1024 là số hạng thứ 9.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(u_1 = 2\\). c) \\(2(2^6 - 1) = 126\\). d) \\(u_n = 2^n\\), \\(2^n = 1024 \\Leftrightarrow n = 10\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một người gửi 100 triệu đồng với lãi suất 7% một năm, lãi nhập vào gốc.",
   "it": [
    [
     "Sau 1 năm người đó có 107 triệu đồng.",
     true
    ],
    [
     "Sau \\(n\\) năm người đó có \\(100 \\cdot 1{,}07^n\\) triệu đồng.",
     true
    ],
    [
     "Sau 10 năm người đó có hơn 200 triệu đồng.",
     false
    ],
    [
     "Sau 11 năm người đó có hơn 200 triệu đồng.",
     true
    ]
   ],
   "sol": "c) \\(100 \\cdot 1{,}07^{10} \\approx 196{,}7\\). d) \\(100 \\cdot 1{,}07^{11} \\approx 210{,}5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một quần thể vi khuẩn ban đầu có 500 con, cứ sau mỗi giờ số lượng tăng gấp đôi.",
   "it": [
    [
     "Sau 3 giờ có 3000 con.",
     false
    ],
    [
     "Sau \\(n\\) giờ có \\(500 \\cdot 2^n\\) con.",
     true
    ],
    [
     "Sau 10 giờ có ít hơn 500 nghìn con.",
     false
    ],
    [
     "Cần ít nhất 12 giờ để số vi khuẩn vượt 1 triệu con.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Sau 3 giờ có 4000 con. c) Sai: \\(500 \\cdot 1024 = 512\\,000\\). d) \\(2^n > 2000\\) khi \\(n \\ge 11\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho cấp số nhân có \\(u_1 = 5\\), \\(q = 2\\). Tính \\(u_6\\).",
   "ans": 160.0,
   "sol": "\\(5 \\cdot 2^5 = 160\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng 7 số hạng đầu của cấp số nhân \\(\\dfrac{1}{2}; 1; 2; \\dots\\)",
   "ans": 63.5,
   "sol": "\\(S_7 = \\dfrac{1}{2} \\cdot \\dfrac{2^7 - 1}{2 - 1} = 63{,}5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho cấp số nhân có \\(u_2 = 6\\), \\(u_5 = 162\\). Tính \\(u_1\\).",
   "ans": 2.0,
   "sol": "\\(q^3 = 27\\), \\(q = 3\\), \\(u_1 = \\dfrac{6}{3} = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm số dương \\(x\\) để ba số \\(1; x; 9\\) theo thứ tự lập thành cấp số nhân.",
   "ans": 3.0,
   "sol": "\\(x^2 = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Một người có lương khởi điểm 10 triệu đồng mỗi tháng. Cứ sau mỗi năm, lương tháng tăng 5% so với năm trước. Lương tháng trong năm thứ năm là bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?",
   "ans": 12.2,
   "sol": "\\(10 \\cdot 1{,}05^4 \\approx 12{,}155\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình vuông cạnh 4. Nối trung điểm các cạnh được hình vuông thứ hai, tiếp tục như vậy. Tính tổng diện tích của 5 hình vuông đầu tiên.",
   "ans": 31.0,
   "sol": "Diện tích lập cấp số nhân \\(16; 8; 4; 2; 1\\), tổng 31."
  }
 ]
};
export default E;
