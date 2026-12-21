import type { MapData } from './maps';
/** Tạo từ bản soạn, không sửa tay. */
export const MAPS12: Record<string, MapData> = {
 "12-12": {
  "center": "Tích phân",
  "sub": "Toán 12 · Bài 12",
  "key": "\\int_a^b f(x)\\,dx = F(b) - F(a)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(f\\) liên tục trên \\([a;\\,b]\\), \\(F\\) là một nguyên hàm của \\(f\\)",
     {
      "t": "$$\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)",
      "sub": [
       "\\(a\\): cận dưới, \\(b\\): cận trên",
       "Không phụ thuộc cách chọn \\(F\\): hằng số \\(C\\) bị trừ mất",
       "Không phụ thuộc tên biến: \\(\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt\\)"
      ]
     }
    ]
   },
   {
    "t": "Ý nghĩa hình học",
    "c": "mint",
    "items": [
     {
      "t": "\\(f \\ge 0\\) trên \\([a;\\,b]\\): tích phân là diện tích hình thang cong",
      "sub": [
       "Giới hạn bởi đồ thị \\(y = f(x)\\), trục \\(Ox\\), \\(x = a\\), \\(x = b\\)"
      ]
     },
     {
      "t": "Phần đồ thị dưới trục hoành cho đóng góp âm",
      "sub": [
       "Tích phân là diện tích có dấu"
      ]
     }
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     {
      "t": "Về cận",
      "sub": [
       "$$\\int_a^a f(x)\\,dx = 0",
       "$$\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx"
      ]
     },
     {
      "t": "Tuyến tính",
      "sub": [
       "$$\\int_a^b kf(x)\\,dx = k\\int_a^b f(x)\\,dx",
       "$$\\int_a^b [f(x) \\pm g(x)]\\,dx = \\int_a^b f(x)\\,dx \\pm \\int_a^b g(x)\\,dx"
      ]
     },
     {
      "t": "Cộng cận",
      "sub": [
       "$$\\int_a^c f(x)\\,dx = \\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx"
      ]
     },
     {
      "t": "So sánh",
      "sub": [
       "\\(f(x) \\ge 0\\) trên \\([a;\\,b]\\) thì \\(\\int_a^b f(x)\\,dx \\ge 0\\)"
      ]
     }
    ]
   },
   {
    "t": "Cách tính",
    "c": "grape",
    "items": [
     "Tìm một nguyên hàm \\(F\\), không cần \\(+C\\)",
     "Thay cận: tính \\(F(b) - F(a)\\)",
     {
      "t": "Có trị tuyệt đối",
      "sub": [
       "Tách đoạn tại chỗ biểu thức đổi dấu"
      ]
     },
     {
      "t": "Hàm lẻ trên đoạn đối xứng",
      "sub": [
       "$$\\int_{-a}^{a} f(x)\\,dx = 0"
      ]
     }
    ]
   }
  ]
 },
 "12-1": {
  "center": "Tính đơn điệu và cực trị của hàm số",
  "sub": "Toán 12 · Bài 1",
  "key": "f'(x) > 0 \\Rightarrow f \\nearrow",
  "branches": [
   {
    "t": "Đơn điệu",
    "c": "brand",
    "items": [
     {
      "t": "\\(f'(x) \\ge 0\\) trên \\(K\\)",
      "sub": [
       "\\(f\\) đồng biến trên \\(K\\)"
      ]
     },
     {
      "t": "\\(f'(x) \\le 0\\) trên \\(K\\)",
      "sub": [
       "\\(f\\) nghịch biến trên \\(K\\)"
      ]
     },
     "\\(f'\\) được bằng 0 tại hữu hạn điểm"
    ]
   },
   {
    "t": "Cực trị",
    "c": "mint",
    "items": [
     {
      "t": "Điểm cực đại \\(x_0\\)",
      "sub": [
       "\\(f(x) < f(x_0)\\) với \\(x\\) gần \\(x_0\\), \\(x \\ne x_0\\)"
      ]
     },
     {
      "t": "Điểm cực tiểu \\(x_0\\)",
      "sub": [
       "\\(f(x) > f(x_0)\\) với \\(x\\) gần \\(x_0\\), \\(x \\ne x_0\\)"
      ]
     },
     "Giá trị cực trị là \\(f(x_0)\\), điểm cực trị của đồ thị là \\((x_0;\\,f(x_0))\\)"
    ]
   },
   {
    "t": "Dấu hiệu nhận biết",
    "c": "accent",
    "items": [
     "\\(f'\\) đổi dấu từ \\(+\\) sang \\(-\\) tại \\(x_0\\): cực đại",
     "\\(f'\\) đổi dấu từ \\(-\\) sang \\(+\\) tại \\(x_0\\): cực tiểu",
     "\\(f'(x_0) = 0\\) chưa đủ để có cực trị, ví dụ \\(y = x^3\\) tại 0"
    ]
   },
   {
    "t": "Các bước",
    "c": "grape",
    "items": [
     "Tìm tập xác định",
     "Tính \\(f'\\), tìm điểm \\(f' = 0\\) hoặc không xác định",
     "Lập bảng biến thiên",
     "Kết luận khoảng đơn điệu và cực trị"
    ]
   }
  ]
 },
 "12-2": {
  "center": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
  "sub": "Toán 12 · Bài 2",
  "key": "\\max_D f,\\ \\min_D f",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     {
      "t": "\\(M = \\max_D f\\)",
      "sub": [
       "\\(f(x) \\le M\\ \\forall x \\in D\\)",
       "Có \\(x_0 \\in D\\) để \\(f(x_0) = M\\)"
      ]
     },
     {
      "t": "\\(m = \\min_D f\\)",
      "sub": [
       "\\(f(x) \\ge m\\ \\forall x \\in D\\)",
       "Có \\(x_0 \\in D\\) để \\(f(x_0) = m\\)"
      ]
     }
    ]
   },
   {
    "t": "Trên một đoạn",
    "c": "mint",
    "items": [
     "Hàm liên tục trên đoạn luôn có giá trị lớn nhất và nhỏ nhất",
     {
      "t": "Cách tìm trên \\([a;\\,b]\\)",
      "sub": [
       "Tìm các điểm \\(x_i \\in (a;\\,b)\\) có \\(f' = 0\\) hoặc không xác định",
       "Tính \\(f(a), f(b), f(x_i)\\)",
       "Số lớn nhất là max, nhỏ nhất là min"
      ]
     }
    ]
   },
   {
    "t": "Trên một khoảng",
    "c": "accent",
    "items": [
     "Lập bảng biến thiên rồi đọc",
     "Có thể không có giá trị lớn nhất hoặc nhỏ nhất"
    ]
   },
   {
    "t": "Bất đẳng thức hay dùng",
    "c": "grape",
    "items": [
     "Cô-si: \\(x + \\frac kx \\ge 2\\sqrt k\\) với \\(x, k > 0\\)"
    ]
   }
  ]
 },
 "12-3": {
  "center": "Đường tiệm cận của đồ thị hàm số",
  "sub": "Toán 12 · Bài 3",
  "key": "y = \\frac{ax + b}{cx + d}",
  "branches": [
   {
    "t": "Tiệm cận ngang",
    "c": "brand",
    "items": [
     "\\(y = y_0\\) nếu \\(\\lim_{x \\to +\\infty} f(x) = y_0\\) hoặc \\(\\lim_{x \\to -\\infty} f(x) = y_0\\)"
    ]
   },
   {
    "t": "Tiệm cận đứng",
    "c": "mint",
    "items": [
     "\\(x = x_0\\) nếu ít nhất một giới hạn \\(\\lim_{x \\to x_0^\\pm} f(x)\\) bằng \\(\\pm\\infty\\)",
     "Thường tại nghiệm của mẫu mà không là nghiệm của tử"
    ]
   },
   {
    "t": "Tiệm cận xiên",
    "c": "accent",
    "items": [
     "\\(y = ax + b\\ (a \\ne 0)\\) nếu \\(\\lim[f(x) - (ax + b)] = 0\\) khi \\(x \\to \\pm\\infty\\)",
     "$$a = \\lim\\frac{f(x)}{x},\\quad b = \\lim[f(x) - ax]"
    ]
   },
   {
    "t": "Phân thức bậc nhất trên bậc nhất",
    "c": "grape",
    "items": [
     "Tiệm cận đứng \\(x = -\\frac dc\\)",
     "Tiệm cận ngang \\(y = \\frac ac\\)"
    ]
   }
  ]
 },
 "12-4": {
  "center": "Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
  "sub": "Toán 12 · Bài 4",
  "branches": [
   {
    "t": "Sơ đồ khảo sát",
    "c": "brand",
    "items": [
     "Tìm tập xác định",
     {
      "t": "Sự biến thiên",
      "sub": [
       "Tính \\(y'\\), tìm điểm tới hạn",
       "Tìm giới hạn, tiệm cận (nếu có)",
       "Lập bảng biến thiên, kết luận đơn điệu, cực trị"
      ]
     },
     "Vẽ đồ thị: giao với các trục, điểm đặc biệt, nối theo bảng biến thiên"
    ]
   },
   {
    "t": "Hàm bậc ba",
    "c": "mint",
    "items": [
     "\\(y = ax^3 + bx^2 + cx + d\\ (a \\ne 0)\\)",
     "Có hai cực trị hoặc không có cực trị tùy \\(y' = 0\\)",
     "Tâm đối xứng là điểm có \\(y'' = 0\\)"
    ]
   },
   {
    "t": "Phân thức",
    "c": "accent",
    "items": [
     {
      "t": "\\(y = \\frac{ax + b}{cx + d}\\)",
      "sub": [
       "Không có cực trị",
       "Tâm đối xứng là giao hai tiệm cận"
      ]
     },
     {
      "t": "\\(y = \\frac{ax^2 + bx + c}{mx + n}\\)",
      "sub": [
       "Có tiệm cận đứng và tiệm cận xiên"
      ]
     }
    ]
   },
   {
    "t": "Dùng đồ thị",
    "c": "grape",
    "items": [
     "Số nghiệm của \\(f(x) = m\\): số giao điểm của đồ thị với \\(y = m\\)"
    ]
   }
  ]
 },
 "12-5": {
  "center": "Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
  "sub": "Toán 12 · Bài 5",
  "branches": [
   {
    "t": "Tốc độ thay đổi",
    "c": "brand",
    "items": [
     "\\(f'(x_0)\\): tốc độ thay đổi tức thời của \\(y\\) theo \\(x\\) tại \\(x_0\\)",
     "Vận tốc \\(v = s'(t)\\), gia tốc \\(a = v'(t)\\)",
     "Chi phí biên, tốc độ tăng dân số"
    ]
   },
   {
    "t": "Bài toán tối ưu",
    "c": "mint",
    "items": [
     "Chọn ẩn, ghi miền giá trị thực tế",
     "Viết đại lượng cần tối ưu thành hàm một biến",
     "Khảo sát, tìm giá trị lớn nhất hoặc nhỏ nhất trên miền đó",
     "Trả lời theo câu hỏi"
    ]
   }
  ]
 },
 "12-6": {
  "center": "Vectơ trong không gian",
  "sub": "Toán 12 · Bài 6",
  "key": "\\vec u\\cdot\\vec v = |\\vec u|\\,|\\vec v|\\cos(\\vec u, \\vec v)",
  "branches": [
   {
    "t": "Khái niệm",
    "c": "brand",
    "items": [
     "Vectơ là đoạn thẳng có hướng",
     "Độ dài, cùng phương, cùng hướng, bằng nhau, vectơ-không như trong mặt phẳng"
    ]
   },
   {
    "t": "Phép toán",
    "c": "mint",
    "items": [
     "Tổng, hiệu, tích với một số như trong mặt phẳng",
     "Quy tắc ba điểm: \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\)",
     {
      "t": "Quy tắc hình hộp \\(ABCD.A'B'C'D')",
      "sub": [
       "$$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}"
      ]
     }
    ]
   },
   {
    "t": "Tích vô hướng",
    "c": "accent",
    "items": [
     "$$\\vec u\\cdot\\vec v = |\\vec u|\\,|\\vec v|\\cos(\\vec u, \\vec v)",
     "Góc giữa hai vectơ: dời về chung điểm đầu",
     "\\(\\vec u \\perp \\vec v \\Leftrightarrow \\vec u\\cdot\\vec v = 0\\)"
    ]
   }
  ]
 },
 "12-7": {
  "center": "Hệ trục tọa độ trong không gian",
  "sub": "Toán 12 · Bài 7",
  "key": "M(x;\\,y;\\,z)",
  "branches": [
   {
    "t": "Hệ trục Oxyz",
    "c": "brand",
    "items": [
     "Ba trục đôi một vuông góc tại \\(O\\)",
     "Vectơ đơn vị \\(\\vec i, \\vec j, \\vec k\\)",
     "Ba mặt phẳng tọa độ \\((Oxy), (Oyz), (Ozx)\\)"
    ]
   },
   {
    "t": "Tọa độ",
    "c": "mint",
    "items": [
     "\\(M(x;\\,y;\\,z) \\Leftrightarrow \\overrightarrow{OM} = x\\vec i + y\\vec j + z\\vec k\\)",
     "\\(\\vec u = (a;\\,b;\\,c) \\Leftrightarrow \\vec u = a\\vec i + b\\vec j + c\\vec k\\)",
     "$$\\overrightarrow{AB} = (x_B - x_A;\\,y_B - y_A;\\,z_B - z_A)"
    ]
   },
   {
    "t": "Hình chiếu, đối xứng",
    "c": "accent",
    "items": [
     "Chiếu lên trục hay mặt tọa độ: tọa độ ngoài nó thành 0",
     "Đối xứng qua trục hay mặt tọa độ: đổi dấu các tọa độ ngoài nó"
    ]
   }
  ]
 },
 "12-8": {
  "center": "Biểu thức tọa độ của các phép toán vectơ",
  "sub": "Toán 12 · Bài 8",
  "key": "\\vec a\\cdot\\vec b = x_1x_2 + y_1y_2 + z_1z_2",
  "branches": [
   {
    "t": "Cộng, trừ, nhân số",
    "c": "brand",
    "items": [
     "\\(\\vec a \\pm \\vec b = (x_1 \\pm x_2;\\,y_1 \\pm y_2;\\,z_1 \\pm z_2)\\)",
     "\\(k\\vec a = (kx_1;\\,ky_1;\\,kz_1)\\)"
    ]
   },
   {
    "t": "Tích vô hướng",
    "c": "mint",
    "items": [
     "$$\\vec a\\cdot\\vec b = x_1x_2 + y_1y_2 + z_1z_2",
     "\\(|\\vec a| = \\sqrt{x_1^2 + y_1^2 + z_1^2}\\)",
     "$$\\cos(\\vec a, \\vec b) = \\frac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}"
    ]
   },
   {
    "t": "Điểm đặc biệt",
    "c": "accent",
    "items": [
     "Trung điểm: trung bình cộng tọa độ hai điểm",
     "Trọng tâm tam giác: trung bình cộng tọa độ ba đỉnh",
     "$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}"
    ]
   },
   {
    "t": "Tích có hướng",
    "c": "grape",
    "items": [
     "$$[\\vec a, \\vec b] = (y_1z_2 - y_2z_1;\\ z_1x_2 - z_2x_1;\\ x_1y_2 - x_2y_1)",
     "Vuông góc với cả \\(\\vec a\\) và \\(\\vec b\\)",
     "Độ dài bằng diện tích hình bình hành dựng trên \\(\\vec a, \\vec b\\)"
    ]
   }
  ]
 },
 "12-9": {
  "center": "Khoảng biến thiên và khoảng tứ phân vị",
  "sub": "Toán 12 · Bài 9",
  "key": "\\Delta_Q = Q_3 - Q_1",
  "branches": [
   {
    "t": "Khoảng biến thiên",
    "c": "brand",
    "items": [
     "$$R = a_{k+1} - a_1",
     "Lấy nhóm đầu và nhóm cuối có tần số khác 0"
    ]
   },
   {
    "t": "Khoảng tứ phân vị",
    "c": "mint",
    "items": [
     "$$\\Delta_Q = Q_3 - Q_1",
     "$$Q_1 = u_m + \\frac{\\frac n4 - C}{n_m}(u_{m+1} - u_m)",
     "\\(Q_3\\): tương tự với \\(\\frac{3n}{4}\\)"
    ]
   },
   {
    "t": "Ý nghĩa",
    "c": "accent",
    "items": [
     "Càng lớn, số liệu càng phân tán",
     "Giá trị bất thường: \\(x > Q_3 + 1{,}5\\Delta_Q\\) hoặc \\(x < Q_1 - 1{,}5\\Delta_Q\\)"
    ]
   }
  ]
 },
 "12-10": {
  "center": "Phương sai và độ lệch chuẩn",
  "sub": "Toán 12 · Bài 10",
  "key": "s = \\sqrt{s^2}",
  "branches": [
   {
    "t": "Phương sai",
    "c": "brand",
    "items": [
     "$$s^2 = \\frac1n\\sum n_i(x_i - \\bar x)^2",
     "$$s^2 = \\frac1n\\sum n_ix_i^2 - \\bar x^2",
     "\\(x_i\\): giá trị đại diện, \\(n_i\\): tần số"
    ]
   },
   {
    "t": "Độ lệch chuẩn",
    "c": "mint",
    "items": [
     "\\(s = \\sqrt{s^2}\\)",
     "Cùng đơn vị với số liệu"
    ]
   },
   {
    "t": "Ý nghĩa",
    "c": "accent",
    "items": [
     "Càng lớn càng phân tán",
     "Trong đầu tư: càng lớn càng rủi ro"
    ]
   }
  ]
 },
 "12-11": {
  "center": "Nguyên hàm",
  "sub": "Toán 12 · Bài 11",
  "key": "\\int f(x)\\,dx = F(x) + C",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(F\\) là nguyên hàm của \\(f\\) trên \\(K\\): \\(F'(x) = f(x)\\ \\forall x \\in K\\)",
     "Họ nguyên hàm: \\(\\int f(x)\\,dx = F(x) + C\\)",
     "Kiểm tra: lấy đạo hàm kết quả"
    ]
   },
   {
    "t": "Tính chất",
    "c": "mint",
    "items": [
     "\\(\\int f'(x)\\,dx = f(x) + C\\)",
     "\\(\\int kf(x)\\,dx = k\\int f(x)\\,dx\\ (k \\ne 0)\\)",
     "\\(\\int[f(x) \\pm g(x)]\\,dx = \\int f(x)\\,dx \\pm \\int g(x)\\,dx\\)"
    ]
   },
   {
    "t": "Lũy thừa, mũ, lôgarit",
    "c": "accent",
    "items": [
     "$$\\int x^\\alpha dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C\\ (\\alpha \\ne -1)",
     "\\(\\int\\frac1x dx = \\ln|x| + C\\)",
     "\\(\\int e^x dx = e^x + C\\), \\(\\int a^x dx = \\frac{a^x}{\\ln a} + C\\)"
    ]
   },
   {
    "t": "Lượng giác",
    "c": "grape",
    "items": [
     "\\(\\int\\cos x\\,dx = \\sin x + C\\)",
     "\\(\\int\\sin x\\,dx = -\\cos x + C\\)",
     "\\(\\int\\frac{dx}{\\cos^2 x} = \\tan x + C\\)",
     "\\(\\int\\frac{dx}{\\sin^2 x} = -\\cot x + C\\)"
    ]
   }
  ]
 },
 "12-13": {
  "center": "Ứng dụng hình học của tích phân",
  "sub": "Toán 12 · Bài 13",
  "key": "S = \\int_a^b |f(x) - g(x)|\\,dx",
  "branches": [
   {
    "t": "Diện tích hình phẳng",
    "c": "brand",
    "items": [
     {
      "t": "Giới hạn bởi \\(y = f(x)\\), trục hoành, \\(x = a\\), \\(x = b\\)",
      "sub": [
       "$$S = \\int_a^b |f(x)|\\,dx"
      ]
     },
     {
      "t": "Giữa hai đồ thị",
      "sub": [
       "$$S = \\int_a^b |f(x) - g(x)|\\,dx"
      ]
     },
     {
      "t": "Bỏ dấu giá trị tuyệt đối",
      "sub": [
       "Tìm hoành độ giao điểm, chia đoạn",
       "Trên mỗi đoạn biểu thức không đổi dấu"
      ]
     }
    ]
   },
   {
    "t": "Thể tích vật thể",
    "c": "mint",
    "items": [
     "Mặt cắt vuông góc \\(Ox\\) tại \\(x\\) có diện tích \\(S(x)\\)",
     "$$V = \\int_a^b S(x)\\,dx"
    ]
   },
   {
    "t": "Khối tròn xoay",
    "c": "accent",
    "items": [
     "Quay miền dưới \\(y = f(x)\\) trên \\([a;\\,b]\\) quanh \\(Ox\\)",
     "$$V = \\pi\\int_a^b f^2(x)\\,dx"
    ]
   }
  ]
 },
 "12-14": {
  "center": "Phương trình mặt phẳng",
  "sub": "Toán 12 · Bài 14",
  "key": "ax + by + cz + d = 0",
  "branches": [
   {
    "t": "Vectơ pháp tuyến",
    "c": "brand",
    "items": [
     "\\(\\vec n \\ne \\vec 0\\), giá vuông góc với \\((P)\\)",
     "\\(\\vec u, \\vec v\\) không cùng phương, song song hoặc nằm trong \\((P)\\): \\(\\vec n = [\\vec u, \\vec v]\\)"
    ]
   },
   {
    "t": "Phương trình tổng quát",
    "c": "mint",
    "items": [
     {
      "t": "Qua \\(M_0(x_0;\\,y_0;\\,z_0)\\), pháp tuyến \\((a;\\,b;\\,c)\\)",
      "sub": [
       "$$a(x - x_0) + b(y - y_0) + c(z - z_0) = 0"
      ]
     },
     "Dạng \\(ax + by + cz + d = 0\\), \\(a^2 + b^2 + c^2 \\ne 0\\)"
    ]
   },
   {
    "t": "Trường hợp hay gặp",
    "c": "accent",
    "items": [
     "Qua ba điểm \\(A, B, C\\): \\(\\vec n = [\\overrightarrow{AB}, \\overrightarrow{AC}]\\)",
     {
      "t": "Đoạn chắn",
      "sub": [
       "$$\\frac xa + \\frac yb + \\frac zc = 1",
       "Cắt các trục tại \\((a;0;0), (0;b;0), (0;0;c)\\)"
      ]
     }
    ]
   },
   {
    "t": "Vị trí và khoảng cách",
    "c": "grape",
    "items": [
     "Song song: pháp tuyến cùng phương; vuông góc: tích vô hướng hai pháp tuyến bằng 0",
     "$$d(M_0, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}"
    ]
   }
  ]
 },
 "12-15": {
  "center": "Phương trình đường thẳng trong không gian",
  "sub": "Toán 12 · Bài 15",
  "key": "\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}",
  "branches": [
   {
    "t": "Vectơ chỉ phương",
    "c": "brand",
    "items": [
     "\\(\\vec u \\ne \\vec 0\\), giá song song hoặc trùng đường thẳng"
    ]
   },
   {
    "t": "Phương trình",
    "c": "mint",
    "items": [
     {
      "t": "Qua \\(A(x_0;\\,y_0;\\,z_0)\\), chỉ phương \\((a;\\,b;\\,c)\\)",
      "sub": [
       "Tham số: \\(x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct\\)",
       "Chính tắc (\\(abc \\ne 0\\)): \\(\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}\\)"
      ]
     }
    ]
   },
   {
    "t": "Vị trí hai đường thẳng",
    "c": "accent",
    "items": [
     "Song song, trùng: chỉ phương cùng phương",
     {
      "t": "Chỉ phương không cùng phương",
      "sub": [
       "\\([\\vec u, \\vec v]\\cdot\\overrightarrow{AB} = 0\\): cắt nhau",
       "\\([\\vec u, \\vec v]\\cdot\\overrightarrow{AB} \\ne 0\\): chéo nhau"
      ]
     }
    ]
   },
   {
    "t": "Giao với mặt phẳng",
    "c": "grape",
    "items": [
     "Thay phương trình tham số vào phương trình mặt phẳng, giải \\(t\\)"
    ]
   }
  ]
 },
 "12-16": {
  "center": "Công thức tính góc trong không gian",
  "sub": "Toán 12 · Bài 16",
  "key": "\\cos\\varphi = \\frac{|\\vec u\\cdot\\vec v|}{|\\vec u|\\,|\\vec v|}",
  "branches": [
   {
    "t": "Hai đường thẳng",
    "c": "brand",
    "items": [
     "Chỉ phương \\(\\vec u, \\vec v\\)",
     "$$\\cos(\\Delta_1, \\Delta_2) = \\frac{|\\vec u\\cdot\\vec v|}{|\\vec u|\\,|\\vec v|}"
    ]
   },
   {
    "t": "Đường thẳng và mặt phẳng",
    "c": "mint",
    "items": [
     "Chỉ phương \\(\\vec u\\), pháp tuyến \\(\\vec n\\)",
     "$$\\sin(\\Delta, (P)) = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u|\\,|\\vec n|}",
     "Dùng sin vì \\(\\vec n\\) vuông góc với mặt phẳng"
    ]
   },
   {
    "t": "Hai mặt phẳng",
    "c": "accent",
    "items": [
     "Pháp tuyến \\(\\vec n_1, \\vec n_2\\)",
     "$$\\cos((P), (Q)) = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}"
    ]
   },
   {
    "t": "Phạm vi",
    "c": "grape",
    "items": [
     "Các góc đều từ \\(0^\\circ\\) đến \\(90^\\circ\\), nên có dấu giá trị tuyệt đối"
    ]
   }
  ]
 },
 "12-17": {
  "center": "Phương trình mặt cầu",
  "sub": "Toán 12 · Bài 17",
  "key": "(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "Tập hợp điểm \\(M\\) với \\(IM = R\\)"
    ]
   },
   {
    "t": "Phương trình",
    "c": "mint",
    "items": [
     "Tâm \\(I(a;\\,b;\\,c)\\): \\((x - a)^2 + (y - b)^2 + (z - c)^2 = R^2\\)",
     {
      "t": "Khai triển: \\(x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0\\)",
      "sub": [
       "Là mặt cầu khi \\(a^2 + b^2 + c^2 - d > 0\\)",
       "\\(R = \\sqrt{a^2 + b^2 + c^2 - d}\\)"
      ]
     }
    ]
   },
   {
    "t": "Với mặt phẳng",
    "c": "accent",
    "items": [
     "\\(d(I, (P)) > R\\): không cắt",
     "\\(d(I, (P)) = R\\): tiếp xúc",
     {
      "t": "\\(d(I, (P)) < R\\): cắt theo đường tròn",
      "sub": [
       "Bán kính \\(r = \\sqrt{R^2 - d^2}\\)"
      ]
     }
    ]
   }
  ]
 },
 "12-18": {
  "center": "Xác suất có điều kiện",
  "sub": "Toán 12 · Bài 18",
  "key": "P(A \\mid B) = \\frac{P(AB)}{P(B)}",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "Xác suất của \\(A\\) khi biết \\(B\\) đã xảy ra, \\(P(B) > 0\\)",
     "$$P(A \\mid B) = \\frac{P(AB)}{P(B)}",
     "Đồng khả năng: \\(P(A \\mid B) = \\frac{n(AB)}{n(B)}\\)"
    ]
   },
   {
    "t": "Công thức nhân",
    "c": "mint",
    "items": [
     "$$P(AB) = P(A)\\cdot P(B \\mid A) = P(B)\\cdot P(A \\mid B)"
    ]
   },
   {
    "t": "Độc lập",
    "c": "accent",
    "items": [
     "\\(A, B\\) độc lập \\(\\Leftrightarrow P(A \\mid B) = P(A)\\)"
    ]
   },
   {
    "t": "Sơ đồ cây",
    "c": "grape",
    "items": [
     "Nhánh sau ghi xác suất có điều kiện",
     "Nhân dọc nhánh được xác suất của giao"
    ]
   }
  ]
 },
 "12-19": {
  "center": "Công thức xác suất toàn phần và công thức Bayes",
  "sub": "Toán 12 · Bài 19",
  "key": "P(A \\mid B) = \\frac{P(A)P(B \\mid A)}{P(B)}",
  "branches": [
   {
    "t": "Xác suất toàn phần",
    "c": "brand",
    "items": [
     "$$P(B) = P(A)P(B \\mid A) + P(\\overline A)P(B \\mid \\overline A)",
     "Chia theo hai khả năng \\(A\\) và \\(\\overline A\\)"
    ]
   },
   {
    "t": "Công thức Bayes",
    "c": "mint",
    "items": [
     "$$P(A \\mid B) = \\frac{P(A)\\cdot P(B \\mid A)}{P(B)}",
     "Tính ngược: biết kết quả \\(B\\), tìm khả năng nguyên nhân \\(A\\)"
    ]
   },
   {
    "t": "Sơ đồ cây",
    "c": "accent",
    "items": [
     "Nhân dọc nhánh, cộng các nhánh dẫn tới \\(B\\)",
     "Bayes: nhánh cần tìm chia cho tổng các nhánh"
    ]
   }
  ]
 }
};
