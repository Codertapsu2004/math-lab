import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-26",
 "lid": "10-26",
 "g": 10,
 "t": "Đề luyện sau Bài 26: Biến cố và định nghĩa cổ điển của xác suất",
 "sub": "Không gian mẫu, biến cố, biến cố đối, xác suất cổ điển",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Gieo một con xúc xắc cân đối. Số phần tử của không gian mẫu là",
   "opts": [
    "6",
    "36",
    "12",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\Omega = \\{1; 2; \\ldots; 6\\}\\)."
  },
  {
   "lv": "NB",
   "q": "Gieo một đồng xu hai lần. Không gian mẫu là",
   "opts": [
    "\\{SS;\\,SN;\\,NS;\\,NN\\}",
    "\\{S;\\,N\\}",
    "\\{SS;\\,SN;\\,NN\\}",
    "\\{SN;\\,NS\\}"
   ],
   "ans": 0,
   "sol": "Ghi kết quả lần lượt hai lần gieo."
  },
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc. Xác suất xuất hiện mặt có số chấm chẵn là",
   "opts": [
    "\\dfrac12",
    "\\dfrac13",
    "\\dfrac16",
    "\\dfrac23"
   ],
   "ans": 0,
   "sol": "3 mặt chẵn trên 6."
  },
  {
   "lv": "TH",
   "q": "Một hộp có 5 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên 1 viên. Xác suất lấy được bi xanh là",
   "opts": [
    "\\dfrac38",
    "\\dfrac58",
    "\\dfrac35",
    "\\dfrac13"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac38\\)."
  },
  {
   "lv": "TH",
   "q": "Biến cố \\(A\\) có xác suất \\(0{,}3\\). Xác suất của biến cố đối \\(\\overline A\\) là",
   "opts": [
    "0{,}7",
    "0{,}3",
    "1{,}3",
    "0"
   ],
   "ans": 0,
   "sol": "\\(1 - 0{,}3\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo hai con xúc xắc. Xác suất để tổng số chấm bằng 7 là",
   "opts": [
    "\\dfrac16",
    "\\dfrac{7}{36}",
    "\\dfrac{5}{36}",
    "\\dfrac{1}{12}"
   ],
   "ans": 0,
   "sol": "6 kết quả: \\((1;6), (2;5), \\ldots, (6;1)\\)."
  },
  {
   "lv": "TH",
   "q": "Chọn ngẫu nhiên 2 bạn từ nhóm 4 nam và 3 nữ. Xác suất chọn được 2 nữ là",
   "opts": [
    "\\dfrac17",
    "\\dfrac{3}{7}",
    "\\dfrac{2}{7}",
    "\\dfrac{1}{21}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{C_3^2}{C_7^2} = \\tfrac{3}{21}\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một số tự nhiên từ 1 đến 30. Xác suất chọn được số chia hết cho 3 hoặc 5 là",
   "opts": [
    "\\dfrac{7}{15}",
    "\\dfrac{8}{15}",
    "\\dfrac{1}{2}",
    "\\dfrac{2}{5}"
   ],
   "ans": 0,
   "sol": "Chia hết cho 3: 10 số; cho 5: 6 số; cho 15: 2 số. Có \\(10 + 6 - 2 = 14\\) số, xác suất \\(\\tfrac{14}{30}\\)."
  },
  {
   "lv": "VD",
   "q": "Gieo ba đồng xu cân đối. Xác suất có ít nhất một mặt sấp là",
   "opts": [
    "\\dfrac78",
    "\\dfrac18",
    "\\dfrac38",
    "\\dfrac12"
   ],
   "ans": 0,
   "sol": "Biến cố đối \"không có mặt sấp\" có xác suất \\(\\tfrac18\\)."
  },
  {
   "lv": "VD",
   "q": "Xếp ngẫu nhiên 3 bạn nam và 2 bạn nữ thành một hàng. Xác suất hai bạn nữ đứng cạnh nhau là",
   "opts": [
    "\\dfrac25",
    "\\dfrac15",
    "\\dfrac35",
    "\\dfrac12"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{4! \\cdot 2}{5!} = \\tfrac{48}{120}\\)."
  },
  {
   "lv": "VDC",
   "q": "Chọn ngẫu nhiên 3 đỉnh của một lục giác đều. Xác suất 3 đỉnh đó tạo thành tam giác đều là",
   "opts": [
    "\\dfrac{1}{10}",
    "\\dfrac{1}{20}",
    "\\dfrac{1}{5}",
    "\\dfrac{3}{10}"
   ],
   "ans": 0,
   "sol": "Có 2 tam giác đều trong \\(C_6^3 = 20\\) tam giác."
  },
  {
   "lv": "VDC",
   "q": "Chọn ngẫu nhiên 3 số khác nhau từ \\(\\{1; 2; \\ldots; 9\\}\\). Xác suất tổng ba số chia hết cho 3 là",
   "opts": [
    "\\dfrac{5}{14}",
    "\\dfrac13",
    "\\dfrac{1}{28}",
    "\\dfrac{3}{14}"
   ],
   "ans": 0,
   "sol": "Chia 9 số thành 3 nhóm theo số dư khi chia cho 3, mỗi nhóm 3 số. Tổng chia hết cho 3 khi ba số cùng nhóm (\\(3 \\cdot 1 = 3\\) cách) hoặc mỗi nhóm một số (\\(3^3 = 27\\) cách). Xác suất \\(\\tfrac{30}{84} = \\tfrac{5}{14}\\)."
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
   "q": "Gieo hai con xúc xắc cân đối.",
   "it": [
    [
     "Không gian mẫu có 36 phần tử.",
     true
    ],
    [
     "Xác suất hai mặt có số chấm bằng nhau là \\(\\tfrac{1}{36}\\).",
     false
    ],
    [
     "Xác suất tổng số chấm lớn hơn 10 là \\(\\tfrac{1}{12}\\).",
     true
    ],
    [
     "Xác suất tích số chấm là số chẵn là \\(\\tfrac34\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Xác suất hai mặt có số chấm bằng nhau là \\(\\tfrac16\\). c) Tổng 11 hoặc 12: 3 kết quả. d) Tích lẻ khi cả hai lẻ: \\(\\tfrac{9}{36}\\), nên tích chẵn có xác suất \\(\\tfrac34\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một hộp có 4 bi đỏ, 5 bi xanh, 6 bi vàng. Lấy ngẫu nhiên 3 viên.",
   "it": [
    [
     "Số phần tử của không gian mẫu là 455.",
     true
    ],
    [
     "Xác suất lấy được 3 viên cùng màu là \\(\\tfrac{34}{455}\\).",
     true
    ],
    [
     "Xác suất lấy được 3 viên đủ ba màu là \\(\\tfrac{8}{91}\\).",
     false
    ],
    [
     "Xác suất không lấy được viên đỏ nào là \\(\\tfrac{11}{91}\\).",
     false
    ]
   ],
   "sol": "b) \\(4 + 10 + 20 = 34\\). c) Sai: \\(\\tfrac{4 \\cdot 5 \\cdot 6}{455} = \\tfrac{120}{455}\\). d) \\(\\tfrac{C_{11}^3}{455} = \\tfrac{165}{455} = \\tfrac{33}{91}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một lớp có 25 học sinh, trong đó 15 bạn thích Toán, 12 bạn thích Văn, 5 bạn thích cả hai môn. Chọn ngẫu nhiên một bạn.",
   "it": [
    [
     "Xác suất chọn được bạn thích Toán là \\(0{,}5\\).",
     false
    ],
    [
     "Xác suất chọn được bạn thích ít nhất một môn là \\(0{,}72\\).",
     false
    ],
    [
     "Xác suất chọn được bạn không thích môn nào là \\(0{,}12\\).",
     true
    ],
    [
     "Xác suất chọn được bạn chỉ thích Văn là \\(0{,}28\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất chọn được bạn thích Toán là \\(0{,}6\\). b) Sai: \\(\\tfrac{15 + 12 - 5}{25} = \\tfrac{22}{25}\\). d) \\(\\tfrac{12 - 5}{25} = 0{,}28\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một mật khẩu gồm 3 chữ số, mỗi chữ số chọn ngẫu nhiên từ 0 đến 9.",
   "it": [
    [
     "Có 1000 mật khẩu khác nhau.",
     true
    ],
    [
     "Xác suất mật khẩu có ba chữ số khác nhau là \\(0{,}72\\).",
     true
    ],
    [
     "Xác suất mật khẩu có ít nhất hai chữ số giống nhau là \\(0{,}28\\).",
     true
    ],
    [
     "Xác suất mật khẩu là \\(123\\) bằng \\(\\tfrac{1}{720}\\).",
     false
    ]
   ],
   "sol": "b) \\(\\tfrac{10 \\cdot 9 \\cdot 8}{1000}\\). d) \\(\\tfrac{1}{1000}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Gieo một con xúc xắc hai lần. Tính xác suất tổng số chấm bằng 8 (làm tròn đến hàng phần trăm).",
   "ans": 0.14,
   "sol": "\\((2;6), (3;5), (4;4), (5;3), (6;2)\\): \\(\\tfrac{5}{36} \\approx 0{,}14\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên 3 bạn từ 6 nam và 4 nữ. Tính xác suất có ít nhất 1 nữ (làm tròn đến hàng phần trăm).",
   "ans": 0.83,
   "sol": "\\(1 - \\tfrac{C_6^3}{C_{10}^3} = 1 - \\tfrac{20}{120} \\approx 0{,}83\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Tính xác suất số đó có hai chữ số giống nhau (làm tròn đến hàng phần trăm).",
   "ans": 0.1,
   "sol": "Có 9 số \\(11, 22, \\ldots, 99\\) trên 90 số: \\(0{,}1\\)."
  },
  {
   "lv": "VD",
   "q": "Xếp ngẫu nhiên 4 quyển sách Toán khác nhau và 3 quyển sách Văn khác nhau lên một kệ. Tính xác suất các quyển sách Văn được xếp cạnh nhau (làm tròn đến hàng phần trăm).",
   "ans": 0.14,
   "sol": "\\(\\tfrac{5! \\cdot 3!}{7!} = \\tfrac17 \\approx 0{,}14\\)."
  },
  {
   "lv": "VD",
   "q": "Có 5 tấm thẻ đánh số 1 đến 5. Rút ngẫu nhiên 2 thẻ. Tính xác suất tích hai số là số chẵn.",
   "ans": 0.7,
   "sol": "Tích lẻ khi cả hai thẻ lẻ: \\(C_3^2 = 3\\) cách trên 10. Xác suất tích chẵn \\(1 - 0{,}3 = 0{,}7\\)."
  },
  {
   "lv": "VDC",
   "q": "Sáu bạn mỗi người viết tên mình vào một tấm thiệp rồi bỏ chung vào hộp, sau đó mỗi bạn rút ngẫu nhiên một tấm. Tính xác suất không bạn nào rút được thiệp của chính mình (làm tròn đến hàng phần trăm).",
   "ans": 0.37,
   "sol": "Đếm các hoán vị không có điểm bất động của 6 phần tử (bằng công thức bao hàm loại trừ): \\(6!\\left(1 - 1 + \\tfrac1{2!} - \\tfrac1{3!} + \\tfrac1{4!} - \\tfrac1{5!} + \\tfrac1{6!}\\right) = 265\\). Xác suất \\(\\tfrac{265}{720} \\approx 0{,}37\\)."
  }
 ]
};
export default E;
