import type { MapData } from './maps';
/** Tạo từ bản soạn, không sửa tay. */
export const MAPS11: Record<string, MapData> = {
 "11-1": {
  "center": "Giá trị lượng giác của góc lượng giác",
  "sub": "Toán 11 · Bài 1",
  "key": "\\sin^2\\alpha + \\cos^2\\alpha = 1",
  "branches": [
   {
    "t": "Góc lượng giác",
    "c": "brand",
    "items": [
     "Chiều dương: ngược chiều kim đồng hồ",
     {
      "t": "Cùng tia đầu, tia cuối",
      "sub": [
       "Số đo \\(\\alpha + k360^\\circ\\) hay \\(\\alpha + k2\\pi\\), \\(k \\in \\mathbb Z\\)"
      ]
     }
    ]
   },
   {
    "t": "Radian",
    "c": "mint",
    "items": [
     "Cung dài bằng bán kính có số đo 1 rad",
     "$$\\pi\\ \\text{rad} = 180^\\circ",
     "\\(1^\\circ = \\frac{\\pi}{180}\\) rad",
     "Độ dài cung: \\(l = R\\alpha\\) (\\(\\alpha\\) tính bằng rad)"
    ]
   },
   {
    "t": "Giá trị lượng giác",
    "c": "accent",
    "items": [
     {
      "t": "Đường tròn lượng giác, điểm cuối \\(M(x;\\,y)\\)",
      "sub": [
       "\\(\\cos\\alpha = x,\\ \\sin\\alpha = y\\)"
      ]
     },
     "\\(\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}\\ (\\cos\\alpha \\ne 0)\\)",
     "\\(\\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}\\ (\\sin\\alpha \\ne 0)\\)",
     {
      "t": "Dấu theo góc phần tư",
      "sub": [
       "\\(\\sin\\) dương ở góc phần tư I, II",
       "\\(\\cos\\) dương ở góc phần tư I, IV"
      ]
     }
    ]
   },
   {
    "t": "Hệ thức cơ bản",
    "c": "grape",
    "items": [
     "$$\\sin^2\\alpha + \\cos^2\\alpha = 1",
     "$$1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha},\\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}",
     "\\(\\tan\\alpha\\cot\\alpha = 1\\)"
    ]
   },
   {
    "t": "Góc có liên quan đặc biệt",
    "c": "sky",
    "items": [
     {
      "t": "Góc đối \\(-\\alpha\\)",
      "sub": [
       "\\(\\cos\\) bằng nhau, các giá trị khác đổi dấu"
      ]
     },
     {
      "t": "Góc bù \\(\\pi - \\alpha\\)",
      "sub": [
       "\\(\\sin\\) bằng nhau, các giá trị khác đổi dấu"
      ]
     },
     {
      "t": "Góc phụ \\(\\frac{\\pi}{2} - \\alpha\\)",
      "sub": [
       "\\(\\sin\\) và \\(\\cos\\) đổi chỗ, \\(\\tan\\) và \\(\\cot\\) đổi chỗ"
      ]
     },
     {
      "t": "Hơn kém \\(\\pi\\)",
      "sub": [
       "\\(\\tan, \\cot\\) bằng nhau, \\(\\sin, \\cos\\) đổi dấu"
      ]
     },
     "Ghi nhớ: cos đối, sin bù, phụ chéo, hơn kém pi tan"
    ]
   }
  ]
 },
 "11-2": {
  "center": "Công thức lượng giác",
  "sub": "Toán 11 · Bài 2",
  "key": "\\sin 2a = 2\\sin a\\cos a",
  "branches": [
   {
    "t": "Công thức cộng",
    "c": "brand",
    "items": [
     "$$\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b",
     "$$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b",
     "$$\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}"
    ]
   },
   {
    "t": "Nhân đôi",
    "c": "mint",
    "items": [
     "$$\\sin 2a = 2\\sin a\\cos a",
     "$$\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a",
     "$$\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}"
    ]
   },
   {
    "t": "Hạ bậc",
    "c": "accent",
    "items": [
     "$$\\cos^2 a = \\frac{1 + \\cos 2a}{2}",
     "$$\\sin^2 a = \\frac{1 - \\cos 2a}{2}"
    ]
   },
   {
    "t": "Tích thành tổng",
    "c": "grape",
    "items": [
     "$$\\cos a\\cos b = \\tfrac12[\\cos(a - b) + \\cos(a + b)]",
     "$$\\sin a\\sin b = \\tfrac12[\\cos(a - b) - \\cos(a + b)]",
     "$$\\sin a\\cos b = \\tfrac12[\\sin(a - b) + \\sin(a + b)]"
    ]
   },
   {
    "t": "Tổng thành tích",
    "c": "sky",
    "items": [
     "$$\\cos u + \\cos v = 2\\cos\\tfrac{u + v}{2}\\cos\\tfrac{u - v}{2}",
     "$$\\cos u - \\cos v = -2\\sin\\tfrac{u + v}{2}\\sin\\tfrac{u - v}{2}",
     "$$\\sin u + \\sin v = 2\\sin\\tfrac{u + v}{2}\\cos\\tfrac{u - v}{2}",
     "$$\\sin u - \\sin v = 2\\cos\\tfrac{u + v}{2}\\sin\\tfrac{u - v}{2}"
    ]
   }
  ]
 },
 "11-3": {
  "center": "Hàm số lượng giác",
  "sub": "Toán 11 · Bài 3",
  "key": "y = \\sin x,\\ y = \\cos x",
  "branches": [
   {
    "t": "Chẵn, lẻ, tuần hoàn",
    "c": "brand",
    "items": [
     {
      "t": "Hàm chẵn: \\(f(-x) = f(x)\\)",
      "sub": [
       "Đồ thị đối xứng qua \\(Oy\\)"
      ]
     },
     {
      "t": "Hàm lẻ: \\(f(-x) = -f(x)\\)",
      "sub": [
       "Đồ thị đối xứng qua \\(O\\)"
      ]
     },
     {
      "t": "Tuần hoàn: \\(f(x + T) = f(x)\\)",
      "sub": [
       "\\(T > 0\\) nhỏ nhất là chu kì"
      ]
     }
    ]
   },
   {
    "t": "\\(y = \\sin x\\), \\(y = \\cos x\\)",
    "c": "mint",
    "items": [
     "Tập xác định \\(\\mathbb R\\), tập giá trị \\([-1;\\,1]\\)",
     "Chu kì \\(2\\pi\\)",
     "\\(\\sin\\) là hàm lẻ, \\(\\cos\\) là hàm chẵn"
    ]
   },
   {
    "t": "\\(y = \\tan x\\), \\(y = \\cot x\\)",
    "c": "accent",
    "items": [
     {
      "t": "Tập xác định",
      "sub": [
       "\\(\\tan\\): \\(x \\ne \\frac{\\pi}{2} + k\\pi\\)",
       "\\(\\cot\\): \\(x \\ne k\\pi\\)"
      ]
     },
     "Tập giá trị \\(\\mathbb R\\), chu kì \\(\\pi\\)",
     "Đều là hàm lẻ"
    ]
   },
   {
    "t": "Chu kì khi nhân góc",
    "c": "grape",
    "items": [
     "\\(\\sin bx,\\ \\cos bx\\): chu kì \\(\\frac{2\\pi}{|b|}\\)",
     "\\(\\tan bx,\\ \\cot bx\\): chu kì \\(\\frac{\\pi}{|b|}\\)",
     "\\(y = af(bx)\\): \\(a\\) kéo dãn theo chiều đứng, \\(b\\) nén theo chiều ngang"
    ]
   },
   {
    "t": "Giá trị lớn nhất, nhỏ nhất",
    "c": "sky",
    "items": [
     "Xuất phát từ \\(-1 \\le \\sin x \\le 1\\), \\(-1 \\le \\cos x \\le 1\\)",
     "Hoặc \\(0 \\le \\sin^2 x \\le 1\\)",
     "Nhân, cộng từng bước để chặn \\(y\\)"
    ]
   }
  ]
 },
 "11-4": {
  "center": "Phương trình lượng giác cơ bản",
  "sub": "Toán 11 · Bài 4",
  "key": "\\sin x = \\sin\\alpha",
  "branches": [
   {
    "t": "\\(\\sin x = m\\)",
    "c": "brand",
    "items": [
     "\\(|m| > 1\\): vô nghiệm",
     {
      "t": "\\(|m| \\le 1\\), \\(\\sin\\alpha = m\\)",
      "sub": [
       "$$x = \\alpha + k2\\pi \\ \\text{hoặc}\\ x = \\pi - \\alpha + k2\\pi"
      ]
     }
    ]
   },
   {
    "t": "\\(\\cos x = m\\)",
    "c": "mint",
    "items": [
     "\\(|m| > 1\\): vô nghiệm",
     {
      "t": "\\(|m| \\le 1\\), \\(\\cos\\alpha = m\\)",
      "sub": [
       "$$x = \\pm\\alpha + k2\\pi"
      ]
     }
    ]
   },
   {
    "t": "\\(\\tan x = m\\), \\(\\cot x = m\\)",
    "c": "accent",
    "items": [
     "Luôn có nghiệm với mọi \\(m\\)",
     "$$\\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi",
     "$$\\cot x = \\cot\\alpha \\Leftrightarrow x = \\alpha + k\\pi"
    ]
   },
   {
    "t": "Trường hợp đặc biệt",
    "c": "grape",
    "items": [
     "\\(\\sin x = 0 \\Leftrightarrow x = k\\pi\\)",
     "\\(\\sin x = \\pm1 \\Leftrightarrow x = \\pm\\frac{\\pi}{2} + k2\\pi\\)",
     "\\(\\cos x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi\\)",
     "\\(\\cos x = 1 \\Leftrightarrow x = k2\\pi\\); \\(\\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi\\)"
    ]
   },
   {
    "t": "Mở rộng",
    "c": "sky",
    "items": [
     {
      "t": "Góc là biểu thức \\(ax + b\\)",
      "sub": [
       "Giải theo góc, rồi chia cả phần \\(k2\\pi\\) cho \\(a\\)"
      ]
     },
     {
      "t": "Đưa về cùng một hàm",
      "sub": [
       "\\(\\sin u = \\cos v \\Leftrightarrow \\sin u = \\sin\\left(\\frac{\\pi}{2} - v\\right)\\)"
      ]
     },
     "Đếm nghiệm trên khoảng: tìm các số nguyên \\(k\\) thỏa điều kiện"
    ]
   }
  ]
 },
 "11-5": {
  "center": "Dãy số",
  "sub": "Toán 11 · Bài 5",
  "key": "(u_n)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     {
      "t": "Hàm số \\(u: \\mathbb N^* \\to \\mathbb R\\) là dãy số vô hạn",
      "sub": [
       "\\(u_n = u(n)\\): số hạng tổng quát",
       "\\(u_1\\): số hạng đầu"
      ]
     },
     "Dãy hữu hạn: chỉ xét \\(n = 1, 2, \\ldots, m\\)"
    ]
   },
   {
    "t": "Cách cho dãy số",
    "c": "mint",
    "items": [
     "Công thức số hạng tổng quát: \\(u_n = 3n + 1\\)",
     "Hệ thức truy hồi: \\(u_1 = 4,\\ u_{n+1} = u_n + 3\\)",
     "Mô tả bằng lời hoặc liệt kê"
    ]
   },
   {
    "t": "Dãy tăng, dãy giảm",
    "c": "accent",
    "items": [
     "Tăng: \\(u_{n+1} > u_n\\ \\forall n\\)",
     "Giảm: \\(u_{n+1} < u_n\\ \\forall n\\)",
     {
      "t": "Cách xét",
      "sub": [
       "Xét dấu \\(u_{n+1} - u_n\\)",
       "Hoặc so \\(\\frac{u_{n+1}}{u_n}\\) với 1 khi \\(u_n > 0\\)"
      ]
     }
    ]
   },
   {
    "t": "Dãy bị chặn",
    "c": "grape",
    "items": [
     "Bị chặn trên: \\(u_n \\le M\\ \\forall n\\)",
     "Bị chặn dưới: \\(u_n \\ge m\\ \\forall n\\)",
     "Bị chặn: vừa chặn trên vừa chặn dưới"
    ]
   }
  ]
 },
 "11-6": {
  "center": "Cấp số cộng",
  "sub": "Toán 11 · Bài 6",
  "key": "u_n = u_1 + (n - 1)d",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "$$u_{n+1} = u_n + d",
     "\\(d\\): công sai, không đổi",
     "Nhận biết: \\(u_{n+1} - u_n\\) là hằng số"
    ]
   },
   {
    "t": "Số hạng tổng quát",
    "c": "mint",
    "items": [
     "$$u_n = u_1 + (n - 1)d"
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     "$$u_k = \\frac{u_{k-1} + u_{k+1}}{2}\\ (k \\ge 2)",
     "Số ở giữa là trung bình cộng hai số kề bên"
    ]
   },
   {
    "t": "Tổng n số hạng đầu",
    "c": "grape",
    "items": [
     "$$S_n = \\frac{n(u_1 + u_n)}{2}",
     "$$S_n = \\frac{n[2u_1 + (n - 1)d]}{2}"
    ]
   },
   {
    "t": "Tìm \\(u_1\\) và \\(d\\)",
    "c": "sky",
    "items": [
     "Viết mỗi điều kiện theo \\(u_1\\) và \\(d\\)",
     "Giải hệ hai ẩn"
    ]
   }
  ]
 },
 "11-7": {
  "center": "Cấp số nhân",
  "sub": "Toán 11 · Bài 7",
  "key": "u_n = u_1q^{n-1}",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "$$u_{n+1} = u_n\\cdot q",
     "\\(q\\): công bội, không đổi",
     "Nhận biết: \\(\\frac{u_{n+1}}{u_n}\\) là hằng số"
    ]
   },
   {
    "t": "Số hạng tổng quát",
    "c": "mint",
    "items": [
     "$$u_n = u_1q^{n-1}"
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     "$$u_k^2 = u_{k-1}\\cdot u_{k+1}\\ (k \\ge 2)",
     "Số hạng dương: số ở giữa là trung bình nhân"
    ]
   },
   {
    "t": "Tổng n số hạng đầu",
    "c": "grape",
    "items": [
     "$$S_n = \\frac{u_1(1 - q^n)}{1 - q}\\ (q \\ne 1)",
     "\\(q = 1\\): \\(S_n = nu_1\\)"
    ]
   },
   {
    "t": "Tìm \\(u_1\\) và \\(q\\)",
    "c": "sky",
    "items": [
     "Viết các điều kiện theo \\(u_1\\) và \\(q\\)",
     "Chia vế theo vế để khử \\(u_1\\)"
    ]
   }
  ]
 },
 "11-8": {
  "center": "Mẫu số liệu ghép nhóm",
  "sub": "Toán 11 · Bài 8",
  "key": "c_i = \\frac{u_i + u_{i+1}}{2}",
  "branches": [
   {
    "t": "Bảng tần số ghép nhóm",
    "c": "brand",
    "items": [
     "Các nhóm \\([u_1;\\,u_2), [u_2;\\,u_3), \\ldots, [u_k;\\,u_{k+1})\\)",
     "Tần số \\(n_i\\): số giá trị thuộc nhóm",
     "Cỡ mẫu \\(n = n_1 + n_2 + \\cdots + n_k\\)",
     "Tần số tích lũy: tổng tần số tới hết nhóm đó"
    ]
   },
   {
    "t": "Đặc trưng của nhóm",
    "c": "mint",
    "items": [
     "Độ dài \\(h = u_{i+1} - u_i\\)",
     "Giá trị đại diện \\(c_i = \\frac{u_i + u_{i+1}}{2}\\)"
    ]
   },
   {
    "t": "Ghép nhóm",
    "c": "accent",
    "items": [
     {
      "t": "Khi nào cần",
      "sub": [
       "Số liệu có rất nhiều giá trị",
       "Chỉ biết số liệu nằm trong khoảng nào"
      ]
     },
     "Thường chia 5 đến 20 nhóm cùng độ dài",
     "Mút phải không thuộc nhóm",
     {
      "t": "Số liệu nguyên \\([40;\\,49], [50;\\,59]\\)",
      "sub": [
       "Đổi thành \\([39{,}5;\\,49{,}5), [49{,}5;\\,59{,}5)\\)"
      ]
     }
    ]
   },
   {
    "t": "Lưu ý",
    "c": "grape",
    "items": [
     "Số đặc trưng tính từ mẫu ghép nhóm chỉ là xấp xỉ"
    ]
   }
  ]
 },
 "11-9": {
  "center": "Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
  "sub": "Toán 11 · Bài 9",
  "key": "M_e = u_m + \\frac{\\frac n2 - C}{n_m}h",
  "branches": [
   {
    "t": "Số trung bình",
    "c": "brand",
    "items": [
     "$$\\bar x = \\frac{n_1c_1 + n_2c_2 + \\cdots + n_kc_k}{n}",
     "\\(c_i\\): giá trị đại diện của nhóm"
    ]
   },
   {
    "t": "Trung vị",
    "c": "mint",
    "items": [
     {
      "t": "Nhóm chứa trung vị \\([u_m;\\,u_{m+1})\\)",
      "sub": [
       "Nhóm đầu tiên có tần số tích lũy \\(\\ge \\frac n2\\)"
      ]
     },
     "$$M_e = u_m + \\frac{\\frac n2 - C}{n_m}\\cdot h",
     "\\(C\\): tổng tần số các nhóm đứng trước"
    ]
   },
   {
    "t": "Tứ phân vị",
    "c": "accent",
    "items": [
     "\\(Q_2 = M_e\\)",
     "\\(Q_1, Q_3\\): tính như trung vị, thay \\(\\frac n2\\) bằng \\(\\frac n4\\) và \\(\\frac{3n}{4}\\)"
    ]
   },
   {
    "t": "Mốt",
    "c": "grape",
    "items": [
     "Nhóm chứa mốt: nhóm có tần số lớn nhất",
     "$$M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\\cdot h",
     "Nhóm kề không có thì tần số tính bằng 0"
    ]
   }
  ]
 },
 "11-10": {
  "center": "Đường thẳng và mặt phẳng trong không gian",
  "sub": "Toán 11 · Bài 10",
  "branches": [
   {
    "t": "Tính chất thừa nhận",
    "c": "brand",
    "items": [
     "Qua hai điểm phân biệt có đúng một đường thẳng",
     "Qua ba điểm không thẳng hàng có đúng một mặt phẳng",
     "Đường thẳng có hai điểm thuộc mặt phẳng thì nằm trong mặt phẳng",
     "Tồn tại bốn điểm không đồng phẳng",
     {
      "t": "Hai mặt phẳng phân biệt có một điểm chung",
      "sub": [
       "Có đúng một đường thẳng chung: giao tuyến"
      ]
     }
    ]
   },
   {
    "t": "Xác định mặt phẳng",
    "c": "mint",
    "items": [
     "Ba điểm không thẳng hàng",
     "Một đường thẳng và một điểm không thuộc nó",
     "Hai đường thẳng cắt nhau"
    ]
   },
   {
    "t": "Hình chóp, tứ diện",
    "c": "accent",
    "items": [
     "Hình chóp \\(S.A_1A_2\\ldots A_n\\): đáy là đa giác, mặt bên là tam giác",
     "Hình chóp tam giác là tứ diện",
     "Chóp đáy \\(n\\)-giác: \\(n + 1\\) đỉnh, \\(2n\\) cạnh, \\(n + 1\\) mặt"
    ]
   },
   {
    "t": "Ba bài toán cơ bản",
    "c": "grape",
    "items": [
     {
      "t": "Giao tuyến hai mặt phẳng",
      "sub": [
       "Tìm hai điểm chung rồi nối lại"
      ]
     },
     {
      "t": "Giao điểm của \\(d\\) và \\((P)\\)",
      "sub": [
       "Chọn mặt phẳng phụ \\((Q) \\supset d\\)",
       "Tìm giao tuyến \\(\\Delta = (Q) \\cap (P)\\)",
       "Giao điểm là \\(d \\cap \\Delta\\)"
      ]
     },
     {
      "t": "Ba điểm thẳng hàng",
      "sub": [
       "Cùng thuộc hai mặt phẳng phân biệt"
      ]
     }
    ]
   }
  ]
 },
 "11-11": {
  "center": "Hai đường thẳng song song",
  "sub": "Toán 11 · Bài 11",
  "key": "a \\parallel b",
  "branches": [
   {
    "t": "Vị trí tương đối",
    "c": "brand",
    "items": [
     {
      "t": "Đồng phẳng",
      "sub": [
       "Cắt nhau, song song hoặc trùng nhau"
      ]
     },
     "Chéo nhau: không cùng nằm trong mặt phẳng nào",
     "Song song: đồng phẳng và không có điểm chung"
    ]
   },
   {
    "t": "Tính chất",
    "c": "mint",
    "items": [
     "Qua điểm ngoài \\(a\\) có đúng một đường thẳng song song với \\(a\\)",
     "Hai đường thẳng phân biệt cùng song song với đường thứ ba thì song song"
    ]
   },
   {
    "t": "Định lí ba giao tuyến",
    "c": "accent",
    "items": [
     {
      "t": "Ba mặt phẳng đôi một cắt nhau theo ba giao tuyến",
      "sub": [
       "Ba giao tuyến đồng quy hoặc đôi một song song"
      ]
     },
     {
      "t": "Hệ quả",
      "sub": [
       "Hai mặt phẳng chứa hai đường song song thì giao tuyến song song với hai đường đó (hoặc trùng một đường)"
      ]
     }
    ]
   },
   {
    "t": "Chứng minh song song",
    "c": "grape",
    "items": [
     "Cùng nằm trong một mặt phẳng, dùng hình học phẳng",
     "Cùng song song với đường thẳng thứ ba",
     "Dùng hệ quả định lí ba giao tuyến"
    ]
   }
  ]
 },
 "11-12": {
  "center": "Đường thẳng và mặt phẳng song song",
  "sub": "Toán 11 · Bài 12",
  "key": "d \\parallel (P)",
  "branches": [
   {
    "t": "Vị trí tương đối",
    "c": "brand",
    "items": [
     "\\(d \\subset (P)\\): vô số điểm chung",
     "\\(d\\) cắt \\((P)\\): đúng một điểm chung",
     "\\(d \\parallel (P)\\): không có điểm chung"
    ]
   },
   {
    "t": "Điều kiện song song",
    "c": "mint",
    "items": [
     {
      "t": "\\(d \\not\\subset (P)\\) và \\(d \\parallel a\\) với \\(a \\subset (P)\\)",
      "sub": [
       "Thì \\(d \\parallel (P)\\)"
      ]
     }
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     {
      "t": "\\(d \\parallel (P)\\), \\((Q) \\supset d\\) cắt \\((P)\\)",
      "sub": [
       "Giao tuyến song song với \\(d\\)"
      ]
     },
     "Hai mặt phẳng cắt nhau cùng song song với \\(d\\) thì giao tuyến song song với \\(d\\)",
     "Hai đường chéo nhau: có duy nhất một mặt phẳng chứa đường này, song song đường kia"
    ]
   },
   {
    "t": "Dựng thiết diện",
    "c": "grape",
    "items": [
     "Giao tuyến trên mỗi mặt đi qua một điểm chung và song song với \\(d\\)",
     "Nối các giao tuyến trên từng mặt của hình"
    ]
   }
  ]
 },
 "11-13": {
  "center": "Hai mặt phẳng song song",
  "sub": "Toán 11 · Bài 13",
  "key": "(P) \\parallel (Q)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "Hai mặt phẳng không có điểm chung"
    ]
   },
   {
    "t": "Điều kiện song song",
    "c": "mint",
    "items": [
     {
      "t": "\\((P)\\) chứa hai đường cắt nhau \\(a, b\\)",
      "sub": [
       "\\(a, b\\) cùng song song với \\((Q)\\)",
       "Thì \\((P) \\parallel (Q)\\)"
      ]
     }
    ]
   },
   {
    "t": "Tính chất",
    "c": "accent",
    "items": [
     "Qua điểm ngoài \\((Q)\\) có duy nhất một mặt phẳng song song với \\((Q)\\)",
     "Mặt phẳng cắt hai mặt song song theo hai giao tuyến song song",
     "Hai mặt phẳng cùng song song với mặt thứ ba thì song song"
    ]
   },
   {
    "t": "Định lí Thalès",
    "c": "grape",
    "items": [
     "Ba mặt phẳng song song chắn trên hai cát tuyến các đoạn tương ứng tỉ lệ",
     "$$\\frac{AB}{A'B'} = \\frac{BC}{B'C'} = \\frac{AC}{A'C'}"
    ]
   },
   {
    "t": "Lăng trụ, hình hộp",
    "c": "sky",
    "items": [
     {
      "t": "Hình lăng trụ",
      "sub": [
       "Hai đáy là hai đa giác bằng nhau nằm trên hai mặt song song",
       "Cạnh bên song song và bằng nhau, mặt bên là hình bình hành"
      ]
     },
     "Hình hộp: lăng trụ có đáy là hình bình hành"
    ]
   }
  ]
 },
 "11-14": {
  "center": "Phép chiếu song song",
  "sub": "Toán 11 · Bài 14",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "Mặt phẳng chiếu \\((P)\\), phương chiếu \\(l\\) cắt \\((P)\\)",
     "Đường qua \\(M\\) song song với \\(l\\) cắt \\((P)\\) tại \\(M'\\): hình chiếu của \\(M\\)"
    ]
   },
   {
    "t": "Giữ nguyên",
    "c": "mint",
    "items": [
     "Ba điểm thẳng hàng và thứ tự của chúng",
     "Đường thẳng thành đường thẳng, đoạn thẳng thành đoạn thẳng",
     "Hai đường song song thành song song hoặc trùng nhau",
     "Tỉ số độ dài trên một đường thẳng hoặc hai đường song song"
    ]
   },
   {
    "t": "Không giữ",
    "c": "accent",
    "items": [
     "Độ dài",
     "Góc"
    ]
   },
   {
    "t": "Hình biểu diễn",
    "c": "grape",
    "items": [
     "Tam giác bất kì biểu diễn tam giác bất kì",
     "Hình bình hành biểu diễn hình vuông, chữ nhật, thoi",
     "Hình thang biểu diễn hình thang cùng tỉ số hai đáy",
     "Elip biểu diễn đường tròn"
    ]
   }
  ]
 },
 "11-15": {
  "center": "Giới hạn của dãy số",
  "sub": "Toán 11 · Bài 15",
  "key": "\\lim q^n = 0\\ (|q| < 1)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(\\lim u_n = 0\\): \\(|u_n|\\) nhỏ hơn số dương bé tùy ý kể từ một số hạng nào đó",
     "\\(\\lim u_n = a \\Leftrightarrow \\lim(u_n - a) = 0\\)",
     "\\(\\lim u_n = +\\infty\\): \\(u_n\\) lớn hơn số dương lớn tùy ý kể từ một số hạng nào đó"
    ]
   },
   {
    "t": "Giới hạn cơ bản",
    "c": "mint",
    "items": [
     "\\(\\lim\\frac{1}{n^k} = 0\\ (k \\in \\mathbb N^*)\\)",
     "\\(\\lim q^n = 0\\ (|q| < 1)\\)",
     "\\(\\lim c = c\\)",
     "\\(\\lim n^k = +\\infty\\), \\(\\lim q^n = +\\infty\\ (q > 1)\\)"
    ]
   },
   {
    "t": "Phép toán",
    "c": "accent",
    "items": [
     "Giới hạn của tổng, hiệu, tích, thương bằng tổng, hiệu, tích, thương các giới hạn",
     "\\(u_n \\ge 0\\): \\(\\lim\\sqrt{u_n} = \\sqrt a\\)",
     "\\(\\lim u_n = a\\), \\(\\lim v_n = \\pm\\infty\\) thì \\(\\lim\\frac{u_n}{v_n} = 0\\)"
    ]
   },
   {
    "t": "Cách tính",
    "c": "grape",
    "items": [
     {
      "t": "Phân thức của \\(n\\)",
      "sub": [
       "Chia tử và mẫu cho lũy thừa cao nhất ở mẫu",
       "Bậc tử bằng bậc mẫu: tỉ số hệ số cao nhất",
       "Bậc tử nhỏ hơn: 0; lớn hơn: vô cực"
      ]
     },
     {
      "t": "Có \\(a^n\\)",
      "sub": [
       "Chia cho lũy thừa có cơ số lớn nhất"
      ]
     },
     {
      "t": "Hiệu hai căn",
      "sub": [
       "Nhân liên hợp"
      ]
     }
    ]
   },
   {
    "t": "Cấp số nhân lùi vô hạn",
    "c": "sky",
    "items": [
     "$$S = \\frac{u_1}{1 - q}\\ (|q| < 1)"
    ]
   }
  ]
 },
 "11-16": {
  "center": "Giới hạn của hàm số",
  "sub": "Toán 11 · Bài 16",
  "key": "\\lim_{x \\to x_0} f(x) = L",
  "branches": [
   {
    "t": "Giới hạn tại một điểm",
    "c": "brand",
    "items": [
     "Mọi dãy \\(x_n \\to x_0\\) (\\(x_n \\ne x_0\\)) đều cho \\(f(x_n) \\to L\\)",
     "Hàm xác định tại \\(x_0\\) (đa thức, phân thức): thay \\(x = x_0\\)"
    ]
   },
   {
    "t": "Giới hạn một bên",
    "c": "mint",
    "items": [
     "\\(x \\to x_0^-\\): chỉ xét \\(x < x_0\\); \\(x \\to x_0^+\\): chỉ xét \\(x > x_0\\)",
     "$$\\lim_{x \\to x_0} f(x) = L \\Leftrightarrow \\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = L"
    ]
   },
   {
    "t": "Giới hạn tại vô cực",
    "c": "accent",
    "items": [
     "\\(\\lim_{x \\to \\pm\\infty} c = c\\)",
     "\\(\\lim_{x \\to \\pm\\infty}\\frac{c}{x^k} = 0\\)"
    ]
   },
   {
    "t": "Giới hạn vô cực",
    "c": "grape",
    "items": [
     "\\(\\lim_{x \\to 0^+}\\frac1x = +\\infty\\), \\(\\lim_{x \\to 0^-}\\frac1x = -\\infty\\)",
     "Tử dần tới \\(L \\ne 0\\), mẫu dần tới 0: thương dần tới vô cực, dấu theo tử và mẫu"
    ]
   },
   {
    "t": "Khử dạng vô định",
    "c": "sky",
    "items": [
     {
      "t": "Dạng \\(\\frac00\\)",
      "sub": [
       "Phân tích thành nhân tử \\((x - x_0)\\) rồi rút gọn",
       "Có căn: nhân liên hợp"
      ]
     },
     {
      "t": "Dạng \\(\\frac{\\infty}{\\infty}\\)",
      "sub": [
       "Chia tử và mẫu cho lũy thừa cao nhất ở mẫu"
      ]
     }
    ]
   }
  ]
 },
 "11-17": {
  "center": "Hàm số liên tục",
  "sub": "Toán 11 · Bài 17",
  "key": "\\lim_{x \\to x_0} f(x) = f(x_0)",
  "branches": [
   {
    "t": "Liên tục tại một điểm",
    "c": "brand",
    "items": [
     "$$\\lim_{x \\to x_0} f(x) = f(x_0)",
     "Ngược lại: gián đoạn tại \\(x_0\\)",
     {
      "t": "Cách xét",
      "sub": [
       "Tính \\(f(x_0)\\)",
       "Tính giới hạn (hai bên nếu hàm cho nhiều công thức)",
       "So sánh"
      ]
     }
    ]
   },
   {
    "t": "Liên tục trên khoảng, đoạn",
    "c": "mint",
    "items": [
     "Trên khoảng: liên tục tại mọi điểm của khoảng",
     "Trên \\([a;\\,b]\\): liên tục trên \\((a;\\,b)\\) và liên tục một bên tại \\(a, b\\)"
    ]
   },
   {
    "t": "Hàm liên tục quen thuộc",
    "c": "accent",
    "items": [
     "Đa thức, phân thức, căn thức, lượng giác: liên tục trên từng khoảng của tập xác định",
     "Tổng, hiệu, tích, thương (mẫu khác 0) của hàm liên tục là hàm liên tục"
    ]
   },
   {
    "t": "Giá trị trung gian",
    "c": "grape",
    "items": [
     {
      "t": "\\(f\\) liên tục trên \\([a;\\,b]\\), \\(f(a)f(b) < 0\\)",
      "sub": [
       "Phương trình \\(f(x) = 0\\) có ít nhất một nghiệm trong \\((a;\\,b)\\)"
      ]
     }
    ]
   }
  ]
 },
 "11-18": {
  "center": "Lũy thừa với số mũ thực",
  "sub": "Toán 11 · Bài 18",
  "key": "a^{\\frac mn} = \\sqrt[n]{a^m}",
  "branches": [
   {
    "t": "Số mũ nguyên",
    "c": "brand",
    "items": [
     "\\(a^n = a\\cdot a\\cdots a\\) (\\(n\\) thừa số)",
     {
      "t": "\\(a \\ne 0\\)",
      "sub": [
       "\\(a^0 = 1\\)",
       "\\(a^{-n} = \\frac{1}{a^n}\\)"
      ]
     },
     "\\(0^0\\), \\(0^{-n}\\) không có nghĩa"
    ]
   },
   {
    "t": "Căn bậc n",
    "c": "mint",
    "items": [
     "\\(a\\) là căn bậc \\(n\\) của \\(b\\) nếu \\(a^n = b\\)",
     {
      "t": "\\(n\\) lẻ",
      "sub": [
       "Mỗi số \\(b\\) có đúng một căn \\(\\sqrt[n]{b}\\)"
      ]
     },
     {
      "t": "\\(n\\) chẵn",
      "sub": [
       "\\(b < 0\\): không có căn",
       "\\(b = 0\\): căn là 0",
       "\\(b > 0\\): hai căn đối nhau, căn dương là \\(\\sqrt[n]{b}\\)"
      ]
     }
    ]
   },
   {
    "t": "Số mũ hữu tỉ, thực",
    "c": "accent",
    "items": [
     "$$a^{\\frac mn} = \\sqrt[n]{a^m}\\ (a > 0)",
     "\\(\\alpha\\) vô tỉ: \\(a^\\alpha = \\lim a^{r_n}\\) với \\(r_n \\to \\alpha\\) hữu tỉ"
    ]
   },
   {
    "t": "Tính chất (\\(a, b > 0\\))",
    "c": "grape",
    "items": [
     "$$a^\\alpha a^\\beta = a^{\\alpha + \\beta},\\quad \\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}",
     "$$(a^\\alpha)^\\beta = a^{\\alpha\\beta}",
     "$$(ab)^\\alpha = a^\\alpha b^\\alpha,\\quad \\left(\\frac ab\\right)^\\alpha = \\frac{a^\\alpha}{b^\\alpha}"
    ]
   },
   {
    "t": "So sánh",
    "c": "sky",
    "items": [
     "\\(a > 1\\): \\(a^\\alpha > a^\\beta \\Leftrightarrow \\alpha > \\beta\\)",
     "\\(0 < a < 1\\): \\(a^\\alpha > a^\\beta \\Leftrightarrow \\alpha < \\beta\\)"
    ]
   }
  ]
 },
 "11-19": {
  "center": "Lôgarit",
  "sub": "Toán 11 · Bài 19",
  "key": "\\log_a b = \\alpha \\Leftrightarrow a^\\alpha = b",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "$$\\alpha = \\log_a b \\Leftrightarrow a^\\alpha = b",
     "Điều kiện: \\(0 < a \\ne 1\\), \\(b > 0\\)",
     "\\(\\log b = \\log_{10} b\\), \\(\\ln b = \\log_e b\\)"
    ]
   },
   {
    "t": "Tính chất",
    "c": "mint",
    "items": [
     "\\(\\log_a 1 = 0\\), \\(\\log_a a = 1\\)",
     "\\(\\log_a a^\\alpha = \\alpha\\), \\(a^{\\log_a b} = b\\)"
    ]
   },
   {
    "t": "Quy tắc tính (\\(b, c > 0\\))",
    "c": "accent",
    "items": [
     "$$\\log_a(bc) = \\log_a b + \\log_a c",
     "$$\\log_a\\frac bc = \\log_a b - \\log_a c",
     "$$\\log_a b^\\alpha = \\alpha\\log_a b"
    ]
   },
   {
    "t": "Đổi cơ số",
    "c": "grape",
    "items": [
     "$$\\log_a b = \\frac{\\log_c b}{\\log_c a}",
     "$$\\log_a b = \\frac{1}{\\log_b a}",
     "$$\\log_{a^\\alpha} b = \\frac1\\alpha\\log_a b"
    ]
   }
  ]
 },
 "11-20": {
  "center": "Hàm số mũ và hàm số lôgarit",
  "sub": "Toán 11 · Bài 20",
  "key": "y = a^x,\\ y = \\log_a x",
  "branches": [
   {
    "t": "Hàm số mũ \\(y = a^x\\)",
    "c": "brand",
    "items": [
     "\\(0 < a \\ne 1\\)",
     "Tập xác định \\(\\mathbb R\\), tập giá trị \\((0;\\,+\\infty)\\)",
     "Đồ thị đi qua \\((0;\\,1)\\), nằm phía trên \\(Ox\\)"
    ]
   },
   {
    "t": "Hàm số lôgarit \\(y = \\log_a x\\)",
    "c": "mint",
    "items": [
     "\\(0 < a \\ne 1\\)",
     "Tập xác định \\((0;\\,+\\infty)\\), tập giá trị \\(\\mathbb R\\)",
     "Đồ thị đi qua \\((1;\\,0)\\), nằm bên phải \\(Oy\\)"
    ]
   },
   {
    "t": "Tính đơn điệu",
    "c": "accent",
    "items": [
     {
      "t": "\\(a > 1\\)",
      "sub": [
       "Cả hai hàm đồng biến"
      ]
     },
     {
      "t": "\\(0 < a < 1\\)",
      "sub": [
       "Cả hai hàm nghịch biến"
      ]
     }
    ]
   },
   {
    "t": "Liên hệ",
    "c": "grape",
    "items": [
     "Đồ thị \\(y = a^x\\) và \\(y = \\log_a x\\) đối xứng qua đường \\(y = x\\)"
    ]
   }
  ]
 },
 "11-21": {
  "center": "Phương trình, bất phương trình mũ và lôgarit",
  "sub": "Toán 11 · Bài 21",
  "key": "a^x = b \\Leftrightarrow x = \\log_a b",
  "branches": [
   {
    "t": "Phương trình mũ",
    "c": "brand",
    "items": [
     {
      "t": "\\(a^x = b\\)",
      "sub": [
       "\\(b > 0\\): \\(x = \\log_a b\\)",
       "\\(b \\le 0\\): vô nghiệm"
      ]
     },
     "$$a^{f(x)} = a^{g(x)} \\Leftrightarrow f(x) = g(x)",
     {
      "t": "Cách giải khác",
      "sub": [
       "Đưa về cùng cơ số",
       "Đặt ẩn phụ \\(t = a^x > 0\\)",
       "Lấy lôgarit hai vế"
      ]
     }
    ]
   },
   {
    "t": "Phương trình lôgarit",
    "c": "mint",
    "items": [
     "\\(\\log_a x = b \\Leftrightarrow x = a^b\\)",
     {
      "t": "\\(\\log_a f(x) = \\log_a g(x)\\)",
      "sub": [
       "\\(f(x) = g(x)\\) và \\(f(x) > 0\\) (hoặc \\(g(x) > 0\\))"
      ]
     },
     "Luôn đặt điều kiện biểu thức trong lôgarit dương"
    ]
   },
   {
    "t": "Bất phương trình",
    "c": "accent",
    "items": [
     {
      "t": "\\(a > 1\\): giữ chiều",
      "sub": [
       "\\(a^{f(x)} > a^{g(x)} \\Leftrightarrow f(x) > g(x)\\)",
       "\\(\\log_a f(x) > \\log_a g(x) \\Leftrightarrow f(x) > g(x) > 0\\)"
      ]
     },
     {
      "t": "\\(0 < a < 1\\): đổi chiều",
      "sub": [
       "\\(a^{f(x)} > a^{g(x)} \\Leftrightarrow f(x) < g(x)\\)",
       "\\(\\log_a f(x) > \\log_a g(x) \\Leftrightarrow 0 < f(x) < g(x)\\)"
      ]
     }
    ]
   }
  ]
 },
 "11-22": {
  "center": "Hai đường thẳng vuông góc",
  "sub": "Toán 11 · Bài 22",
  "key": "a \\perp b",
  "branches": [
   {
    "t": "Góc giữa hai đường thẳng",
    "c": "brand",
    "items": [
     "Góc giữa hai đường cùng qua một điểm, lần lượt song song với \\(a\\) và \\(b\\)",
     "Không phụ thuộc điểm được chọn",
     "\\(0^\\circ \\le (a, b) \\le 90^\\circ\\)"
    ]
   },
   {
    "t": "Hai đường thẳng vuông góc",
    "c": "mint",
    "items": [
     "\\(a \\perp b \\Leftrightarrow (a, b) = 90^\\circ\\)",
     "Có thể cắt nhau hoặc chéo nhau",
     "\\(a \\perp b\\), \\(c \\parallel b\\) thì \\(a \\perp c\\)"
    ]
   },
   {
    "t": "Cách tính góc",
    "c": "accent",
    "items": [
     "Dời song song để hai đường cắt nhau",
     "Đưa về một tam giác, dùng định lí côsin"
    ]
   }
  ]
 },
 "11-23": {
  "center": "Đường thẳng vuông góc với mặt phẳng",
  "sub": "Toán 11 · Bài 23",
  "key": "d \\perp (P)",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(d \\perp (P)\\): \\(d\\) vuông góc với mọi đường thẳng trong \\((P)\\)"
    ]
   },
   {
    "t": "Điều kiện",
    "c": "mint",
    "items": [
     "\\(d\\) vuông góc với hai đường thẳng cắt nhau nằm trong \\((P)\\)"
    ]
   },
   {
    "t": "Song song và vuông góc",
    "c": "accent",
    "items": [
     "Hai đường thẳng phân biệt cùng vuông góc một mặt phẳng thì song song",
     "Hai mặt phẳng phân biệt cùng vuông góc một đường thẳng thì song song",
     "Mặt phẳng trung trực của \\(AB\\): tập điểm cách đều \\(A\\) và \\(B\\)"
    ]
   },
   {
    "t": "Định lí ba đường vuông góc",
    "c": "grape",
    "items": [
     {
      "t": "\\(SH \\perp (P)\\) tại \\(H\\), \\(M \\in (P)\\), \\(a \\subset (P)\\)",
      "sub": [
       "$$a \\perp SM \\Leftrightarrow a \\perp HM"
      ]
     }
    ]
   }
  ]
 },
 "11-24": {
  "center": "Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
  "sub": "Toán 11 · Bài 24",
  "key": "(d, (P))",
  "branches": [
   {
    "t": "Phép chiếu vuông góc",
    "c": "brand",
    "items": [
     "Chiếu song song theo phương vuông góc với \\((P)\\)",
     "Hình chiếu của \\(M\\): chân đường vuông góc hạ từ \\(M\\) xuống \\((P)\\)"
    ]
   },
   {
    "t": "Góc giữa đường thẳng và mặt phẳng",
    "c": "mint",
    "items": [
     "\\(d \\perp (P)\\): góc bằng \\(90^\\circ\\)",
     "\\(d \\parallel (P)\\) hoặc \\(d \\subset (P)\\): góc bằng \\(0^\\circ\\)",
     "Còn lại: góc giữa \\(d\\) và hình chiếu \\(d'\\) của nó trên \\((P)\\)",
     "\\(0^\\circ \\le (d, (P)) \\le 90^\\circ\\)"
    ]
   },
   {
    "t": "Cách xác định",
    "c": "accent",
    "items": [
     "Tìm giao điểm \\(O\\) của \\(d\\) và \\((P)\\)",
     "Từ một điểm \\(A \\in d\\) hạ \\(AH \\perp (P)\\)",
     "Góc cần tìm là \\(\\widehat{AOH}\\), tính trong tam giác vuông",
     "Đoạn dài \\(L\\) có hình chiếu dài \\(L\\cos\\varphi\\)"
    ]
   }
  ]
 },
 "11-25": {
  "center": "Hai mặt phẳng vuông góc",
  "sub": "Toán 11 · Bài 25",
  "key": "(P) \\perp (Q)",
  "branches": [
   {
    "t": "Góc giữa hai mặt phẳng",
    "c": "brand",
    "items": [
     "Góc giữa hai đường thẳng lần lượt vuông góc với hai mặt",
     {
      "t": "Hai mặt cắt nhau theo giao tuyến \\(c\\)",
      "sub": [
       "Tại \\(I \\in c\\), kẻ \\(a \\subset (P)\\), \\(b \\subset (Q)\\) cùng vuông góc \\(c\\)",
       "Góc giữa \\(a\\) và \\(b\\) là góc cần tìm"
      ]
     },
     "\\(0^\\circ \\le ((P), (Q)) \\le 90^\\circ\\)"
    ]
   },
   {
    "t": "Hai mặt phẳng vuông góc",
    "c": "mint",
    "items": [
     "Góc giữa chúng bằng \\(90^\\circ\\)",
     "Điều kiện: một mặt chứa một đường thẳng vuông góc với mặt kia",
     "\\((P) \\perp (Q)\\): đường trong \\((P)\\) vuông góc giao tuyến thì vuông góc \\((Q)\\)",
     "Hai mặt cắt nhau cùng vuông góc mặt thứ ba thì giao tuyến vuông góc mặt thứ ba"
    ]
   },
   {
    "t": "Góc nhị diện",
    "c": "accent",
    "items": [
     "Hai nửa mặt phẳng chung bờ \\(d\\)",
     "Góc phẳng: hai tia vuông góc \\(d\\) tại cùng một điểm, mỗi tia trên một nửa mặt",
     "Số đo từ \\(0^\\circ\\) đến \\(180^\\circ\\)"
    ]
   },
   {
    "t": "Hình đặc biệt",
    "c": "grape",
    "items": [
     "Lăng trụ đứng: cạnh bên vuông góc đáy, mặt bên vuông góc đáy",
     "Chóp đều: chân đường cao là tâm đáy",
     "Hình hộp chữ nhật, hình lập phương"
    ]
   }
  ]
 },
 "11-26": {
  "center": "Khoảng cách",
  "sub": "Toán 11 · Bài 26",
  "key": "d(M, (P)) = MH",
  "branches": [
   {
    "t": "Từ điểm",
    "c": "brand",
    "items": [
     "Tới đường thẳng: \\(MH\\), \\(H\\) là hình chiếu của \\(M\\) trên \\(\\Delta\\)",
     "Tới mặt phẳng: \\(MH\\), \\(H\\) là hình chiếu vuông góc của \\(M\\) trên \\((P)\\)"
    ]
   },
   {
    "t": "Giữa các đối tượng song song",
    "c": "mint",
    "items": [
     "Đường thẳng song song mặt phẳng: từ một điểm bất kì của đường tới mặt",
     "Hai mặt phẳng song song: từ một điểm bất kì của mặt này tới mặt kia"
    ]
   },
   {
    "t": "Hai đường thẳng chéo nhau",
    "c": "accent",
    "items": [
     "Có duy nhất đường vuông góc chung cắt cả hai",
     "Khoảng cách là độ dài đoạn vuông góc chung",
     "Bằng khoảng cách từ một đường tới mặt chứa đường kia và song song với nó"
    ]
   },
   {
    "t": "Công cụ tính",
    "c": "grape",
    "items": [
     "Tam giác vuông: \\(\\frac{1}{h^2} = \\frac{1}{b^2} + \\frac{1}{c^2}\\)",
     {
      "t": "Đổi điểm: \\(AB\\) cắt \\((P)\\) tại \\(I\\)",
      "sub": [
       "$$\\frac{d(A, (P))}{d(B, (P))} = \\frac{IA}{IB}"
      ]
     }
    ]
   }
  ]
 },
 "11-27": {
  "center": "Thể tích",
  "sub": "Toán 11 · Bài 27",
  "key": "V = \\tfrac13 Sh",
  "branches": [
   {
    "t": "Khối chóp",
    "c": "brand",
    "items": [
     "$$V = \\frac13 Sh",
     "\\(S\\): diện tích đáy, \\(h\\): khoảng cách từ đỉnh tới đáy"
    ]
   },
   {
    "t": "Khối lăng trụ, khối hộp",
    "c": "mint",
    "items": [
     "$$V = Sh",
     "Hộp chữ nhật: \\(V = abc\\)",
     "Lập phương: \\(V = a^3\\)"
    ]
   },
   {
    "t": "Khối chóp cụt đều",
    "c": "accent",
    "items": [
     "$$V = \\frac13 h\\left(S + \\sqrt{SS'} + S'\\right)",
     "\\(S, S'\\): diện tích hai đáy"
    ]
   },
   {
    "t": "Tỉ số thể tích",
    "c": "grape",
    "items": [
     {
      "t": "\\(M, N, P\\) trên \\(SA, SB, SC\\)",
      "sub": [
       "$$\\frac{V_{S.MNP}}{V_{S.ABC}} = \\frac{SM}{SA}\\cdot\\frac{SN}{SB}\\cdot\\frac{SP}{SC}"
      ]
     },
     "Phóng to \\(k\\) lần: thể tích nhân \\(k^3\\)"
    ]
   }
  ]
 },
 "11-28": {
  "center": "Biến cố hợp, biến cố giao, biến cố độc lập",
  "sub": "Toán 11 · Bài 28",
  "key": "A \\cup B,\\ AB",
  "branches": [
   {
    "t": "Hợp và giao",
    "c": "brand",
    "items": [
     "\\(A \\cup B\\): \\(A\\) hoặc \\(B\\) xảy ra (ít nhất một)",
     "\\(A \\cap B = AB\\): cả \\(A\\) và \\(B\\) cùng xảy ra",
     "Trên không gian mẫu: hợp và giao hai tập con"
    ]
   },
   {
    "t": "Xung khắc",
    "c": "mint",
    "items": [
     "Không thể cùng xảy ra: \\(AB = \\varnothing\\)",
     "\\(A\\) và \\(\\overline A\\) luôn xung khắc"
    ]
   },
   {
    "t": "Độc lập",
    "c": "accent",
    "items": [
     "Việc xảy ra của biến cố này không ảnh hưởng xác suất biến cố kia",
     "Khi đó \\(\\overline A, B\\); \\(A, \\overline B\\); \\(\\overline A, \\overline B\\) cũng độc lập"
    ]
   },
   {
    "t": "Diễn đạt biến cố",
    "c": "grape",
    "items": [
     "Đúng một trong hai: \\(A\\overline B \\cup \\overline AB\\)",
     "Không biến cố nào: \\(\\overline A\\,\\overline B\\)"
    ]
   }
  ]
 },
 "11-29": {
  "center": "Công thức cộng xác suất",
  "sub": "Toán 11 · Bài 29",
  "key": "P(A \\cup B) = P(A) + P(B) - P(AB)",
  "branches": [
   {
    "t": "Hai biến cố xung khắc",
    "c": "brand",
    "items": [
     "$$P(A \\cup B) = P(A) + P(B)",
     "Đặc biệt: \\(P(\\overline A) = 1 - P(A)\\)"
    ]
   },
   {
    "t": "Hai biến cố bất kì",
    "c": "mint",
    "items": [
     "$$P(A \\cup B) = P(A) + P(B) - P(AB)",
     "Trừ \\(P(AB)\\) vì phần chung được tính hai lần"
    ]
   },
   {
    "t": "Cách dùng",
    "c": "accent",
    "items": [
     "Tách biến cố thành các biến cố xung khắc rồi cộng",
     "\"Ít nhất một\": dùng biến cố đối"
    ]
   }
  ]
 },
 "11-30": {
  "center": "Công thức nhân xác suất cho hai biến cố độc lập",
  "sub": "Toán 11 · Bài 30",
  "key": "P(AB) = P(A)P(B)",
  "branches": [
   {
    "t": "Hai biến cố độc lập",
    "c": "brand",
    "items": [
     "$$P(AB) = P(A)\\cdot P(B)",
     "Ngược lại: \\(P(AB) = P(A)P(B)\\) thì \\(A, B\\) độc lập"
    ]
   },
   {
    "t": "Nhiều biến cố độc lập",
    "c": "mint",
    "items": [
     "$$P(A_1A_2\\ldots A_n) = P(A_1)P(A_2)\\ldots P(A_n)",
     "Ít nhất một xảy ra: \\(1 - P(\\overline{A_1})P(\\overline{A_2})\\ldots P(\\overline{A_n})\\)"
    ]
   },
   {
    "t": "Sơ đồ cây",
    "c": "accent",
    "items": [
     "Nhân xác suất dọc theo một nhánh",
     "Cộng xác suất các nhánh cùng dẫn tới biến cố"
    ]
   }
  ]
 },
 "11-31": {
  "center": "Định nghĩa và ý nghĩa của đạo hàm",
  "sub": "Toán 11 · Bài 31",
  "key": "f'(x_0) = \\lim_{x \\to x_0}\\frac{f(x) - f(x_0)}{x - x_0}",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "$$f'(x_0) = \\lim_{x \\to x_0}\\frac{f(x) - f(x_0)}{x - x_0}",
     "Giới hạn phải tồn tại và hữu hạn",
     "Viết theo số gia: \\(f'(x_0) = \\lim_{\\Delta x \\to 0}\\frac{\\Delta y}{\\Delta x}\\)"
    ]
   },
   {
    "t": "Ý nghĩa hình học",
    "c": "mint",
    "items": [
     "\\(f'(x_0)\\): hệ số góc tiếp tuyến tại \\(M(x_0;\\,f(x_0))\\)",
     {
      "t": "Phương trình tiếp tuyến",
      "sub": [
       "$$y = f'(x_0)(x - x_0) + f(x_0)"
      ]
     }
    ]
   },
   {
    "t": "Ý nghĩa vật lí",
    "c": "accent",
    "items": [
     "\\(s = s(t)\\): \\(s'(t_0)\\) là vận tốc tức thời tại \\(t_0\\)"
    ]
   },
   {
    "t": "Đạo hàm cơ bản",
    "c": "grape",
    "items": [
     "\\((c)' = 0\\), \\((x)' = 1\\)",
     "\\((x^n)' = nx^{n-1}\\)",
     "\\((\\sqrt x)' = \\frac{1}{2\\sqrt x}\\), \\(\\left(\\frac1x\\right)' = -\\frac{1}{x^2}\\)"
    ]
   }
  ]
 },
 "11-32": {
  "center": "Các quy tắc tính đạo hàm",
  "sub": "Toán 11 · Bài 32",
  "key": "(f(u))' = f'(u)\\cdot u'",
  "branches": [
   {
    "t": "Tổng, hiệu, tích, thương",
    "c": "brand",
    "items": [
     "$$(u \\pm v)' = u' \\pm v'",
     "$$(uv)' = u'v + uv'",
     "$$\\left(\\frac uv\\right)' = \\frac{u'v - uv'}{v^2}",
     "\\((ku)' = ku'\\)"
    ]
   },
   {
    "t": "Hàm hợp",
    "c": "mint",
    "items": [
     "$$y'_x = y'_u\\cdot u'_x",
     "\\((u^n)' = nu^{n-1}u'\\)",
     "\\((\\sqrt u)' = \\frac{u'}{2\\sqrt u}\\)"
    ]
   },
   {
    "t": "Hàm lượng giác",
    "c": "accent",
    "items": [
     "\\((\\sin x)' = \\cos x\\), \\((\\cos x)' = -\\sin x\\)",
     "\\((\\tan x)' = \\frac{1}{\\cos^2 x}\\), \\((\\cot x)' = -\\frac{1}{\\sin^2 x}\\)"
    ]
   },
   {
    "t": "Hàm mũ, lôgarit",
    "c": "grape",
    "items": [
     "\\((e^x)' = e^x\\), \\((a^x)' = a^x\\ln a\\)",
     "\\((\\ln x)' = \\frac1x\\), \\((\\log_a x)' = \\frac{1}{x\\ln a}\\)"
    ]
   }
  ]
 },
 "11-33": {
  "center": "Đạo hàm cấp hai",
  "sub": "Toán 11 · Bài 33",
  "key": "f''(x) = (f'(x))'",
  "branches": [
   {
    "t": "Định nghĩa",
    "c": "brand",
    "items": [
     "\\(f''(x) = (f'(x))'\\), kí hiệu \\(y''\\)",
     "Lấy đạo hàm hai lần liên tiếp"
    ]
   },
   {
    "t": "Ý nghĩa cơ học",
    "c": "mint",
    "items": [
     "\\(s = s(t)\\): \\(v(t) = s'(t)\\) là vận tốc",
     "\\(a(t) = v'(t) = s''(t)\\) là gia tốc tức thời"
    ]
   },
   {
    "t": "Kết quả hay gặp",
    "c": "accent",
    "items": [
     "\\((\\sin x)'' = -\\sin x\\), \\((\\cos x)'' = -\\cos x\\)",
     "\\((e^x)'' = e^x\\)",
     "\\((x^n)'' = n(n - 1)x^{n-2}\\)"
    ]
   }
  ]
 }
};
