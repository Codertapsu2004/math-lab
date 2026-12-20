import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-25",
 "lid": "10-25",
 "g": 10,
 "t": "Đề luyện sau Bài 25: Nhị thức Newton",
 "sub": "Khai triển (a + b)^4 và (a + b)^5, hệ số, số hạng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Khai triển \\((a + b)^4\\) có bao nhiêu số hạng?",
   "opts": [
    "5",
    "4",
    "6",
    "8"
   ],
   "ans": 0,
   "sol": "\\(n + 1 = 5\\)."
  },
  {
   "lv": "NB",
   "q": "Hệ số của \\(a^2b^2\\) trong khai triển \\((a + b)^4\\) là",
   "opts": [
    "6",
    "4",
    "2",
    "12"
   ],
   "ans": 0,
   "sol": "\\(C_4^2 = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Khai triển \\((x + 1)^5\\) có số hạng chứa \\(x^3\\) là",
   "opts": [
    "10x^3",
    "5x^3",
    "x^3",
    "20x^3"
   ],
   "ans": 0,
   "sol": "\\(C_5^3x^3 = 10x^3\\)."
  },
  {
   "lv": "TH",
   "q": "Tổng các hệ số trong khai triển \\((x + 2)^4\\) là",
   "opts": [
    "81",
    "16",
    "32",
    "64"
   ],
   "ans": 0,
   "sol": "Thay \\(x = 1\\): \\(3^4\\)."
  },
  {
   "lv": "TH",
   "q": "Hệ số của \\(x^2\\) trong khai triển \\((2x - 1)^4\\) là",
   "opts": [
    "24",
    "-24",
    "6",
    "-12"
   ],
   "ans": 0,
   "sol": "\\(C_4^2(2x)^2(-1)^2 = 6 \\cdot 4x^2\\)."
  },
  {
   "lv": "TH",
   "q": "Số hạng không chứa \\(x\\) trong khai triển \\(\\left(x + \\dfrac2x\\right)^4\\) là",
   "opts": [
    "24",
    "6",
    "16",
    "12"
   ],
   "ans": 0,
   "sol": "\\(C_4^2x^2\\left(\\tfrac2x\\right)^2 = 6 \\cdot 4\\)."
  },
  {
   "lv": "TH",
   "q": "Khai triển \\((1 - 2x)^5\\) có hệ số của \\(x^3\\) là",
   "opts": [
    "-80",
    "80",
    "-40",
    "40"
   ],
   "ans": 0,
   "sol": "\\(C_5^3(-2)^3 = 10 \\cdot (-8)\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của \\(C_4^0 + C_4^1 + C_4^2 + C_4^3 + C_4^4\\) là",
   "opts": [
    "16",
    "15",
    "8",
    "32"
   ],
   "ans": 0,
   "sol": "\\((1 + 1)^4\\)."
  },
  {
   "lv": "VD",
   "q": "Dùng khai triển nhị thức, giá trị gần đúng của \\(1{,}02^5\\) (giữ ba số hạng đầu) là",
   "opts": [
    "1{,}104",
    "1{,}1",
    "1{,}02",
    "1{,}2"
   ],
   "ans": 0,
   "sol": "\\(1 + 5 \\cdot 0{,}02 + 10 \\cdot 0{,}0004 = 1{,}104\\)."
  },
  {
   "lv": "VD",
   "q": "Hệ số của \\(x^3\\) trong khai triển \\((x^2 + x + 1)(x + 1)^4\\) là",
   "opts": [
    "14",
    "18",
    "10",
    "4"
   ],
   "ans": 0,
   "sol": "\\((x + 1)^4 = 1 + 4x + 6x^2 + 4x^3 + x^4\\). Hệ số \\(x^3\\): \\(1 \\cdot 4 + 1 \\cdot 6 + 1 \\cdot 4 = 14\\) (lấy \\(x^0 \\cdot x^3\\), \\(x \\cdot x^2\\), \\(x^2 \\cdot x\\))."
  },
  {
   "lv": "VDC",
   "q": "Cho \\((1 + x)^5 = a_0 + a_1x + \\cdots + a_5x^5\\). Giá trị \\(a_0 - a_1 + a_2 - a_3 + a_4 - a_5\\) là",
   "opts": [
    "0",
    "32",
    "-32",
    "1"
   ],
   "ans": 0,
   "sol": "Thay \\(x = -1\\): \\(0^5 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Hệ số lớn nhất trong khai triển \\((1 + 2x)^5\\) là",
   "opts": [
    "80",
    "40",
    "32",
    "10"
   ],
   "ans": 0,
   "sol": "Các hệ số \\(C_5^k2^k\\): 1; 10; 40; 80; 80; 32. Lớn nhất bằng 80 (hệ số của \\(x^3\\) và \\(x^4\\))."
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
   "q": "Xét khai triển \\((x - 2)^4\\).",
   "it": [
    [
     "Có 5 số hạng.",
     true
    ],
    [
     "Số hạng chứa \\(x^3\\) là \\(8x^3\\).",
     false
    ],
    [
     "Hệ số tự do bằng 16.",
     true
    ],
    [
     "Tổng các hệ số bằng 16.",
     false
    ]
   ],
   "sol": "b) Sai: \\(C_4^1x^3(-2) = -8x^3\\). c) \\((-2)^4\\). d) Thay \\(x = 1\\): \\((-1)^4 = 1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét khai triển \\((2 + x)^5\\).",
   "it": [
    [
     "Hệ số của \\(x\\) là 80.",
     true
    ],
    [
     "Hệ số của \\(x^2\\) là 80.",
     true
    ],
    [
     "Hệ số của \\(x^5\\) là 32.",
     false
    ],
    [
     "Tổng các hệ số là 243.",
     true
    ]
   ],
   "sol": "a) \\(C_5^1 2^4\\). b) \\(C_5^2 2^3\\). c) Bằng 1. d) \\(3^5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(n\\) là số nguyên dương thỏa \\(C_n^1 + C_n^2 = 15\\).",
   "it": [
    [
     "\\(n = 6\\).",
     false
    ],
    [
     "Khai triển \\((x + 1)^n\\) có 6 số hạng.",
     true
    ],
    [
     "Hệ số của \\(x^2\\) trong \\((x + 1)^n\\) bằng 10.",
     true
    ],
    [
     "Tổng \\(C_n^0 + C_n^1 + \\cdots + C_n^n = 32\\).",
     true
    ]
   ],
   "sol": "a) Sai: \\(n + \\tfrac{n(n - 1)}{2} = 15\\). d) \\(2^5 = 32\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ước lượng \\(0{,}99^4\\) bằng khai triển \\((1 - 0{,}01)^4\\).",
   "it": [
    [
     "\\((1 - 0{,}01)^4 = 1 - 4 \\cdot 0{,}01 + 4 \\cdot 0{,}01^2 - 4 \\cdot 0{,}01^3 + 0{,}01^4\\).",
     false
    ],
    [
     "Lấy hai số hạng đầu được \\(0{,}96\\).",
     true
    ],
    [
     "Lấy ba số hạng đầu được \\(0{,}9604\\).",
     false
    ],
    [
     "Giá trị đúng của \\(0{,}99^4\\) lớn hơn \\(0{,}961\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\((1 - 0{,}01)^4 = 1 - 4 \\cdot 0{,}01 + 6 \\cdot 0{,}01^2 - 4 \\cdot 0{,}01^3 + 0{,}01^4\\). c) Sai, đúng là: Lấy ba số hạng đầu được \\(0{,}9606\\). d) \\(0{,}99^4 = 0{,}96059601\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm hệ số của \\(x^3\\) trong khai triển \\((x + 3)^4\\).",
   "ans": 12.0,
   "sol": "\\(C_4^1 \\cdot 3 = 12\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm số hạng không chứa \\(x\\) trong khai triển \\(\\left(2x - \\dfrac1x\\right)^6\\).",
   "ans": -160.0,
   "sol": "Số hạng tổng quát \\(C_6^k(2x)^{6 - k}\\left(-\\dfrac1x\\right)^k\\), không chứa \\(x\\) khi \\(k = 3\\): \\(C_6^3 \\cdot 8 \\cdot (-1) = -160\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng các hệ số trong khai triển \\((3x - 1)^5\\) bằng bao nhiêu?",
   "ans": 32.0,
   "sol": "Thay \\(x = 1\\): \\(2^5 = 32\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm hệ số của \\(x^4\\) trong khai triển \\((1 + x)^4 + (1 + x)^5\\).",
   "ans": 6.0,
   "sol": "\\(C_4^4 + C_5^4 = 1 + 5\\)."
  },
  {
   "lv": "VD",
   "q": "Hệ số của \\(x^2\\) trong khai triển \\((1 + ax)^5\\) bằng 90. Tìm \\(a > 0\\).",
   "ans": 3.0,
   "sol": "\\(C_5^2a^2 = 10a^2 = 90\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm hệ số của \\(x^3\\) trong khai triển \\((1 - x)^2(1 + x)^4\\).",
   "ans": -4.0,
   "sol": "\\((1 - x)^2(1 + x)^4 = (1 - x^2)^2(1 + x)^2 = (1 - 2x^2 + x^4)(1 + 2x + x^2)\\). Hệ số \\(x^3\\): \\(-2 \\cdot 2 = -4\\)."
  }
 ]
};
export default E;
