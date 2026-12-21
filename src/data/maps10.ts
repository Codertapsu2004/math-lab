import type { MapData } from './maps';
/** Tạo từ bản soạn, không sửa tay. */
export const MAPS10: Record<string, MapData> = {
 "10-1": {
  "center": "Mệnh đề",
  "sub": "Toán 10 · Bài 1",
  "key": "P \\Rightarrow Q",
  "branches": [
   {
    "t": "Mệnh đề",
    "c": "brand",
    "items": [
     {
      "t": "Câu khẳng định đúng hoặc sai",
      "sub": [
       "Không thể vừa đúng vừa sai",
       "Câu hỏi, câu cảm thán không phải mệnh đề"
      ]
     },
     {
      "t": "Mệnh đề chứa biến \\(P(x)\\)",
      "sub": [
       "Đúng sai phụ thuộc giá trị của biến",
       "Thay biến bằng giá trị cụ thể được mệnh đề"
      ]
     }
    ]
   },
   {
    "t": "Các phép toán",
    "c": "mint",
    "items": [
     {
      "t": "Phủ định \\(\\overline{P}\\)",
      "sub": [
       "Đúng khi \\(P\\) sai, sai khi \\(P\\) đúng"
      ]
     },
     {
      "t": "Kéo theo \\(P \\Rightarrow Q\\)",
      "sub": [
       "Chỉ sai khi \\(P\\) đúng và \\(Q\\) sai",
       "Mệnh đề đảo: \\(Q \\Rightarrow P\\)"
      ]
     },
     {
      "t": "Tương đương \\(P \\Leftrightarrow Q\\)",
      "sub": [
       "Đúng khi \\(P, Q\\) cùng đúng hoặc cùng sai"
      ]
     }
    ]
   },
   {
    "t": "Lượng từ",
    "c": "accent",
    "items": [
     {
      "t": "\\(\\forall x \\in X,\\ P(x)\\)",
      "sub": [
       "Đúng khi \\(P(x)\\) đúng với mọi \\(x\\) thuộc \\(X\\)"
      ]
     },
     {
      "t": "\\(\\exists x \\in X,\\ P(x)\\)",
      "sub": [
       "Đúng khi có ít nhất một \\(x\\) làm \\(P(x)\\) đúng"
      ]
     },
     {
      "t": "Phủ định",
      "sub": [
       "$$\\overline{\\forall x, P(x)} \\Leftrightarrow \\exists x, \\overline{P(x)}",
       "$$\\overline{\\exists x, P(x)} \\Leftrightarrow \\forall x, \\overline{P(x)}",
       "\\(=\\) thành \\(\\ne\\), \\(>\\) thành \\(\\le\\), \\(<\\) thành \\(\\ge\\)"
      ]
     }
    ]
   },
   {
    "t": "Định lí và điều kiện",
    "c": "grape",
    "items": [
     {
      "t": "Định lí \\(P \\Rightarrow Q\\) là mệnh đề đúng",
      "sub": [
       "\\(P\\) là điều kiện đủ để có \\(Q\\)",
       "\\(Q\\) là điều kiện cần để có \\(P\\)"
      ]
     },
     {
      "t": "Cả \\(P \\Rightarrow Q\\) và \\(Q \\Rightarrow P\\) đều đúng",
      "sub": [
       "\\(P\\) là điều kiện cần và đủ để có \\(Q\\)"
      ]
     }
    ]
   }
  ]
 },
 "10-2": {
  "center": "Tập hợp và các phép toán trên tập hợp",
  "sub": "Toán 10 · Bài 2",
  "key": "A \\cap B,\\ A \\cup B",
  "branches": [
   {
    "t": "Tập hợp",
    "c": "brand",
    "items": [
     {
      "t": "Phần tử",
      "sub": [
       "\\(a \\in A\\): \\(a\\) thuộc \\(A\\)",
       "\\(a \\notin A\\): \\(a\\) không thuộc \\(A\\)",
       "Tập rỗng \\(\\varnothing\\) không có phần tử nào"
      ]
     },
     {
      "t": "Cách viết",
      "sub": [
       "Liệt kê: \\(A = \\{1;\\,2;\\,3\\}\\)",
       "Tính chất đặc trưng: \\(A = \\{x \\in \\mathbb N \\mid 1 \\le x \\le 3\\}\\)"
      ]
     }
    ]
   },
   {
    "t": "Tập con, tập bằng nhau",
    "c": "mint",
    "items": [
     {
      "t": "\\(A \\subset B\\)",
      "sub": [
       "Mọi phần tử của \\(A\\) đều thuộc \\(B\\)"
      ]
     },
     {
      "t": "\\(A = B\\)",
      "sub": [
       "\\(A \\subset B\\) và \\(B \\subset A\\)"
      ]
     },
     "$$\\mathbb N^* \\subset \\mathbb N \\subset \\mathbb Z \\subset \\mathbb Q \\subset \\mathbb R"
    ]
   },
   {
    "t": "Các phép toán",
    "c": "accent",
    "items": [
     {
      "t": "Giao \\(A \\cap B\\)",
      "sub": [
       "Thuộc cả \\(A\\) và \\(B\\)"
      ]
     },
     {
      "t": "Hợp \\(A \\cup B\\)",
      "sub": [
       "Thuộc ít nhất một trong hai tập"
      ]
     },
     {
      "t": "Hiệu \\(A \\setminus B\\)",
      "sub": [
       "Thuộc \\(A\\), không thuộc \\(B\\)"
      ]
     },
     {
      "t": "Phần bù \\(C_U A = U \\setminus A\\)",
      "sub": [
       "Khi \\(A \\subset U\\)"
      ]
     }
    ]
   },
   {
    "t": "Tập con của R",
    "c": "grape",
    "items": [
     {
      "t": "Khoảng, đoạn, nửa khoảng",
      "sub": [
       "\\((a;\\,b)\\): không lấy hai mút",
       "\\([a;\\,b]\\): lấy cả hai mút",
       "\\([a;\\,b)\\), \\((a;\\,b]\\): lấy một mút"
      ]
     },
     {
      "t": "Biểu diễn trên trục số",
      "sub": [
       "Ngoặc vuông, chấm đặc: lấy mút",
       "Ngoặc tròn, chấm rỗng: bỏ mút",
       "Phía vô cực luôn dùng ngoặc tròn"
      ]
     }
    ]
   },
   {
    "t": "Số phần tử",
    "c": "sky",
    "items": [
     {
      "t": "$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
      "sub": [
       "Bớt phần chung vì đã đếm hai lần"
      ]
     }
    ]
   }
  ]
 },
 "10-4": {
  "center": "Hệ bất phương trình bậc nhất hai ẩn",
  "sub": "Toán 10 · Bài 4",
  "key": "F = ax + by",
  "branches": [
   {
    "t": "Khái niệm",
    "c": "brand",
    "items": [
     "Hệ gồm nhiều bất phương trình bậc nhất hai ẩn",
     {
      "t": "Nghiệm của hệ",
      "sub": [
       "Là nghiệm của mọi bất phương trình trong hệ"
      ]
     }
    ]
   },
   {
    "t": "Miền nghiệm",
    "c": "mint",
    "items": [
     {
      "t": "Giao các miền nghiệm của từng bất phương trình",
      "sub": [
       "Thường là một đa giác"
      ]
     },
     {
      "t": "Cách vẽ",
      "sub": [
       "Vẽ từng bờ, tô phần bị loại của mỗi bất phương trình",
       "Phần còn trống là miền nghiệm của hệ"
      ]
     },
     {
      "t": "Đỉnh của miền",
      "sub": [
       "Giao điểm hai bờ: giải hệ hai phương trình"
      ]
     }
    ]
   },
   {
    "t": "Giá trị lớn nhất, nhỏ nhất",
    "c": "accent",
    "items": [
     {
      "t": "\\(F = ax + by\\) trên miền đa giác",
      "sub": [
       "Đạt lớn nhất, nhỏ nhất tại một đỉnh"
      ]
     },
     {
      "t": "Cách làm",
      "sub": [
       "Tìm tọa độ các đỉnh",
       "Tính \\(F\\) tại từng đỉnh",
       "So sánh, kết luận"
      ]
     }
    ]
   },
   {
    "t": "Lập hệ từ bài toán",
    "c": "grape",
    "items": [
     "Đặt ẩn \\(x, y\\) cho các đại lượng cần tìm",
     "Viết các ràng buộc thành bất phương trình",
     "Số lượng không âm: \\(x \\ge 0,\\ y \\ge 0\\)",
     "Viết biểu thức \\(F\\) cần tối ưu"
    ]
   }
  ]
 },
 "10-5": {
  "center": "Giá trị lượng giác của một góc từ 0° đến 180°",
  "sub": "Toán 10 · Bài 5",
  "key": "M(\\cos\\alpha;\\,\\sin\\alpha)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     {
      "t": "Nửa đường tròn đơn vị, \\(\\widehat{xOM} = \\alpha\\)",
      "sub": [
       "\\(M(x_0;\\,y_0)\\), \\(0^\\circ \\le \\alpha \\le 180^\\circ\\)"
      ]
     },
     "\\(\\sin\\alpha = y_0,\\ \\cos\\alpha = x_0\\)",
     {
      "t": "\\(\\tan\\alpha = \\frac{y_0}{x_0}\\ (x_0 \\ne 0)\\)",
      "sub": [
       "Không xác định tại \\(90^\\circ\\)"
      ]
     },
     {
      "t": "\\(\\cot\\alpha = \\frac{x_0}{y_0}\\ (y_0 \\ne 0)\\)",
      "sub": [
       "Không xác định tại \\(0^\\circ\\), \\(180^\\circ\\)"
      ]
     }
    ]
   },
   {
    "t": "Dấu",
    "c": "mint",
    "items": [
     "\\(\\sin\\alpha \\ge 0\\) với mọi \\(\\alpha\\)",
     {
      "t": "Góc nhọn",
      "sub": [
       "\\(\\cos, \\tan, \\cot\\) dương"
      ]
     },
     {
      "t": "Góc tù",
      "sub": [
       "\\(\\cos, \\tan, \\cot\\) âm"
      ]
     }
    ]
   },
   {
    "t": "Góc bù nhau",
    "c": "accent",
    "items": [
     "$$\\sin(180^\\circ - \\alpha) = \\sin\\alpha",
     "$$\\cos(180^\\circ - \\alpha) = -\\cos\\alpha",
     "\\(\\tan, \\cot\\) cũng đổi dấu",
     {
      "t": "Đưa góc tù về góc nhọn",
      "sub": [
       "\\(\\cos 150^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt3}{2}\\)"
      ]
     }
    ]
   },
   {
    "t": "Hệ thức cơ bản",
    "c": "grape",
    "items": [
     "$$\\sin^2\\alpha + \\cos^2\\alpha = 1",
     "$$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha},\\quad \\tan\\alpha\\cot\\alpha = 1",
     "$$1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}",
     {
      "t": "Biết một giá trị, tìm các giá trị còn lại",
      "sub": [
       "Chọn dấu theo góc nhọn hay tù",
       "Biết \\(\\sin\\alpha\\): góc là \\(\\alpha\\) hoặc \\(180^\\circ - \\alpha\\)"
      ]
     }
    ]
   },
   {
    "t": "Giá trị đặc biệt",
    "c": "sky",
    "items": [
     "\\(0^\\circ\\): \\(\\sin = 0,\\ \\cos = 1\\)",
     "\\(30^\\circ\\): \\(\\frac12,\\ \\frac{\\sqrt3}{2}\\); \\(45^\\circ\\): \\(\\frac{\\sqrt2}{2},\\ \\frac{\\sqrt2}{2}\\)",
     "\\(60^\\circ\\): \\(\\frac{\\sqrt3}{2},\\ \\frac12\\); \\(90^\\circ\\): \\(1,\\ 0\\)",
     "\\(180^\\circ\\): \\(\\sin = 0,\\ \\cos = -1\\)"
    ]
   }
  ]
 },
 "10-6": {
  "center": "Hệ thức lượng trong tam giác",
  "sub": "Toán 10 · Bài 6",
  "key": "a^2 = b^2 + c^2 - 2bc\\cos A",
  "branches": [
   {
    "t": "Định lí côsin",
    "c": "brand",
    "items": [
     {
      "t": "$$a^2 = b^2 + c^2 - 2bc\\cos A",
      "sub": [
       "Tương tự cho \\(b^2\\), \\(c^2\\)",
       "\\(A = 90^\\circ\\): trở thành định lí Pythagore"
      ]
     },
     {
      "t": "Hệ quả",
      "sub": [
       "$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}"
      ]
     },
     {
      "t": "Nhận dạng góc",
      "sub": [
       "\\(a^2 > b^2 + c^2 \\Leftrightarrow A\\) tù",
       "\\(a^2 = b^2 + c^2 \\Leftrightarrow A\\) vuông",
       "\\(a^2 < b^2 + c^2 \\Leftrightarrow A\\) nhọn"
      ]
     }
    ]
   },
   {
    "t": "Định lí sin",
    "c": "mint",
    "items": [
     {
      "t": "$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R",
      "sub": [
       "\\(R\\): bán kính đường tròn ngoại tiếp"
      ]
     }
    ]
   },
   {
    "t": "Diện tích tam giác",
    "c": "accent",
    "items": [
     "$$S = \\tfrac12 bc\\sin A = \\tfrac12 ca\\sin B = \\tfrac12 ab\\sin C",
     {
      "t": "Heron: \\(S = \\sqrt{p(p-a)(p-b)(p-c)}\\)",
      "sub": [
       "\\(p = \\frac{a + b + c}{2}\\): nửa chu vi"
      ]
     },
     "$$S = \\frac{abc}{4R} = pr",
     "\\(r\\): bán kính đường tròn nội tiếp"
    ]
   },
   {
    "t": "Giải tam giác",
    "c": "grape",
    "items": [
     {
      "t": "Biết hai cạnh và góc xen giữa",
      "sub": [
       "Côsin tìm cạnh thứ ba, hệ quả côsin tìm góc"
      ]
     },
     {
      "t": "Biết ba cạnh",
      "sub": [
       "Hệ quả côsin tìm từng góc"
      ]
     },
     {
      "t": "Biết một cạnh và hai góc",
      "sub": [
       "Góc thứ ba \\(= 180^\\circ\\) trừ hai góc kia",
       "Định lí sin tìm hai cạnh còn lại"
      ]
     }
    ]
   }
  ]
 },
 "10-7": {
  "center": "Các khái niệm mở đầu về vectơ",
  "sub": "Toán 10 · Bài 7",
  "key": "\\overrightarrow{AB}",
  "branches": [
   {
    "t": "Vectơ",
    "c": "brand",
    "items": [
     {
      "t": "Đoạn thẳng có hướng \\(\\overrightarrow{AB}\\)",
      "sub": [
       "Điểm đầu \\(A\\), điểm cuối \\(B\\)"
      ]
     },
     "Độ dài: \\(|\\overrightarrow{AB}| = AB\\)",
     "Giá: đường thẳng đi qua \\(A\\) và \\(B\\)"
    ]
   },
   {
    "t": "Cùng phương, cùng hướng",
    "c": "mint",
    "items": [
     {
      "t": "Cùng phương",
      "sub": [
       "Giá song song hoặc trùng nhau"
      ]
     },
     {
      "t": "Hai vectơ cùng phương thì",
      "sub": [
       "Hoặc cùng hướng",
       "Hoặc ngược hướng"
      ]
     },
     {
      "t": "Ba điểm \\(A, B, C\\) thẳng hàng",
      "sub": [
       "\\(\\Leftrightarrow \\overrightarrow{AB}, \\overrightarrow{AC}\\) cùng phương"
      ]
     }
    ]
   },
   {
    "t": "Hai vectơ bằng nhau",
    "c": "accent",
    "items": [
     "$$\\vec a = \\vec b \\Leftrightarrow \\text{cùng hướng và } |\\vec a| = |\\vec b|",
     {
      "t": "Hình bình hành \\(ABCD\\)",
      "sub": [
       "\\(\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}\\)"
      ]
     }
    ]
   },
   {
    "t": "Vectơ-không",
    "c": "grape",
    "items": [
     "\\(\\vec 0 = \\overrightarrow{AA}\\), độ dài bằng 0",
     "Cùng phương, cùng hướng với mọi vectơ"
    ]
   }
  ]
 },
 "10-3": {
  "center": "Bất phương trình bậc nhất hai ẩn",
  "sub": "Toán 10 · Bài 3",
  "key": "ax + by \\le c",
  "branches": [
   {
    "t": "Khái niệm",
    "c": "brand",
    "items": [
     {
      "t": "Dạng",
      "sub": [
       "\\(ax + by < c\\), \\(ax + by > c\\)",
       "\\(ax + by \\le c\\), \\(ax + by \\ge c\\)",
       "\\(a, b, c \\in \\mathbb R\\), \\(a\\) và \\(b\\) không đồng thời bằng 0"
      ]
     },
     {
      "t": "Nghiệm: cặp số \\((x_0;\\,y_0)\\) làm bất đẳng thức đúng",
      "sub": [
       "Thường có vô số nghiệm"
      ]
     }
    ]
   },
   {
    "t": "Miền nghiệm",
    "c": "mint",
    "items": [
     {
      "t": "Đường thẳng \\(d: ax + by = c\\) chia mặt phẳng thành hai nửa",
      "sub": [
       "Một nửa gồm các điểm thỏa \\(ax + by < c\\)",
       "Nửa kia gồm các điểm thỏa \\(ax + by > c\\)"
      ]
     },
     {
      "t": "Các điểm cùng một phía của \\(d\\) cho cùng dấu của \\(ax + by - c\\)",
      "sub": [
       "Vì vậy chỉ cần thử một điểm"
      ]
     },
     {
      "t": "Miền nghiệm là một nửa mặt phẳng bờ \\(d\\)",
      "sub": [
       "\\(\\le, \\ge\\): kể cả bờ, vẽ nét liền",
       "\\(<, >\\): không kể bờ, vẽ nét đứt"
      ]
     }
    ]
   },
   {
    "t": "Cách biểu diễn",
    "c": "accent",
    "items": [
     "Bước 1. Vẽ đường thẳng \\(d: ax + by = c\\)",
     {
      "t": "Bước 2. Lấy điểm \\(M_0(x_0;\\,y_0) \\notin d\\)",
      "sub": [
       "Thường lấy \\(O(0;\\,0)\\)"
      ]
     },
     {
      "t": "Bước 3. Tính \\(ax_0 + by_0\\), so với \\(c\\)",
      "sub": [
       "Đúng: miền nghiệm chứa \\(M_0\\)",
       "Sai: miền nghiệm là nửa kia"
      ]
     },
     "Bước 4. Tô phần bị loại, để trống miền nghiệm"
    ]
   },
   {
    "t": "Trường hợp đặc biệt",
    "c": "grape",
    "items": [
     "\\(b = 0\\): bờ thẳng đứng \\(x = \\frac{c}{a}\\)",
     "\\(a = 0\\): bờ nằm ngang \\(y = \\frac{c}{b}\\)",
     {
      "t": "\\(c = 0\\): bờ đi qua gốc \\(O\\)",
      "sub": [
       "Thử điểm \\((1;\\,0)\\) hoặc \\((0;\\,1)\\)"
      ]
     },
     {
      "t": "Thay đổi hệ số",
      "sub": [
       "Đổi \\(c\\): bờ trượt song song",
       "Đổi chiều dấu: miền nghiệm sang nửa kia"
      ]
     }
    ]
   }
  ]
 },
 "10-8": {
  "center": "Tổng và hiệu của hai vectơ",
  "sub": "Toán 10 · Bài 8",
  "key": "\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
  "branches": [
   {
    "t": "Tổng hai vectơ",
    "c": "brand",
    "items": [
     {
      "t": "Cách dựng",
      "sub": [
       "Vẽ \\(\\overrightarrow{AB} = \\vec a\\), rồi \\(\\overrightarrow{BC} = \\vec b\\)",
       "Khi đó \\(\\vec a + \\vec b = \\overrightarrow{AC}\\)"
      ]
     },
     {
      "t": "Tính chất",
      "sub": [
       "Giao hoán: \\(\\vec a + \\vec b = \\vec b + \\vec a\\)",
       "Kết hợp: \\((\\vec a + \\vec b) + \\vec c = \\vec a + (\\vec b + \\vec c)\\)",
       "\\(\\vec a + \\vec 0 = \\vec a\\)"
      ]
     }
    ]
   },
   {
    "t": "Hai quy tắc",
    "c": "mint",
    "items": [
     {
      "t": "Quy tắc ba điểm",
      "sub": [
       "$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}"
      ]
     },
     {
      "t": "Quy tắc hình bình hành \\(ABCD\\)",
      "sub": [
       "$$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}"
      ]
     }
    ]
   },
   {
    "t": "Vectơ đối và hiệu",
    "c": "accent",
    "items": [
     {
      "t": "Vectơ đối \\(-\\vec a\\)",
      "sub": [
       "Cùng độ dài, ngược hướng với \\(\\vec a\\)",
       "\\(\\vec a + (-\\vec a) = \\vec 0\\), \\(-\\overrightarrow{AB} = \\overrightarrow{BA}\\)"
      ]
     },
     {
      "t": "Hiệu \\(\\vec a - \\vec b = \\vec a + (-\\vec b)\\)",
      "sub": [
       "$$\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}"
      ]
     }
    ]
   },
   {
    "t": "Đẳng thức quan trọng",
    "c": "grape",
    "items": [
     {
      "t": "\\(I\\) là trung điểm \\(AB\\)",
      "sub": [
       "$$\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0"
      ]
     },
     {
      "t": "\\(G\\) là trọng tâm tam giác \\(ABC\\)",
      "sub": [
       "$$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0"
      ]
     }
    ]
   },
   {
    "t": "Độ dài",
    "c": "sky",
    "items": [
     "$$|\\vec a + \\vec b| \\le |\\vec a| + |\\vec b|",
     "Rút gọn về một vectơ \\(\\overrightarrow{XY}\\) rồi tính đoạn \\(XY\\)"
    ]
   }
  ]
 },
 "10-9": {
  "center": "Tích của một vectơ với một số",
  "sub": "Toán 10 · Bài 9",
  "key": "k\\vec a",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     {
      "t": "\\(k \\ne 0\\), \\(\\vec a \\ne \\vec 0\\)",
      "sub": [
       "\\(k > 0\\): \\(k\\vec a\\) cùng hướng \\(\\vec a\\)",
       "\\(k < 0\\): \\(k\\vec a\\) ngược hướng \\(\\vec a\\)"
      ]
     },
     "Độ dài: \\(|k\\vec a| = |k|\\,|\\vec a|\\)",
     "\\(0\\vec a = \\vec 0\\), \\(k\\vec 0 = \\vec 0\\)"
    ]
   },
   {
    "t": "Tính chất",
    "c": "mint",
    "items": [
     "$$k(\\vec a + \\vec b) = k\\vec a + k\\vec b",
     "$$(h + k)\\vec a = h\\vec a + k\\vec a",
     "$$h(k\\vec a) = (hk)\\vec a,\\quad 1\\vec a = \\vec a"
    ]
   },
   {
    "t": "Điều kiện cùng phương",
    "c": "accent",
    "items": [
     {
      "t": "\\(\\vec b\\) cùng phương \\(\\vec a \\ne \\vec 0\\)",
      "sub": [
       "\\(\\Leftrightarrow\\) có số \\(k\\) để \\(\\vec b = k\\vec a\\)"
      ]
     },
     {
      "t": "Ba điểm \\(A, B, C\\) thẳng hàng",
      "sub": [
       "\\(\\Leftrightarrow\\) có \\(k\\) để \\(\\overrightarrow{AB} = k\\overrightarrow{AC}\\)"
      ]
     }
    ]
   },
   {
    "t": "Trung điểm, trọng tâm",
    "c": "grape",
    "items": [
     {
      "t": "\\(I\\) trung điểm \\(AB\\), \\(M\\) bất kì",
      "sub": [
       "$$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}"
      ]
     },
     {
      "t": "\\(G\\) trọng tâm tam giác \\(ABC\\), \\(M\\) bất kì",
      "sub": [
       "$$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}"
      ]
     }
    ]
   },
   {
    "t": "Phân tích vectơ",
    "c": "sky",
    "items": [
     {
      "t": "\\(\\vec a, \\vec b\\) không cùng phương",
      "sub": [
       "Mọi \\(\\vec x\\) viết được duy nhất \\(\\vec x = h\\vec a + k\\vec b\\)"
      ]
     },
     "Cách làm: chèn điểm, dùng trung điểm, trọng tâm, tỉ số độ dài"
    ]
   }
  ]
 },
 "10-10": {
  "center": "Vectơ trong mặt phẳng tọa độ",
  "sub": "Toán 10 · Bài 10",
  "key": "\\vec u = (x;\\,y)",
  "branches": [
   {
    "t": "Tọa độ",
    "c": "brand",
    "items": [
     "Vectơ đơn vị \\(\\vec i = (1;\\,0)\\), \\(\\vec j = (0;\\,1)\\)",
     {
      "t": "\\(\\vec u = x\\vec i + y\\vec j \\Leftrightarrow \\vec u = (x;\\,y)\\)",
      "sub": [
       "Cách viết là duy nhất"
      ]
     },
     "Tọa độ điểm \\(M\\) là tọa độ của \\(\\overrightarrow{OM}\\)"
    ]
   },
   {
    "t": "Công thức hai điểm",
    "c": "mint",
    "items": [
     "$$\\overrightarrow{AB} = (x_B - x_A;\\,y_B - y_A)",
     "$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}"
    ]
   },
   {
    "t": "Phép toán theo tọa độ",
    "c": "accent",
    "items": [
     "\\(\\vec u \\pm \\vec v = (x \\pm x';\\,y \\pm y')\\)",
     "\\(k\\vec u = (kx;\\,ky)\\)",
     {
      "t": "\\(\\vec u = \\vec v\\)",
      "sub": [
       "\\(x = x'\\) và \\(y = y'\\)"
      ]
     },
     "\\(|\\vec u| = \\sqrt{x^2 + y^2}\\)"
    ]
   },
   {
    "t": "Trung điểm, trọng tâm",
    "c": "grape",
    "items": [
     "$$I\\left(\\frac{x_A + x_B}{2};\\,\\frac{y_A + y_B}{2}\\right)",
     "$$G\\left(\\frac{x_A + x_B + x_C}{3};\\,\\frac{y_A + y_B + y_C}{3}\\right)"
    ]
   },
   {
    "t": "Cùng phương, thẳng hàng",
    "c": "sky",
    "items": [
     {
      "t": "\\(\\vec u = (x;\\,y)\\), \\(\\vec v = (x';\\,y')\\) cùng phương",
      "sub": [
       "\\(\\Leftrightarrow xy' - x'y = 0\\)"
      ]
     },
     "\\(A, B, C\\) thẳng hàng \\(\\Leftrightarrow \\overrightarrow{AB}, \\overrightarrow{AC}\\) cùng phương",
     "Hình bình hành \\(ABCD \\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}\\)"
    ]
   }
  ]
 },
 "10-11": {
  "center": "Tích vô hướng của hai vectơ",
  "sub": "Toán 10 · Bài 11",
  "key": "\\vec a\\cdot\\vec b = |\\vec a|\\,|\\vec b|\\cos(\\vec a, \\vec b)",
  "branches": [
   {
    "t": "Góc giữa hai vectơ",
    "c": "brand",
    "items": [
     {
      "t": "Đưa về chung điểm đầu: \\(\\overrightarrow{OA} = \\vec a\\), \\(\\overrightarrow{OB} = \\vec b\\)",
      "sub": [
       "\\((\\vec a, \\vec b) = \\widehat{AOB}\\)"
      ]
     },
     "Góc từ \\(0^\\circ\\) đến \\(180^\\circ\\)"
    ]
   },
   {
    "t": "Định nghĩa và dấu",
    "c": "mint",
    "items": [
     "$$\\vec a\\cdot\\vec b = |\\vec a|\\,|\\vec b|\\cos(\\vec a, \\vec b)",
     {
      "t": "Dấu",
      "sub": [
       "Dương: góc nhọn",
       "Âm: góc tù",
       "Bằng 0: vuông góc"
      ]
     },
     "\\(\\vec a^2 = |\\vec a|^2\\)"
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     "\\(\\vec a\\cdot\\vec b = \\vec b\\cdot\\vec a\\)",
     "\\(\\vec a\\cdot(\\vec b + \\vec c) = \\vec a\\cdot\\vec b + \\vec a\\cdot\\vec c\\)",
     "\\((k\\vec a)\\cdot\\vec b = k(\\vec a\\cdot\\vec b)\\)",
     "$$|\\vec a + \\vec b|^2 = |\\vec a|^2 + 2\\vec a\\cdot\\vec b + |\\vec b|^2"
    ]
   },
   {
    "t": "Biểu thức tọa độ",
    "c": "grape",
    "items": [
     {
      "t": "\\(\\vec a = (x;\\,y)\\), \\(\\vec b = (x';\\,y')\\)",
      "sub": [
       "$$\\vec a\\cdot\\vec b = xx' + yy'"
      ]
     },
     "$$\\cos(\\vec a, \\vec b) = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2}\\sqrt{x'^2 + y'^2}}",
     "\\(\\vec a \\perp \\vec b \\Leftrightarrow xx' + yy' = 0\\)"
    ]
   }
  ]
 },
 "10-12": {
  "center": "Số gần đúng và sai số",
  "sub": "Toán 10 · Bài 12",
  "key": "\\bar a = a \\pm d",
  "branches": [
   {
    "t": "Sai số tuyệt đối",
    "c": "brand",
    "items": [
     {
      "t": "$$\\Delta_a = |\\bar a - a|",
      "sub": [
       "\\(\\bar a\\): số đúng, \\(a\\): số gần đúng"
      ]
     },
     {
      "t": "Độ chính xác \\(d\\): \\(\\Delta_a \\le d\\)",
      "sub": [
       "\\(a - d \\le \\bar a \\le a + d\\), viết \\(\\bar a = a \\pm d\\)"
      ]
     },
     {
      "t": "\\(\\bar a\\) thuộc đoạn \\([\\alpha;\\,\\beta]\\)",
      "sub": [
       "Lấy \\(a = \\frac{\\alpha + \\beta}{2}\\), \\(d = \\frac{\\beta - \\alpha}{2}\\)"
      ]
     }
    ]
   },
   {
    "t": "Sai số tương đối",
    "c": "mint",
    "items": [
     "$$\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}",
     "Thường viết dưới dạng phần trăm",
     "So sánh hai phép đo: \\(\\frac{d}{|a|}\\) nhỏ hơn thì chính xác hơn"
    ]
   },
   {
    "t": "Quy tròn",
    "c": "accent",
    "items": [
     {
      "t": "Đến một hàng",
      "sub": [
       "Chữ số ngay sau từ 5 trở lên: cộng 1 vào hàng đó",
       "Nhỏ hơn 5: giữ nguyên",
       "Bỏ các chữ số sau (phần nguyên thay bằng 0)"
      ]
     },
     {
      "t": "Khi biết độ chính xác \\(d\\)",
      "sub": [
       "Quy tròn đến hàng thấp nhất mà \\(d\\) nhỏ hơn một đơn vị của hàng đó"
      ]
     }
    ]
   }
  ]
 },
 "10-13": {
  "center": "Các số đặc trưng đo xu thế trung tâm",
  "sub": "Toán 10 · Bài 13",
  "key": "\\bar x,\\ M_e,\\ M_o",
  "branches": [
   {
    "t": "Số trung bình",
    "c": "brand",
    "items": [
     "$$\\bar x = \\frac{x_1 + x_2 + \\cdots + x_n}{n}",
     {
      "t": "Bảng tần số",
      "sub": [
       "$$\\bar x = \\frac{n_1x_1 + n_2x_2 + \\cdots + n_kx_k}{n}"
      ]
     },
     "Bị giá trị bất thường kéo lệch"
    ]
   },
   {
    "t": "Trung vị \\(M_e\\)",
    "c": "mint",
    "items": [
     "Sắp xếp số liệu theo thứ tự không giảm",
     {
      "t": "\\(n\\) lẻ",
      "sub": [
       "Số đứng giữa"
      ]
     },
     {
      "t": "\\(n\\) chẵn",
      "sub": [
       "Trung bình cộng hai số đứng giữa"
      ]
     },
     "Ít bị ảnh hưởng bởi giá trị bất thường"
    ]
   },
   {
    "t": "Tứ phân vị",
    "c": "accent",
    "items": [
     "\\(Q_2 = M_e\\)",
     "\\(Q_1\\): trung vị nửa bên trái \\(Q_2\\)",
     "\\(Q_3\\): trung vị nửa bên phải \\(Q_2\\)",
     {
      "t": "\\(n\\) lẻ",
      "sub": [
       "Không tính \\(Q_2\\) vào hai nửa"
      ]
     },
     "Chia mẫu thành bốn phần, mỗi phần khoảng 25%"
    ]
   },
   {
    "t": "Mốt \\(M_o\\)",
    "c": "grape",
    "items": [
     "Giá trị có tần số lớn nhất",
     "Một mẫu có thể có nhiều mốt"
    ]
   },
   {
    "t": "Chọn số đại diện",
    "c": "sky",
    "items": [
     "Số liệu đều, không bất thường: \\(\\bar x\\)",
     "Có giá trị bất thường: \\(M_e\\)",
     "Số liệu định tính: \\(M_o\\)"
    ]
   }
  ]
 },
 "10-14": {
  "center": "Các số đặc trưng đo độ phân tán",
  "sub": "Toán 10 · Bài 14",
  "key": "s = \\sqrt{s^2}",
  "branches": [
   {
    "t": "Khoảng biến thiên",
    "c": "brand",
    "items": [
     "$$R = x_{\\max} - x_{\\min}",
     "Dễ tính, nhưng chỉ dùng hai giá trị ở hai đầu"
    ]
   },
   {
    "t": "Khoảng tứ phân vị",
    "c": "mint",
    "items": [
     "$$\\Delta_Q = Q_3 - Q_1",
     "Độ trải rộng của 50% số liệu ở giữa",
     "Không bị giá trị bất thường chi phối"
    ]
   },
   {
    "t": "Phương sai, độ lệch chuẩn",
    "c": "accent",
    "items": [
     "$$s^2 = \\frac{(x_1 - \\bar x)^2 + \\cdots + (x_n - \\bar x)^2}{n}",
     {
      "t": "Công thức nhanh",
      "sub": [
       "$$s^2 = \\frac{x_1^2 + \\cdots + x_n^2}{n} - \\bar x^2"
      ]
     },
     {
      "t": "\\(s = \\sqrt{s^2}\\)",
      "sub": [
       "Cùng đơn vị với số liệu"
      ]
     },
     "\\(s\\) nhỏ: số liệu đồng đều, ổn định"
    ]
   },
   {
    "t": "Giá trị ngoại lệ",
    "c": "grape",
    "items": [
     "\\(x > Q_3 + 1{,}5\\Delta_Q\\)",
     "hoặc \\(x < Q_1 - 1{,}5\\Delta_Q\\)"
    ]
   }
  ]
 },
 "10-15": {
  "center": "Hàm số",
  "sub": "Toán 10 · Bài 15",
  "key": "y = f(x)",
  "branches": [
   {
    "t": "Khái niệm",
    "c": "brand",
    "items": [
     {
      "t": "Mỗi \\(x \\in D\\) cho đúng một giá trị \\(y\\)",
      "sub": [
       "Viết \\(y = f(x)\\), \\(x\\) là biến số"
      ]
     },
     {
      "t": "Tập xác định \\(D\\)",
      "sub": [
       "Các giá trị của \\(x\\) làm \\(f(x)\\) có nghĩa"
      ]
     },
     "Tập giá trị: tập các giá trị \\(y\\) nhận được"
    ]
   },
   {
    "t": "Cách cho hàm số",
    "c": "mint",
    "items": [
     "Bằng công thức",
     "Bằng bảng",
     "Bằng biểu đồ, đồ thị"
    ]
   },
   {
    "t": "Tìm tập xác định",
    "c": "accent",
    "items": [
     {
      "t": "\\(\\frac{A}{B}\\)",
      "sub": [
       "Cần \\(B \\ne 0\\)"
      ]
     },
     {
      "t": "\\(\\sqrt{A}\\)",
      "sub": [
       "Cần \\(A \\ge 0\\)"
      ]
     },
     {
      "t": "\\(\\frac{A}{\\sqrt B}\\)",
      "sub": [
       "Cần \\(B > 0\\)"
      ]
     }
    ]
   },
   {
    "t": "Đồ thị",
    "c": "grape",
    "items": [
     "Tập các điểm \\(M(x;\\,f(x))\\) với \\(x \\in D\\)",
     "\\(M(x_0;\\,y_0)\\) thuộc đồ thị \\(\\Leftrightarrow y_0 = f(x_0)\\)"
    ]
   },
   {
    "t": "Đồng biến, nghịch biến",
    "c": "sky",
    "items": [
     {
      "t": "Đồng biến trên \\((a;\\,b)\\)",
      "sub": [
       "\\(x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)\\)",
       "Đồ thị đi lên từ trái sang phải"
      ]
     },
     {
      "t": "Nghịch biến trên \\((a;\\,b)\\)",
      "sub": [
       "\\(x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)\\)",
       "Đồ thị đi xuống từ trái sang phải"
      ]
     }
    ]
   }
  ]
 },
 "10-16": {
  "center": "Hàm số bậc hai",
  "sub": "Toán 10 · Bài 16",
  "key": "y = ax^2 + bx + c",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(y = ax^2 + bx + c\\), \\(a \\ne 0\\)",
     "Tập xác định \\(\\mathbb R\\)"
    ]
   },
   {
    "t": "Đồ thị là parabol",
    "c": "mint",
    "items": [
     {
      "t": "Đỉnh",
      "sub": [
       "$$I\\left(-\\frac{b}{2a};\\,-\\frac{\\Delta}{4a}\\right)"
      ]
     },
     "Trục đối xứng \\(x = -\\frac{b}{2a}\\)",
     {
      "t": "Bề lõm",
      "sub": [
       "\\(a > 0\\): quay lên",
       "\\(a < 0\\): quay xuống"
      ]
     },
     "Cắt \\(Oy\\) tại \\((0;\\,c)\\)"
    ]
   },
   {
    "t": "Cách vẽ",
    "c": "accent",
    "items": [
     "Xác định đỉnh, vẽ trục đối xứng",
     "Lấy giao với \\(Oy\\) và điểm đối xứng của nó qua trục",
     "Lấy giao với \\(Ox\\) (nếu có) hoặc thêm vài điểm",
     "Nối thành parabol theo bề lõm"
    ]
   },
   {
    "t": "Biến thiên",
    "c": "grape",
    "items": [
     {
      "t": "\\(a > 0\\)",
      "sub": [
       "Nghịch biến trên \\(\\left(-\\infty;\\,-\\frac{b}{2a}\\right)\\)",
       "Đồng biến trên \\(\\left(-\\frac{b}{2a};\\,+\\infty\\right)\\)",
       "Nhỏ nhất \\(-\\frac{\\Delta}{4a}\\) tại đỉnh"
      ]
     },
     {
      "t": "\\(a < 0\\)",
      "sub": [
       "Đồng biến trên \\(\\left(-\\infty;\\,-\\frac{b}{2a}\\right)\\)",
       "Nghịch biến trên \\(\\left(-\\frac{b}{2a};\\,+\\infty\\right)\\)",
       "Lớn nhất \\(-\\frac{\\Delta}{4a}\\) tại đỉnh"
      ]
     }
    ]
   }
  ]
 },
 "10-17": {
  "center": "Dấu của tam thức bậc hai",
  "sub": "Toán 10 · Bài 17",
  "key": "\\Delta = b^2 - 4ac",
  "branches": [
   {
    "t": "Tam thức bậc hai",
    "c": "brand",
    "items": [
     "\\(f(x) = ax^2 + bx + c\\), \\(a \\ne 0\\)",
     "Biệt thức \\(\\Delta = b^2 - 4ac\\)",
     "Có thể dùng \\(\\Delta' = b'^2 - ac\\) với \\(b = 2b'\\)"
    ]
   },
   {
    "t": "Định lí về dấu",
    "c": "mint",
    "items": [
     {
      "t": "\\(\\Delta < 0\\)",
      "sub": [
       "\\(f(x)\\) cùng dấu với \\(a\\) với mọi \\(x\\)"
      ]
     },
     {
      "t": "\\(\\Delta = 0\\)",
      "sub": [
       "\\(f(x)\\) cùng dấu với \\(a\\) với mọi \\(x \\ne -\\frac{b}{2a}\\)",
       "\\(f\\left(-\\frac{b}{2a}\\right) = 0\\)"
      ]
     },
     {
      "t": "\\(\\Delta > 0\\), hai nghiệm \\(x_1 < x_2\\)",
      "sub": [
       "Trái dấu với \\(a\\) khi \\(x_1 < x < x_2\\)",
       "Cùng dấu với \\(a\\) khi \\(x < x_1\\) hoặc \\(x > x_2\\)",
       "Ghi nhớ: trong trái, ngoài cùng"
      ]
     }
    ]
   },
   {
    "t": "Bất phương trình bậc hai",
    "c": "accent",
    "items": [
     "Dạng \\(ax^2 + bx + c > 0\\) (hoặc \\(<, \\ge, \\le\\))",
     {
      "t": "Cách giải",
      "sub": [
       "Tính \\(\\Delta\\), tìm nghiệm của tam thức",
       "Lập bảng xét dấu",
       "Chọn các khoảng có dấu đúng yêu cầu",
       "Dấu \\(\\ge, \\le\\): lấy thêm các nghiệm"
      ]
     }
    ]
   },
   {
    "t": "Điều kiện luôn dương, luôn âm",
    "c": "grape",
    "items": [
     {
      "t": "\\(f(x) > 0\\ \\forall x\\)",
      "sub": [
       "\\(a > 0\\) và \\(\\Delta < 0\\)"
      ]
     },
     {
      "t": "\\(f(x) < 0\\ \\forall x\\)",
      "sub": [
       "\\(a < 0\\) và \\(\\Delta < 0\\)"
      ]
     }
    ]
   }
  ]
 },
 "10-18": {
  "center": "Phương trình quy về phương trình bậc hai",
  "sub": "Toán 10 · Bài 18",
  "key": "\\sqrt{f(x)} = g(x)",
  "branches": [
   {
    "t": "Dạng 1",
    "c": "brand",
    "items": [
     "$$\\sqrt{f(x)} = \\sqrt{g(x)}",
     {
      "t": "Bình phương: \\(f(x) = g(x)\\)",
      "sub": [
       "Giải phương trình nhận được",
       "Giữ nghiệm thỏa \\(g(x) \\ge 0\\) (hoặc \\(f(x) \\ge 0\\))"
      ]
     }
    ]
   },
   {
    "t": "Dạng 2",
    "c": "mint",
    "items": [
     "$$\\sqrt{f(x)} = g(x)",
     {
      "t": "Bình phương: \\(f(x) = [g(x)]^2\\)",
      "sub": [
       "Giải phương trình bậc hai",
       "Giữ nghiệm thỏa \\(g(x) \\ge 0\\)"
      ]
     }
    ]
   },
   {
    "t": "Vì sao phải thử lại",
    "c": "accent",
    "items": [
     "Bình phương hai vế có thể sinh nghiệm ngoại lai",
     "Căn bậc hai luôn không âm nên vế phải phải không âm"
    ]
   }
  ]
 },
 "10-19": {
  "center": "Phương trình đường thẳng",
  "sub": "Toán 10 · Bài 19",
  "key": "ax + by + c = 0",
  "branches": [
   {
    "t": "Hai loại vectơ",
    "c": "brand",
    "items": [
     {
      "t": "Vectơ chỉ phương \\(\\vec u \\ne \\vec 0\\)",
      "sub": [
       "Giá song song hoặc trùng đường thẳng"
      ]
     },
     {
      "t": "Vectơ pháp tuyến \\(\\vec n \\ne \\vec 0\\)",
      "sub": [
       "Giá vuông góc đường thẳng"
      ]
     },
     "\\(\\vec n = (a;\\,b) \\Rightarrow \\vec u = (-b;\\,a)\\)"
    ]
   },
   {
    "t": "Phương trình tham số",
    "c": "mint",
    "items": [
     {
      "t": "Qua \\(M_0(x_0;\\,y_0)\\), chỉ phương \\(\\vec u = (u_1;\\,u_2)\\)",
      "sub": [
       "$$\\begin{cases} x = x_0 + u_1t \\\\ y = y_0 + u_2t \\end{cases}\\ (t \\in \\mathbb R)"
      ]
     }
    ]
   },
   {
    "t": "Phương trình tổng quát",
    "c": "accent",
    "items": [
     {
      "t": "Qua \\(M_0(x_0;\\,y_0)\\), pháp tuyến \\(\\vec n = (a;\\,b)\\)",
      "sub": [
       "$$a(x - x_0) + b(y - y_0) = 0"
      ]
     },
     {
      "t": "\\(ax + by + c = 0\\), \\(a^2 + b^2 \\ne 0\\)",
      "sub": [
       "Có vectơ pháp tuyến \\((a;\\,b)\\)"
      ]
     }
    ]
   },
   {
    "t": "Hệ số góc",
    "c": "grape",
    "items": [
     "$$k = \\frac{u_2}{u_1} = -\\frac{a}{b}",
     "Đường thẳng \\(y = kx + m\\)"
    ]
   },
   {
    "t": "Viết phương trình",
    "c": "sky",
    "items": [
     {
      "t": "Qua hai điểm \\(A, B\\)",
      "sub": [
       "Lấy \\(\\vec u = \\overrightarrow{AB}\\)"
      ]
     },
     {
      "t": "Song song với \\(\\Delta\\)",
      "sub": [
       "Giữ nguyên vectơ pháp tuyến"
      ]
     },
     {
      "t": "Vuông góc với \\(\\Delta\\)",
      "sub": [
       "Pháp tuyến của đường này là chỉ phương của đường kia"
      ]
     }
    ]
   }
  ]
 },
 "10-20": {
  "center": "Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",
  "sub": "Toán 10 · Bài 20",
  "key": "d(M_0, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}",
  "branches": [
   {
    "t": "Vị trí tương đối",
    "c": "brand",
    "items": [
     "Số giao điểm bằng số nghiệm của hệ hai phương trình",
     {
      "t": "Cắt nhau",
      "sub": [
       "\\(a_1b_2 - a_2b_1 \\ne 0\\)"
      ]
     },
     {
      "t": "Pháp tuyến cùng phương",
      "sub": [
       "Hệ vô nghiệm: song song",
       "Hệ vô số nghiệm: trùng nhau"
      ]
     }
    ]
   },
   {
    "t": "Góc giữa hai đường thẳng",
    "c": "mint",
    "items": [
     "$$\\cos\\varphi = \\frac{|a_1a_2 + b_1b_2|}{\\sqrt{a_1^2 + b_1^2}\\sqrt{a_2^2 + b_2^2}}",
     "\\(0^\\circ \\le \\varphi \\le 90^\\circ\\)",
     "Vuông góc \\(\\Leftrightarrow a_1a_2 + b_1b_2 = 0\\)"
    ]
   },
   {
    "t": "Khoảng cách",
    "c": "accent",
    "items": [
     {
      "t": "Từ điểm \\(M_0(x_0;\\,y_0)\\) đến \\(\\Delta: ax + by + c = 0\\)",
      "sub": [
       "$$d = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}"
      ]
     },
     {
      "t": "Giữa hai đường song song",
      "sub": [
       "Lấy một điểm trên đường này, tính khoảng cách đến đường kia"
      ]
     }
    ]
   }
  ]
 },
 "10-21": {
  "center": "Đường tròn trong mặt phẳng tọa độ",
  "sub": "Toán 10 · Bài 21",
  "key": "(x - a)^2 + (y - b)^2 = R^2",
  "branches": [
   {
    "t": "Phương trình chính tắc",
    "c": "brand",
    "items": [
     "$$(x - a)^2 + (y - b)^2 = R^2",
     "Tâm \\(I(a;\\,b)\\), bán kính \\(R\\)"
    ]
   },
   {
    "t": "Dạng khai triển",
    "c": "mint",
    "items": [
     "$$x^2 + y^2 - 2ax - 2by + c = 0",
     "Là đường tròn \\(\\Leftrightarrow a^2 + b^2 - c > 0\\)",
     "Tâm \\(I(a;\\,b)\\), \\(R = \\sqrt{a^2 + b^2 - c}\\)"
    ]
   },
   {
    "t": "Viết phương trình",
    "c": "accent",
    "items": [
     "Tìm tâm và bán kính",
     {
      "t": "Qua ba điểm",
      "sub": [
       "Thay vào dạng khai triển, giải hệ tìm \\(a, b, c\\)"
      ]
     },
     {
      "t": "Tiếp xúc đường thẳng \\(\\Delta\\)",
      "sub": [
       "\\(R = d(I, \\Delta)\\)"
      ]
     }
    ]
   },
   {
    "t": "Tiếp tuyến",
    "c": "grape",
    "items": [
     {
      "t": "Tại \\(M_0(x_0;\\,y_0)\\) thuộc đường tròn",
      "sub": [
       "Pháp tuyến \\(\\overrightarrow{IM_0}\\)",
       "$$(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0"
      ]
     },
     "Đường thẳng tiếp xúc \\(\\Leftrightarrow d(I, \\Delta) = R\\)"
    ]
   }
  ]
 },
 "10-22": {
  "center": "Ba đường conic",
  "sub": "Toán 10 · Bài 22",
  "key": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1",
  "branches": [
   {
    "t": "Elip",
    "c": "brand",
    "items": [
     {
      "t": "Định nghĩa",
      "sub": [
       "\\(MF_1 + MF_2 = 2a\\), \\(F_1F_2 = 2c\\), \\(a > c > 0\\)"
      ]
     },
     "$$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\ a > b > 0",
     "\\(b^2 = a^2 - c^2\\), tiêu điểm \\((\\pm c;\\,0)\\)",
     "Trục lớn \\(2a\\), trục nhỏ \\(2b\\), tiêu cự \\(2c\\)"
    ]
   },
   {
    "t": "Hypebol",
    "c": "mint",
    "items": [
     {
      "t": "Định nghĩa",
      "sub": [
       "\\(|MF_1 - MF_2| = 2a\\), \\(0 < a < c\\)"
      ]
     },
     "$$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1",
     "\\(b^2 = c^2 - a^2\\), tiêu điểm \\((\\pm c;\\,0)\\)",
     "Tiệm cận \\(y = \\pm\\frac{b}{a}x\\)"
    ]
   },
   {
    "t": "Parabol",
    "c": "accent",
    "items": [
     {
      "t": "Định nghĩa",
      "sub": [
       "\\(MF = d(M, \\Delta)\\), \\(F \\notin \\Delta\\)"
      ]
     },
     "$$y^2 = 2px,\\ p > 0",
     "Tiêu điểm \\(F\\left(\\frac{p}{2};\\,0\\right)\\), đường chuẩn \\(x = -\\frac{p}{2}\\)"
    ]
   },
   {
    "t": "Đọc phương trình",
    "c": "grape",
    "items": [
     "Đưa về dạng chính tắc",
     "Đọc \\(a^2, b^2\\) hoặc \\(2p\\)",
     "Tính \\(c\\) đúng công thức của từng đường"
    ]
   }
  ]
 },
 "10-23": {
  "center": "Quy tắc đếm",
  "sub": "Toán 10 · Bài 23",
  "key": "m + n,\\ m \\cdot n",
  "branches": [
   {
    "t": "Quy tắc cộng",
    "c": "brand",
    "items": [
     {
      "t": "Làm một trong hai phương án",
      "sub": [
       "Phương án 1 có \\(m\\) cách, phương án 2 có \\(n\\) cách",
       "Không cách nào trùng nhau"
      ]
     },
     "Số cách: \\(m + n\\)"
    ]
   },
   {
    "t": "Quy tắc nhân",
    "c": "mint",
    "items": [
     {
      "t": "Làm qua hai công đoạn liên tiếp",
      "sub": [
       "Công đoạn 1 có \\(m\\) cách",
       "Mỗi cách đó, công đoạn 2 có \\(n\\) cách"
      ]
     },
     "Số cách: \\(m \\cdot n\\)",
     "Sơ đồ cây: số lá bằng tích số nhánh"
    ]
   },
   {
    "t": "Cách làm",
    "c": "accent",
    "items": [
     "Chia việc thành các bước",
     "Làm bước có điều kiện trước",
     "Nhân số cách của các bước",
     "Nhiều trường hợp rời nhau: đếm từng trường hợp rồi cộng"
    ]
   }
  ]
 },
 "10-24": {
  "center": "Hoán vị, chỉnh hợp và tổ hợp",
  "sub": "Toán 10 · Bài 24",
  "key": "C_n^k = \\frac{n!}{k!\\,(n-k)!}",
  "branches": [
   {
    "t": "Hoán vị",
    "c": "brand",
    "items": [
     "Sắp xếp \\(n\\) phần tử khác nhau theo thứ tự",
     "$$P_n = n! = n(n-1)\\cdots 2\\cdot 1",
     "Quy ước \\(0! = 1\\)"
    ]
   },
   {
    "t": "Chỉnh hợp",
    "c": "mint",
    "items": [
     "Lấy \\(k\\) trong \\(n\\) phần tử rồi sắp thứ tự",
     "$$A_n^k = \\frac{n!}{(n-k)!},\\ 1 \\le k \\le n"
    ]
   },
   {
    "t": "Tổ hợp",
    "c": "accent",
    "items": [
     "Chọn \\(k\\) trong \\(n\\) phần tử, không thứ tự",
     "$$C_n^k = \\frac{n!}{k!\\,(n-k)!} = \\frac{A_n^k}{k!}",
     {
      "t": "Tính chất",
      "sub": [
       "\\(C_n^k = C_n^{n-k}\\)",
       "\\(C_{n-1}^{k-1} + C_{n-1}^{k} = C_n^k\\)"
      ]
     }
    ]
   },
   {
    "t": "Chọn công cụ",
    "c": "grape",
    "items": [
     {
      "t": "Có quan tâm thứ tự",
      "sub": [
       "Chỉnh hợp hoặc hoán vị"
      ]
     },
     {
      "t": "Không quan tâm thứ tự",
      "sub": [
       "Tổ hợp"
      ]
     },
     "Chọn theo từng nhóm: tổ hợp từng nhóm rồi nhân",
     "\"Ít nhất\": chia trường hợp hoặc lấy tổng trừ phần bù"
    ]
   }
  ]
 },
 "10-25": {
  "center": "Nhị thức Newton",
  "sub": "Toán 10 · Bài 25",
  "key": "(a + b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k}b^k",
  "branches": [
   {
    "t": "Công thức",
    "c": "brand",
    "items": [
     "$$(a + b)^n = C_n^0a^n + C_n^1a^{n-1}b + \\cdots + C_n^nb^n",
     "Có \\(n + 1\\) số hạng",
     "Số mũ của \\(a\\) giảm dần, của \\(b\\) tăng dần, tổng bằng \\(n\\)"
    ]
   },
   {
    "t": "Số hạng tổng quát",
    "c": "mint",
    "items": [
     "$$T_{k+1} = C_n^k\\,a^{n-k}\\,b^k",
     {
      "t": "Tìm hệ số của \\(x^m\\)",
      "sub": [
       "Gom lũy thừa của \\(x\\) trong \\(T_{k+1}\\)",
       "Cho số mũ bằng \\(m\\), tìm \\(k\\)",
       "Đưa cả hệ số và dấu vào lũy thừa"
      ]
     }
    ]
   },
   {
    "t": "Trường hợp lớp 10",
    "c": "accent",
    "items": [
     "$$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4",
     "$$(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5"
    ]
   },
   {
    "t": "Tổng các hệ số",
    "c": "grape",
    "items": [
     "Thay \\(x = 1\\) vào khai triển"
    ]
   }
  ]
 },
 "10-26": {
  "center": "Biến cố và định nghĩa cổ điển của xác suất",
  "sub": "Toán 10 · Bài 26",
  "key": "P(A) = \\frac{n(A)}{n(\\Omega)}",
  "branches": [
   {
    "t": "Khái niệm",
    "c": "brand",
    "items": [
     {
      "t": "Phép thử ngẫu nhiên",
      "sub": [
       "Không đoán trước được kết quả"
      ]
     },
     "Không gian mẫu \\(\\Omega\\): tập mọi kết quả có thể",
     {
      "t": "Biến cố \\(A \\subset \\Omega\\)",
      "sub": [
       "Kết quả thuộc \\(A\\) là kết quả thuận lợi"
      ]
     },
     {
      "t": "Biến cố đối \\(\\overline A = \\Omega \\setminus A\\)",
      "sub": [
       "Xảy ra khi và chỉ khi \\(A\\) không xảy ra"
      ]
     }
    ]
   },
   {
    "t": "Định nghĩa cổ điển",
    "c": "mint",
    "items": [
     {
      "t": "$$P(A) = \\frac{n(A)}{n(\\Omega)}",
      "sub": [
       "Điều kiện: các kết quả đồng khả năng"
      ]
     },
     {
      "t": "Tính chất",
      "sub": [
       "\\(0 \\le P(A) \\le 1\\)",
       "\\(P(\\Omega) = 1,\\ P(\\varnothing) = 0\\)",
       "\\(P(\\overline A) = 1 - P(A)\\)"
      ]
     }
    ]
   },
   {
    "t": "Cách tính",
    "c": "accent",
    "items": [
     "Mô tả và đếm \\(n(\\Omega)\\)",
     "Đếm \\(n(A)\\): liệt kê, quy tắc đếm, tổ hợp",
     "Chia",
     "\\(A\\) khó đếm: tính \\(1 - P(\\overline A)\\)"
    ]
   }
  ]
 },
 "10-27": {
  "center": "Thực hành tính xác suất theo định nghĩa cổ điển",
  "sub": "Toán 10 · Bài 27",
  "key": "P(A) = 1 - P(\\overline A)",
  "branches": [
   {
    "t": "Đếm không gian mẫu",
    "c": "brand",
    "items": [
     {
      "t": "Lấy đồng thời \\(k\\) phần tử",
      "sub": [
       "\\(C_n^k\\)"
      ]
     },
     {
      "t": "Lần lượt, không hoàn lại",
      "sub": [
       "\\(A_n^k\\)"
      ]
     },
     {
      "t": "Lần lượt, có hoàn lại",
      "sub": [
       "\\(n^k\\)"
      ]
     },
     {
      "t": "Sắp xếp cả \\(n\\) phần tử",
      "sub": [
       "\\(n!\\)"
      ]
     }
    ]
   },
   {
    "t": "Hai kĩ thuật",
    "c": "mint",
    "items": [
     {
      "t": "Chia trường hợp",
      "sub": [
       "Các trường hợp rời nhau thì cộng"
      ]
     },
     {
      "t": "Biến cố đối",
      "sub": [
       "\"Ít nhất một\": \\(P(A) = 1 - P(\\overline A)\\)"
      ]
     }
    ]
   },
   {
    "t": "Nguyên tắc",
    "c": "accent",
    "items": [
     "Tử và mẫu đếm cùng một cách",
     "Các kết quả phải đồng khả năng"
    ]
   }
  ]
 }
};
