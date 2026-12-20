import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-5",
 "lid": "11-5",
 "g": 11,
 "t": "Đề luyện sau Bài 5: Dãy số",
 "sub": "Cách cho dãy số, dãy số tăng, giảm và bị chặn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho dãy số \\((u_n)\\) với \\(u_n = 2n + 1\\). Số hạng \\(u_3\\) là",
   "opts": [
    "7",
    "5",
    "9",
    "6"
   ],
   "ans": 0,
   "sol": "\\(u_3 = 2 \\cdot 3 + 1\\)."
  },
  {
   "lv": "NB",
   "q": "Dãy số \\(1, 4, 9, 16, \\dots\\) có số hạng tổng quát là",
   "opts": [
    "u_n = n^2",
    "u_n = 3n - 2",
    "u_n = 2n^2",
    "u_n = n^2 + 1"
   ],
   "ans": 0,
   "sol": "Các số chính phương liên tiếp."
  },
  {
   "lv": "TH",
   "q": "Cho dãy số \\(u_1 = 2\\), \\(u_{n+1} = 3u_n - 1\\). Số hạng \\(u_3\\) là",
   "opts": [
    "14",
    "5",
    "13",
    "41"
   ],
   "ans": 0,
   "sol": "\\(u_2 = 5\\), \\(u_3 = 3 \\cdot 5 - 1 = 14\\)."
  },
  {
   "lv": "TH",
   "q": "Dãy số nào sau đây là dãy số tăng?",
   "opts": [
    "u_n = 2n - 5",
    "u_n = \\dfrac{1}{n}",
    "u_n = (-1)^n",
    "u_n = 5 - n"
   ],
   "ans": 0,
   "sol": "\\(u_{n+1} - u_n = 2 > 0\\)."
  },
  {
   "lv": "TH",
   "q": "Dãy số nào sau đây bị chặn?",
   "opts": [
    "u_n = \\dfrac{1}{n + 1}",
    "u_n = n^2",
    "u_n = 2^n",
    "u_n = n"
   ],
   "ans": 0,
   "sol": "\\(0 < \\dfrac{1}{n + 1} \\le \\dfrac{1}{2}\\). Ba dãy còn lại không bị chặn trên."
  },
  {
   "lv": "TH",
   "q": "Cho dãy số \\(u_n = \\dfrac{n}{n + 1}\\). Số \\(\\dfrac{9}{10}\\) là số hạng thứ mấy?",
   "opts": [
    "9",
    "10",
    "8",
    "11"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{n + 1} = \\dfrac{9}{10} \\Leftrightarrow n = 9\\)."
  },
  {
   "lv": "TH",
   "q": "Cho dãy số \\(u_n = \\dfrac{(-1)^n}{2n}\\). Số hạng \\(u_4\\) là",
   "opts": [
    "\\dfrac{1}{8}",
    "-\\dfrac{1}{8}",
    "\\dfrac{1}{4}",
    "-\\dfrac{1}{4}"
   ],
   "ans": 0,
   "sol": "\\(u_4 = \\dfrac{1}{8}\\)."
  },
  {
   "lv": "VD",
   "q": "Số hạng nhỏ nhất của dãy số \\(u_n = n^2 - 6n + 10\\) bằng",
   "opts": [
    "1",
    "10",
    "2",
    "5"
   ],
   "ans": 0,
   "sol": "\\(u_n = (n - 3)^2 + 1 \\ge 1\\), đạt khi \\(n = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Cho dãy số \\(u_n = \\dfrac{2n - 1}{n + 1}\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{Dãy số tăng và bị chặn}",
    "\\text{Dãy số giảm và bị chặn}",
    "\\text{Dãy số tăng và không bị chặn trên}",
    "\\text{Dãy số không tăng, không giảm}"
   ],
   "ans": 0,
   "sol": "\\(u_n = 2 - \\dfrac{3}{n + 1}\\) tăng và \\(\\dfrac{1}{2} \\le u_n < 2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho dãy số \\(u_n = \\dfrac{1}{n(n + 1)}\\). Tổng \\(u_1 + u_2 + \\dots + u_{10}\\) bằng",
   "opts": [
    "\\dfrac{10}{11}",
    "\\dfrac{1}{11}",
    "\\dfrac{11}{10}",
    "\\dfrac{9}{10}"
   ],
   "ans": 0,
   "sol": "\\(u_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}\\), tổng bằng \\(1 - \\dfrac{1}{11}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho dãy số \\(u_1 = 1\\), \\(u_{n+1} = u_n + 2n\\). Số hạng \\(u_{10}\\) là",
   "opts": [
    "91",
    "90",
    "100",
    "82"
   ],
   "ans": 0,
   "sol": "\\(u_{10} = 1 + 2(1 + 2 + \\dots + 9) = 1 + 90\\)."
  },
  {
   "lv": "VDC",
   "q": "Số hạng lớn nhất của dãy số \\(u_n = \\dfrac{n}{n^2 + 16}\\) bằng",
   "opts": [
    "\\dfrac{1}{8}",
    "\\dfrac{3}{25}",
    "\\dfrac{5}{41}",
    "\\dfrac{1}{17}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{n}{n^2 + 16} = \\dfrac{1}{n + \\frac{16}{n}} \\le \\dfrac{1}{8}\\), đạt khi \\(n = 4\\)."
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
   "q": "Cho dãy số \\(u_n = 3n - 2\\).",
   "it": [
    [
     "\\(u_1 = 1\\).",
     true
    ],
    [
     "\\(u_{10} = 30\\).",
     false
    ],
    [
     "Dãy số là dãy số tăng.",
     true
    ],
    [
     "Số 100 là một số hạng của dãy.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(u_{10} = 28\\). c) \\(u_{n+1} - u_n = 3 > 0\\), dãy tăng. d) \\(3n - 2 = 100 \\Leftrightarrow n = 34\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho dãy số \\(u_1 = 1\\), \\(u_{n+1} = 2u_n + 1\\).",
   "it": [
    [
     "\\(u_3 = 7\\).",
     true
    ],
    [
     "\\(u_n = 2^n - 1\\) với mọi \\(n \\ge 1\\).",
     true
    ],
    [
     "Dãy số bị chặn trên.",
     false
    ],
    [
     "\\(u_{10} = 1024\\).",
     false
    ]
   ],
   "sol": "b) Chứng minh bằng quy nạp: \\(2(2^n - 1) + 1 = 2^{n+1} - 1\\). c) \\(2^n - 1\\) lớn tùy ý. d) Sai, đúng là: \\(u_{10} = 1023\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho dãy số \\(u_n = \\dfrac{n + 3}{n + 1}\\).",
   "it": [
    [
     "\\(u_1 = 4\\).",
     false
    ],
    [
     "Dãy số là dãy số tăng.",
     false
    ],
    [
     "Mọi số hạng của dãy đều lớn hơn 1.",
     true
    ],
    [
     "Có một số hạng của dãy bằng 1,1.",
     true
    ]
   ],
   "sol": "\\(u_n = 1 + \\dfrac{2}{n + 1}\\). a) Sai, đúng là: \\(u_1 = 2\\). b) Sai, đúng là: Dãy số là dãy số giảm. c) \\(u_4 = 1{,}4\\). d) \\(\\dfrac{2}{n + 1} = 0{,}1 \\Leftrightarrow n = 19\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một người gửi tiết kiệm 100 triệu đồng với lãi suất 6% một năm, lãi nhập vào gốc. Gọi \\(u_n\\) là số tiền (triệu đồng) sau \\(n\\) năm.",
   "it": [
    [
     "\\(u_1 = 106\\).",
     true
    ],
    [
     "\\(u_{n+1} = 1{,}06\\,u_n\\).",
     true
    ],
    [
     "\\((u_n)\\) là dãy số tăng.",
     true
    ],
    [
     "Sau 5 năm người đó có hơn 140 triệu đồng.",
     false
    ]
   ],
   "sol": "d) \\(u_5 = 100 \\cdot 1{,}06^5 \\approx 133{,}8\\) triệu đồng."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho dãy số \\(u_n = n^2 + 1\\). Tính \\(u_7\\).",
   "ans": 50.0,
   "sol": "\\(49 + 1\\)."
  },
  {
   "lv": "VD",
   "q": "Dãy số \\(u_n = \\dfrac{2n + 5}{n + 1}\\) có bao nhiêu số hạng là số nguyên?",
   "ans": 1.0,
   "sol": "\\(u_n = 2 + \\dfrac{3}{n + 1}\\) nguyên khi \\(n + 1\\) là ước của 3, với \\(n \\ge 1\\) chỉ có \\(n = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho dãy số \\(u_1 = 5\\), \\(u_{n+1} = u_n + 3\\). Tính \\(u_{20}\\).",
   "ans": 62.0,
   "sol": "\\(u_{20} = 5 + 19 \\cdot 3 = 62\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng \\(n\\) số hạng đầu của dãy \\((u_n)\\) là \\(S_n = n^2 + 2n\\). Tính \\(u_{10}\\).",
   "ans": 21.0,
   "sol": "\\(u_{10} = S_{10} - S_9 = 120 - 99\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm số hạng nhỏ nhất của dãy số \\(u_n = n^2 - 10n + 30\\).",
   "ans": 5.0,
   "sol": "\\(u_n = (n - 5)^2 + 5\\)."
  },
  {
   "lv": "VDC",
   "q": "Một cầu thang có 10 bậc. Mỗi bước, một người lên 1 bậc hoặc 2 bậc. Gọi \\(u_n\\) là số cách lên hết \\(n\\) bậc, ta có \\(u_1 = 1\\), \\(u_2 = 2\\), \\(u_{n} = u_{n-1} + u_{n-2}\\). Có bao nhiêu cách lên hết 10 bậc?",
   "ans": 89.0,
   "sol": "Tính lần lượt: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89."
  }
 ]
};
export default E;
