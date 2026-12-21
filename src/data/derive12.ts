import type { DeriveSet } from './derive';
/** Tạo từ bản soạn, không sửa tay. */
export const DERIVE12: Record<string, DeriveSet> = {
 "12-1": {
  "hint": "Đi trên một con đường đèo: lúc lên dốc, lúc xuống dốc. Độ dốc tại mỗi chỗ cho em biết điều gì về việc đang lên hay xuống?",
  "intro": "Đạo hàm là độ dốc tức thời. Đạo hàm dương thì đồ thị đang đi lên, âm thì đang đi xuống. Cực trị là chỗ đồ thị đổi từ lên sang xuống hoặc ngược lại.",
  "cards": [
   {
    "name": "Đạo hàm và tính đơn điệu",
    "tex": "f'(x) > 0\\ \\forall x\\in K \\Rightarrow f\\ \\text{đồng biến trên}\\ K",
    "kind": "thm",
    "essence": "Trên mỗi đoạn nhỏ, độ dốc trung bình bằng độ dốc tại một điểm nào đó trong đoạn (định lí Lagrange), mà độ dốc đó dương.",
    "steps": [
     {
      "x": "Lấy \\(x_1 < x_2\\) trong \\(K\\). Theo định lí Lagrange (thừa nhận), có \\(c\\) giữa \\(x_1, x_2\\) với:"
     },
     {
      "t": "f(x_2) - f(x_1) = f'(c)(x_2 - x_1)",
      "x": ""
     },
     {
      "x": "\\(f'(c) > 0\\), \\(x_2 - x_1 > 0\\) nên \\(f(x_2) > f(x_1)\\): đồng biến."
     },
     {
      "x": "Đạo hàm bằng 0 tại hữu hạn điểm thì vẫn đúng, vì chỉ có những điểm cô lập dừng lại."
     }
    ]
   },
   {
    "name": "Điều kiện cần của cực trị",
    "tex": "f\\ \\text{đạt cực trị tại}\\ x_0 \\Rightarrow f'(x_0) = 0",
    "kind": "thm",
    "essence": "Tại đỉnh hay đáy, tiếp tuyến nằm ngang.",
    "steps": [
     {
      "x": "Giả sử \\(x_0\\) là điểm cực đại: \\(f(x_0 + h) - f(x_0) \\le 0\\) với \\(h\\) nhỏ."
     },
     {
      "x": "\\(h > 0\\): tỉ số \\(\\frac{f(x_0 + h) - f(x_0)}{h} \\le 0\\), giới hạn \\(f'(x_0) \\le 0\\)."
     },
     {
      "x": "\\(h < 0\\): tỉ số \\(\\ge 0\\), giới hạn \\(f'(x_0) \\ge 0\\). Vậy \\(f'(x_0) = 0\\)."
     },
     {
      "x": "Ngược lại không đúng: \\(y = x^3\\) có \\(y'(0) = 0\\) mà không có cực trị."
     }
    ]
   },
   {
    "name": "Dấu hiệu đổi dấu",
    "tex": "f':\\ +\\ \\to\\ -\\ \\Rightarrow\\ \\text{cực đại}",
    "kind": "derived",
    "essence": "Bên trái \\(x_0\\) hàm tăng, bên phải hàm giảm, nên \\(f(x_0)\\) lớn hơn mọi giá trị gần đó."
   }
  ]
 },
 "12-2": {
  "hint": "Hàm số có thể có nhiều đỉnh đồi. Đỉnh cao nhất của cả đoạn đường có nhất thiết là một đỉnh đồi không? Hãy nghĩ tới hai đầu đoạn đường.",
  "intro": "Giá trị lớn nhất trên một đoạn chỉ có thể đạt tại điểm cực trị bên trong hoặc tại hai đầu mút. Vì vậy chỉ cần so sánh vài giá trị.",
  "cards": [
   {
    "name": "Định nghĩa",
    "tex": "M = \\max_D f \\iff f(x)\\le M\\ \\forall x,\\ \\exists x_0: f(x_0) = M",
    "kind": "def",
    "essence": "Phải có hai điều: không giá trị nào vượt \\(M\\), và \\(M\\) thật sự đạt được. Thiếu điều sau thì \\(M\\) chỉ là một chặn trên."
   },
   {
    "name": "Tồn tại trên đoạn",
    "tex": "f\\ \\text{liên tục trên}\\ [a;\\,b] \\Rightarrow \\exists \\max, \\min",
    "kind": "ax",
    "essence": "Định lí Weierstrass, được thừa nhận: đồ thị liền nét trên đoạn kín không thể tăng lên mãi hay tiến tới một giá trị mà không chạm."
   },
   {
    "name": "Chỉ cần so sánh vài điểm",
    "tex": "\\max_{[a;\\,b]}f = \\max\\{f(a), f(b), f(x_i)\\}",
    "kind": "derived",
    "essence": "Nếu giá trị lớn nhất đạt tại điểm trong \\(x_0\\) thì \\(x_0\\) cũng là cực đại, nên \\(f'(x_0) = 0\\) hoặc không xác định.",
    "steps": [
     {
      "x": "Điểm lớn nhất nằm ở đầu mút, hoặc ở bên trong."
     },
     {
      "x": "Ở bên trong, nó lớn hơn các điểm lân cận nên là cực đại: \\(f'(x_0) = 0\\) hoặc \\(f'\\) không xác định."
     },
     {
      "x": "Vậy danh sách ứng viên chỉ gồm hai đầu mút và các điểm tới hạn."
     }
    ]
   },
   {
    "name": "Bất đẳng thức Cô-si",
    "tex": "x + \\frac kx \\ge 2\\sqrt k\\ (x, k > 0)",
    "kind": "thm",
    "essence": "Một bình phương luôn không âm.",
    "steps": [
     {
      "t": "x + \\frac kx - 2\\sqrt k = \\left(\\sqrt x - \\sqrt{\\frac kx}\\right)^2 \\ge 0",
      "x": ""
     },
     {
      "x": "Dấu bằng khi \\(x = \\sqrt k\\)."
     }
    ]
   }
  ]
 },
 "12-3": {
  "hint": "Đồ thị \\(y = \\frac1x\\) càng ra xa càng sát trục hoành mà không chạm. Gần \\(x = 0\\) nó đi đâu?",
  "intro": "Tiệm cận là đường thẳng mà đồ thị tiến sát vô hạn. Mỗi loại tiệm cận là một giới hạn: \\(x\\) ra vô cực, hoặc \\(y\\) ra vô cực.",
  "cards": [
   {
    "name": "Tiệm cận ngang",
    "tex": "\\lim_{x\\to\\pm\\infty}f(x) = y_0",
    "kind": "def",
    "essence": "Khi \\(x\\) chạy ra xa, khoảng cách theo chiều dọc từ đồ thị tới đường \\(y = y_0\\) là \\(|f(x) - y_0|\\), dần về 0."
   },
   {
    "name": "Tiệm cận đứng",
    "tex": "\\lim_{x\\to x_0^\\pm}f(x) = \\pm\\infty",
    "kind": "def",
    "essence": "Gần \\(x_0\\), đồ thị vọt lên hoặc lao xuống vô hạn, ôm sát đường thẳng đứng \\(x = x_0\\)."
   },
   {
    "name": "Tiệm cận xiên",
    "tex": "a = \\lim\\frac{f(x)}{x},\\ b = \\lim[f(x) - ax]",
    "kind": "derived",
    "essence": "Từ \\(f(x) - (ax + b) \\to 0\\), chia cho \\(x\\) được \\(a\\), rồi tìm \\(b\\).",
    "steps": [
     {
      "t": "f(x) - ax - b \\to 0 \\Rightarrow \\frac{f(x)}{x} - a - \\frac bx \\to 0 \\Rightarrow \\frac{f(x)}{x}\\to a",
      "x": ""
     },
     {
      "x": "Biết \\(a\\) thì \\(f(x) - ax \\to b\\)."
     }
    ]
   },
   {
    "name": "Hàm phân thức bậc nhất",
    "tex": "y = \\frac{ax + b}{cx + d}:\\ x = -\\frac dc,\\ y = \\frac ac",
    "kind": "derived",
    "essence": "Mẫu bằng 0 tại \\(-\\frac dc\\) cho tiệm cận đứng; chia tử và mẫu cho \\(x\\) rồi cho \\(x\\to\\infty\\) được \\(\\frac ac\\)."
   }
  ]
 },
 "12-4": {
  "hint": "Biết đồ thị đi lên ở đâu, xuống ở đâu, có tiệm cận nào. Với chừng ấy thông tin, em có vẽ phác được đồ thị không?",
  "intro": "Khảo sát hàm số là gom mọi thông tin đã học (đạo hàm, cực trị, giới hạn, tiệm cận) vào bảng biến thiên, rồi vẽ đồ thị theo đó.",
  "cards": [
   {
    "name": "Các bước khảo sát",
    "tex": "D \\to f' \\to \\lim \\to \\text{BBT} \\to \\text{đồ thị}",
    "kind": "rule",
    "essence": "Mỗi bước dùng một công cụ: đạo hàm cho chiều đi, giới hạn cho hai đầu và tiệm cận, vài điểm đặc biệt để vẽ cho đúng chỗ."
   },
   {
    "name": "Tâm đối xứng của bậc ba",
    "tex": "I(x_0;\\,f(x_0)),\\ f''(x_0) = 0",
    "kind": "thm",
    "essence": "Dời gốc tọa độ về điểm uốn thì hàm bậc ba thành hàm lẻ.",
    "steps": [
     {
      "x": "\\(f = ax^3 + bx^2 + cx + d\\), \\(f'' = 6ax + 2b = 0\\) tại \\(x_0 = -\\frac{b}{3a}\\)."
     },
     {
      "x": "Đặt \\(x = x_0 + X\\): khai triển thì số hạng \\(X^2\\) có hệ số \\(3ax_0 + b = 0\\)."
     },
     {
      "x": "Còn \\(f = aX^3 + pX + f(x_0)\\): \\(Y = f - f(x_0)\\) là hàm lẻ theo \\(X\\), đối xứng qua \\(I\\)."
     }
    ]
   },
   {
    "name": "Số nghiệm phương trình",
    "tex": "f(x) = m",
    "kind": "rule",
    "essence": "Số nghiệm bằng số giao điểm của đồ thị với đường nằm ngang \\(y = m\\). Trượt đường ngang lên xuống trên bảng biến thiên để đếm."
   }
  ]
 },
 "12-5": {
  "hint": "Có một tấm tôn hình vuông. Cắt bốn góc bốn hình vuông nhỏ rồi gấp lên thành hộp không nắp. Cắt góc to thì hộp cao, cắt nhỏ thì hộp rộng. Cắt bao nhiêu để hộp chứa nhiều nhất?",
  "intro": "Bài toán thực tế quy về tìm giá trị lớn nhất, nhỏ nhất của một hàm số trên miền mà ẩn được phép nhận.",
  "cards": [
   {
    "name": "Tốc độ thay đổi",
    "tex": "f'(x_0) = \\lim\\frac{\\Delta y}{\\Delta x}",
    "kind": "def",
    "essence": "Đạo hàm cho biết \\(y\\) thay đổi nhanh bao nhiêu khi \\(x\\) tăng thêm một chút. Cùng một khái niệm cho vận tốc, tốc độ tăng dân số, chi phí biên."
   },
   {
    "name": "Quy trình tối ưu",
    "tex": "x\\in D \\to f(x) \\to \\max_D f",
    "kind": "rule",
    "essence": "Mọi đại lượng phải viết theo một ẩn. Miền \\(D\\) lấy từ điều kiện thực tế (độ dài dương, không vượt kích thước cho trước)."
   },
   {
    "name": "Lon hình trụ tiết kiệm",
    "tex": "h = 2r",
    "kind": "derived",
    "essence": "Cố định thể tích, diện tích vỏ nhỏ nhất khi chiều cao bằng đường kính.",
    "steps": [
     {
      "t": "V = \\pi r^2h \\Rightarrow h = \\frac{V}{\\pi r^2}",
      "x": ""
     },
     {
      "t": "S = 2\\pi r^2 + 2\\pi rh = 2\\pi r^2 + \\frac{2V}{r}",
      "x": ""
     },
     {
      "t": "S' = 4\\pi r - \\frac{2V}{r^2} = 0 \\Rightarrow V = 2\\pi r^3",
      "x": ""
     },
     {
      "x": "Khi đó \\(h = \\frac{2\\pi r^3}{\\pi r^2} = 2r\\), và \\(S'\\) đổi dấu từ âm sang dương: nhỏ nhất."
     }
    ]
   }
  ]
 },
 "12-6": {
  "hint": "Trong mặt phẳng, đi từ A tới C qua B thì \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\). Lên không gian, quy tắc này còn đúng không?",
  "intro": "Vectơ trong không gian giữ nguyên mọi định nghĩa và quy tắc của mặt phẳng, vì hai vectơ bất kì luôn nằm trong một mặt phẳng. Có thêm quy tắc hình hộp cho ba vectơ.",
  "cards": [
   {
    "name": "Phép toán vectơ",
    "tex": "\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
    "kind": "derived",
    "essence": "Ba điểm \\(A, B, C\\) luôn nằm trong một mặt phẳng, nên quy tắc ba điểm của lớp 10 dùng được ngay."
   },
   {
    "name": "Quy tắc hình hộp",
    "tex": "\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}",
    "kind": "thm",
    "essence": "Áp dụng quy tắc hình bình hành hai lần.",
    "steps": [
     {
      "t": "\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}",
      "x": "Hình bình hành đáy \\(ABCD\\)."
     },
     {
      "t": "\\overrightarrow{AC} + \\overrightarrow{AA'} = \\overrightarrow{AC'}",
      "x": "Hình bình hành \\(ACC'A'\\)."
     }
    ]
   },
   {
    "name": "Tích vô hướng",
    "tex": "\\vec u\\cdot\\vec v = |\\vec u||\\vec v|\\cos(\\vec u, \\vec v)",
    "kind": "def",
    "essence": "Dời hai vectơ về chung gốc thì chúng nằm trong một mặt phẳng, góc và tích vô hướng định nghĩa như lớp 10."
   }
  ]
 },
 "12-7": {
  "hint": "Muốn chỉ cho bạn vị trí một con ruồi trong phòng học, em cần nói mấy con số? Đo từ đâu?",
  "intro": "Hệ trục Oxyz gắn mỗi điểm với ba số, giống như Oxy nhưng thêm chiều cao. Tọa độ của vectơ có được bằng cách phân tích nó theo ba vectơ đơn vị.",
  "cards": [
   {
    "name": "Tọa độ của điểm",
    "tex": "M(x;\\,y;\\,z) \\iff \\overrightarrow{OM} = x\\vec i + y\\vec j + z\\vec k",
    "kind": "def",
    "essence": "Ba vectơ \\(\\vec i, \\vec j, \\vec k\\) không đồng phẳng nên mọi vectơ phân tích được theo chúng theo đúng một cách. Ba hệ số đó là tọa độ.",
    "steps": [
     {
      "x": "Chiếu \\(M\\) xuống mặt \\((Oxy)\\) được \\(M'\\); \\(\\overrightarrow{OM} = \\overrightarrow{OM'} + \\overrightarrow{M' M}\\)."
     },
     {
      "x": "\\(\\overrightarrow{OM'} = x\\vec i + y\\vec j\\) (tọa độ trong mặt phẳng), \\(\\overrightarrow{M' M} = z\\vec k\\) (cùng phương với \\(Oz\\))."
     }
    ]
   },
   {
    "name": "Tọa độ vectơ AB",
    "tex": "\\overrightarrow{AB} = (x_B - x_A;\\,y_B - y_A;\\,z_B - z_A)",
    "kind": "derived",
    "essence": "\\(\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}\\), trừ theo từng thành phần."
   },
   {
    "name": "Hình chiếu và đối xứng",
    "tex": "M(a;\\,b;\\,c) \\to (a;\\,b;\\,0),\\ (a;\\,b;\\,-c)",
    "kind": "derived",
    "essence": "Chiếu lên \\((Oxy)\\) là bỏ phần theo \\(\\vec k\\). Đối xứng qua \\((Oxy)\\) là đổi chiều phần theo \\(\\vec k\\)."
   }
  ]
 },
 "12-8": {
  "hint": "Biết tọa độ hai vectơ. Có cách nào tính góc giữa chúng chỉ bằng các con số, không cần vẽ hình?",
  "intro": "Mọi công thức tọa độ trong không gian đều suy từ việc ba vectơ đơn vị dài 1 và đôi một vuông góc.",
  "cards": [
   {
    "name": "Tích vô hướng theo tọa độ",
    "tex": "\\vec a\\cdot\\vec b = x_1x_2 + y_1y_2 + z_1z_2",
    "kind": "thm",
    "essence": "Khai triển tích và dùng \\(\\vec i^2 = 1\\), \\(\\vec i\\cdot\\vec j = 0\\).",
    "steps": [
     {
      "t": "\\vec a\\cdot\\vec b = (x_1\\vec i + y_1\\vec j + z_1\\vec k)\\cdot(x_2\\vec i + y_2\\vec j + z_2\\vec k)",
      "x": ""
     },
     {
      "x": "Chín số hạng; sáu số hạng chứa hai vectơ đơn vị khác nhau bằng 0 (vuông góc)."
     },
     {
      "x": "Còn \\(x_1x_2\\vec i^2 + y_1y_2\\vec j^2 + z_1z_2\\vec k^2 = x_1x_2 + y_1y_2 + z_1z_2\\)."
     }
    ]
   },
   {
    "name": "Độ dài và khoảng cách",
    "tex": "|\\vec a| = \\sqrt{x^2 + y^2 + z^2}",
    "kind": "derived",
    "essence": "\\(|\\vec a|^2 = \\vec a\\cdot\\vec a\\). Khoảng cách \\(AB\\) là độ dài của \\(\\overrightarrow{AB}\\)."
   },
   {
    "name": "Góc giữa hai vectơ",
    "tex": "\\cos(\\vec a, \\vec b) = \\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}",
    "kind": "derived",
    "essence": "Viết định nghĩa tích vô hướng ngược lại."
   },
   {
    "name": "Tích có hướng",
    "tex": "[\\vec a, \\vec b] = (y_1z_2 - z_1y_2;\\ z_1x_2 - x_1z_2;\\ x_1y_2 - y_1x_2)",
    "kind": "thm",
    "essence": "Đây là vectơ vuông góc với cả \\(\\vec a\\) và \\(\\vec b\\); kiểm tra bằng tích vô hướng.",
    "steps": [
     {
      "t": "\\vec a\\cdot[\\vec a, \\vec b] = x_1(y_1z_2 - z_1y_2) + y_1(z_1x_2 - x_1z_2) + z_1(x_1y_2 - y_1x_2)",
      "x": ""
     },
     {
      "x": "Các số hạng triệt tiêu từng cặp, được 0. Tương tự với \\(\\vec b\\)."
     },
     {
      "x": "Độ dài \\(|\\vec a||\\vec b|\\sin\\varphi\\) (thừa nhận), chính là diện tích hình bình hành dựng trên hai vectơ."
     }
    ]
   }
  ]
 },
 "12-9": {
  "hint": "Hai lớp cùng điểm trung bình 7. Lớp A điểm sàn sàn nhau, lớp B có bạn 10 có bạn 3. Chỉ nhìn trung bình có thấy được khác biệt đó không?",
  "intro": "Số đo độ phân tán cho biết số liệu trải rộng bao nhiêu. Khoảng tứ phân vị chỉ nhìn nửa giữa của mẫu nên không bị vài giá trị quá lớn hay quá nhỏ làm lệch.",
  "cards": [
   {
    "name": "Khoảng biến thiên",
    "tex": "R = a_{k+1} - a_1",
    "kind": "def",
    "essence": "Độ rộng của toàn bộ dải số liệu. Đơn giản nhưng chỉ phụ thuộc hai đầu, nên một giá trị bất thường làm nó thay đổi nhiều."
   },
   {
    "name": "Khoảng tứ phân vị",
    "tex": "\\Delta_Q = Q_3 - Q_1",
    "kind": "def",
    "essence": "Một nửa số liệu ở giữa nằm trong \\([Q_1;\\,Q_3]\\), nên \\(\\Delta_Q\\) là độ rộng của nửa giữa ấy.",
    "steps": [
     {
      "x": "\\(Q_1, Q_3\\) tính bằng nội suy trong nhóm như trung vị (lớp 11), thay \\(\\frac n2\\) bằng \\(\\frac n4\\) và \\(\\frac{3n}{4}\\)."
     }
    ]
   },
   {
    "name": "Giá trị bất thường",
    "tex": "x < Q_1 - 1{,}5\\Delta_Q\\ \\text{hoặc}\\ x > Q_3 + 1{,}5\\Delta_Q",
    "kind": "rule",
    "essence": "Quy ước thống kê (của Tukey): giá trị cách nửa giữa quá 1,5 lần độ rộng của nó thì coi là lạ, cần xem lại."
   }
  ]
 },
 "12-10": {
  "hint": "Muốn đo độ phân tán bằng cách lấy trung bình độ lệch \\(x_i - \\bar x\\). Thử với vài số: tổng các độ lệch luôn bằng bao nhiêu? Vì sao không dùng được?",
  "intro": "Độ lệch so với trung bình có âm có dương, cộng lại luôn bằng 0. Bình phương chúng lên để không triệt tiêu, rồi lấy trung bình: đó là phương sai.",
  "cards": [
   {
    "name": "Tổng độ lệch bằng 0",
    "tex": "\\sum n_i(x_i - \\bar x) = 0",
    "kind": "derived",
    "essence": "Đây là lí do phải bình phương.",
    "steps": [
     {
      "t": "\\sum n_i(x_i - \\bar x) = \\sum n_ix_i - \\bar x\\sum n_i = n\\bar x - \\bar x n = 0",
      "x": ""
     }
    ]
   },
   {
    "name": "Phương sai",
    "tex": "s^2 = \\frac1n\\sum n_i(x_i - \\bar x)^2",
    "kind": "def",
    "essence": "Trung bình của bình phương độ lệch. Lấy căn để trở về cùng đơn vị với số liệu: độ lệch chuẩn \\(s\\)."
   },
   {
    "name": "Công thức tính gọn",
    "tex": "s^2 = \\frac1n\\sum n_ix_i^2 - \\bar x^2",
    "kind": "thm",
    "essence": "Khai triển bình phương và dùng \\(\\sum n_ix_i = n\\bar x\\).",
    "steps": [
     {
      "t": "\\sum n_i(x_i - \\bar x)^2 = \\sum n_ix_i^2 - 2\\bar x\\sum n_ix_i + \\bar x^2\\sum n_i",
      "x": ""
     },
     {
      "t": "= \\sum n_ix_i^2 - 2n\\bar x^2 + n\\bar x^2 = \\sum n_ix_i^2 - n\\bar x^2",
      "x": ""
     },
     {
      "x": "Chia cho \\(n\\)."
     }
    ]
   }
  ]
 },
 "12-11": {
  "hint": "Biết vận tốc của xe tại mọi thời điểm. Em có tìm lại được quãng đường không? Đó là phép toán ngược của phép toán nào?",
  "intro": "Nguyên hàm là đạo hàm đi ngược. Mỗi công thức trong bảng nguyên hàm được kiểm tra bằng cách đạo hàm vế phải.",
  "cards": [
   {
    "name": "Nguyên hàm",
    "tex": "F'(x) = f(x) \\Rightarrow \\int f(x)\\,dx = F(x) + C",
    "kind": "def",
    "essence": "Tìm hàm có đạo hàm cho trước. Hằng số có đạo hàm bằng 0 nên cộng thêm hằng số nào cũng được."
   },
   {
    "name": "Mọi nguyên hàm sai khác hằng số",
    "tex": "F' = G' \\Rightarrow G = F + C",
    "kind": "thm",
    "essence": "Hàm có đạo hàm bằng 0 trên một khoảng thì là hằng số.",
    "steps": [
     {
      "x": "\\((G - F)' = 0\\) trên khoảng \\(K\\)."
     },
     {
      "x": "Theo định lí Lagrange, \\(G - F\\) lấy cùng giá trị tại mọi điểm của \\(K\\)."
     }
    ]
   },
   {
    "name": "Nguyên hàm của lũy thừa",
    "tex": "\\int x^\\alpha\\,dx = \\frac{x^{\\alpha + 1}}{\\alpha + 1} + C\\ (\\alpha \\ne -1)",
    "kind": "derived",
    "essence": "Đạo hàm vế phải: \\(\\frac{(\\alpha + 1)x^\\alpha}{\\alpha + 1} = x^\\alpha\\). Với \\(\\alpha = -1\\) phải chia cho 0, nên trường hợp này riêng."
   },
   {
    "name": "Nguyên hàm của 1/x",
    "tex": "\\int\\frac1x\\,dx = \\ln|x| + C",
    "kind": "derived",
    "essence": "Với \\(x > 0\\), \\((\\ln x)' = \\frac1x\\). Với \\(x < 0\\), \\((\\ln(-x))' = \\frac{-1}{-x} = \\frac1x\\). Gộp lại bằng trị tuyệt đối."
   },
   {
    "name": "Lượng giác và mũ",
    "tex": "\\int\\cos x\\,dx = \\sin x + C,\\ \\int e^x\\,dx = e^x + C",
    "kind": "derived",
    "essence": "Đọc ngược bảng đạo hàm. Chú ý dấu: \\((\\cos x)' = -\\sin x\\) nên \\(\\int\\sin x\\,dx = -\\cos x + C\\)."
   }
  ]
 },
 "12-12": {
  "hint": "Vận tốc xe là 10 m/s suốt 5 giây. Quãng đường là diện tích của hình nào dưới đồ thị vận tốc? Nếu vận tốc thay đổi thì sao?",
  "intro": "Tích phân là diện tích dưới đồ thị. Công thức Newton – Leibniz cho biết diện tích ấy tính được bằng nguyên hàm.",
  "cards": [
   {
    "name": "Tích phân",
    "tex": "\\int_a^b f(x)\\,dx = F(b) - F(a)",
    "kind": "def",
    "essence": "Chọn nguyên hàm nào cũng được: hằng số \\(C\\) bị trừ đi khi lấy hiệu.",
    "steps": [
     {
      "t": "(F(b) + C) - (F(a) + C) = F(b) - F(a)",
      "x": ""
     }
    ]
   },
   {
    "name": "Tích phân là diện tích",
    "tex": "S'(x) = f(x)",
    "kind": "thm",
    "essence": "Gọi \\(S(x)\\) là diện tích dưới đồ thị từ \\(a\\) tới \\(x\\). Diện tích tăng thêm một dải mỏng, nên \\(S\\) là một nguyên hàm của \\(f\\).",
    "steps": [
     {
      "x": "\\(S(x + h) - S(x)\\) là diện tích dải rộng \\(h\\), cao xấp xỉ \\(f(x)\\)."
     },
     {
      "t": "\\frac{S(x + h) - S(x)}{h} \\approx f(x)\\to f(x)\\ (h\\to0)",
      "x": ""
     },
     {
      "x": "Vậy \\(S' = f\\), tức \\(S = F + C\\). Vì \\(S(a) = 0\\): \\(S(x) = F(x) - F(a)\\)."
     },
     {
      "x": "Diện tích cả hình là \\(S(b) = F(b) - F(a)\\)."
     }
    ]
   },
   {
    "name": "Cộng cận, đổi cận",
    "tex": "\\int_a^c f = \\int_a^b f + \\int_b^c f",
    "kind": "derived",
    "essence": "Viết mỗi tích phân thành hiệu các giá trị của \\(F\\); các số hạng giữa triệt tiêu. Đổi cận thì hiệu đổi dấu."
   }
  ]
 },
 "12-13": {
  "hint": "Cắt một quả dưa thành những lát mỏng. Nếu biết diện tích mỗi lát, em tính thể tích cả quả bằng cách nào?",
  "intro": "Diện tích và thể tích được tính bằng cách cắt thành các lát mỏng rồi cộng lại. Tích phân chính là phép cộng vô số lát mỏng đó.",
  "cards": [
   {
    "name": "Diện tích giữa hai đồ thị",
    "tex": "S = \\int_a^b|f(x) - g(x)|\\,dx",
    "kind": "derived",
    "essence": "Mỗi dải mỏng có chiều cao là khoảng cách giữa hai đồ thị, luôn dương nên lấy trị tuyệt đối."
   },
   {
    "name": "Thể tích theo lát cắt",
    "tex": "V = \\int_a^b S(x)\\,dx",
    "kind": "thm",
    "essence": "Lát mỏng dày \\(\\Delta x\\) có thể tích xấp xỉ \\(S(x)\\Delta x\\), giống như diện tích dải mỏng là \\(f(x)\\Delta x\\).",
    "steps": [
     {
      "x": "Gọi \\(V(x)\\) là thể tích phần từ \\(a\\) tới \\(x\\)."
     },
     {
      "t": "V(x + h) - V(x) \\approx S(x)h \\Rightarrow V'(x) = S(x)",
      "x": ""
     },
     {
      "x": "Như bài tích phân: \\(V = \\int_a^b S(x)\\,dx\\)."
     }
    ]
   },
   {
    "name": "Khối tròn xoay",
    "tex": "V = \\pi\\int_a^b f(x)^2\\,dx",
    "kind": "derived",
    "essence": "Quay quanh \\(Ox\\), mỗi lát cắt là hình tròn bán kính \\(|f(x)|\\), diện tích \\(\\pi f(x)^2\\)."
   }
  ]
 },
 "12-14": {
  "hint": "Một tấm kính phẳng đặt nghiêng. Cắm một cây kim vuông góc với tấm kính. Chỉ cần biết một điểm của tấm kính và hướng của cây kim, em có xác định được tấm kính không?",
  "intro": "Mặt phẳng được xác định bởi một điểm và một hướng vuông góc với nó. Phương trình mặt phẳng là điều kiện \"vectơ nối tới điểm đó vuông góc với pháp tuyến\", viết bằng tọa độ.",
  "cards": [
   {
    "name": "Vectơ pháp tuyến",
    "tex": "\\vec n\\perp(P),\\ \\vec n \\ne \\vec 0",
    "kind": "def",
    "essence": "Một mặt phẳng có vô số pháp tuyến, tất cả cùng phương. Hai vectơ không cùng phương nằm trong mặt cho pháp tuyến là tích có hướng của chúng."
   },
   {
    "name": "Phương trình mặt phẳng",
    "tex": "a(x - x_0) + b(y - y_0) + c(z - z_0) = 0",
    "kind": "thm",
    "essence": "Điểm \\(M\\) thuộc mặt phẳng khi và chỉ khi \\(\\overrightarrow{M_0M}\\) nằm trong mặt phẳng, tức vuông góc với \\(\\vec n\\).",
    "steps": [
     {
      "t": "M\\in(P) \\iff \\overrightarrow{M_0M}\\cdot\\vec n = 0",
      "x": ""
     },
     {
      "t": "\\overrightarrow{M_0M} = (x - x_0;\\,y - y_0;\\,z - z_0),\\ \\vec n = (a;\\,b;\\,c)",
      "x": ""
     },
     {
      "x": "Viết tích vô hướng theo tọa độ được phương trình; khai triển được \\(ax + by + cz + d = 0\\)."
     }
    ]
   },
   {
    "name": "Phương trình đoạn chắn",
    "tex": "\\frac xa + \\frac yb + \\frac zc = 1",
    "kind": "derived",
    "essence": "Thay lần lượt ba điểm \\((a;\\,0;\\,0)\\), \\((0;\\,b;\\,0)\\), \\((0;\\,0;\\,c)\\) vào thì thấy đúng, và ba điểm không thẳng hàng xác định một mặt phẳng."
   },
   {
    "name": "Khoảng cách từ điểm tới mặt",
    "tex": "d = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}",
    "kind": "thm",
    "essence": "Khoảng cách là độ dài hình chiếu của \\(\\overrightarrow{AM_0}\\) lên phương pháp tuyến, với \\(A\\) là một điểm bất kì của mặt.",
    "steps": [
     {
      "x": "Lấy \\(A(x_1;\\,y_1;\\,z_1)\\in(P)\\): \\(ax_1 + by_1 + cz_1 = -d\\)."
     },
     {
      "t": "d = \\frac{|\\overrightarrow{AM_0}\\cdot\\vec n|}{|\\vec n|}",
      "x": "Độ dài hình chiếu lên phương \\(\\vec n\\)."
     },
     {
      "t": "\\overrightarrow{AM_0}\\cdot\\vec n = ax_0 + by_0 + cz_0 - (ax_1 + by_1 + cz_1) = ax_0 + by_0 + cz_0 + d",
      "x": ""
     }
    ]
   }
  ]
 },
 "12-15": {
  "hint": "Một con kiến bò thẳng từ điểm A theo một hướng cố định. Sau \\(t\\) giây nó ở đâu? Em viết vị trí đó theo \\(t\\) thế nào?",
  "intro": "Đường thẳng là quỹ đạo của một điểm xuất phát từ \\(A\\) và đi theo hướng \\(\\vec u\\). Phương trình tham số viết điều đó bằng tọa độ.",
  "cards": [
   {
    "name": "Vectơ chỉ phương",
    "tex": "\\vec u\\parallel\\Delta,\\ \\vec u \\ne \\vec 0",
    "kind": "def",
    "essence": "Cho biết hướng của đường thẳng. Mọi vectơ khác \\(\\vec 0\\) cùng phương với \\(\\vec u\\) cũng là chỉ phương."
   },
   {
    "name": "Phương trình tham số",
    "tex": "x = x_0 + at,\\ y = y_0 + bt,\\ z = z_0 + ct",
    "kind": "thm",
    "essence": "\\(M\\) thuộc \\(\\Delta\\) khi và chỉ khi \\(\\overrightarrow{AM}\\) cùng phương với \\(\\vec u\\).",
    "steps": [
     {
      "t": "M\\in\\Delta \\iff \\overrightarrow{AM} = t\\vec u\\ (t\\in\\mathbb R)",
      "x": ""
     },
     {
      "x": "Viết theo tọa độ, mỗi thành phần cho một phương trình."
     }
    ]
   },
   {
    "name": "Phương trình chính tắc",
    "tex": "\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}",
    "kind": "derived",
    "essence": "Rút \\(t\\) từ ba phương trình tham số rồi cho bằng nhau. Cần \\(abc \\ne 0\\) để chia được."
   },
   {
    "name": "Cắt nhau hay chéo nhau",
    "tex": "[\\vec u, \\vec v]\\cdot\\overrightarrow{AB} = 0 \\iff \\text{đồng phẳng}",
    "kind": "thm",
    "essence": "\\([\\vec u, \\vec v]\\) vuông góc với mặt chứa hai hướng. Hai đường đồng phẳng khi \\(\\overrightarrow{AB}\\) cũng nằm trong mặt đó.",
    "steps": [
     {
      "x": "Hai đường không cùng phương. Chúng cắt nhau khi và chỉ khi cùng nằm trong một mặt phẳng."
     },
     {
      "x": "Mặt phẳng ấy chứa \\(\\vec u, \\vec v, \\overrightarrow{AB}\\), nên \\(\\overrightarrow{AB}\\) vuông góc với \\([\\vec u, \\vec v]\\)."
     }
    ]
   }
  ]
 },
 "12-16": {
  "hint": "Biết vectơ chỉ phương của hai đường thẳng. Góc giữa hai đường thẳng có đúng bằng góc giữa hai vectơ đó không? Nếu đổi chiều một vectơ thì sao?",
  "intro": "Mọi góc trong không gian đều quy về góc giữa hai vectơ chỉ phương hoặc pháp tuyến. Vì góc giữa đường và mặt không vượt \\(90^\\circ\\), luôn lấy trị tuyệt đối.",
  "cards": [
   {
    "name": "Góc giữa hai đường thẳng",
    "tex": "\\cos(\\Delta_1, \\Delta_2) = \\frac{|\\vec u\\cdot\\vec v|}{|\\vec u||\\vec v|}",
    "kind": "derived",
    "essence": "Góc giữa hai vectơ có thể tù, đổi chiều một vectơ thì được góc bù. Góc giữa hai đường là góc không tù trong hai góc đó, nên lấy trị tuyệt đối của cos."
   },
   {
    "name": "Góc giữa đường và mặt",
    "tex": "\\sin(\\Delta, (P)) = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}",
    "kind": "thm",
    "essence": "Pháp tuyến vuông góc với mặt, nên góc giữa \\(\\Delta\\) và mặt phụ với góc giữa \\(\\Delta\\) và pháp tuyến.",
    "steps": [
     {
      "x": "Gọi \\(\\psi\\) là góc giữa \\(\\Delta\\) và đường thẳng chứa \\(\\vec n\\), \\(\\varphi\\) là góc giữa \\(\\Delta\\) và \\((P)\\)."
     },
     {
      "t": "\\varphi + \\psi = 90^\\circ \\Rightarrow \\sin\\varphi = \\cos\\psi = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}",
      "x": ""
     }
    ]
   },
   {
    "name": "Góc giữa hai mặt phẳng",
    "tex": "\\cos((P), (Q)) = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1||\\vec n_2|}",
    "kind": "derived",
    "essence": "Theo định nghĩa lớp 11, góc giữa hai mặt bằng góc giữa hai đường lần lượt vuông góc với chúng, tức hai đường chứa hai pháp tuyến."
   }
  ]
 },
 "12-17": {
  "hint": "Mặt cầu là tập hợp những điểm cách tâm một khoảng \\(R\\). Em đã biết công thức khoảng cách giữa hai điểm. Viết điều kiện \"cách tâm đúng \\(R\\)\" thì được gì?",
  "intro": "Phương trình mặt cầu là công thức khoảng cách viết cho điều kiện \\(IM = R\\). Vị trí của mặt cầu với mặt phẳng chỉ phụ thuộc khoảng cách từ tâm tới mặt.",
  "cards": [
   {
    "name": "Phương trình mặt cầu",
    "tex": "(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2",
    "kind": "thm",
    "essence": "Bình phương hai vế của \\(IM = R\\).",
    "steps": [
     {
      "t": "IM = \\sqrt{(x - a)^2 + (y - b)^2 + (z - c)^2} = R",
      "x": ""
     },
     {
      "x": "Hai vế không âm nên bình phương tương đương."
     }
    ]
   },
   {
    "name": "Dạng khai triển",
    "tex": "R = \\sqrt{a^2 + b^2 + c^2 - d}",
    "kind": "derived",
    "essence": "Khai triển rồi so sánh với \\(x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0\\).",
    "steps": [
     {
      "t": "x^2 + y^2 + z^2 - 2ax - 2by - 2cz + a^2 + b^2 + c^2 - R^2 = 0",
      "x": ""
     },
     {
      "x": "So hệ số tự do: \\(d = a^2 + b^2 + c^2 - R^2\\)."
     },
     {
      "x": "Cần \\(R^2 = a^2 + b^2 + c^2 - d > 0\\) thì mới là mặt cầu."
     }
    ]
   },
   {
    "name": "Mặt cầu và mặt phẳng",
    "tex": "r = \\sqrt{R^2 - d^2}",
    "kind": "thm",
    "essence": "So khoảng cách \\(d\\) từ tâm tới mặt với bán kính. Khi cắt, đường tròn giao có tâm là hình chiếu của \\(I\\).",
    "steps": [
     {
      "x": "\\(d > R\\): mọi điểm của mặt phẳng cách \\(I\\) ít nhất \\(d > R\\), không cắt."
     },
     {
      "x": "\\(d < R\\): điểm \\(M\\) trên giao tuyến có \\(IH = d\\), \\(IM = R\\), tam giác \\(IHM\\) vuông tại \\(H\\)."
     },
     {
      "t": "HM^2 = R^2 - d^2",
      "x": "Pythagore: mọi \\(M\\) cách \\(H\\) như nhau, giao là đường tròn."
     }
    ]
   }
  ]
 },
 "12-18": {
  "hint": "Trong lớp có 20 bạn nữ, 8 bạn đeo kính. Chọn ngẫu nhiên một bạn nữ: xác suất đeo kính là bao nhiêu? Câu hỏi này khác gì \"chọn ngẫu nhiên một bạn trong lớp\"?",
  "intro": "Xác suất có điều kiện là xác suất tính lại khi không gian mẫu đã thu hẹp lại còn \\(B\\). Công thức nhân xác suất là cách viết ngược định nghĩa.",
  "cards": [
   {
    "name": "Xác suất có điều kiện",
    "tex": "P(A\\mid B) = \\frac{P(AB)}{P(B)}",
    "kind": "def",
    "essence": "Biết \\(B\\) xảy ra thì chỉ còn các kết quả trong \\(B\\). Trong đó, \\(A\\) xảy ra ở phần \\(AB\\).",
    "steps": [
     {
      "x": "Với kết quả đồng khả năng: \\(P(A\\mid B) = \\frac{n(AB)}{n(B)}\\)."
     },
     {
      "x": "Chia cả tử và mẫu cho \\(n(\\Omega)\\): \\(\\frac{n(AB)/n(\\Omega)}{n(B)/n(\\Omega)} = \\frac{P(AB)}{P(B)}\\)."
     }
    ]
   },
   {
    "name": "Công thức nhân",
    "tex": "P(AB) = P(B)P(A\\mid B)",
    "kind": "derived",
    "essence": "Nhân chéo định nghĩa. Trên sơ đồ cây: xác suất của nhánh đầu nhân xác suất có điều kiện của nhánh sau."
   },
   {
    "name": "Độc lập",
    "tex": "P(A\\mid B) = P(A)",
    "kind": "derived",
    "essence": "So với định nghĩa độc lập \\(P(AB) = P(A)P(B)\\): chia cho \\(P(B)\\) được đúng điều này. Biết \\(B\\) không làm thay đổi khả năng của \\(A\\)."
   }
  ]
 },
 "12-19": {
  "hint": "Một xét nghiệm đúng 99%. Bệnh rất hiếm, cứ 1000 người mới có 1 người mắc. Một người có kết quả dương tính. Em đoán khả năng người đó thật sự mắc bệnh là cao hay thấp? Thử đếm trên 100000 người.",
  "intro": "Công thức xác suất toàn phần chia một biến cố theo các trường hợp. Công thức Bayes đảo chiều điều kiện: từ \\(P(B\\mid A)\\) tìm \\(P(A\\mid B)\\).",
  "cards": [
   {
    "name": "Xác suất toàn phần",
    "tex": "P(B) = P(A)P(B\\mid A) + P(\\overline A)P(B\\mid\\overline A)",
    "kind": "thm",
    "essence": "\\(B\\) xảy ra cùng \\(A\\) hoặc cùng \\(\\overline A\\), hai trường hợp xung khắc.",
    "steps": [
     {
      "t": "B = AB\\cup\\overline AB,\\ \\ AB\\cap\\overline AB = \\varnothing",
      "x": ""
     },
     {
      "t": "P(B) = P(AB) + P(\\overline AB)",
      "x": "Cộng xác suất xung khắc."
     },
     {
      "x": "Mỗi số hạng viết theo công thức nhân: \\(P(AB) = P(A)P(B\\mid A)\\)."
     }
    ]
   },
   {
    "name": "Công thức Bayes",
    "tex": "P(A\\mid B) = \\frac{P(A)P(B\\mid A)}{P(B)}",
    "kind": "thm",
    "essence": "Viết \\(P(AB)\\) theo hai cách bằng công thức nhân rồi cho bằng nhau.",
    "steps": [
     {
      "t": "P(AB) = P(B)P(A\\mid B) = P(A)P(B\\mid A)",
      "x": ""
     },
     {
      "x": "Chia cho \\(P(B) > 0\\)."
     }
    ]
   },
   {
    "name": "Tỉ lệ nền",
    "tex": "P(A)\\ \\text{nhỏ} \\Rightarrow P(A\\mid B)\\ \\text{có thể nhỏ}",
    "kind": "derived",
    "essence": "Bệnh hiếm thì số người khỏe bị báo nhầm (1% của rất nhiều người) có thể đông hơn số người bệnh thật. Bayes cho thấy phải tính cả tỉ lệ nền \\(P(A)\\)."
   }
  ]
 }
};
