import type { DeriveSet } from './derive';
/** Tạo từ bản soạn, không sửa tay. */
export const DERIVE11: Record<string, DeriveSet> = {
 "11-1": {
  "hint": "Kim đồng hồ quay hết một vòng rồi quay tiếp: góc nó quét được có dừng ở \\(360^\\circ\\) không? Điểm đầu kim sau 1 vòng và sau 2 vòng có khác nhau không?",
  "intro": "Góc lượng giác mở rộng góc thông thường sang góc âm và góc lớn hơn một vòng. Các định nghĩa và hệ thức đều đọc ra từ điểm \\(M\\) trên đường tròn bán kính 1.",
  "cards": [
   {
    "name": "Đơn vị radian",
    "tex": "\\pi\\ \\text{rad} = 180^\\circ,\\quad l = R\\alpha",
    "kind": "def",
    "essence": "Radian đo góc bằng chính độ dài cung trên đường tròn bán kính 1, nên độ dài cung và số đo góc gắn liền với nhau.",
    "steps": [
     {
      "x": "Cung dài bằng bán kính có số đo 1 rad."
     },
     {
      "x": "Nửa đường tròn dài \\(\\pi R\\), tức \\(\\pi\\) lần bán kính, nên nửa vòng là \\(\\pi\\) rad, cũng là \\(180^\\circ\\)."
     },
     {
      "x": "Cung có số đo \\(\\alpha\\) rad dài gấp \\(\\alpha\\) lần bán kính: \\(l = R\\alpha\\)."
     }
    ]
   },
   {
    "name": "Góc cùng điểm cuối",
    "tex": "\\alpha + k2\\pi,\\ k \\in \\mathbb Z",
    "kind": "derived",
    "essence": "Quay thêm hay bớt nguyên vòng thì tia cuối trở lại chỗ cũ."
   },
   {
    "name": "Giá trị lượng giác",
    "tex": "M(\\cos\\alpha;\\,\\sin\\alpha)",
    "kind": "def",
    "essence": "Mở rộng định nghĩa của lớp 10 cho mọi góc: hoành độ là cos, tung độ là sin của điểm cuối.",
    "steps": [
     {
      "x": "\\(M(x;\\,y)\\) là điểm cuối của góc \\(\\alpha\\) trên đường tròn lượng giác."
     },
     {
      "x": "\\(\\cos\\alpha = x\\), \\(\\sin\\alpha = y\\), nên \\(-1 \\le \\sin\\alpha, \\cos\\alpha \\le 1\\)."
     },
     {
      "x": "Dấu theo góc phần tư: ở góc phần tư II thì \\(x < 0, y > 0\\), nên \\(\\cos < 0\\), \\(\\sin > 0\\)."
     }
    ]
   },
   {
    "name": "Hệ thức cơ bản",
    "tex": "\\sin^2\\alpha + \\cos^2\\alpha = 1",
    "kind": "thm",
    "essence": "Định lí Pythagore cho điểm \\(M\\) trên đường tròn bán kính 1.",
    "steps": [
     {
      "t": "OM^2 = x^2 + y^2 = 1",
      "x": ""
     },
     {
      "t": "1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha},\\ 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}",
      "x": "Chia hai vế cho \\(\\cos^2\\alpha\\) hoặc \\(\\sin^2\\alpha\\)."
     }
    ]
   },
   {
    "name": "Góc có liên quan đặc biệt",
    "tex": "\\cos(-\\alpha) = \\cos\\alpha,\\ \\sin(\\pi - \\alpha) = \\sin\\alpha",
    "kind": "thm",
    "essence": "Mỗi cặp góc ứng với hai điểm đối xứng nhau trên đường tròn.",
    "steps": [
     {
      "x": "\\(-\\alpha\\): đối xứng qua \\(Ox\\), cùng hoành độ, tung độ trái dấu: cos đối."
     },
     {
      "x": "\\(\\pi - \\alpha\\): đối xứng qua \\(Oy\\), cùng tung độ: sin bù."
     },
     {
      "x": "\\(\\frac\\pi2 - \\alpha\\): đối xứng qua đường \\(y = x\\), đổi chỗ hoành và tung: phụ chéo."
     },
     {
      "x": "\\(\\pi + \\alpha\\): đối xứng qua \\(O\\), cả hai tọa độ đổi dấu, nên tan, cot giữ nguyên."
     }
    ]
   }
  ]
 },
 "11-2": {
  "hint": "Biết \\(\\sin 30^\\circ\\) và \\(\\sin 45^\\circ\\), em có đoán được \\(\\sin 75^\\circ = \\sin 30^\\circ + \\sin 45^\\circ\\) không? Thử tính bằng máy để kiểm tra.",
  "intro": "Mọi công thức của bài đều xuất phát từ một công thức: \\(\\cos(a - b)\\). Ta chứng minh nó bằng tích vô hướng, rồi suy ra các công thức còn lại.",
  "cards": [
   {
    "name": "Côsin của một hiệu",
    "tex": "\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b",
    "kind": "thm",
    "essence": "Góc giữa hai vectơ đơn vị \\(\\overrightarrow{OM}\\), \\(\\overrightarrow{ON}\\) là \\(a - b\\), và tích vô hướng tính được theo hai cách.",
    "steps": [
     {
      "x": "\\(M(\\cos a;\\,\\sin a)\\), \\(N(\\cos b;\\,\\sin b)\\) trên đường tròn lượng giác."
     },
     {
      "t": "\\overrightarrow{OM}\\cdot\\overrightarrow{ON} = \\cos a\\cos b + \\sin a\\sin b",
      "x": "Biểu thức tọa độ."
     },
     {
      "t": "\\overrightarrow{OM}\\cdot\\overrightarrow{ON} = 1\\cdot1\\cdot\\cos(a - b)",
      "x": "Định nghĩa, vì góc giữa hai vectơ là \\(a - b\\) (hoặc góc có cùng cos)."
     },
     {
      "x": "So sánh hai kết quả."
     }
    ]
   },
   {
    "name": "Các công thức cộng còn lại",
    "tex": "\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b",
    "kind": "derived",
    "essence": "Thay \\(b\\) bằng \\(-b\\), hoặc dùng góc phụ để chuyển cos thành sin.",
    "steps": [
     {
      "t": "\\cos(a + b) = \\cos(a - (-b)) = \\cos a\\cos b - \\sin a\\sin b",
      "x": "Thay \\(b\\) bởi \\(-b\\), cos đối, sin đổi dấu."
     },
     {
      "t": "\\sin(a + b) = \\cos\\left(\\frac\\pi2 - a - b\\right) = \\cos\\left(\\left(\\frac\\pi2 - a\\right) - b\\right)",
      "x": "Góc phụ."
     },
     {
      "t": "= \\sin a\\cos b + \\cos a\\sin b",
      "x": ""
     },
     {
      "t": "\\tan(a + b) = \\frac{\\sin(a + b)}{\\cos(a + b)}",
      "x": "Chia tử và mẫu cho \\(\\cos a\\cos b\\) được công thức tan."
     }
    ]
   },
   {
    "name": "Nhân đôi và hạ bậc",
    "tex": "\\sin 2a = 2\\sin a\\cos a,\\ \\cos 2a = 2\\cos^2 a - 1",
    "kind": "derived",
    "essence": "Cho \\(b = a\\) trong công thức cộng.",
    "steps": [
     {
      "t": "\\sin 2a = \\sin a\\cos a + \\cos a\\sin a = 2\\sin a\\cos a",
      "x": ""
     },
     {
      "t": "\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a",
      "x": "Dùng \\(\\sin^2 a + \\cos^2 a = 1\\)."
     },
     {
      "t": "\\cos^2 a = \\frac{1 + \\cos 2a}{2},\\ \\sin^2 a = \\frac{1 - \\cos 2a}{2}",
      "x": "Giải ngược ra: hạ bậc."
     }
    ]
   },
   {
    "name": "Tích thành tổng, tổng thành tích",
    "tex": "\\cos a\\cos b = \\tfrac12[\\cos(a - b) + \\cos(a + b)]",
    "kind": "derived",
    "essence": "Cộng hoặc trừ hai công thức cộng để khử một số hạng.",
    "steps": [
     {
      "t": "\\cos(a - b) + \\cos(a + b) = 2\\cos a\\cos b",
      "x": "Cộng hai công thức, \\(\\sin a\\sin b\\) triệt tiêu."
     },
     {
      "x": "Tương tự trừ hai công thức được \\(\\sin a\\sin b\\); cộng hai công thức sin được \\(\\sin a\\cos b\\)."
     },
     {
      "x": "Đặt \\(u = a + b\\), \\(v = a - b\\) (tức \\(a = \\frac{u + v}{2}\\), \\(b = \\frac{u - v}{2}\\)) được công thức tổng thành tích."
     }
    ]
   }
  ]
 },
 "11-3": {
  "hint": "Điểm M chạy đều quanh đường tròn. Tung độ của nó lên xuống thế nào theo thời gian? Sau bao lâu thì lặp lại?",
  "intro": "Các tính chất của hàm số lượng giác (tập giá trị, chẵn lẻ, chu kì) đều đọc ra từ điểm chạy trên đường tròn lượng giác.",
  "cards": [
   {
    "name": "Tập giá trị của sin, cos",
    "tex": "-1 \\le \\sin x \\le 1",
    "kind": "derived",
    "essence": "Tọa độ của một điểm trên đường tròn bán kính 1 không vượt quá 1 về độ lớn."
   },
   {
    "name": "Tính chẵn, lẻ",
    "tex": "\\cos(-x) = \\cos x,\\quad \\sin(-x) = -\\sin x",
    "kind": "derived",
    "essence": "Góc \\(-x\\) cho điểm đối xứng qua \\(Ox\\): hoành độ giữ nguyên, tung độ đổi dấu.",
    "steps": [
     {
      "x": "cos là hàm chẵn: đồ thị đối xứng qua \\(Oy\\)."
     },
     {
      "x": "sin là hàm lẻ: đồ thị đối xứng qua gốc \\(O\\)."
     },
     {
      "x": "\\(\\tan(-x) = \\frac{\\sin(-x)}{\\cos(-x)} = -\\tan x\\): tan cũng lẻ."
     }
    ]
   },
   {
    "name": "Tính tuần hoàn",
    "tex": "\\sin(x + 2\\pi) = \\sin x,\\ \\tan(x + \\pi) = \\tan x",
    "kind": "derived",
    "essence": "Quay thêm một vòng trở về điểm cũ. Với tan, chỉ cần nửa vòng vì hai điểm đối xứng qua \\(O\\) cho cùng tỉ số.",
    "steps": [
     {
      "x": "\\(x + 2\\pi\\) và \\(x\\) có cùng điểm cuối nên sin, cos bằng nhau."
     },
     {
      "x": "\\(x + \\pi\\) cho điểm đối xứng qua \\(O\\): \\(\\sin, \\cos\\) cùng đổi dấu, tỉ số không đổi."
     },
     {
      "x": "Không có số dương nhỏ hơn làm được điều đó, nên chu kì là \\(2\\pi\\) (sin, cos) và \\(\\pi\\) (tan, cot)."
     }
    ]
   },
   {
    "name": "Chu kì của f(bx)",
    "tex": "T = \\frac{2\\pi}{|b|}",
    "kind": "derived",
    "essence": "Góc \\(bx\\) chạy nhanh gấp \\(|b|\\) lần nên hết một vòng nhanh gấp \\(|b|\\) lần.",
    "steps": [
     {
      "t": "\\sin(b(x + T)) = \\sin(bx + bT)",
      "x": ""
     },
     {
      "x": "Cần \\(|b|T = 2\\pi\\), tức \\(T = \\frac{2\\pi}{|b|}\\)."
     }
    ]
   }
  ]
 },
 "11-4": {
  "hint": "\\(\\sin x = \\frac12\\) có bao nhiêu nghiệm trên đường tròn lượng giác trong một vòng? Thêm các vòng quay thì sao?",
  "intro": "Công thức nghiệm của phương trình lượng giác cơ bản đọc ra từ đường tròn: tìm các điểm có tung độ (hay hoành độ) cho trước, rồi cộng các vòng quay.",
  "cards": [
   {
    "name": "Phương trình sin x = sin α",
    "tex": "x = \\alpha + k2\\pi \\ \\text{hoặc}\\ x = \\pi - \\alpha + k2\\pi",
    "kind": "thm",
    "essence": "Đường thẳng nằm ngang \\(y = m\\) cắt đường tròn tại hai điểm đối xứng qua \\(Oy\\).",
    "steps": [
     {
      "x": "\\(|m| > 1\\): đường \\(y = m\\) không cắt đường tròn, vô nghiệm."
     },
     {
      "x": "\\(|m| \\le 1\\): cắt tại điểm ứng với góc \\(\\alpha\\) và điểm đối xứng qua \\(Oy\\), ứng với \\(\\pi - \\alpha\\) (sin bù)."
     },
     {
      "x": "Mọi góc có cùng điểm cuối với hai điểm đó: cộng \\(k2\\pi\\)."
     }
    ]
   },
   {
    "name": "Phương trình cos x = cos α",
    "tex": "x = \\pm\\alpha + k2\\pi",
    "kind": "thm",
    "essence": "Đường thẳng đứng \\(x = m\\) cắt đường tròn tại hai điểm đối xứng qua \\(Ox\\).",
    "steps": [
     {
      "x": "Hai giao điểm ứng với góc \\(\\alpha\\) và \\(-\\alpha\\) (cos đối)."
     },
     {
      "x": "Cộng \\(k2\\pi\\)."
     }
    ]
   },
   {
    "name": "Phương trình tan x = tan α",
    "tex": "x = \\alpha + k\\pi",
    "kind": "thm",
    "essence": "Tan có chu kì \\(\\pi\\), và trên mỗi khoảng độ dài \\(\\pi\\) tan nhận mỗi giá trị đúng một lần.",
    "steps": [
     {
      "x": "Hai góc có cùng tan khi điểm cuối của chúng nằm trên cùng một đường thẳng qua \\(O\\)."
     },
     {
      "x": "Đường thẳng qua \\(O\\) cắt đường tròn tại hai điểm đối xứng qua \\(O\\), hơn kém nhau \\(\\pi\\)."
     }
    ]
   },
   {
    "name": "Góc là một biểu thức",
    "tex": "\\sin(ax + b) = m",
    "kind": "rule",
    "essence": "Coi cả biểu thức là một góc, giải theo góc đó, rồi tìm \\(x\\). Phần \\(k2\\pi\\) cũng phải chia cho \\(a\\).",
    "steps": [
     {
      "x": "\\(ax + b = \\alpha + k2\\pi\\) suy ra \\(x = \\frac{\\alpha - b}{a} + k\\frac{2\\pi}{a}\\)."
     }
    ]
   }
  ]
 },
 "11-5": {
  "hint": "Dãy 1, 4, 7, 10, ... được tạo ra theo quy luật nào? Có thể viết ngay số thứ 100 mà không cần viết hết các số trước không?",
  "intro": "Dãy số là một hàm số mà biến chỉ nhận các số nguyên dương. Các khái niệm tăng, giảm, bị chặn đều mượn từ hàm số.",
  "cards": [
   {
    "name": "Dãy số",
    "tex": "u: \\mathbb N^* \\to \\mathbb R,\\ n \\mapsto u_n",
    "kind": "def",
    "essence": "Mỗi vị trí \\(n\\) cho đúng một số \\(u_n\\). Đồ thị là các điểm rời nhau \\((n;\\,u_n)\\)."
   },
   {
    "name": "Dãy tăng, giảm",
    "tex": "u_{n+1} - u_n > 0\\ \\forall n \\Rightarrow \\text{tăng}",
    "kind": "def",
    "essence": "So mỗi số hạng với số liền sau. Vì \\(n\\) nhảy từng bước 1, chỉ cần so các số hạng kề nhau.",
    "steps": [
     {
      "x": "Xét hiệu \\(u_{n+1} - u_n\\): luôn dương thì dãy tăng, luôn âm thì dãy giảm."
     },
     {
      "x": "Với dãy dương có thể so thương \\(\\frac{u_{n+1}}{u_n}\\) với 1."
     },
     {
      "x": "Ví dụ \\(u_n = \\frac{n}{n + 1}\\): \\(u_{n+1} - u_n = \\frac{1}{(n + 1)(n + 2)} > 0\\), dãy tăng."
     }
    ]
   },
   {
    "name": "Dãy bị chặn",
    "tex": "m \\le u_n \\le M\\ \\forall n",
    "kind": "def",
    "essence": "Mọi số hạng nằm trong một khoảng cố định.",
    "steps": [
     {
      "x": "\\(u_n = \\frac{n}{n + 1} = 1 - \\frac{1}{n + 1}\\)."
     },
     {
      "x": "\\(n \\ge 1\\) nên \\(0 < \\frac{1}{n + 1} \\le \\frac12\\), suy ra \\(\\frac12 \\le u_n < 1\\): dãy bị chặn."
     }
    ]
   }
  ]
 },
 "11-6": {
  "hint": "Mỗi tháng bỏ ống thêm đúng 50 nghìn. Số tiền sau tháng thứ n là bao nhiêu? Tổng số tiền của cả năm tính nhanh thế nào?",
  "intro": "Cấp số cộng là dãy cộng thêm một số cố định mỗi bước. Công thức số hạng và công thức tổng đều chứng minh được bằng lập luận ngắn.",
  "cards": [
   {
    "name": "Số hạng tổng quát",
    "tex": "u_n = u_1 + (n - 1)d",
    "kind": "derived",
    "essence": "Từ \\(u_1\\) tới \\(u_n\\) phải cộng \\(d\\) đúng \\(n - 1\\) lần.",
    "steps": [
     {
      "t": "u_2 = u_1 + d,\\ u_3 = u_1 + 2d,\\ \\ldots",
      "x": ""
     },
     {
      "x": "Mỗi bước thêm một \\(d\\); tới \\(u_n\\) đã qua \\(n - 1\\) bước."
     }
    ]
   },
   {
    "name": "Ba số hạng liên tiếp",
    "tex": "u_k = \\frac{u_{k-1} + u_{k+1}}{2}",
    "kind": "derived",
    "essence": "Số ở giữa cách đều hai số bên cạnh một khoảng \\(d\\).",
    "steps": [
     {
      "t": "u_{k-1} + u_{k+1} = (u_k - d) + (u_k + d) = 2u_k",
      "x": ""
     }
    ]
   },
   {
    "name": "Tổng n số hạng đầu",
    "tex": "S_n = \\frac{n(u_1 + u_n)}{2}",
    "kind": "thm",
    "essence": "Cách của Gauss: viết tổng xuôi và ngược rồi cộng theo cột, mỗi cột đều bằng \\(u_1 + u_n\\).",
    "steps": [
     {
      "t": "S_n = u_1 + u_2 + \\cdots + u_n",
      "x": ""
     },
     {
      "t": "S_n = u_n + u_{n-1} + \\cdots + u_1",
      "x": "Viết ngược."
     },
     {
      "x": "\\(u_k + u_{n+1-k} = u_1 + u_n\\) với mọi \\(k\\): số đầu tăng \\(d\\) bao nhiêu thì số sau giảm \\(d\\) bấy nhiêu."
     },
     {
      "t": "2S_n = n(u_1 + u_n)",
      "x": "Cộng theo cột, có \\(n\\) cột."
     },
     {
      "x": "Thay \\(u_n = u_1 + (n - 1)d\\) được \\(S_n = \\frac{n[2u_1 + (n - 1)d]}{2}\\)."
     }
    ]
   }
  ]
 },
 "11-7": {
  "hint": "Một tờ giấy gấp đôi thì dày gấp đôi. Gấp 10 lần thì dày gấp bao nhiêu lần ban đầu? Quy luật này khác gì cộng thêm một số mỗi lần?",
  "intro": "Cấp số nhân là dãy nhân với một số cố định mỗi bước. Công thức tổng có được bằng một mẹo: nhân tổng với \\(q\\) rồi trừ.",
  "cards": [
   {
    "name": "Số hạng tổng quát",
    "tex": "u_n = u_1q^{n-1}",
    "kind": "derived",
    "essence": "Từ \\(u_1\\) tới \\(u_n\\) phải nhân với \\(q\\) đúng \\(n - 1\\) lần."
   },
   {
    "name": "Ba số hạng liên tiếp",
    "tex": "u_k^2 = u_{k-1}u_{k+1}",
    "kind": "derived",
    "essence": "Số ở giữa là trung bình nhân của hai số bên cạnh.",
    "steps": [
     {
      "t": "u_{k-1}u_{k+1} = \\frac{u_k}{q}\\cdot u_kq = u_k^2",
      "x": ""
     }
    ]
   },
   {
    "name": "Tổng n số hạng đầu",
    "tex": "S_n = \\frac{u_1(1 - q^n)}{1 - q}\\ (q \\ne 1)",
    "kind": "thm",
    "essence": "Nhân tổng với \\(q\\) thì dãy dịch đi một vị trí. Trừ hai tổng, mọi số hạng ở giữa triệt tiêu.",
    "steps": [
     {
      "t": "S_n = u_1 + u_1q + \\cdots + u_1q^{n-1}",
      "x": ""
     },
     {
      "t": "qS_n = u_1q + u_1q^2 + \\cdots + u_1q^n",
      "x": ""
     },
     {
      "t": "S_n - qS_n = u_1 - u_1q^n",
      "x": "Các số hạng chung triệt tiêu."
     },
     {
      "t": "S_n = \\frac{u_1(1 - q^n)}{1 - q}",
      "x": "Chia cho \\(1 - q \\ne 0\\)."
     },
     {
      "x": "\\(q = 1\\): mọi số hạng bằng \\(u_1\\), \\(S_n = nu_1\\)."
     }
    ]
   },
   {
    "name": "Lãi kép",
    "tex": "A_n = A(1 + r)^n",
    "kind": "derived",
    "essence": "Mỗi kì, tiền nhân thêm \\(1 + r\\): số tiền sau mỗi kì lập thành cấp số nhân công bội \\(1 + r\\)."
   }
  ]
 },
 "11-8": {
  "hint": "Lớp em có 40 bạn, chiều cao ai cũng khác nhau. Liệt kê đủ 40 số thì khó nhìn. Có cách nào gom lại để thấy ngay đa số các bạn cao khoảng bao nhiêu không?",
  "intro": "Ghép nhóm là gom các giá trị gần nhau vào từng khoảng. Ta đổi độ chính xác lấy cái nhìn tổng quát, nên mọi số đo tính sau đó đều là xấp xỉ.",
  "cards": [
   {
    "name": "Nhóm và tần số",
    "tex": "[u_i;\\ u_{i+1}),\\quad n = n_1 + n_2 + \\cdots + n_k",
    "kind": "def",
    "essence": "Mỗi giá trị thuộc đúng một nhóm vì mút phải không thuộc nhóm, nên cộng tần số các nhóm được đúng cỡ mẫu."
   },
   {
    "name": "Giá trị đại diện",
    "tex": "c_i = \\frac{u_i + u_{i+1}}{2}",
    "kind": "def",
    "essence": "Không biết từng giá trị trong nhóm, ta coi chúng nằm đều quanh giữa nhóm, nên lấy trung điểm làm đại diện.",
    "steps": [
     {
      "x": "Nếu các giá trị trải đều trong \\([u_i;\\ u_{i+1})\\), trung bình của chúng gần trung điểm."
     },
     {
      "x": "Đó là giả thiết, nên kết quả tính từ \\(c_i\\) chỉ xấp xỉ."
     }
    ]
   },
   {
    "name": "Nhóm số nguyên",
    "tex": "[40;\\ 49] \\to [39{,}5;\\ 49{,}5)",
    "kind": "rule",
    "essence": "Số nguyên 49 và 50 cách nhau một khoảng trống. Lùi mút đi 0,5 để các nhóm nối liền nhau mà không đổi giá trị nào sang nhóm khác."
   }
  ]
 },
 "11-9": {
  "hint": "Chỉ có bảng ghép nhóm, không biết từng giá trị. Em ước lượng trung vị thế nào: nó nằm ở nhóm nào, và ở đâu trong nhóm đó?",
  "intro": "Các công thức của bài đều dựa trên một giả thiết: trong mỗi nhóm, các giá trị trải đều. Với giả thiết đó, trung vị và mốt là phép nội suy tuyến tính trong một nhóm.",
  "cards": [
   {
    "name": "Số trung bình",
    "tex": "\\bar x = \\frac{n_1c_1 + n_2c_2 + \\cdots + n_kc_k}{n}",
    "kind": "derived",
    "essence": "Thay mỗi giá trị trong nhóm bằng giá trị đại diện của nhóm rồi tính trung bình như mẫu không ghép nhóm.",
    "steps": [
     {
      "x": "Nhóm \\(i\\) có \\(n_i\\) giá trị, mỗi giá trị coi như bằng \\(c_i\\): tổng của nhóm là \\(n_ic_i\\)."
     },
     {
      "x": "Cộng tổng các nhóm rồi chia cho cỡ mẫu \\(n\\)."
     }
    ]
   },
   {
    "name": "Trung vị",
    "tex": "M_e = u_m + \\frac{\\frac n2 - C}{n_m}\\cdot h",
    "kind": "thm",
    "essence": "Đi từ mút trái của nhóm chứa trung vị một đoạn tỉ lệ với số giá trị còn thiếu để đủ một nửa mẫu.",
    "steps": [
     {
      "x": "Trước nhóm \\([u_m;\\ u_{m+1})\\) đã có \\(C\\) giá trị. Cần thêm \\(\\frac n2 - C\\) giá trị nữa để đủ một nửa."
     },
     {
      "x": "Nhóm có \\(n_m\\) giá trị trải đều trên độ dài \\(h\\): mỗi giá trị chiếm \\(\\frac{h}{n_m}\\)."
     },
     {
      "x": "Vậy phải đi thêm \\(\\left(\\frac n2 - C\\right)\\cdot\\frac{h}{n_m}\\) tính từ \\(u_m\\)."
     },
     {
      "x": "Tứ phân vị: làm hệt vậy với \\(\\frac n4\\) và \\(\\frac{3n}{4}\\)."
     }
    ]
   },
   {
    "name": "Mốt",
    "tex": "M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\\cdot h",
    "kind": "rule",
    "essence": "Mốt nằm trong nhóm đông nhất, lệch về phía nhóm kề bên đông hơn. Khoảng cách tới hai mút chia theo tỉ lệ độ chênh với hai nhóm bên cạnh.",
    "steps": [
     {
      "x": "Nếu hai nhóm kề bên có tần số bằng nhau thì công thức cho đúng trung điểm của nhóm."
     },
     {
      "x": "Nhóm bên trái đông hơn: \\(n_m - n_{m-1}\\) nhỏ hơn nên mốt lệch về bên trái."
     },
     {
      "x": "Đây là quy ước ước lượng (vẽ hai đường chéo trên biểu đồ cột), không phải định lí."
     }
    ]
   }
  ]
 },
 "11-10": {
  "hint": "Ba chân của chiếc kiềng luôn đứng vững, còn bàn bốn chân đôi khi bị cập kênh. Vì sao?",
  "intro": "Hình học không gian bắt đầu từ vài tính chất thừa nhận (không chứng minh). Mọi phương pháp tìm giao tuyến, giao điểm đều suy ra từ chúng.",
  "cards": [
   {
    "name": "Các tính chất thừa nhận",
    "tex": "\\text{3 điểm không thẳng hàng} \\Rightarrow \\text{đúng 1 mặt phẳng}",
    "kind": "ax",
    "essence": "Đây là điểm xuất phát, giống như tiên đề của hình học phẳng. Ta không chứng minh mà dùng chúng để chứng minh mọi điều khác."
   },
   {
    "name": "Ba cách xác định mặt phẳng",
    "tex": "(A, d),\\ (a, b)\\ \\text{cắt nhau}",
    "kind": "derived",
    "essence": "Hai cách sau đều quy về ba điểm không thẳng hàng.",
    "steps": [
     {
      "x": "Đường thẳng \\(d\\) và điểm \\(A \\notin d\\): lấy hai điểm \\(B, C\\) trên \\(d\\), có ba điểm \\(A, B, C\\) không thẳng hàng."
     },
     {
      "x": "Hai đường \\(a, b\\) cắt nhau tại \\(O\\): lấy thêm \\(A \\in a\\), \\(B \\in b\\) khác \\(O\\), được ba điểm không thẳng hàng."
     }
    ]
   },
   {
    "name": "Tìm giao tuyến",
    "tex": "(P)\\cap(Q) = AB",
    "kind": "rule",
    "essence": "Giao tuyến là đường thẳng, mà một đường thẳng được xác định bởi hai điểm. Nên chỉ cần hai điểm chung."
   },
   {
    "name": "Tìm giao điểm của d và (P)",
    "tex": "d\\subset(Q),\\ (Q)\\cap(P) = \\Delta,\\ d\\cap\\Delta = I",
    "kind": "rule",
    "essence": "Trong không gian, \\(d\\) và một đường thẳng của \\((P)\\) thường chéo nhau. Mặt phẳng phụ \\((Q)\\) đưa bài toán về hình phẳng.",
    "steps": [
     {
      "x": "\\(d\\) và \\(\\Delta\\) cùng nằm trong \\((Q)\\) nên cắt nhau được (nếu không song song)."
     },
     {
      "x": "\\(I \\in \\Delta \\subset (P)\\) và \\(I \\in d\\), nên \\(I\\) là điểm chung của \\(d\\) và \\((P)\\)."
     }
    ]
   }
  ]
 },
 "11-11": {
  "hint": "Hai đường thẳng không cắt nhau thì có chắc là song song không? Hãy nghĩ tới một đường ray và một đường dây điện vắt ngang phía trên.",
  "intro": "Trong không gian, hai đường thẳng không cắt nhau có thể song song hoặc chéo nhau. Song song phải thêm điều kiện cùng nằm trong một mặt phẳng.",
  "cards": [
   {
    "name": "Song song và chéo nhau",
    "tex": "a\\parallel b \\iff \\text{đồng phẳng, không điểm chung}",
    "kind": "def",
    "essence": "Trong mặt phẳng, không cắt nhau là song song. Trong không gian có thêm trường hợp chéo nhau, nên định nghĩa song song phải đòi đồng phẳng."
   },
   {
    "name": "Định lí ba giao tuyến",
    "tex": "\\text{đồng quy hoặc đôi một song song}",
    "kind": "thm",
    "essence": "Hai giao tuyến bất kì cùng nằm trong một mặt phẳng nên chỉ có thể cắt nhau hoặc song song.",
    "steps": [
     {
      "x": "Gọi \\(a = (Q)\\cap(R)\\), \\(b = (R)\\cap(P)\\), \\(c = (P)\\cap(Q)\\)."
     },
     {
      "x": "\\(a, b\\) cùng nằm trong \\((R)\\). Nếu chúng cắt nhau tại \\(I\\) thì \\(I \\in (P)\\cap(Q)\\), tức \\(I \\in c\\): ba đường đồng quy."
     },
     {
      "x": "Nếu \\(a\\parallel b\\), giả sử \\(c\\) cắt \\(a\\) tại \\(J\\) thì như trên \\(J \\in b\\), mâu thuẫn. Vậy \\(c\\) cũng song song với \\(a\\), \\(b\\)."
     }
    ]
   },
   {
    "name": "Hệ quả",
    "tex": "a\\parallel b,\\ a\\subset(P),\\ b\\subset(Q) \\Rightarrow c\\parallel a",
    "kind": "derived",
    "essence": "Áp dụng định lí ba giao tuyến cho \\((P)\\), \\((Q)\\) và mặt phẳng chứa \\(a, b\\). Hai giao tuyến \\(a, b\\) song song nên giao tuyến thứ ba cũng song song."
   },
   {
    "name": "Bắc cầu",
    "tex": "a\\parallel c,\\ b\\parallel c \\Rightarrow a\\parallel b",
    "kind": "thm",
    "essence": "Suy từ hệ quả trên: mặt phẳng chứa \\(a, c\\) và mặt phẳng chứa \\(b, c\\) cắt nhau theo \\(c\\).",
    "steps": [
     {
      "x": "Lấy \\(M \\in b\\), mặt phẳng \\((a, M)\\) cắt mặt phẳng \\((b, c)\\) theo giao tuyến \\(b'\\) qua \\(M\\)."
     },
     {
      "x": "Theo hệ quả, \\(b'\\parallel c\\). Qua \\(M\\) chỉ có một đường song song với \\(c\\), nên \\(b' = b\\)."
     },
     {
      "x": "Vậy \\(b\\) nằm trong mặt phẳng chứa \\(a\\) và song song với \\(a\\)."
     }
    ]
   }
  ]
 },
 "11-12": {
  "hint": "Thước kẻ đặt nằm trên bàn, rồi nhấc thước lên cao song song với mép bàn. Thước có điểm chung nào với mặt bàn không?",
  "intro": "Muốn biết đường thẳng có song song với mặt phẳng hay không, ta không cần xét vô số điểm. Chỉ cần tìm một đường thẳng trong mặt phẳng song song với nó.",
  "cards": [
   {
    "name": "Ba vị trí tương đối",
    "tex": "d\\subset(P),\\ d\\cap(P) = \\{I\\},\\ d\\parallel(P)",
    "kind": "def",
    "essence": "Phân loại theo số điểm chung: vô số, một, hoặc không có. Nếu có hai điểm chung thì cả đường thẳng nằm trong mặt phẳng (tính chất thừa nhận)."
   },
   {
    "name": "Điều kiện song song",
    "tex": "d\\not\\subset(P),\\ d\\parallel a\\subset(P) \\Rightarrow d\\parallel(P)",
    "kind": "thm",
    "essence": "Mọi điểm chung của \\(d\\) và \\((P)\\) phải nằm trên \\(a\\), mà \\(d\\) không cắt \\(a\\).",
    "steps": [
     {
      "x": "Gọi \\((Q)\\) là mặt phẳng chứa hai đường song song \\(d\\) và \\(a\\)."
     },
     {
      "x": "Giả sử \\(d\\) cắt \\((P)\\) tại \\(I\\). Khi đó \\(I\\) thuộc cả \\((P)\\) và \\((Q)\\), nên \\(I\\) thuộc giao tuyến \\(a\\)."
     },
     {
      "x": "Vậy \\(I\\) là điểm chung của \\(d\\) và \\(a\\), trái với \\(d\\parallel a\\). Do đó \\(d\\parallel(P)\\)."
     }
    ]
   },
   {
    "name": "Giao tuyến song song",
    "tex": "d\\parallel(P),\\ d\\subset(Q) \\Rightarrow (Q)\\cap(P)\\parallel d",
    "kind": "thm",
    "essence": "Giao tuyến và \\(d\\) cùng nằm trong \\((Q)\\) mà không thể cắt nhau.",
    "steps": [
     {
      "x": "Giao tuyến \\(\\Delta\\) nằm trong \\((P)\\), mà \\(d\\) không có điểm chung với \\((P)\\)."
     },
     {
      "x": "Hai đường đồng phẳng không có điểm chung thì song song."
     }
    ]
   }
  ]
 },
 "11-13": {
  "hint": "Sàn nhà và trần nhà không bao giờ gặp nhau. Một bức tường cắt cả hai: hai đường giao của tường với sàn và trần trông như thế nào?",
  "intro": "Hai mặt phẳng song song là không có điểm chung. Dấu hiệu nhận biết và định lí Thalès đều quy về các kết quả của bài trước.",
  "cards": [
   {
    "name": "Điều kiện song song",
    "tex": "a, b\\subset(P)\\ \\text{cắt nhau},\\ a, b\\parallel(Q) \\Rightarrow (P)\\parallel(Q)",
    "kind": "thm",
    "essence": "Nếu \\((P)\\) cắt \\((Q)\\) thì giao tuyến phải song song với cả hai đường cắt nhau \\(a, b\\), điều không thể.",
    "steps": [
     {
      "x": "Giả sử \\((P)\\) cắt \\((Q)\\) theo giao tuyến \\(c\\)."
     },
     {
      "x": "\\(a\\parallel(Q)\\), \\(a\\subset(P)\\) nên \\(c\\parallel a\\). Tương tự \\(c\\parallel b\\)."
     },
     {
      "x": "Khi đó \\(a\\parallel b\\) (bắc cầu) hoặc trùng nhau, trái giả thiết cắt nhau."
     }
    ]
   },
   {
    "name": "Hai giao tuyến song song",
    "tex": "(P)\\parallel(Q) \\Rightarrow (R)\\cap(P)\\parallel(R)\\cap(Q)",
    "kind": "thm",
    "essence": "Hai giao tuyến cùng nằm trong \\((R)\\), lại nằm trên hai mặt phẳng không có điểm chung, nên không thể cắt nhau."
   },
   {
    "name": "Định lí Thalès trong không gian",
    "tex": "\\frac{AB}{A' B'} = \\frac{BC}{B' C'} = \\frac{AC}{A' C'}",
    "kind": "thm",
    "essence": "Đưa về Thalès phẳng bằng một đường thẳng phụ nối hai cát tuyến.",
    "steps": [
     {
      "x": "Cát tuyến \\(d\\) cắt ba mặt tại \\(A, B, C\\); cát tuyến \\(d'\\) cắt tại \\(A', B', C'\\)."
     },
     {
      "x": "Nối \\(AC'\\), cắt mặt giữa tại \\(M\\)."
     },
     {
      "x": "Mặt phẳng \\((d, AC')\\) cắt hai mặt song song theo \\(BM\\parallel CC'\\): \\(\\frac{AB}{BC} = \\frac{AM}{MC'}\\)."
     },
     {
      "x": "Mặt phẳng \\((d', AC')\\) cho \\(MB'\\parallel AA'\\): \\(\\frac{AM}{MC'} = \\frac{A' B'}{B' C'}\\)."
     }
    ]
   }
  ]
 },
 "11-14": {
  "hint": "Bóng của một khung cửa sổ hình chữ nhật in trên sàn dưới nắng có còn là hình chữ nhật không? Những gì của khung cửa được giữ nguyên trong bóng?",
  "intro": "Phép chiếu song song là cách nắng in bóng. Nó giữ song song và tỉ số trên cùng một phương, nhưng làm đổi độ dài và góc. Đó là lí do ta vẽ hình không gian lên giấy theo quy tắc riêng.",
  "cards": [
   {
    "name": "Phép chiếu song song",
    "tex": "M \\mapsto M',\\ MM'\\parallel l",
    "kind": "def",
    "essence": "Mỗi điểm trượt theo phương cố định \\(l\\) cho tới khi chạm mặt phẳng chiếu."
   },
   {
    "name": "Giữ thẳng hàng",
    "tex": "A, B, C\\ \\text{thẳng hàng} \\Rightarrow A', B', C'\\ \\text{thẳng hàng}",
    "kind": "thm",
    "essence": "Các đường chiếu của những điểm trên đường thẳng \\(d\\) lấp đầy một mặt phẳng, mặt phẳng này cắt mặt chiếu theo một đường thẳng.",
    "steps": [
     {
      "x": "Các đường qua các điểm của \\(d\\) và song song với \\(l\\) tạo thành mặt phẳng \\((Q)\\) chứa \\(d\\)."
     },
     {
      "x": "\\((Q)\\cap(P)\\) là một đường thẳng, chứa mọi hình chiếu."
     }
    ]
   },
   {
    "name": "Giữ tỉ số trên một đường",
    "tex": "\\frac{A' B'}{B' C'} = \\frac{AB}{BC}",
    "kind": "thm",
    "essence": "Các đường chiếu \\(AA', BB', CC'\\) song song nên Thalès phẳng giữ tỉ số.",
    "steps": [
     {
      "x": "Trong mặt phẳng \\((Q)\\), ba đường song song chắn trên \\(d\\) và trên hình chiếu \\(d'\\) các đoạn tỉ lệ."
     },
     {
      "x": "Hệ quả: trung điểm chiếu thành trung điểm, hình bình hành chiếu thành hình bình hành."
     }
    ]
   },
   {
    "name": "Không giữ độ dài, góc",
    "tex": "AB \\ne A' B'\\ \\text{nói chung}",
    "kind": "derived",
    "essence": "Nghiêng đoạn thẳng so với mặt chiếu thì bóng ngắn lại hoặc dài ra, nên hình vuông có thể thành hình bình hành bất kì."
   }
  ]
 },
 "11-15": {
  "hint": "Đi từ cửa tới bảng, mỗi bước đi được nửa quãng còn lại. Em có bao giờ tới được bảng không? Tổng các bước đi gần tới số nào?",
  "intro": "Giới hạn của dãy số trả lời câu hỏi: khi \\(n\\) rất lớn, \\(u_n\\) tiến sát tới đâu. Các công thức đều dựa trên định nghĩa \"nhỏ hơn mọi số dương cho trước\".",
  "cards": [
   {
    "name": "Giới hạn 0",
    "tex": "\\lim u_n = 0",
    "kind": "def",
    "essence": "\\(|u_n|\\) rồi sẽ nhỏ hơn mọi số dương \\(\\varepsilon\\) mà ta chọn, chọn nhỏ bao nhiêu cũng được, miễn là \\(n\\) đủ lớn."
   },
   {
    "name": "Hai giới hạn cơ bản",
    "tex": "\\lim\\frac{1}{n^k} = 0,\\quad \\lim q^n = 0\\ (|q| < 1)",
    "kind": "thm",
    "essence": "Chỉ ra được từ số hạng nào trở đi thì \\(|u_n| < \\varepsilon\\).",
    "steps": [
     {
      "x": "\\(\\frac{1}{n^k} \\le \\frac1n < \\varepsilon\\) khi \\(n > \\frac1\\varepsilon\\)."
     },
     {
      "x": "Với \\(0 < |q| < 1\\): \\(|q|^n < \\varepsilon \\iff n > \\log_{|q|}\\varepsilon\\) (đổi chiều vì cơ số nhỏ hơn 1)."
     },
     {
      "x": "Vậy mọi \\(\\varepsilon\\) đều có ngưỡng \\(n\\), hai dãy có giới hạn 0."
     }
    ]
   },
   {
    "name": "Phép toán giới hạn",
    "tex": "\\lim(u_n + v_n) = a + b",
    "kind": "thm",
    "essence": "Sai số của tổng không quá tổng các sai số.",
    "steps": [
     {
      "t": "|(u_n + v_n) - (a + b)| \\le |u_n - a| + |v_n - b|",
      "x": ""
     },
     {
      "x": "Từ một chỗ nào đó, mỗi số hạng bên phải nhỏ hơn \\(\\frac\\varepsilon2\\), nên tổng nhỏ hơn \\(\\varepsilon\\)."
     },
     {
      "x": "Tích, thương chứng minh tương tự, dùng thêm việc dãy hội tụ thì bị chặn."
     }
    ]
   },
   {
    "name": "Cấp số nhân lùi vô hạn",
    "tex": "S = \\frac{u_1}{1 - q}\\ (|q| < 1)",
    "kind": "derived",
    "essence": "Lấy giới hạn của tổng \\(n\\) số hạng đầu, phần \\(q^n\\) tiến về 0.",
    "steps": [
     {
      "t": "S_n = \\frac{u_1(1 - q^n)}{1 - q}",
      "x": "Tổng \\(n\\) số hạng đầu (bài cấp số nhân)."
     },
     {
      "x": "\\(|q| < 1\\) nên \\(q^n \\to 0\\)."
     },
     {
      "t": "S = \\lim S_n = \\frac{u_1}{1 - q}",
      "x": ""
     }
    ]
   },
   {
    "name": "Phân thức theo n",
    "tex": "\\lim\\frac{2n^2 + 1}{3n^2 - n} = \\frac23",
    "kind": "rule",
    "essence": "Chia tử và mẫu cho lũy thừa cao nhất ở mẫu để mọi số hạng thừa thành dạng \\(\\frac{c}{n^k} \\to 0\\)."
   }
  ]
 },
 "11-16": {
  "hint": "Hàm \\(f(x) = \\frac{x^2 - 1}{x - 1}\\) không xác định tại \\(x = 1\\). Khi \\(x\\) tiến sát 1 thì \\(f(x)\\) tiến sát số nào? Thử tính với \\(x = 0{,}99\\) và \\(x = 1{,}01\\).",
  "intro": "Giới hạn hàm số được định nghĩa qua giới hạn dãy số: cho \\(x\\) chạy theo mọi dãy dần tới \\(x_0\\). Nhờ đó các phép toán giới hạn của dãy chuyển sang hàm số.",
  "cards": [
   {
    "name": "Giới hạn tại một điểm",
    "tex": "\\lim_{x\\to x_0}f(x) = L",
    "kind": "def",
    "essence": "Không quan tâm \\(f(x_0)\\) bằng bao nhiêu, thậm chí có xác định hay không; chỉ xét các giá trị của \\(f\\) khi \\(x\\) đến gần \\(x_0\\)."
   },
   {
    "name": "Phép toán và thay trực tiếp",
    "tex": "\\lim_{x\\to x_0}P(x) = P(x_0)",
    "kind": "derived",
    "essence": "Mọi dãy \\(x_n \\to x_0\\) đều cho \\(x_n^k \\to x_0^k\\) (phép toán giới hạn dãy), nên đa thức dần tới giá trị tại \\(x_0\\).",
    "steps": [
     {
      "x": "\\(\\lim x_n = x_0\\) suy ra \\(\\lim x_n^k = x_0^k\\) (tích các giới hạn)."
     },
     {
      "x": "Cộng các số hạng của đa thức: \\(\\lim P(x_n) = P(x_0)\\)."
     },
     {
      "x": "Phân thức có mẫu khác 0 tại \\(x_0\\): dùng giới hạn của thương."
     }
    ]
   },
   {
    "name": "Giới hạn một bên",
    "tex": "\\lim_{x\\to x_0}f = L \\iff \\lim_{x\\to x_0^-}f = \\lim_{x\\to x_0^+}f = L",
    "kind": "thm",
    "essence": "Đến gần \\(x_0\\) có hai phía. Có giới hạn khi hai phía cùng dẫn tới một số."
   },
   {
    "name": "Dạng 0/0",
    "tex": "\\frac{(x - x_0)A(x)}{(x - x_0)B(x)} = \\frac{A(x)}{B(x)}\\ (x \\ne x_0)",
    "kind": "rule",
    "essence": "Giới hạn không dùng giá trị tại \\(x_0\\), nên được rút gọn nhân tử \\(x - x_0\\) (khác 0 khi \\(x \\ne x_0\\)) rồi thay trực tiếp."
   }
  ]
 },
 "11-17": {
  "hint": "Em vẽ đồ thị \\(y = x^2\\) mà không nhấc bút. Với \\(y = \\frac1x\\) thì phải nhấc bút ở đâu?",
  "intro": "Liên tục là \"giới hạn bằng giá trị\": đồ thị không bị đứt tại điểm đó. Tính chất giá trị trung gian nói rằng một đường liền đi từ dưới lên trên trục hoành thì phải cắt trục.",
  "cards": [
   {
    "name": "Liên tục tại một điểm",
    "tex": "\\lim_{x\\to x_0}f(x) = f(x_0)",
    "kind": "def",
    "essence": "Gồm ba điều: \\(f\\) xác định tại \\(x_0\\), có giới hạn tại \\(x_0\\), và hai số đó bằng nhau. Thiếu một điều là gián đoạn."
   },
   {
    "name": "Hàm sơ cấp liên tục",
    "tex": "P(x),\\ \\tfrac{P}{Q},\\ \\sin x,\\ \\sqrt x",
    "kind": "derived",
    "essence": "Với đa thức và phân thức, bài giới hạn đã chỉ ra thay trực tiếp được, tức giới hạn bằng giá trị."
   },
   {
    "name": "Tính chất giá trị trung gian",
    "tex": "f(a)f(b) < 0 \\Rightarrow \\exists c\\in(a;\\,b): f(c) = 0",
    "kind": "ax",
    "essence": "Đồ thị liền nét đi từ một điểm dưới trục hoành tới một điểm trên trục thì phải cắt trục. Chương trình thừa nhận định lí này, chứng minh cần tính chất đầy đủ của tập số thực.",
    "steps": [
     {
      "x": "Phải kiểm tra \\(f\\) liên tục trên cả đoạn \\([a;\\,b]\\). Ví dụ \\(\\frac1x\\) trên \\([-1;\\,1]\\) có hai đầu trái dấu nhưng không có nghiệm, vì gián đoạn tại 0."
     }
    ]
   },
   {
    "name": "Tìm tham số",
    "tex": "\\lim_{x\\to x_0^-}f = \\lim_{x\\to x_0^+}f = f(x_0)",
    "kind": "rule",
    "essence": "Hàm cho bởi nhiều công thức: mỗi khúc đã liên tục, chỉ còn chỗ nối. Cho hai giới hạn một bên bằng giá trị tại chỗ nối."
   }
  ]
 },
 "11-18": {
  "hint": "\\(2^3 = 8\\), \\(2^2 = 4\\), \\(2^1 = 2\\). Cứ lùi số mũ đi 1 thì kết quả chia đôi. Theo quy luật đó, \\(2^0\\) và \\(2^{-1}\\) bằng bao nhiêu?",
  "intro": "Mỗi lần mở rộng số mũ (nguyên, hữu tỉ, thực), ta chọn định nghĩa sao cho các quy tắc nhân lũy thừa vẫn còn đúng.",
  "cards": [
   {
    "name": "Mũ 0 và mũ âm",
    "tex": "a^0 = 1,\\ a^{-n} = \\frac{1}{a^n}",
    "kind": "def",
    "essence": "Muốn \\(a^m\\cdot a^n = a^{m + n}\\) còn đúng khi số mũ bằng 0 hay âm thì buộc phải định nghĩa như vậy.",
    "steps": [
     {
      "t": "a^n\\cdot a^0 = a^{n + 0} = a^n \\Rightarrow a^0 = 1",
      "x": ""
     },
     {
      "t": "a^n\\cdot a^{-n} = a^0 = 1 \\Rightarrow a^{-n} = \\frac{1}{a^n}",
      "x": ""
     },
     {
      "x": "Chia cho \\(a^n\\) nên cần \\(a \\ne 0\\)."
     }
    ]
   },
   {
    "name": "Mũ hữu tỉ",
    "tex": "a^{\\frac mn} = \\sqrt[n]{a^m}",
    "kind": "def",
    "essence": "Muốn \\((a^\\alpha)^\\beta = a^{\\alpha\\beta}\\) còn đúng thì \\(a^{\\frac1n}\\) lũy thừa \\(n\\) phải ra \\(a\\), tức là căn bậc \\(n\\) của \\(a\\).",
    "steps": [
     {
      "t": "\\left(a^{\\frac1n}\\right)^n = a^1 = a \\Rightarrow a^{\\frac1n} = \\sqrt[n]a",
      "x": ""
     },
     {
      "t": "a^{\\frac mn} = \\left(a^{\\frac1n}\\right)^m = \\sqrt[n]{a^m}",
      "x": ""
     },
     {
      "x": "Cần \\(a > 0\\) để căn bậc chẵn có nghĩa và kết quả không phụ thuộc cách viết phân số."
     }
    ]
   },
   {
    "name": "Mũ thực",
    "tex": "a^\\alpha = \\lim a^{r_n},\\ r_n\\to\\alpha",
    "kind": "def",
    "essence": "Số vô tỉ được xấp xỉ bằng dãy số hữu tỉ, nên lũy thừa vô tỉ là giới hạn của các lũy thừa hữu tỉ."
   },
   {
    "name": "So sánh lũy thừa",
    "tex": "a > 1:\\ a^\\alpha > a^\\beta \\iff \\alpha > \\beta",
    "kind": "thm",
    "essence": "Với \\(a > 1\\), nhân thêm các thừa số lớn hơn 1 thì kết quả lớn lên.",
    "steps": [
     {
      "x": "\\(a^\\alpha - a^\\beta = a^\\beta(a^{\\alpha - \\beta} - 1)\\)."
     },
     {
      "x": "\\(a > 1\\), \\(\\alpha - \\beta > 0\\) thì \\(a^{\\alpha - \\beta} > 1\\), hiệu dương."
     },
     {
      "x": "Với \\(0 < a < 1\\) thì \\(a^{\\alpha - \\beta} < 1\\): chiều đổi ngược."
     }
    ]
   }
  ]
 },
 "11-19": {
  "hint": "\\(2^? = 32\\). Em tìm số mũ bằng cách nào? Còn \\(2^? = 10\\) thì sao?",
  "intro": "Lôgarit là phép toán ngược của lũy thừa: hỏi số mũ. Mọi quy tắc tính lôgarit là quy tắc nhân lũy thừa viết theo chiều ngược lại.",
  "cards": [
   {
    "name": "Định nghĩa",
    "tex": "\\log_a b = \\alpha \\iff a^\\alpha = b",
    "kind": "def",
    "essence": "Lôgarit cơ số \\(a\\) của \\(b\\) là số mũ phải gắn cho \\(a\\) để được \\(b\\). Cần \\(b > 0\\) vì \\(a^\\alpha\\) luôn dương, và \\(a \\ne 1\\) vì \\(1^\\alpha\\) luôn bằng 1."
   },
   {
    "name": "Lôgarit của tích",
    "tex": "\\log_a(bc) = \\log_a b + \\log_a c",
    "kind": "thm",
    "essence": "Nhân hai lũy thừa cùng cơ số thì cộng số mũ.",
    "steps": [
     {
      "x": "Đặt \\(x = \\log_a b\\), \\(y = \\log_a c\\): \\(b = a^x\\), \\(c = a^y\\)."
     },
     {
      "t": "bc = a^xa^y = a^{x + y}",
      "x": ""
     },
     {
      "x": "\\(\\log_a(bc) = x + y\\). Thương làm tương tự với \\(\\frac{a^x}{a^y} = a^{x - y}\\)."
     }
    ]
   },
   {
    "name": "Lôgarit của lũy thừa",
    "tex": "\\log_a b^\\alpha = \\alpha\\log_a b",
    "kind": "thm",
    "essence": "Lũy thừa của lũy thừa thì nhân số mũ.",
    "steps": [
     {
      "t": "b^\\alpha = (a^x)^\\alpha = a^{\\alpha x}",
      "x": ""
     },
     {
      "x": "Vậy \\(\\log_a b^\\alpha = \\alpha x = \\alpha\\log_a b\\)."
     }
    ]
   },
   {
    "name": "Đổi cơ số",
    "tex": "\\log_a b = \\frac{\\log_c b}{\\log_c a}",
    "kind": "thm",
    "essence": "Lấy lôgarit cơ số \\(c\\) hai vế của \\(a^x = b\\).",
    "steps": [
     {
      "x": "Đặt \\(x = \\log_a b\\): \\(a^x = b\\)."
     },
     {
      "t": "\\log_c a^x = \\log_c b \\Rightarrow x\\log_c a = \\log_c b",
      "x": ""
     },
     {
      "x": "Chia cho \\(\\log_c a \\ne 0\\). Cho \\(c = b\\) được \\(\\log_a b = \\frac{1}{\\log_b a}\\)."
     }
    ]
   }
  ]
 },
 "11-20": {
  "hint": "Một tế bào cứ 1 giờ phân đôi một lần. Số tế bào sau \\(x\\) giờ là bao nhiêu? Ngược lại, muốn có 1000 tế bào thì cần bao nhiêu giờ?",
  "intro": "Hàm mũ và hàm lôgarit là hai hàm ngược nhau. Tính chất của hàm lôgarit (tập xác định, đơn điệu, đồ thị) đọc ra trực tiếp từ hàm mũ.",
  "cards": [
   {
    "name": "Hàm số mũ",
    "tex": "y = a^x,\\ \\mathbb R \\to (0;\\,+\\infty)",
    "kind": "def",
    "essence": "Xác định với mọi \\(x\\) nhờ định nghĩa lũy thừa với số mũ thực. Luôn dương, đi qua \\((0;\\,1)\\) vì \\(a^0 = 1\\).",
    "steps": [
     {
      "x": "Đồng biến khi \\(a > 1\\), nghịch biến khi \\(0 < a < 1\\): đó chính là tính chất so sánh lũy thừa ở bài trước."
     }
    ]
   },
   {
    "name": "Hàm số lôgarit",
    "tex": "y = \\log_a x,\\ (0;\\,+\\infty) \\to \\mathbb R",
    "kind": "derived",
    "essence": "Hàm ngược của \\(y = a^x\\): đổi vai trò của \\(x\\) và \\(y\\).",
    "steps": [
     {
      "x": "\\(y = \\log_a x \\iff x = a^y\\). Vì \\(a^y > 0\\) nên chỉ xác định khi \\(x > 0\\)."
     },
     {
      "x": "Đi qua \\((1;\\,0)\\) vì \\(a^0 = 1\\)."
     },
     {
      "x": "Cùng chiều biến thiên với \\(a^x\\): \\(a > 1\\) thì \\(x\\) lớn hơn ứng với số mũ lớn hơn."
     }
    ]
   },
   {
    "name": "Hai đồ thị đối xứng",
    "tex": "y = a^x\\ \\text{và}\\ y = \\log_a x\\ \\text{đối xứng qua}\\ y = x",
    "kind": "thm",
    "essence": "Điểm \\((p;\\,q)\\) thuộc đồ thị này khi và chỉ khi điểm \\((q;\\,p)\\) thuộc đồ thị kia, và hai điểm đó đối xứng qua đường \\(y = x\\)."
   }
  ]
 },
 "11-21": {
  "hint": "Giải \\(2^x = 8\\) thì dễ. \\(2^x = 5\\) thì sao? Em có thể viết đáp số dưới dạng nào?",
  "intro": "Mọi cách giải đều dựa trên một ý: hàm mũ và hàm lôgarit đơn điệu, nên mỗi giá trị đạt được tại đúng một chỗ, và so sánh giá trị tương đương so sánh biến.",
  "cards": [
   {
    "name": "Phương trình mũ cơ bản",
    "tex": "a^x = b \\iff x = \\log_a b\\ (b > 0)",
    "kind": "thm",
    "essence": "Đây chính là định nghĩa lôgarit. Khi \\(b \\le 0\\), vì \\(a^x > 0\\) nên vô nghiệm."
   },
   {
    "name": "Cùng cơ số",
    "tex": "a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)",
    "kind": "derived",
    "essence": "Hàm \\(a^t\\) đơn điệu nên hai giá trị bằng nhau chỉ khi hai số mũ bằng nhau."
   },
   {
    "name": "Phương trình lôgarit",
    "tex": "\\log_a f = \\log_a g \\iff f = g > 0",
    "kind": "derived",
    "essence": "Hàm lôgarit đơn điệu, nhưng chỉ xác định khi biểu thức dương. Bỏ lôgarit đi thì mất điều kiện, nên phải giữ lại."
   },
   {
    "name": "Bất phương trình",
    "tex": "a > 1:\\ a^f > a^g \\iff f > g;\\quad 0 < a < 1:\\ \\text{đổi chiều}",
    "kind": "derived",
    "essence": "Hàm đồng biến giữ thứ tự, hàm nghịch biến đảo thứ tự. Chỉ cần nhìn cơ số so với 1."
   }
  ]
 },
 "11-22": {
  "hint": "Hai cạnh đối của một hộp phấn không cắt nhau, cũng không song song. Làm sao nói chúng \"lệch nhau\" một góc bao nhiêu?",
  "intro": "Góc giữa hai đường thẳng không cắt nhau được định nghĩa bằng cách dời song song cho chúng gặp nhau. Việc tính luôn quy về một tam giác phẳng.",
  "cards": [
   {
    "name": "Góc giữa hai đường thẳng",
    "tex": "(a, b) = (a', b'),\\ a'\\parallel a,\\ b'\\parallel b",
    "kind": "def",
    "essence": "Dời song song không làm đổi hướng của đường thẳng, nên góc giữa hai hướng không đổi.",
    "steps": [
     {
      "x": "Chọn điểm \\(O\\), kẻ \\(a'\\parallel a\\), \\(b'\\parallel b\\) qua \\(O\\)."
     },
     {
      "x": "Chọn điểm \\(O'\\) khác thì hai cặp đường tương ứng song song, các góc tạo ra bằng nhau (góc có cạnh tương ứng song song)."
     },
     {
      "x": "Lấy góc không tù trong hai góc tạo thành, nên \\(0^\\circ \\le (a, b) \\le 90^\\circ\\)."
     }
    ]
   },
   {
    "name": "Dời song song",
    "tex": "a\\perp b,\\ c\\parallel b \\Rightarrow a\\perp c",
    "kind": "derived",
    "essence": "\\(b\\) và \\(c\\) cùng hướng nên góc với \\(a\\) như nhau."
   },
   {
    "name": "Tính bằng định lí côsin",
    "tex": "\\cos(a, b) = |\\cos\\widehat{BAC}|",
    "kind": "rule",
    "essence": "Sau khi dời về một tam giác, góc trong tam giác có thể tù. Góc giữa hai đường thẳng là góc bù của nó, nên lấy giá trị tuyệt đối của côsin."
   }
  ]
 },
 "11-23": {
  "hint": "Cột cờ dựng thẳng đứng trên sân. Nó vuông góc với mọi đường kẻ trên sân hay chỉ vài đường? Muốn kiểm tra cột có thẳng không, em cần đo ở bao nhiêu hướng?",
  "intro": "Định nghĩa đòi vuông góc với mọi đường thẳng trong mặt phẳng, nhưng chỉ cần kiểm tra hai đường cắt nhau. Định lí ba đường vuông góc là công cụ chính để chứng minh vuông góc.",
  "cards": [
   {
    "name": "Định nghĩa",
    "tex": "d\\perp(P) \\iff d\\perp a\\ \\forall a\\subset(P)",
    "kind": "def",
    "essence": "Đường thẳng \"đứng thẳng\" so với mặt phẳng: không nghiêng về phía nào."
   },
   {
    "name": "Điều kiện vuông góc",
    "tex": "d\\perp a,\\ d\\perp b,\\ a\\cap b \\ne \\varnothing \\Rightarrow d\\perp(P)",
    "kind": "thm",
    "essence": "Mọi hướng trong mặt phẳng là tổ hợp của hai hướng cắt nhau, nên vuông góc với hai hướng thì vuông góc với mọi hướng.",
    "steps": [
     {
      "x": "Gọi \\(\\vec u\\) chỉ phương \\(d\\), \\(\\vec a, \\vec b\\) chỉ phương hai đường cắt nhau."
     },
     {
      "x": "Mọi vectơ \\(\\vec c\\) trong \\((P)\\) viết được \\(\\vec c = x\\vec a + y\\vec b\\) (hai vectơ không cùng phương)."
     },
     {
      "t": "\\vec u\\cdot\\vec c = x\\,\\vec u\\cdot\\vec a + y\\,\\vec u\\cdot\\vec b = 0",
      "x": "Vì \\(\\vec u\\cdot\\vec a = \\vec u\\cdot\\vec b = 0\\)."
     },
     {
      "x": "Vậy \\(d\\) vuông góc với mọi đường trong \\((P)\\)."
     }
    ]
   },
   {
    "name": "Định lí ba đường vuông góc",
    "tex": "a\\perp SM \\iff a\\perp HM",
    "kind": "thm",
    "essence": "\\(a\\) luôn vuông góc với \\(SH\\). Thêm vuông góc với một trong hai đường kia thì vuông góc với cả mặt phẳng \\((SHM)\\).",
    "steps": [
     {
      "x": "\\(SH\\perp(P)\\), \\(a\\subset(P)\\) nên \\(a\\perp SH\\)."
     },
     {
      "x": "Nếu \\(a\\perp HM\\): \\(a\\) vuông góc với hai đường cắt nhau \\(SH, HM\\), nên \\(a\\perp(SHM)\\), suy ra \\(a\\perp SM\\)."
     },
     {
      "x": "Chiều ngược lại làm tương tự với hai đường \\(SH, SM\\)."
     }
    ]
   },
   {
    "name": "Hai đường cùng vuông góc một mặt",
    "tex": "a\\perp(P),\\ b\\perp(P) \\Rightarrow a\\parallel b",
    "kind": "thm",
    "essence": "Qua một điểm chỉ có một đường vuông góc với mặt phẳng, nên hai đường vuông góc đều chỉ một hướng."
   }
  ]
 },
 "11-24": {
  "hint": "Một cây cột nghiêng dưới nắng trưa, bóng in xuống ngay dưới chân. Góc nghiêng của cột so với mặt đất nên đo giữa cột và đường nào?",
  "intro": "Góc giữa đường thẳng và mặt phẳng là góc giữa đường thẳng và bóng vuông góc của nó. Đó là góc nhỏ nhất giữa đường thẳng và mọi đường trong mặt phẳng.",
  "cards": [
   {
    "name": "Phép chiếu vuông góc",
    "tex": "M \\mapsto H,\\ MH\\perp(P)",
    "kind": "def",
    "essence": "Phép chiếu song song có phương chiếu vuông góc với mặt phẳng, như nắng chiếu thẳng đứng."
   },
   {
    "name": "Góc giữa đường và mặt",
    "tex": "(d, (P)) = (d, d')",
    "kind": "def",
    "essence": "\\(d'\\) là hình chiếu của \\(d\\). Trong mọi đường của mặt phẳng, hình chiếu là đường nghiêng ít nhất so với \\(d\\).",
    "steps": [
     {
      "x": "Lấy \\(S \\in d\\), hình chiếu \\(H\\), giao điểm \\(M\\) của \\(d\\) với \\((P)\\)."
     },
     {
      "x": "\\(\\sin\\widehat{SMH} = \\frac{SH}{SM}\\), mà \\(SH\\) là đoạn ngắn nhất từ \\(S\\) tới \\((P)\\)."
     },
     {
      "x": "Với điểm \\(N\\) khác trong \\((P)\\): \\(\\sin\\widehat{SMN} \\ge \\frac{SH}{SM}\\), nên góc với hình chiếu là nhỏ nhất."
     }
    ]
   },
   {
    "name": "Độ dài hình chiếu",
    "tex": "L' = L\\cos\\varphi",
    "kind": "derived",
    "essence": "Đoạn thẳng, hình chiếu của nó và đoạn vuông góc tạo thành tam giác vuông với góc \\(\\varphi\\)."
   }
  ]
 },
 "11-25": {
  "hint": "Mở một quyển sách ra. Độ mở của hai trang sách nên đo bằng góc giữa hai đường nào? Đường mép trên hay đường gì?",
  "intro": "Góc giữa hai mặt phẳng quy về góc giữa hai đường thẳng, mỗi đường nằm trên một mặt và cùng vuông góc với giao tuyến tại một điểm.",
  "cards": [
   {
    "name": "Góc giữa hai mặt phẳng",
    "tex": "((P), (Q)) = (a, b),\\ a\\perp c,\\ b\\perp c",
    "kind": "def",
    "essence": "Hai đường vuông góc với giao tuyến cho đúng độ mở như gáy sách. Lấy điểm khác trên giao tuyến thì được hai đường song song với hai đường cũ, góc không đổi."
   },
   {
    "name": "Điều kiện vuông góc",
    "tex": "a\\subset(P),\\ a\\perp(Q) \\Rightarrow (P)\\perp(Q)",
    "kind": "thm",
    "essence": "Đường \\(a\\) vuông góc với giao tuyến, và đường trong \\((Q)\\) vuông góc với giao tuyến tại chân của \\(a\\) cũng vuông góc với \\(a\\).",
    "steps": [
     {
      "x": "\\(a\\perp(Q)\\) nên \\(a\\perp c\\) (giao tuyến nằm trong \\((Q)\\)) và \\(a\\perp b\\) với \\(b\\subset(Q)\\), \\(b\\perp c\\)."
     },
     {
      "x": "Hai đường \\(a, b\\) đều vuông góc với giao tuyến tại một điểm, và vuông góc với nhau: góc giữa hai mặt là \\(90^\\circ\\)."
     }
    ]
   },
   {
    "name": "Tính góc nhờ hình chiếu",
    "tex": "\\widehat{SMH},\\ SH\\perp(Q),\\ SM\\perp c",
    "kind": "rule",
    "essence": "Theo định lí ba đường vuông góc, \\(SM\\perp c\\) kéo theo \\(HM\\perp c\\), nên \\(SM\\) và \\(HM\\) là hai đường vuông góc với giao tuyến."
   },
   {
    "name": "Giao tuyến vuông góc",
    "tex": "(P)\\perp(R),\\ (Q)\\perp(R) \\Rightarrow (P)\\cap(Q)\\perp(R)",
    "kind": "thm",
    "essence": "Đường qua một điểm của giao tuyến và vuông góc với \\((R)\\) phải nằm trong cả \\((P)\\) lẫn \\((Q)\\), nên trùng với giao tuyến."
   }
  ]
 },
 "11-26": {
  "hint": "Từ một bóng đèn treo trên trần, sợi dây nào ngắn nhất để nối xuống sàn nhà? Dây đó nằm theo phương nào?",
  "intro": "Khoảng cách luôn là độ dài ngắn nhất, và đạt được ở đoạn vuông góc. Mọi khoảng cách giữa các đối tượng song song hay chéo nhau đều quy về khoảng cách từ một điểm tới một mặt.",
  "cards": [
   {
    "name": "Từ điểm tới mặt phẳng",
    "tex": "d(M, (P)) = MH,\\ MH\\perp(P)",
    "kind": "def",
    "essence": "Đoạn vuông góc là ngắn nhất: với điểm \\(N\\) khác trong \\((P)\\), tam giác \\(MHN\\) vuông tại \\(H\\) nên \\(MN > MH\\)."
   },
   {
    "name": "Đối tượng song song",
    "tex": "a\\parallel(P) \\Rightarrow d(a, (P)) = d(A, (P)),\\ A\\in a",
    "kind": "thm",
    "essence": "Mọi điểm của \\(a\\) cách \\((P)\\) bằng nhau: hai đoạn vuông góc từ \\(A, B\\) song song, tạo thành hình chữ nhật."
   },
   {
    "name": "Hai đường chéo nhau",
    "tex": "d(a, b) = d(a, (Q)),\\ b\\subset(Q)\\parallel a",
    "kind": "thm",
    "essence": "Đoạn vuông góc chung là đoạn ngắn nhất nối hai đường, và bằng khoảng cách từ \\(a\\) tới mặt phẳng chứa \\(b\\) song song với \\(a\\)."
   },
   {
    "name": "Đổi điểm",
    "tex": "\\frac{d(A, (P))}{d(B, (P))} = \\frac{IA}{IB}",
    "kind": "derived",
    "essence": "Hai đoạn vuông góc từ \\(A\\) và \\(B\\) song song, nên Thalès cho tỉ số bằng tỉ số \\(IA : IB\\)."
   },
   {
    "name": "Đường cao tam giác vuông",
    "tex": "\\frac{1}{h^2} = \\frac{1}{b^2} + \\frac{1}{c^2}",
    "kind": "thm",
    "essence": "Tính diện tích tam giác vuông theo hai cách.",
    "steps": [
     {
      "t": "2S = bc = ah \\Rightarrow h = \\frac{bc}{a}",
      "x": ""
     },
     {
      "t": "\\frac{1}{h^2} = \\frac{a^2}{b^2c^2} = \\frac{b^2 + c^2}{b^2c^2} = \\frac{1}{b^2} + \\frac{1}{c^2}",
      "x": "Dùng \\(a^2 = b^2 + c^2\\)."
     }
    ]
   }
  ]
 },
 "11-27": {
  "hint": "Một cái phễu hình chóp và một cái cốc hình lăng trụ có cùng đáy, cùng chiều cao. Đổ đầy phễu vào cốc mấy lần thì đầy cốc?",
  "intro": "Thể tích lăng trụ là diện tích đáy nhân chiều cao. Thể tích chóp bằng một phần ba thể tích lăng trụ cùng đáy, cùng cao, vì một lăng trụ tam giác chia được thành ba chóp có thể tích bằng nhau.",
  "cards": [
   {
    "name": "Khối lăng trụ",
    "tex": "V = Sh",
    "kind": "ax",
    "essence": "Xếp các lớp mỏng giống hệt đáy chồng lên nhau tới độ cao \\(h\\). Với hình hộp chữ nhật, đây là phép đếm các khối lập phương đơn vị \\(a\\cdot b\\cdot c\\)."
   },
   {
    "name": "Khối chóp",
    "tex": "V = \\frac13 Sh",
    "kind": "thm",
    "essence": "Cắt lăng trụ tam giác thành ba khối chóp, chứng minh ba khối có thể tích bằng nhau.",
    "steps": [
     {
      "x": "Lăng trụ \\(ABC.A' B' C'\\) chia thành ba chóp \\(A'.ABC\\), \\(B.A' B' C'\\), \\(C.A' B C'\\) (theo cách cắt quen thuộc)."
     },
     {
      "x": "\\(A'.ABC\\) và \\(B.A' B' C'\\): đáy bằng nhau (hai đáy lăng trụ), chiều cao bằng nhau."
     },
     {
      "x": "Hai chóp còn lại có chung đỉnh \\(A'\\), đáy là hai nửa của hình bình hành \\(BCC' B'\\): diện tích đáy bằng nhau, cùng chiều cao."
     },
     {
      "x": "Ba chóp có thể tích bằng nhau, nên mỗi chóp bằng \\(\\frac13 Sh\\). Chóp đáy đa giác chia thành các chóp tam giác."
     }
    ]
   },
   {
    "name": "Tỉ số thể tích chóp tam giác",
    "tex": "\\frac{V_{SMNP}}{V_{SABC}} = \\frac{SM}{SA}\\cdot\\frac{SN}{SB}\\cdot\\frac{SP}{SC}",
    "kind": "derived",
    "essence": "Coi \\(S.MNP\\) có đáy \\(SMN\\), đỉnh \\(P\\). Diện tích đáy thu nhỏ theo hai tỉ số, chiều cao theo tỉ số thứ ba.",
    "steps": [
     {
      "t": "\\frac{S_{SMN}}{S_{SAB}} = \\frac{\\frac12 SM\\cdot SN\\sin\\widehat{S}}{\\frac12 SA\\cdot SB\\sin\\widehat{S}} = \\frac{SM}{SA}\\cdot\\frac{SN}{SB}",
      "x": ""
     },
     {
      "x": "Khoảng cách từ \\(P\\) tới mặt \\((SAB)\\) bằng \\(\\frac{SP}{SC}\\) lần khoảng cách từ \\(C\\) (đổi điểm)."
     },
     {
      "x": "Nhân hai tỉ số."
     }
    ]
   },
   {
    "name": "Khối chóp cụt",
    "tex": "V = \\frac h3\\left(S + S' + \\sqrt{SS'}\\right)",
    "kind": "derived",
    "essence": "Lấy chóp lớn trừ chóp nhỏ bị cắt đi, rồi dùng tỉ số đồng dạng giữa hai đáy.",
    "steps": [
     {
      "x": "Chóp nhỏ đồng dạng với chóp lớn tỉ số \\(k = \\sqrt{\\frac{S'}{S}}\\), chiều cao \\(H\\) và \\(kH\\), với \\(h = H - kH\\)."
     },
     {
      "t": "V = \\frac13 SH - \\frac13 S' kH = \\frac{SH}{3}(1 - k^3)",
      "x": ""
     },
     {
      "t": "1 - k^3 = (1 - k)(1 + k + k^2),\\ H(1 - k) = h",
      "x": ""
     },
     {
      "t": "V = \\frac h3\\left(S + Sk + Sk^2\\right) = \\frac h3\\left(S + \\sqrt{SS'} + S'\\right)",
      "x": ""
     }
    ]
   }
  ]
 },
 "11-28": {
  "hint": "Gieo hai đồng xu. \"Có ít nhất một mặt ngửa\" và \"cả hai đều ngửa\" khác nhau thế nào? Mỗi câu ứng với những kết quả nào?",
  "intro": "Biến cố là tập con của không gian mẫu. Vì vậy \"hoặc\", \"và\", \"không\" trong lời nói chính là hợp, giao, phần bù của các tập hợp.",
  "cards": [
   {
    "name": "Hợp và giao",
    "tex": "A\\cup B,\\quad AB = A\\cap B",
    "kind": "def",
    "essence": "Một kết quả làm \\(A\\cup B\\) xảy ra khi nó thuộc ít nhất một trong hai tập; làm \\(AB\\) xảy ra khi thuộc cả hai."
   },
   {
    "name": "Xung khắc",
    "tex": "AB = \\varnothing",
    "kind": "def",
    "essence": "Không có kết quả nào thuộc cả hai, nên hai biến cố không thể cùng xảy ra trong một lần thử."
   },
   {
    "name": "Độc lập",
    "tex": "P(AB) = P(A)P(B)",
    "kind": "def",
    "essence": "Biết \\(A\\) xảy ra không làm thay đổi khả năng xảy ra của \\(B\\). Khác với xung khắc: xung khắc thì biết \\(A\\) xảy ra là biết chắc \\(B\\) không xảy ra.",
    "steps": [
     {
      "x": "Nếu \\(A, B\\) độc lập thì \\(A, \\overline B\\) cũng độc lập: \\(P(A\\overline B) = P(A) - P(AB) = P(A)(1 - P(B)) = P(A)P(\\overline B)\\)."
     }
    ]
   },
   {
    "name": "Đúng một biến cố",
    "tex": "A\\overline{B}\\cup\\overline{A}B",
    "kind": "derived",
    "essence": "\"Đúng một\" nghĩa là \\(A\\) xảy ra mà \\(B\\) không, hoặc ngược lại. Hai trường hợp này xung khắc."
   }
  ]
 },
 "11-29": {
  "hint": "Rút một lá bài. Xác suất được lá cơ là \\(\\frac14\\), được lá K là \\(\\frac1{13}\\). Xác suất được lá cơ hoặc lá K có bằng \\(\\frac14 + \\frac1{13}\\) không?",
  "intro": "Quy tắc cộng xác suất là quy tắc đếm phần tử của hợp hai tập. Khi hai tập có phần chung, phần chung bị đếm hai lần nên phải trừ đi một lần.",
  "cards": [
   {
    "name": "Biến cố xung khắc",
    "tex": "P(A\\cup B) = P(A) + P(B)",
    "kind": "thm",
    "essence": "Hai tập không có phần tử chung thì số phần tử của hợp bằng tổng số phần tử.",
    "steps": [
     {
      "t": "AB = \\varnothing \\Rightarrow n(A\\cup B) = n(A) + n(B)",
      "x": ""
     },
     {
      "x": "Chia hai vế cho \\(n(\\Omega)\\)."
     },
     {
      "x": "\\(A\\) và \\(\\overline A\\) xung khắc, hợp là \\(\\Omega\\): \\(P(A) + P(\\overline A) = 1\\)."
     }
    ]
   },
   {
    "name": "Hai biến cố bất kì",
    "tex": "P(A\\cup B) = P(A) + P(B) - P(AB)",
    "kind": "thm",
    "essence": "Đếm \\(A\\) rồi đếm \\(B\\) thì phần chung \\(AB\\) được đếm hai lần.",
    "steps": [
     {
      "x": "\\(A\\cup B\\) là hợp của ba phần rời nhau: \\(A\\overline B\\), \\(AB\\), \\(\\overline AB\\)."
     },
     {
      "t": "P(A) = P(A\\overline B) + P(AB),\\quad P(B) = P(\\overline AB) + P(AB)",
      "x": ""
     },
     {
      "t": "P(A) + P(B) = P(A\\cup B) + P(AB)",
      "x": "Cộng lại: \\(P(AB)\\) dư một lần."
     }
    ]
   }
  ]
 },
 "11-30": {
  "hint": "Gieo hai con xúc xắc. Xác suất cả hai ra mặt 6 là bao nhiêu? Em có cách tính nào nhanh hơn việc liệt kê 36 kết quả không?",
  "intro": "Quy tắc nhân xác suất là quy tắc nhân trong phép đếm: khi hai phép thử không ảnh hưởng nhau, số kết quả thuận lợi của cả hai bằng tích số kết quả thuận lợi của từng cái.",
  "cards": [
   {
    "name": "Quy tắc nhân",
    "tex": "P(AB) = P(A)P(B)",
    "kind": "thm",
    "essence": "Với hai phép thử tách biệt, mỗi kết quả của phép thử thứ nhất ghép với mỗi kết quả của phép thử thứ hai.",
    "steps": [
     {
      "t": "n(\\Omega) = n_1n_2,\\quad n(AB) = n(A)n(B)",
      "x": "Quy tắc nhân của phép đếm."
     },
     {
      "t": "P(AB) = \\frac{n(A)}{n_1}\\cdot\\frac{n(B)}{n_2} = P(A)P(B)",
      "x": ""
     },
     {
      "x": "Với các biến cố độc lập nói chung, đẳng thức này được lấy làm định nghĩa của độc lập."
     }
    ]
   },
   {
    "name": "Ít nhất một",
    "tex": "P = 1 - P(\\overline{A_1})P(\\overline{A_2})\\cdots P(\\overline{A_n})",
    "kind": "derived",
    "essence": "\"Ít nhất một xảy ra\" là biến cố đối của \"không cái nào xảy ra\", và các biến cố đối cũng độc lập."
   },
   {
    "name": "Sơ đồ cây",
    "tex": "P = \\sum \\text{(tích dọc nhánh)}",
    "kind": "rule",
    "essence": "Mỗi nhánh là một giao các biến cố độc lập (nhân), các nhánh khác nhau xung khắc (cộng)."
   }
  ]
 },
 "11-31": {
  "hint": "Một ô tô đi được \\(s(t) = t^2\\) mét sau \\(t\\) giây. Vận tốc trung bình trong giây thứ ba là bao nhiêu? Còn vận tốc đúng tại thời điểm \\(t = 2\\)?",
  "intro": "Đạo hàm là giới hạn của tốc độ thay đổi trung bình khi khoảng thời gian co về 0. Cùng một giới hạn cho vận tốc tức thời và hệ số góc tiếp tuyến.",
  "cards": [
   {
    "name": "Đạo hàm tại một điểm",
    "tex": "f'(x_0) = \\lim_{\\Delta x\\to0}\\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}",
    "kind": "def",
    "essence": "Tỉ số \\(\\frac{\\Delta y}{\\Delta x}\\) là tốc độ thay đổi trung bình trên đoạn nhỏ. Cho đoạn co về một điểm được tốc độ tức thời."
   },
   {
    "name": "Hệ số góc tiếp tuyến",
    "tex": "y = f'(x_0)(x - x_0) + f(x_0)",
    "kind": "thm",
    "essence": "Cát tuyến qua \\(M\\) và một điểm gần \\(M\\) có hệ số góc \\(\\frac{\\Delta y}{\\Delta x}\\). Khi điểm kia chạy về \\(M\\), cát tuyến quay về tiếp tuyến.",
    "steps": [
     {
      "x": "Cát tuyến qua \\(M(x_0;\\,f(x_0))\\) và \\(N(x_0 + \\Delta x;\\,f(x_0 + \\Delta x))\\) có hệ số góc \\(\\frac{\\Delta y}{\\Delta x}\\)."
     },
     {
      "x": "\\(\\Delta x\\to0\\): hệ số góc dần tới \\(f'(x_0)\\)."
     },
     {
      "x": "Đường qua \\(M\\) có hệ số góc \\(k = f'(x_0)\\) là \\(y = k(x - x_0) + f(x_0)\\)."
     }
    ]
   },
   {
    "name": "Đạo hàm của x^n",
    "tex": "(x^n)' = nx^{n-1}",
    "kind": "thm",
    "essence": "Khai triển \\((x + \\Delta x)^n\\), chỉ số hạng bậc nhất theo \\(\\Delta x\\) còn lại sau khi chia và lấy giới hạn.",
    "steps": [
     {
      "t": "(x + \\Delta x)^n - x^n = nx^{n-1}\\Delta x + C_n^2x^{n-2}\\Delta x^2 + \\cdots",
      "x": "Nhị thức Newton."
     },
     {
      "t": "\\frac{\\Delta y}{\\Delta x} = nx^{n-1} + C_n^2x^{n-2}\\Delta x + \\cdots",
      "x": ""
     },
     {
      "x": "\\(\\Delta x\\to0\\): các số hạng còn \\(\\Delta x\\) dần về 0."
     }
    ]
   },
   {
    "name": "Đạo hàm của căn x",
    "tex": "(\\sqrt x)' = \\frac{1}{2\\sqrt x}",
    "kind": "derived",
    "essence": "Nhân liên hợp để khử dạng \\(\\frac00\\).",
    "steps": [
     {
      "t": "\\frac{\\sqrt{x + \\Delta x} - \\sqrt x}{\\Delta x} = \\frac{1}{\\sqrt{x + \\Delta x} + \\sqrt x}",
      "x": ""
     },
     {
      "x": "\\(\\Delta x\\to0\\) được \\(\\frac{1}{2\\sqrt x}\\)."
     }
    ]
   }
  ]
 },
 "11-32": {
  "hint": "Biết đạo hàm của \\(x^2\\) và của \\(x^3\\). Đạo hàm của \\(x^2\\cdot x^3 = x^5\\) có bằng tích hai đạo hàm không? Thử kiểm tra.",
  "intro": "Mọi quy tắc tính đạo hàm đều chứng minh từ định nghĩa: viết \\(\\Delta y\\) theo các \\(\\Delta u\\), \\(\\Delta v\\), chia cho \\(\\Delta x\\) rồi lấy giới hạn.",
  "cards": [
   {
    "name": "Đạo hàm của tổng",
    "tex": "(u + v)' = u' + v'",
    "kind": "thm",
    "essence": "Số gia của tổng bằng tổng các số gia, rồi dùng giới hạn của tổng."
   },
   {
    "name": "Đạo hàm của tích",
    "tex": "(uv)' = u'v + uv'",
    "kind": "thm",
    "essence": "Diện tích hình chữ nhật cạnh \\(u, v\\) tăng thêm hai dải \\(\\Delta u\\cdot v\\), \\(u\\cdot\\Delta v\\) và một ô nhỏ \\(\\Delta u\\Delta v\\).",
    "steps": [
     {
      "t": "\\Delta(uv) = (u + \\Delta u)(v + \\Delta v) - uv = \\Delta u\\,v + u\\,\\Delta v + \\Delta u\\,\\Delta v",
      "x": ""
     },
     {
      "t": "\\frac{\\Delta(uv)}{\\Delta x} = \\frac{\\Delta u}{\\Delta x}v + u\\frac{\\Delta v}{\\Delta x} + \\frac{\\Delta u}{\\Delta x}\\Delta v",
      "x": ""
     },
     {
      "x": "\\(\\Delta x\\to0\\): \\(\\Delta v\\to0\\), số hạng cuối mất, còn \\(u'v + uv'\\)."
     }
    ]
   },
   {
    "name": "Đạo hàm của thương",
    "tex": "\\left(\\frac uv\\right)' = \\frac{u'v - uv'}{v^2}",
    "kind": "derived",
    "essence": "Viết \\(u = \\frac uv\\cdot v\\) rồi dùng quy tắc tích.",
    "steps": [
     {
      "x": "Đặt \\(w = \\frac uv\\): \\(u = wv\\)."
     },
     {
      "t": "u' = w'v + wv' \\Rightarrow w' = \\frac{u' - wv'}{v} = \\frac{u'v - uv'}{v^2}",
      "x": ""
     }
    ]
   },
   {
    "name": "Hàm hợp",
    "tex": "y'_x = y'_u\\cdot u'_x",
    "kind": "thm",
    "essence": "Tốc độ thay đổi nhân lên qua từng lớp: \\(u\\) đổi nhanh gấp \\(u'\\) lần \\(x\\), \\(y\\) đổi nhanh gấp \\(y'_u\\) lần \\(u\\).",
    "steps": [
     {
      "t": "\\frac{\\Delta y}{\\Delta x} = \\frac{\\Delta y}{\\Delta u}\\cdot\\frac{\\Delta u}{\\Delta x}",
      "x": ""
     },
     {
      "x": "\\(\\Delta x\\to0\\) thì \\(\\Delta u\\to0\\), lấy giới hạn hai thừa số."
     }
    ]
   },
   {
    "name": "Đạo hàm của sin",
    "tex": "(\\sin x)' = \\cos x",
    "kind": "thm",
    "essence": "Dùng công thức biến tổng thành tích và giới hạn \\(\\lim_{t\\to0}\\frac{\\sin t}{t} = 1\\).",
    "steps": [
     {
      "t": "\\sin(x + \\Delta x) - \\sin x = 2\\cos\\left(x + \\frac{\\Delta x}{2}\\right)\\sin\\frac{\\Delta x}{2}",
      "x": ""
     },
     {
      "t": "\\frac{\\Delta y}{\\Delta x} = \\cos\\left(x + \\frac{\\Delta x}{2}\\right)\\cdot\\frac{\\sin\\frac{\\Delta x}{2}}{\\frac{\\Delta x}{2}}",
      "x": ""
     },
     {
      "x": "Giới hạn: \\(\\cos x\\cdot1\\). Với cos: \\(\\cos x = \\sin\\left(\\frac\\pi2 - x\\right)\\), dùng hàm hợp được \\(-\\sin x\\)."
     }
    ]
   },
   {
    "name": "Mũ và lôgarit",
    "tex": "(e^x)' = e^x,\\ (\\ln x)' = \\frac1x",
    "kind": "thm",
    "essence": "Số \\(e\\) được chọn đúng sao cho \\(\\lim_{t\\to0}\\frac{e^t - 1}{t} = 1\\): hàm \\(e^x\\) có tốc độ tăng bằng chính nó.",
    "steps": [
     {
      "t": "\\frac{e^{x + \\Delta x} - e^x}{\\Delta x} = e^x\\cdot\\frac{e^{\\Delta x} - 1}{\\Delta x} \\to e^x",
      "x": ""
     },
     {
      "x": "\\(e^{\\ln x} = x\\), đạo hàm hai vế theo hàm hợp: \\(e^{\\ln x}(\\ln x)' = 1\\), suy ra \\((\\ln x)' = \\frac1x\\)."
     },
     {
      "x": "\\(a^x = e^{x\\ln a}\\) nên \\((a^x)' = a^x\\ln a\\)."
     }
    ]
   }
  ]
 },
 "11-33": {
  "hint": "Xe đang tăng tốc: vận tốc tăng dần theo thời gian. Đại lượng nào cho biết vận tốc tăng nhanh hay chậm? Nó liên quan gì tới quãng đường?",
  "intro": "Đạo hàm cấp hai là đạo hàm của đạo hàm: tốc độ thay đổi của tốc độ thay đổi. Trong chuyển động, đó là gia tốc.",
  "cards": [
   {
    "name": "Đạo hàm cấp hai",
    "tex": "f''(x) = (f'(x))'",
    "kind": "def",
    "essence": "Coi \\(f'\\) là một hàm số mới rồi đạo hàm tiếp. Không có quy tắc nào mới, chỉ dùng lại các quy tắc cũ."
   },
   {
    "name": "Gia tốc",
    "tex": "a(t) = v'(t) = s''(t)",
    "kind": "derived",
    "essence": "Vận tốc là đạo hàm của quãng đường; gia tốc là tốc độ thay đổi của vận tốc nên là đạo hàm của vận tốc."
   },
   {
    "name": "Dao động điều hòa",
    "tex": "x = A\\cos(\\omega t + \\varphi) \\Rightarrow x'' = -\\omega^2x",
    "kind": "derived",
    "essence": "Đạo hàm hai lần hàm cos đổi dấu và nhân thêm \\(\\omega^2\\): gia tốc luôn ngược dấu và tỉ lệ với li độ.",
    "steps": [
     {
      "t": "x' = -A\\omega\\sin(\\omega t + \\varphi)",
      "x": ""
     },
     {
      "t": "x'' = -A\\omega^2\\cos(\\omega t + \\varphi) = -\\omega^2x",
      "x": ""
     }
    ]
   }
  ]
 }
};
