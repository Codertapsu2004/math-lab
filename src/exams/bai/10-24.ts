import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-24",
 "lid": "10-24",
 "g": 10,
 "t": "Đề luyện sau Bài 24: Hoán vị, chỉnh hợp và tổ hợp",
 "sub": "Hoán vị, chỉnh hợp, tổ hợp và các bài toán đếm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Số cách xếp 5 bạn vào 5 ghế xếp thành một hàng là",
   "opts": [
    "120",
    "25",
    "5",
    "3125"
   ],
   "ans": 0,
   "sol": "\\(5! = 120\\)."
  },
  {
   "lv": "NB",
   "q": "Số cách chọn 3 bạn từ 10 bạn để đi trực nhật là",
   "opts": [
    "120",
    "720",
    "30",
    "1000"
   ],
   "ans": 0,
   "sol": "\\(C_{10}^3 = 120\\)."
  },
  {
   "lv": "TH",
   "q": "Số cách chọn lớp trưởng, lớp phó và bí thư từ 30 học sinh (mỗi bạn giữ nhiều nhất một chức) là",
   "opts": [
    "A_{30}^3",
    "C_{30}^3",
    "30^3",
    "3!"
   ],
   "ans": 0,
   "sol": "Chọn có thứ tự 3 bạn khác nhau."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(C_7^2 + A_5^2\\) là",
   "opts": [
    "41",
    "31",
    "42",
    "21"
   ],
   "ans": 0,
   "sol": "\\(21 + 20\\)."
  },
  {
   "lv": "TH",
   "q": "Từ 7 điểm phân biệt, không có ba điểm thẳng hàng, số tam giác có đỉnh là ba trong 7 điểm đó là",
   "opts": [
    "35",
    "210",
    "21",
    "343"
   ],
   "ans": 0,
   "sol": "\\(C_7^3\\)."
  },
  {
   "lv": "TH",
   "q": "Một hộp có 6 bi đỏ và 4 bi xanh. Số cách lấy 3 viên bi có đúng 2 viên đỏ là",
   "opts": [
    "60",
    "120",
    "15",
    "24"
   ],
   "ans": 0,
   "sol": "\\(C_6^2 \\cdot C_4^1 = 15 \\cdot 4\\)."
  },
  {
   "lv": "TH",
   "q": "Số đường chéo của một đa giác lồi 10 cạnh là",
   "opts": [
    "35",
    "45",
    "90",
    "20"
   ],
   "ans": 0,
   "sol": "\\(C_{10}^2 - 10\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu cách xếp 4 nam và 3 nữ thành một hàng sao cho các bạn nữ đứng cạnh nhau?",
   "opts": [
    "720",
    "5040",
    "144",
    "240"
   ],
   "ans": 0,
   "sol": "Coi 3 nữ là một khối: \\(5! \\cdot 3! = 720\\)."
  },
  {
   "lv": "VD",
   "q": "Một tổ có 6 nam và 5 nữ. Số cách chọn 4 bạn có cả nam và nữ là",
   "opts": [
    "310",
    "330",
    "150",
    "200"
   ],
   "ans": 0,
   "sol": "\\(C_{11}^4 - C_6^4 - C_5^4 = 330 - 15 - 5\\)."
  },
  {
   "lv": "VD",
   "q": "Nghiệm của phương trình \\(A_n^2 = 56\\) là",
   "opts": [
    "8",
    "7",
    "14",
    "9"
   ],
   "ans": 0,
   "sol": "\\(n(n - 1) = 56\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu cách xếp 5 nam và 5 nữ ngồi quanh một bàn tròn 10 ghế sao cho nam nữ ngồi xen kẽ (hai cách xếp chỉ khác nhau một phép quay coi là như nhau)?",
   "opts": [
    "2880",
    "14400",
    "28800",
    "362880"
   ],
   "ans": 0,
   "sol": "Cố định một bạn nam, xếp 4 nam còn lại: \\(4!\\); xếp 5 nữ vào 5 chỗ xen giữa: \\(5!\\). Tổng \\(2880\\)."
  },
  {
   "lv": "VDC",
   "q": "Một đa giác đều 12 đỉnh. Số tam giác có ba đỉnh là đỉnh của đa giác và không có cạnh nào là cạnh của đa giác là",
   "opts": [
    "112",
    "220",
    "100",
    "64"
   ],
   "ans": 0,
   "sol": "Tổng số tam giác \\(C_{12}^3 = 220\\). Tam giác có đúng 2 cạnh là cạnh đa giác: 12 (ba đỉnh liên tiếp). Tam giác có đúng 1 cạnh là cạnh đa giác: \\(12 \\cdot 8 = 96\\). Còn lại \\(220 - 12 - 96 = 112\\)."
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
   "q": "Một lớp có 20 nam và 15 nữ.",
   "it": [
    [
     "Số cách chọn 2 bạn bất kì là \\(C_{35}^2 = 595\\).",
     true
    ],
    [
     "Số cách chọn 1 nam và 1 nữ là 35.",
     false
    ],
    [
     "Số cách chọn 3 bạn đều là nữ là \\(A_{15}^3\\).",
     false
    ],
    [
     "Số cách chọn 3 bạn có ít nhất 1 nam là \\(C_{35}^3 - C_{15}^3\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Số cách chọn 1 nam và 1 nữ là 300. c) Chọn nhóm không thứ tự: \\(C_{15}^3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Từ các chữ số 1, 2, 3, 4, 5, 6, 7 lập các số tự nhiên có 4 chữ số khác nhau.",
   "it": [
    [
     "Có \\(C_7^4 = 35\\) số.",
     false
    ],
    [
     "Có 480 số lẻ.",
     true
    ],
    [
     "Có 120 số bắt đầu bằng chữ số 1.",
     true
    ],
    [
     "Có 210 số mà các chữ số tăng dần từ trái sang phải.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Có \\(A_7^4 = 840\\) số. b) Chữ số cuối 4 cách, còn lại \\(A_6^3 = 120\\): 480. d) Mỗi bộ 4 chữ số cho đúng một số tăng dần: \\(C_7^4 = 35\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Trong mặt phẳng có 10 điểm, trong đó có đúng 4 điểm thẳng hàng, ngoài ra không có ba điểm nào thẳng hàng.",
   "it": [
    [
     "Số đoạn thẳng có hai đầu mút là hai trong 10 điểm là 90.",
     false
    ],
    [
     "Số đường thẳng đi qua ít nhất hai trong 10 điểm là 40.",
     true
    ],
    [
     "Số tam giác có đỉnh là ba trong 10 điểm là 120.",
     false
    ],
    [
     "Số vectơ khác \\(\\vec 0\\) có điểm đầu, điểm cuối thuộc 10 điểm là 90.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Số đoạn thẳng có hai đầu mút là hai trong 10 điểm là 45. b) \\(45 - C_4^2 + 1 = 40\\). c) Sai: \\(C_{10}^3 - C_4^3 = 120 - 4\\). d) \\(A_{10}^2 = 90\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một đội văn nghệ có 5 bạn nam và 4 bạn nữ. Chọn ra 4 bạn để biểu diễn một tiết mục.",
   "it": [
    [
     "Có 126 cách chọn.",
     true
    ],
    [
     "Có 16 cách chọn 2 nam, 2 nữ.",
     false
    ],
    [
     "Có 1 cách chọn toàn nam.",
     false
    ],
    [
     "Có 120 cách chọn có ít nhất 1 nữ.",
     false
    ]
   ],
   "sol": "a) \\(C_9^4\\). b) Sai: \\(C_5^2C_4^2\\). c) Sai, đúng là: Có 5 cách chọn toàn nam. d) \\(126 - 5 = 121\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Có bao nhiêu cách xếp 6 người vào một dãy 6 ghế sao cho hai người \\(A\\) và \\(B\\) ngồi cạnh nhau?",
   "ans": 240.0,
   "sol": "\\(5! \\cdot 2 = 240\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(n\\) biết \\(C_n^2 = 45\\).",
   "ans": 10.0,
   "sol": "\\(\\tfrac{n(n - 1)}{2} = 45\\)."
  },
  {
   "lv": "VD",
   "q": "Một hộp có 5 bi đỏ, 4 bi vàng, 3 bi xanh. Có bao nhiêu cách lấy 4 viên có đủ ba màu?",
   "ans": 270.0,
   "sol": "Đỏ 2: \\(10 \\cdot 4 \\cdot 3 = 120\\); vàng 2: \\(5 \\cdot 6 \\cdot 3 = 90\\); xanh 2: \\(5 \\cdot 4 \\cdot 3 = 60\\). Tổng 270."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số tự nhiên có 5 chữ số khác nhau được lập từ các chữ số 0, 1, 2, 3, 4, 5 và chia hết cho 5? Ghi kết quả.",
   "ans": 216.0,
   "sol": "Tận cùng 0: \\(A_5^4 = 120\\). Tận cùng 5: chữ số đầu 4 cách, còn lại \\(A_4^3 = 24\\): 96. Tổng 216."
  },
  {
   "lv": "VD",
   "q": "Một tổ có 8 học sinh. Có bao nhiêu cách chia tổ thành hai nhóm, mỗi nhóm 4 bạn (hai nhóm không phân biệt)?",
   "ans": 35.0,
   "sol": "Chọn 4 bạn cho một nhóm có \\(C_8^4 = 70\\) cách, mỗi cách chia được đếm hai lần nên có 35 cách."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu cách chọn 3 số từ tập \\(\\{1; 2; \\ldots; 15\\}\\) sao cho không có hai số nào là hai số tự nhiên liên tiếp?",
   "ans": 286.0,
   "sol": "Đặt \\(a < b - 1 < c - 2\\) thì \\((a, b - 1, c - 2)\\) là bộ 3 số tùy ý từ \\(\\{1; \\ldots; 13\\}\\): \\(C_{13}^3 = 286\\)."
  }
 ]
};
export default E;
