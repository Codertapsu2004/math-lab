import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-30",
 "lid": "11-30",
 "g": 11,
 "t": "Đề luyện sau Bài 30: Công thức nhân xác suất cho hai biến cố độc lập",
 "sub": "Công thức nhân và các bài toán thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nếu \\(A\\) và \\(B\\) là hai biến cố độc lập thì \\(P(AB)\\) bằng",
   "opts": [
    "P(A) \\cdot P(B)",
    "P(A) + P(B)",
    "P(A) + P(B) - 1",
    "\\dfrac{P(A)}{P(B)}"
   ],
   "ans": 0,
   "sol": "Công thức nhân."
  },
  {
   "lv": "NB",
   "q": "Gieo một đồng xu cân đối hai lần. Xác suất cả hai lần đều xuất hiện mặt sấp là",
   "opts": [
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "\\dfrac{3}{4}",
    "\\dfrac{1}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{2} \\cdot \\dfrac{1}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho hai biến cố độc lập với \\(P(A) = 0{,}4\\), \\(P(B) = 0{,}5\\). Khi đó \\(P(AB)\\) bằng",
   "opts": [
    "0{,}2",
    "0{,}9",
    "0{,}1",
    "0{,}45"
   ],
   "ans": 0,
   "sol": "\\(0{,}4 \\cdot 0{,}5\\)."
  },
  {
   "lv": "TH",
   "q": "Một xạ thủ có xác suất bắn trúng mỗi phát là 0,8, các phát độc lập. Xác suất cả hai phát đều trúng là",
   "opts": [
    "0{,}64",
    "0{,}8",
    "1{,}6",
    "0{,}16"
   ],
   "ans": 0,
   "sol": "\\(0{,}8^2\\)."
  },
  {
   "lv": "TH",
   "q": "Với xạ thủ ở câu 4, xác suất cả hai phát đều trượt là",
   "opts": [
    "0{,}04",
    "0{,}2",
    "0{,}4",
    "0{,}36"
   ],
   "ans": 0,
   "sol": "\\(0{,}2^2\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc hai lần. Xác suất cả hai lần đều ra mặt 6 chấm là",
   "opts": [
    "\\dfrac{1}{36}",
    "\\dfrac{1}{6}",
    "\\dfrac{1}{12}",
    "\\dfrac{11}{36}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{6} \\cdot \\dfrac{1}{6}\\)."
  },
  {
   "lv": "TH",
   "q": "Ba máy hoạt động độc lập, mỗi máy có xác suất bị hỏng trong ngày là 0,1. Xác suất cả ba máy đều hoạt động tốt trong ngày là",
   "opts": [
    "0{,}729",
    "0{,}9",
    "0{,}271",
    "0{,}001"
   ],
   "ans": 0,
   "sol": "\\(0{,}9^3\\)."
  },
  {
   "lv": "VD",
   "q": "Với giả thiết câu 7, xác suất có ít nhất một máy bị hỏng là",
   "opts": [
    "0{,}271",
    "0{,}729",
    "0{,}3",
    "0{,}1"
   ],
   "ans": 0,
   "sol": "\\(1 - 0{,}9^3\\)."
  },
  {
   "lv": "VD",
   "q": "Hai xạ thủ bắn độc lập, xác suất trúng lần lượt 0,7 và 0,6. Xác suất có đúng một người trúng là",
   "opts": [
    "0{,}46",
    "0{,}42",
    "0{,}88",
    "0{,}12"
   ],
   "ans": 0,
   "sol": "\\(0{,}7 \\cdot 0{,}4 + 0{,}3 \\cdot 0{,}6\\)."
  },
  {
   "lv": "VD",
   "q": "Một bài trắc nghiệm có 10 câu, mỗi câu có 4 phương án, chỉ một phương án đúng. Một học sinh chọn ngẫu nhiên tất cả các câu. Xác suất học sinh đó sai hết là khoảng",
   "opts": [
    "0{,}056",
    "0{,}75",
    "0{,}25",
    "0{,}0001"
   ],
   "ans": 0,
   "sol": "\\(0{,}75^{10} \\approx 0{,}056\\)."
  },
  {
   "lv": "VDC",
   "q": "Một xạ thủ bắn liên tiếp cho đến khi trúng, xác suất trúng mỗi phát là 0,6, các phát độc lập. Xác suất xạ thủ trúng ở đúng phát thứ ba là",
   "opts": [
    "0{,}096",
    "0{,}216",
    "0{,}144",
    "0{,}6"
   ],
   "ans": 0,
   "sol": "Hai phát đầu trượt, phát ba trúng: \\(0{,}4^2 \\cdot 0{,}6\\)."
  },
  {
   "lv": "VDC",
   "q": "Cần gieo một đồng xu cân đối ít nhất bao nhiêu lần để xác suất có ít nhất một lần xuất hiện mặt sấp lớn hơn 0,99?",
   "opts": [
    "7",
    "6",
    "10",
    "100"
   ],
   "ans": 0,
   "sol": "\\(1 - 0{,}5^n > 0{,}99 \\Leftrightarrow 2^n > 100\\), \\(2^6 = 64\\), \\(2^7 = 128\\)."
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
   "q": "Hai xạ thủ bắn độc lập vào một bia, xác suất trúng lần lượt là 0,8 và 0,9.",
   "it": [
    [
     "Xác suất cả hai cùng trúng là 0,85.",
     false
    ],
    [
     "Xác suất cả hai cùng trượt là 0,02.",
     true
    ],
    [
     "Xác suất có ít nhất một người trúng là 0,98.",
     true
    ],
    [
     "Xác suất có đúng một người trúng là 0,18.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất cả hai cùng trúng là 0,72. d) \\(0{,}8 \\cdot 0{,}1 + 0{,}2 \\cdot 0{,}9 = 0{,}26\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Hộp I có 3 bi đỏ và 2 bi xanh; hộp II có 4 bi đỏ và 1 bi xanh. Lấy ngẫu nhiên từ mỗi hộp một bi.",
   "it": [
    [
     "Xác suất lấy được bi đỏ từ hộp I là \\(\\dfrac{3}{5}\\).",
     true
    ],
    [
     "Xác suất cả hai bi đều đỏ là \\(\\dfrac{7}{10}\\).",
     false
    ],
    [
     "Xác suất cả hai bi đều xanh là \\(\\dfrac{3}{10}\\).",
     false
    ],
    [
     "Xác suất hai bi cùng màu là \\(\\dfrac{14}{25}\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Xác suất cả hai bi đều đỏ là \\(\\dfrac{12}{25}\\). c) Sai, đúng là: Xác suất cả hai bi đều xanh là \\(\\dfrac{2}{25}\\). d) \\(\\dfrac{12}{25} + \\dfrac{2}{25} = \\dfrac{14}{25}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Gieo một con xúc xắc cân đối ba lần.",
   "it": [
    [
     "Xác suất cả ba lần đều ra mặt 6 chấm là \\(\\dfrac{1}{18}\\).",
     false
    ],
    [
     "Xác suất không lần nào ra mặt 6 chấm là \\(\\dfrac{125}{216}\\).",
     true
    ],
    [
     "Xác suất có ít nhất một lần ra mặt 6 chấm là \\(\\dfrac{1}{2}\\).",
     false
    ],
    [
     "Xác suất có đúng một lần ra mặt 6 chấm là \\(\\dfrac{75}{216}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất cả ba lần đều ra mặt 6 chấm là \\(\\dfrac{1}{216}\\). c) Sai, đúng là: Xác suất có ít nhất một lần ra mặt 6 chấm là \\(\\dfrac{91}{216}\\). d) \\(3 \\cdot \\dfrac{1}{6} \\cdot \\left(\\dfrac{5}{6}\\right)^2 = \\dfrac{75}{216}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một hệ thống gồm hai bộ phận hoạt động độc lập, xác suất hoạt động tốt lần lượt là 0,9 và 0,95.",
   "it": [
    [
     "Nếu mắc nối tiếp (hệ chỉ hoạt động khi cả hai bộ phận hoạt động) thì xác suất hệ hoạt động là 0,855.",
     true
    ],
    [
     "Nếu mắc song song (hệ hoạt động khi ít nhất một bộ phận hoạt động) thì xác suất hệ hoạt động là 0,855.",
     false
    ],
    [
     "Cách mắc nối tiếp cho hệ hoạt động tin cậy hơn.",
     false
    ],
    [
     "Khi mắc nối tiếp, xác suất hệ bị hỏng là 0,05.",
     false
    ]
   ],
   "sol": "b) Sai: \\(1 - 0{,}1 \\cdot 0{,}05\\). c) Sai, đúng là: Cách mắc song song cho hệ hoạt động tin cậy hơn. d) \\(1 - 0{,}855 = 0{,}145\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hai biến cố độc lập với \\(P(A) = 0{,}3\\), \\(P(B) = 0{,}6\\). Tính \\(P(AB)\\).",
   "ans": 0.18,
   "sol": "\\(0{,}3 \\cdot 0{,}6\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hai biến cố độc lập với \\(P(A) = 0{,}3\\), \\(P(B) = 0{,}6\\). Tính \\(P(A \\cup B)\\).",
   "ans": 0.72,
   "sol": "\\(0{,}3 + 0{,}6 - 0{,}18\\)."
  },
  {
   "lv": "VD",
   "q": "Ba máy hoạt động độc lập, mỗi máy có xác suất hỏng 0,1. Tính xác suất có ít nhất một máy hỏng (làm tròn đến hàng phần trăm).",
   "ans": 0.27,
   "sol": "\\(1 - 0{,}729 = 0{,}271\\)."
  },
  {
   "lv": "VD",
   "q": "Hai máy hoạt động độc lập, xác suất hỏng lần lượt 0,1 và 0,2. Tính xác suất có đúng một máy hỏng.",
   "ans": 0.26,
   "sol": "\\(0{,}1 \\cdot 0{,}8 + 0{,}9 \\cdot 0{,}2 = 0{,}26\\)."
  },
  {
   "lv": "VD",
   "q": "Một xạ thủ bắn liên tiếp cho đến khi trúng, xác suất trúng mỗi phát là 0,4. Tính xác suất xạ thủ trúng ở đúng phát thứ ba (làm tròn đến hàng phần trăm).",
   "ans": 0.14,
   "sol": "\\(0{,}6^2 \\cdot 0{,}4 = 0{,}144\\)."
  },
  {
   "lv": "VDC",
   "q": "Cần gieo một con xúc xắc ít nhất bao nhiêu lần để xác suất có ít nhất một lần ra mặt 6 chấm lớn hơn 0,9?",
   "ans": 13.0,
   "sol": "\\(\\left(\\dfrac{5}{6}\\right)^n < 0{,}1 \\Leftrightarrow n > \\log_{\\frac{5}{6}}0{,}1 \\approx 12{,}6\\)."
  }
 ]
};
export default E;
