import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-23",
 "lid": "10-23",
 "g": 10,
 "t": "Đề luyện sau Bài 23: Quy tắc đếm",
 "sub": "Quy tắc cộng, quy tắc nhân, sơ đồ hình cây",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Một lớp có 18 bạn nam và 20 bạn nữ. Số cách chọn một bạn làm lớp trưởng là",
   "opts": [
    "38",
    "360",
    "18",
    "20"
   ],
   "ans": 0,
   "sol": "Quy tắc cộng: \\(18 + 20\\)."
  },
  {
   "lv": "NB",
   "q": "Một bạn có 4 áo và 3 quần. Số cách chọn một bộ quần áo là",
   "opts": [
    "12",
    "7",
    "24",
    "64"
   ],
   "ans": 0,
   "sol": "Quy tắc nhân: \\(4 \\cdot 3\\)."
  },
  {
   "lv": "TH",
   "q": "Từ \\(A\\) đến \\(B\\) có 3 con đường, từ \\(B\\) đến \\(C\\) có 4 con đường. Số cách đi từ \\(A\\) đến \\(C\\) qua \\(B\\) là",
   "opts": [
    "12",
    "7",
    "64",
    "81"
   ],
   "ans": 0,
   "sol": "\\(3 \\cdot 4\\)."
  },
  {
   "lv": "TH",
   "q": "Có bao nhiêu số tự nhiên có hai chữ số?",
   "opts": [
    "90",
    "100",
    "99",
    "81"
   ],
   "ans": 0,
   "sol": "Chữ số hàng chục có 9 cách (1 đến 9), hàng đơn vị 10 cách."
  },
  {
   "lv": "TH",
   "q": "Từ các chữ số 1, 2, 3, 4, 5 lập được bao nhiêu số tự nhiên có ba chữ số khác nhau?",
   "opts": [
    "60",
    "125",
    "10",
    "15"
   ],
   "ans": 0,
   "sol": "\\(5 \\cdot 4 \\cdot 3 = 60\\)."
  },
  {
   "lv": "TH",
   "q": "Một mật khẩu gồm 4 chữ số (từ 0 đến 9, được lặp lại). Số mật khẩu có thể có là",
   "opts": [
    "10000",
    "5040",
    "40",
    "9999"
   ],
   "ans": 0,
   "sol": "\\(10^4\\)."
  },
  {
   "lv": "TH",
   "q": "Từ các chữ số 0, 1, 2, 3, 4 lập được bao nhiêu số tự nhiên chẵn có ba chữ số khác nhau?",
   "opts": [
    "30",
    "24",
    "36",
    "48"
   ],
   "ans": 0,
   "sol": "Chữ số cuối là 0: \\(4 \\cdot 3 = 12\\) số. Chữ số cuối là 2 hoặc 4: hàng trăm có 3 cách (khác 0 và khác chữ số cuối), hàng chục 3 cách: \\(2 \\cdot 9 = 18\\). Tổng 30."
  },
  {
   "lv": "VD",
   "q": "Biển số xe gồm 2 chữ cái (chọn trong 26 chữ cái) và theo sau là 4 chữ số. Số biển số có thể tạo là",
   "opts": [
    "6\\,760\\,000",
    "4\\,580\\,000",
    "67\\,600",
    "26\\,000\\,000"
   ],
   "ans": 0,
   "sol": "\\(26^2 \\cdot 10^4 = 6\\,760\\,000\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số tự nhiên có ba chữ số mà tổng các chữ số bằng 5?",
   "opts": [
    "15",
    "10",
    "21",
    "6"
   ],
   "ans": 0,
   "sol": "Đếm theo chữ số hàng trăm \\(a\\): \\(a = 1\\): \\(b + c = 4\\) (5 cách); \\(a = 2\\): 4; \\(a = 3\\): 3; \\(a = 4\\): 2; \\(a = 5\\): 1. Tổng 15."
  },
  {
   "lv": "VD",
   "q": "Số ước nguyên dương của số \\(360 = 2^3 \\cdot 3^2 \\cdot 5\\) là",
   "opts": [
    "24",
    "12",
    "6",
    "30"
   ],
   "ans": 0,
   "sol": "Mỗi ước có dạng \\(2^a3^b5^c\\): \\(4 \\cdot 3 \\cdot 2 = 24\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số tự nhiên có 4 chữ số khác nhau và chia hết cho 5?",
   "opts": [
    "952",
    "1008",
    "504",
    "896"
   ],
   "ans": 0,
   "sol": "Tận cùng 0: \\(9 \\cdot 8 \\cdot 7 = 504\\). Tận cùng 5: hàng nghìn 8 cách, hàng trăm 8, hàng chục 7: \\(448\\). Tổng 952."
  },
  {
   "lv": "VDC",
   "q": "Tô màu 4 ô vuông xếp thành vòng tròn \\(A, B, C, D\\) (mỗi ô kề hai ô bên cạnh, \\(D\\) kề \\(A\\)) bằng 4 màu, hai ô kề nhau khác màu. Số cách tô là",
   "opts": [
    "84",
    "108",
    "24",
    "36"
   ],
   "ans": 0,
   "sol": "Đếm theo \\(A\\) và \\(C\\): nếu \\(A, C\\) cùng màu: \\(4 \\cdot 3 \\cdot 3 = 36\\) (chọn màu \\(A\\), màu \\(B\\), màu \\(D\\) khác màu \\(A\\)); nếu \\(A, C\\) khác màu: \\(4 \\cdot 3 \\cdot 2 \\cdot 2 = 48\\). Tổng 84."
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
   "q": "Từ các chữ số 1, 2, 3, 4, 5, 6 lập các số tự nhiên có 3 chữ số.",
   "it": [
    [
     "Có \\(6^3 = 216\\) số (các chữ số có thể trùng nhau).",
     true
    ],
    [
     "Có 180 số có ba chữ số khác nhau.",
     false
    ],
    [
     "Có 60 số lẻ có ba chữ số khác nhau.",
     true
    ],
    [
     "Có 20 số có ba chữ số khác nhau và chia hết cho 5.",
     true
    ]
   ],
   "sol": "b) Sai: \\(6 \\cdot 5 \\cdot 4\\). c) Chữ số cuối 3 cách, còn lại \\(5 \\cdot 4\\). d) Tận cùng 5: \\(5 \\cdot 4 = 20\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một nhà hàng có thực đơn: 4 món khai vị, 5 món chính, 3 món tráng miệng. Mỗi khách chọn một bữa gồm 1 món chính và có thể chọn thêm hoặc không chọn món khai vị, món tráng miệng.",
   "it": [
    [
     "Số bữa gồm đủ ba loại món là 60.",
     true
    ],
    [
     "Số bữa chỉ có món chính là 5.",
     true
    ],
    [
     "Tổng số bữa có thể là 60.",
     false
    ],
    [
     "Nếu nhà hàng thêm 1 món chính thì tổng số bữa tăng thêm 15.",
     false
    ]
   ],
   "sol": "c) Sai: \\(5 \\cdot (4 + 1) \\cdot (3 + 1) = 100\\). d) \\(6 \\cdot 5 \\cdot 4 = 120\\), tăng 20."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Có 3 bạn nam và 2 bạn nữ xếp thành một hàng dọc.",
   "it": [
    [
     "Có 60 cách xếp.",
     false
    ],
    [
     "Có 24 cách xếp để hai bạn nữ đứng đầu và cuối hàng.",
     false
    ],
    [
     "Có 48 cách xếp để hai bạn nữ đứng cạnh nhau.",
     true
    ],
    [
     "Có 72 cách xếp để hai bạn nữ không đứng cạnh nhau.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Có 120 cách xếp. b) Hai nữ ở hai đầu: \\(2\\) cách, ba nam ở giữa \\(3! = 6\\) cách, tổng 12. c) Coi hai nữ là một khối: \\(4! \\cdot 2 = 48\\). d) \\(120 - 48 = 72\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một bài thi trắc nghiệm có 10 câu, mỗi câu có 4 phương án.",
   "it": [
    [
     "Có \\(4^{10}\\) cách điền đáp án cho cả bài.",
     true
    ],
    [
     "Có \\(3^{10}\\) cách điền mà không câu nào đúng.",
     true
    ],
    [
     "Có \\(10 \\cdot 3^9\\) cách điền đúng đúng một câu.",
     true
    ],
    [
     "Có \\(4^{10} - 3^{10}\\) cách điền đúng ít nhất 2 câu.",
     false
    ]
   ],
   "sol": "b) Mỗi câu có 3 phương án sai. d) \\(4^{10} - 3^{10}\\) là số cách đúng ít nhất 1 câu."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Từ các chữ số 0, 1, 2, 3, 4, 5 lập được bao nhiêu số tự nhiên có 3 chữ số khác nhau?",
   "ans": 100.0,
   "sol": "Hàng trăm 5 cách (khác 0), hàng chục 5, hàng đơn vị 4: 100."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số tự nhiên lẻ có 2 chữ số?",
   "ans": 45.0,
   "sol": "Hàng chục 9 cách, hàng đơn vị 5 cách."
  },
  {
   "lv": "VD",
   "q": "Từ thành phố \\(A\\) đến \\(B\\) có 4 con đường, từ \\(B\\) đến \\(C\\) có 3 con đường, ngoài ra từ \\(A\\) đến \\(C\\) có 2 con đường đi thẳng. Có bao nhiêu cách đi từ \\(A\\) đến \\(C\\) rồi quay về \\(A\\), mà đường về khác hoàn toàn đường đi (không dùng lại con đường nào)?",
   "ans": 122,
   "sol": "Có \\(4 \\cdot 3 + 2 = 14\\) cách đi. Đi qua \\(B\\) (12 cách) thì về: qua \\(B\\) với \\(3 \\cdot 2 = 6\\) cách hoặc thẳng 2 cách, tổng \\(12 \\cdot 8 = 96\\). Đi thẳng (2 cách) thì về: qua \\(B\\) 12 cách hoặc thẳng bằng đường còn lại 1 cách, tổng \\(2 \\cdot 13 = 26\\). Tất cả \\(122\\)."
  },
  {
   "lv": "VD",
   "q": "Số \\(1800 = 2^3 \\cdot 3^2 \\cdot 5^2\\) có bao nhiêu ước nguyên dương là số chẵn?",
   "ans": 27.0,
   "sol": "Ước chẵn có dạng \\(2^a3^b5^c\\) với \\(a \\in \\{1; 2; 3\\}\\): \\(3 \\cdot 3 \\cdot 3 = 27\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số tự nhiên có 3 chữ số khác nhau mà các chữ số đều lẻ và tổng các chữ số chia hết cho 3?",
   "ans": 24.0,
   "sol": "Các bộ 3 chữ số lẻ khác nhau có tổng chia hết cho 3: \\(\\{1; 3; 5\\}\\), \\(\\{1; 5; 9\\}\\), \\(\\{3; 5; 7\\}\\), \\(\\{5; 7; 9\\}\\). Có 4 bộ, mỗi bộ có \\(3! = 6\\) cách xếp: 24 số."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số tự nhiên có 4 chữ số, các chữ số khác 0 và hai chữ số đứng cạnh nhau luôn khác nhau? (Ghi kết quả là số nghìn, làm tròn đến hàng phần mười.)",
   "ans": 4.6,
   "sol": "Chữ số đầu 9 cách, mỗi chữ số sau 8 cách: \\(9 \\cdot 8^3 = 4608\\), tức khoảng 4,6 nghìn."
  }
 ]
};
export default E;
