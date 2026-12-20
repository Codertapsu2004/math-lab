import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-5",
 "lid": "12-5",
 "g": 12,
 "t": "Đề luyện sau Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
 "sub": "Tốc độ thay đổi, bài toán tối ưu trong kinh tế, kĩ thuật và đời sống",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nếu \\(s(t)\\) là quãng đường của một vật thì vận tốc tức thời của vật là",
   "opts": [
    "s^{\\prime}(t)",
    "s^{\\prime\\prime}(t)",
    "\\dfrac{s(t)}{t}",
    "s(t)"
   ],
   "ans": 0,
   "sol": "Ý nghĩa của đạo hàm."
  },
  {
   "lv": "NB",
   "q": "Hàm chi phí \\(C(x)\\) cho \\(x\\) sản phẩm. Chi phí biên tại \\(x\\) là",
   "opts": [
    "C^{\\prime}(x)",
    "\\dfrac{C(x)}{x}",
    "C(x + 1)",
    "C^{\\prime\\prime}(x)"
   ],
   "ans": 0,
   "sol": "Định nghĩa trong kinh tế."
  },
  {
   "lv": "TH",
   "q": "Một vật chuyển động theo quy luật \\(s(t) = t^3 - 6t^2 + 9t\\) (m). Vận tốc của vật tại \\(t = 2\\) là",
   "opts": [
    "\\text{-3 m/s}",
    "\\text{3 m/s}",
    "\\text{2 m/s}",
    "\\text{0 m/s}"
   ],
   "ans": 0,
   "sol": "\\(v = 3t^2 - 12t + 9\\)."
  },
  {
   "lv": "TH",
   "q": "Lợi nhuận \\(P(x) = -x^2 + 40x - 100\\) (triệu đồng). Lợi nhuận lớn nhất là",
   "opts": [
    "\\text{300 triệu đồng}",
    "\\text{400 triệu đồng}",
    "\\text{20 triệu đồng}",
    "\\text{200 triệu đồng}"
   ],
   "ans": 0,
   "sol": "Tại \\(x = 20\\): \\(-400 + 800 - 100\\)."
  },
  {
   "lv": "TH",
   "q": "Dùng 100 m lưới rào ba phía một mảnh đất hình chữ nhật, phía còn lại là bức tường. Diện tích lớn nhất có thể rào là",
   "opts": [
    "\\text{1250 m²}",
    "\\text{625 m²}",
    "\\text{2500 m²}",
    "\\text{1000 m²}"
   ],
   "ans": 0,
   "sol": "\\(S = x(100 - 2x)\\) lớn nhất tại \\(x = 25\\)."
  },
  {
   "lv": "TH",
   "q": "Dân số một thị trấn sau \\(t\\) năm là \\(N(t) = 1000 + 50t - t^2\\) (người). Tốc độ tăng dân số tại \\(t = 10\\) là",
   "opts": [
    "\\text{30 người/năm}",
    "\\text{50 người/năm}",
    "\\text{1400 người/năm}",
    "\\text{20 người/năm}"
   ],
   "ans": 0,
   "sol": "\\(N^{\\prime}(t) = 50 - 2t\\)."
  },
  {
   "lv": "TH",
   "q": "Một chất điểm chuyển động theo quy luật \\(s(t) = t^3 - 3t^2 + 5\\) (m). Gia tốc tại \\(t = 3\\) là",
   "opts": [
    "\\text{12 m/s²}",
    "\\text{9 m/s²}",
    "\\text{6 m/s²}",
    "\\text{18 m/s²}"
   ],
   "ans": 0,
   "sol": "\\(a = 6t - 6\\)."
  },
  {
   "lv": "VD",
   "q": "Một lon hình trụ có thể tích cố định. Để tốn ít vật liệu nhất (diện tích toàn phần nhỏ nhất), chiều cao \\(h\\) và bán kính đáy \\(r\\) cần thỏa mãn",
   "opts": [
    "h = 2r",
    "h = r",
    "h = 3r",
    "h = \\dfrac{r}{2}"
   ],
   "ans": 0,
   "sol": "\\(S = 2\\pi r^2 + \\dfrac{2V}{r}\\), \\(S^{\\prime} = 0\\) khi \\(V = 2\\pi r^3\\), tức \\(\\pi r^2h = 2\\pi r^3\\)."
  },
  {
   "lv": "VD",
   "q": "Giá bán mỗi sản phẩm là \\(p(x) = 100 - 0{,}5x\\) (nghìn đồng) khi bán \\(x\\) sản phẩm. Doanh thu lớn nhất là",
   "opts": [
    "\\text{5000 nghìn đồng}",
    "\\text{10 000 nghìn đồng}",
    "\\text{2500 nghìn đồng}",
    "\\text{100 nghìn đồng}"
   ],
   "ans": 0,
   "sol": "\\(R = 100x - 0{,}5x^2\\) lớn nhất tại \\(x = 100\\)."
  },
  {
   "lv": "VD",
   "q": "Một thùng hình hộp không nắp, đáy hình vuông, thể tích 32 dm³. Diện tích vật liệu nhỏ nhất để làm thùng là",
   "opts": [
    "\\text{48 dm²}",
    "\\text{64 dm²}",
    "\\text{32 dm²}",
    "\\text{40 dm²}"
   ],
   "ans": 0,
   "sol": "\\(S = x^2 + \\dfrac{128}{x}\\), nhỏ nhất tại \\(x = 4\\)."
  },
  {
   "lv": "VDC",
   "q": "Từ tấm bìa hình vuông cạnh 18 cm, cắt bốn góc bốn hình vuông bằng nhau rồi gập thành hộp không nắp. Thể tích lớn nhất của hộp là",
   "opts": [
    "\\text{432 cm³}",
    "\\text{486 cm³}",
    "\\text{384 cm³}",
    "\\text{512 cm³}"
   ],
   "ans": 0,
   "sol": "\\(V = x(18 - 2x)^2\\), lớn nhất tại \\(x = 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Nồng độ một loại thuốc trong máu sau \\(t\\) giờ là \\(C(t) = \\dfrac{30t}{t^2 + 9}\\) (mg/L). Nồng độ lớn nhất là",
   "opts": [
    "\\text{5 mg/L}",
    "\\text{3 mg/L}",
    "\\text{10 mg/L}",
    "\\text{2,5 mg/L}"
   ],
   "ans": 0,
   "sol": "\\(C^{\\prime} = 0\\) tại \\(t = 3\\): \\(\\dfrac{90}{18}\\)."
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
   "q": "Một vật chuyển động theo quy luật \\(s(t) = t^3 - 6t^2 + 9t\\) (m), \\(t \\ge 0\\).",
   "it": [
    [
     "\\(v(t) = 3t^2 - 12t + 9\\).",
     true
    ],
    [
     "Vật dừng lại tại các thời điểm \\(t = 1\\) và \\(t = 2\\).",
     false
    ],
    [
     "\\(a(t) = 6t - 12\\).",
     true
    ],
    [
     "Quãng đường vật đi được trong 3 giây đầu bằng 8 m.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Vật dừng lại tại các thời điểm \\(t = 1\\) và \\(t = 3\\). d) Vật đi tới \\(s(1) = 4\\) rồi quay về \\(s(3) = 0\\): quãng đường \\(4 + 4 = 8\\) m."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Lợi nhuận (trăm triệu đồng) khi bán \\(x\\) nghìn sản phẩm là \\(P(x) = -x^3 + 27x\\) với \\(0 \\le x \\le 5\\).",
   "it": [
    [
     "\\(P^{\\prime}(x) = -3x^2 + 27\\).",
     true
    ],
    [
     "Lợi nhuận lớn nhất đạt tại \\(x = 3\\).",
     true
    ],
    [
     "Lợi nhuận lớn nhất là 50 trăm triệu đồng.",
     false
    ],
    [
     "\\(P(5) > P(3)\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: Lợi nhuận lớn nhất là 54 trăm triệu đồng. d) \\(P(5) = 10 < 54\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Dùng 100 m lưới rào ba phía một mảnh đất hình chữ nhật, phía còn lại là bức tường. Gọi \\(x\\) (m) là độ dài mỗi cạnh vuông góc với tường.",
   "it": [
    [
     "Diện tích là \\(S(x) = x(100 - x)\\).",
     false
    ],
    [
     "Diện tích lớn nhất khi \\(x = 50\\).",
     false
    ],
    [
     "Diện tích lớn nhất là 1250 m².",
     true
    ],
    [
     "Khi diện tích lớn nhất, cạnh song song với tường dài 50 m.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Diện tích là \\(S(x) = x(100 - 2x)\\). b) Sai, đúng là: Diện tích lớn nhất khi \\(x = 25\\). d) Cạnh song song với tường dài \\(100 - 50 = 50\\) m."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Nồng độ thuốc trong máu sau \\(t\\) giờ là \\(C(t) = \\dfrac{30t}{t^2 + 9}\\) (mg/L).",
   "it": [
    [
     "\\(C(0) = 0\\).",
     true
    ],
    [
     "Nồng độ lớn nhất đạt tại \\(t = 3\\).",
     true
    ],
    [
     "Nồng độ lớn nhất là 5 mg/L.",
     true
    ],
    [
     "\\(\\lim\\limits_{t \\to +\\infty}C(t) = 30\\).",
     false
    ]
   ],
   "sol": "d) Giới hạn bằng 0."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm lợi nhuận lớn nhất (triệu đồng) nếu \\(P(x) = -x^2 + 40x - 100\\).",
   "ans": 300.0,
   "sol": "Tại \\(x = 20\\)."
  },
  {
   "lv": "VD",
   "q": "Dùng 60 m lưới rào ba phía một mảnh đất hình chữ nhật, phía còn lại dựa vào tường. Tính diện tích lớn nhất (m²).",
   "ans": 450.0,
   "sol": "\\(S = x(60 - 2x)\\) lớn nhất tại \\(x = 15\\): \\(15 \\cdot 30\\)."
  },
  {
   "lv": "VD",
   "q": "Thùng hình hộp không nắp, đáy vuông, thể tích 108 dm³. Tính diện tích vật liệu nhỏ nhất (dm²).",
   "ans": 108.0,
   "sol": "\\(S = x^2 + \\dfrac{432}{x}\\) nhỏ nhất tại \\(x = 6\\): \\(36 + 72\\)."
  },
  {
   "lv": "VD",
   "q": "Từ tấm bìa hình vuông cạnh 30 cm, cắt bốn góc bốn hình vuông bằng nhau rồi gập thành hộp không nắp. Tính thể tích lớn nhất (cm³).",
   "ans": 2000.0,
   "sol": "\\(V = x(30 - 2x)^2\\) lớn nhất tại \\(x = 5\\): \\(5 \\cdot 20^2\\)."
  },
  {
   "lv": "VD",
   "q": "Nồng độ thuốc trong máu sau \\(t\\) giờ là \\(C(t) = \\dfrac{24t}{t^2 + 16}\\) (mg/L). Tính nồng độ lớn nhất.",
   "ans": 3.0,
   "sol": "\\(C^{\\prime}(t) = 0\\) tại \\(t = 4\\): \\(\\dfrac{96}{32} = 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Cần xây một bể nước không nắp dạng hình hộp đáy vuông, thể tích 4 m³. Giá xây đáy là 100 nghìn đồng/m², giá xây thành là 50 nghìn đồng/m². Tính chi phí nhỏ nhất (nghìn đồng, làm tròn đến hàng đơn vị).",
   "ans": 756.0,
   "sol": "Cạnh đáy \\(x\\), chiều cao \\(\\dfrac{4}{x^2}\\). Chi phí \\(100x^2 + 50 \\cdot 4x \\cdot \\dfrac{4}{x^2} = 100x^2 + \\dfrac{800}{x}\\), nhỏ nhất khi \\(x^3 = 4\\): khoảng 756 nghìn đồng."
  }
 ]
};
export default E;
