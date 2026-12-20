import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-27",
 "lid": "10-27",
 "g": 10,
 "t": "Đề luyện sau Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển",
 "sub": "Tính xác suất bằng sơ đồ hình cây, quy tắc đếm và biến cố đối",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Một hộp có 3 thẻ đánh số 1, 2, 3. Rút lần lượt 2 thẻ không hoàn lại. Số kết quả có thể là",
   "opts": [
    "6",
    "9",
    "3",
    "8"
   ],
   "ans": 0,
   "sol": "\\(3 \\cdot 2\\)."
  },
  {
   "lv": "NB",
   "q": "Gieo một đồng xu và một con xúc xắc. Xác suất được mặt sấp và mặt 6 chấm là",
   "opts": [
    "\\dfrac{1}{12}",
    "\\dfrac16",
    "\\dfrac12",
    "\\dfrac{1}{8}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{1}{2 \\cdot 6}\\)."
  },
  {
   "lv": "TH",
   "q": "Chọn ngẫu nhiên 2 số từ 1 đến 10. Xác suất cả hai số đều lẻ là",
   "opts": [
    "\\dfrac29",
    "\\dfrac14",
    "\\dfrac12",
    "\\dfrac15"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{C_5^2}{C_{10}^2} = \\tfrac{10}{45}\\)."
  },
  {
   "lv": "TH",
   "q": "Một nhóm có 3 nam, 2 nữ. Chọn ngẫu nhiên 2 bạn. Xác suất chọn được 1 nam và 1 nữ là",
   "opts": [
    "\\dfrac35",
    "\\dfrac25",
    "\\dfrac{3}{10}",
    "\\dfrac12"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{3 \\cdot 2}{10}\\)."
  },
  {
   "lv": "TH",
   "q": "Gieo hai con xúc xắc. Xác suất có ít nhất một mặt 6 chấm là",
   "opts": [
    "\\dfrac{11}{36}",
    "\\dfrac{1}{6}",
    "\\dfrac{1}{3}",
    "\\dfrac{25}{36}"
   ],
   "ans": 0,
   "sol": "\\(1 - \\tfrac{25}{36}\\)."
  },
  {
   "lv": "TH",
   "q": "Một bài trắc nghiệm có 3 câu, mỗi câu 4 phương án, chỉ 1 phương án đúng. Một bạn chọn ngẫu nhiên. Xác suất bạn đúng cả 3 câu là",
   "opts": [
    "\\dfrac{1}{64}",
    "\\dfrac{1}{12}",
    "\\dfrac{3}{4}",
    "\\dfrac{27}{64}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{1}{4^3}\\)."
  },
  {
   "lv": "TH",
   "q": "Với bài ở câu 6, xác suất bạn đó không đúng câu nào là",
   "opts": [
    "\\dfrac{27}{64}",
    "\\dfrac{1}{64}",
    "\\dfrac{3}{4}",
    "\\dfrac{37}{64}"
   ],
   "ans": 0,
   "sol": "\\(\\left(\\tfrac34\\right)^3\\)."
  },
  {
   "lv": "VD",
   "q": "Rút ngẫu nhiên 2 lá bài từ bộ bài 52 lá. Xác suất được 2 lá át là",
   "opts": [
    "\\dfrac{1}{221}",
    "\\dfrac{1}{169}",
    "\\dfrac{2}{52}",
    "\\dfrac{1}{13}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{C_4^2}{C_{52}^2} = \\tfrac{6}{1326}\\)."
  },
  {
   "lv": "VD",
   "q": "Một lô hàng 20 sản phẩm có 3 phế phẩm. Lấy ngẫu nhiên 4 sản phẩm. Xác suất có đúng 1 phế phẩm là",
   "opts": [
    "\\dfrac{8}{19}",
    "\\dfrac{28}{57}",
    "\\dfrac{3}{20}",
    "\\dfrac{8}{95}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{C_3^1C_{17}^3}{C_{20}^4}\\)."
  },
  {
   "lv": "VD",
   "q": "Gieo một con xúc xắc ba lần. Xác suất tổng số chấm bằng 5 là",
   "opts": [
    "\\dfrac{1}{36}",
    "\\dfrac{1}{72}",
    "\\dfrac{5}{216}",
    "\\dfrac{1}{18}"
   ],
   "ans": 0,
   "sol": "Các bộ có tổng 5: hoán vị của \\((1;1;3)\\) (3 cách) và \\((1;2;2)\\) (3 cách): 6 cách trên 216."
  },
  {
   "lv": "VDC",
   "q": "Một hộp có 10 viên bi đánh số 1 đến 10. Lấy ngẫu nhiên 3 viên. Xác suất số lớn nhất trong ba viên bằng 7 là",
   "opts": [
    "\\dfrac{1}{8}",
    "\\dfrac{7}{24}",
    "\\dfrac{1}{10}",
    "\\dfrac{3}{10}"
   ],
   "ans": 0,
   "sol": "Lấy viên số 7 và 2 viên từ 6 viên số nhỏ hơn: \\(\\tfrac{C_6^2}{C_{10}^3} = \\tfrac{15}{120}\\)."
  },
  {
   "lv": "VDC",
   "q": "Xếp ngẫu nhiên 4 nam và 4 nữ thành một hàng 8 chỗ. Xác suất nam nữ đứng xen kẽ là",
   "opts": [
    "\\dfrac{1}{35}",
    "\\dfrac{1}{70}",
    "\\dfrac{1}{8}",
    "\\dfrac{1}{140}"
   ],
   "ans": 0,
   "sol": "Có 2 cách chọn nam đứng đầu hay nữ đứng đầu, rồi \\(4! \\cdot 4!\\) cách xếp: \\(\\tfrac{2 \\cdot 576}{40320} = \\tfrac{1}{35}\\)."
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
   "q": "Một hộp có 5 thẻ đánh số 1, 2, 3, 4, 5. Rút ngẫu nhiên 2 thẻ cùng lúc.",
   "it": [
    [
     "Không gian mẫu có 20 phần tử.",
     false
    ],
    [
     "Xác suất tổng hai số là số lẻ bằng \\(0{,}6\\).",
     true
    ],
    [
     "Xác suất tổng hai số chia hết cho 3 bằng \\(0{,}4\\).",
     true
    ],
    [
     "Xác suất có thẻ số 5 bằng \\(0{,}5\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Không gian mẫu có 10 phần tử. b) Một chẵn một lẻ: \\(2 \\cdot 3 = 6\\). c) Các cặp \\((1;2), (1;5), (2;4), (4;5)\\): 4. d) \\(\\tfrac{4}{10}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một xạ thủ bắn 3 viên vào bia; mỗi viên hoặc trúng hoặc trượt. Giả sử 8 kết quả (trúng hoặc trượt của từng viên) có khả năng như nhau.",
   "it": [
    [
     "Xác suất cả 3 viên đều trúng là \\(\\tfrac13\\).",
     false
    ],
    [
     "Xác suất có đúng 2 viên trúng là \\(\\tfrac38\\).",
     true
    ],
    [
     "Xác suất có ít nhất 1 viên trúng là \\(\\tfrac38\\).",
     false
    ],
    [
     "Xác suất có nhiều nhất 1 viên trúng là \\(\\tfrac12\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Xác suất cả 3 viên đều trúng là \\(\\tfrac18\\). c) Sai, đúng là: Xác suất có ít nhất 1 viên trúng là \\(\\tfrac78\\). d) Không viên nào: 1, đúng 1 viên: 3. Xác suất \\(\\tfrac48 = \\tfrac12\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Chọn ngẫu nhiên một số tự nhiên có 3 chữ số.",
   "it": [
    [
     "Có 900 số như vậy.",
     true
    ],
    [
     "Xác suất số đó chia hết cho 5 là \\(0{,}1\\).",
     false
    ],
    [
     "Xác suất số đó có ba chữ số khác nhau là \\(0{,}81\\).",
     false
    ],
    [
     "Xác suất số đó là số chẵn có ba chữ số khác nhau là \\(0{,}36\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Xác suất số đó chia hết cho 5 là \\(0{,}2\\). c) Sai: \\(\\tfrac{9 \\cdot 9 \\cdot 8}{900}\\). d) Tận cùng 0: 72; tận cùng 2, 4, 6, 8: \\(4 \\cdot 8 \\cdot 8 = 256\\). Tổng 328, xác suất \\(\\approx 0{,}364\\), không bằng \\(0{,}36\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một hộp có 6 bi trắng và 4 bi đen. Lấy ngẫu nhiên lần lượt 2 viên không hoàn lại.",
   "it": [
    [
     "Số kết quả có thể là 90.",
     true
    ],
    [
     "Xác suất lấy được 2 bi trắng là \\(\\tfrac12\\).",
     false
    ],
    [
     "Xác suất viên thứ hai màu đen là \\(\\tfrac13\\).",
     false
    ],
    [
     "Xác suất hai viên khác màu là \\(\\tfrac{8}{15}\\).",
     true
    ]
   ],
   "sol": "b) \\(\\tfrac{6 \\cdot 5}{90}\\). c) Sai: \\(\\tfrac{6 \\cdot 4 + 4 \\cdot 3}{90} = \\tfrac{36}{90}\\). d) \\(\\tfrac{2 \\cdot 6 \\cdot 4}{90} = \\tfrac{48}{90}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Gieo hai con xúc xắc. Tính xác suất hiệu số chấm bằng 2 (làm tròn đến hàng phần trăm).",
   "ans": 0.22,
   "sol": "8 kết quả: \\(\\tfrac{8}{36} \\approx 0{,}22\\)."
  },
  {
   "lv": "VD",
   "q": "Một bài thi có 4 câu, mỗi câu có 4 phương án. Chọn ngẫu nhiên phương án mỗi câu. Tính xác suất đúng ít nhất 1 câu (làm tròn đến hàng phần trăm).",
   "ans": 0.68,
   "sol": "\\(1 - \\left(\\tfrac34\\right)^4 \\approx 0{,}68\\)."
  },
  {
   "lv": "VD",
   "q": "Chọn ngẫu nhiên 2 người từ 5 cặp vợ chồng. Tính xác suất 2 người được chọn là vợ chồng (làm tròn đến hàng phần trăm).",
   "ans": 0.11,
   "sol": "\\(\\tfrac{5}{45} \\approx 0{,}11\\)."
  },
  {
   "lv": "VD",
   "q": "Lấy ngẫu nhiên 3 viên bi từ hộp có 5 đỏ, 3 xanh, 2 vàng. Tính xác suất có đủ ba màu (làm tròn đến hàng phần trăm).",
   "ans": 0.25,
   "sol": "\\(\\tfrac{30}{120} = 0{,}25\\)."
  },
  {
   "lv": "VD",
   "q": "Một đề thi có 5 câu, mỗi câu đúng sai với 2 lựa chọn. Một bạn chọn ngẫu nhiên. Tính xác suất đúng ít nhất 4 câu (làm tròn đến hàng phần trăm).",
   "ans": 0.19,
   "sol": "\\(\\tfrac{C_5^4 + C_5^5}{32} = \\tfrac{6}{32} \\approx 0{,}19\\)."
  },
  {
   "lv": "VDC",
   "q": "Chọn ngẫu nhiên 3 số khác nhau từ \\(\\{1; 2; \\ldots; 20\\}\\). Tính xác suất ba số đó (sắp xếp tăng dần) lập thành cấp số cộng (làm tròn đến hàng phần trăm).",
   "ans": 0.08,
   "sol": "Ba số \\(a < b < c\\) lập cấp số cộng khi \\(a + c = 2b\\), tức \\(a, c\\) cùng tính chẵn lẻ. Số cặp \\((a;\\,c)\\) cùng chẵn hoặc cùng lẻ: \\(2C_{10}^2 = 90\\), mỗi cặp cho đúng một \\(b\\). Xác suất \\(\\tfrac{90}{1140} \\approx 0{,}08\\)."
  }
 ]
};
export default E;
