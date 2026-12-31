import type { Deepen } from './derive';
const r = String.raw;
/** Phần bổ sung cho "Công thức từ đâu ra" lớp 12. Chỉ thêm vào chỗ còn thiếu; nội dung đã có trong derive12 giữ nguyên. */
export const DEEPEN12: Deepen = {
  '12-1': {
    'Đạo hàm và tính đơn điệu': { from: r`Định lí Lagrange: trên đoạn \([x_1;\,x_2]\) có điểm \(c\) với \(f(x_2) - f(x_1) = f'(c)(x_2 - x_1)\).`, when: r`Tìm khoảng đồng biến, nghịch biến; lập bảng biến thiên; chứng minh bất đẳng thức bằng tính đơn điệu.` },
    'Điều kiện cần của cực trị': { from: r`Xét dấu tỉ số \(\frac{f(x) - f(x_0)}{x - x_0}\) ở hai bên \(x_0\) rồi lấy giới hạn.`, when: r`Tìm các điểm có thể là cực trị: giải \(f'(x) = 0\) và tìm chỗ \(f'\) không xác định.` },
    'Dấu hiệu đổi dấu': {
      from: r`Định lí về đạo hàm và tính đơn điệu, áp cho hai khoảng ở hai bên \(x_0\).`,
      when: r`Kết luận cực đại, cực tiểu từ bảng xét dấu \(f'\).`,
      steps: [
        { x: r`\(f\) liên tục tại \(x_0\), \(f' > 0\) trên \((x_0 - h;\,x_0)\) và \(f' < 0\) trên \((x_0;\,x_0 + h)\).` },
        { x: r`Bên trái \(x_0\), \(f\) đồng biến nên \(f(x) < f(x_0)\) với \(x\) gần \(x_0\), \(x < x_0\).` },
        { x: r`Bên phải \(x_0\), \(f\) nghịch biến nên \(f(x) < f(x_0)\) với \(x\) gần \(x_0\), \(x > x_0\).` },
        { x: r`Vậy \(f(x_0)\) lớn hơn mọi giá trị gần đó: \(x_0\) là điểm cực đại. Đổi dấu từ âm sang dương thì là cực tiểu; không đổi dấu thì không phải cực trị (như \(x^3\) tại 0).` },
      ],
    },
  },
  '12-2': {
    'Định nghĩa': {
      from: r`So sánh mọi giá trị của hàm số trên tập \(D\) với một số \(M\).`,
      when: r`Bài toán lớn nhất, nhỏ nhất; phân biệt giá trị lớn nhất với cực đại.`,
      steps: [
        { x: r`Điều 1: \(f(x) \le M\) với mọi \(x \in D\). Riêng điều này thì \(M\) chỉ là một chặn trên.` },
        { x: r`Điều 2: có \(x_0 \in D\) để \(f(x_0) = M\): giá trị \(M\) thật sự đạt được.` },
        { x: r`Ví dụ \(f(x) = x\) trên \((0;\,1)\): mọi giá trị nhỏ hơn 1 nhưng không bằng 1, nên không có giá trị lớn nhất.` },
        { x: r`Giá trị lớn nhất so sánh trên cả \(D\); cực đại chỉ so sánh với các điểm gần. Một hàm có thể có cực đại nhỏ hơn giá trị lớn nhất.` },
      ],
    },
    'Tồn tại trên đoạn': {
      from: r`Tính chất của tập số thực và của hàm liên tục, được thừa nhận trong chương trình (định lí Weierstrass).`,
      when: r`Bảo đảm bài toán tìm giá trị lớn nhất, nhỏ nhất trên đoạn luôn có đáp số.`,
      steps: [
        { x: r`Nếu \(f\) liên tục trên đoạn \([a;\,b]\) thì \(f\) đạt giá trị lớn nhất và nhỏ nhất trên đoạn đó (thừa nhận).` },
        { x: r`Cần đủ hai điều kiện. Bỏ "liên tục": \(\frac1x\) trên \([-1;\,1]\) không bị chặn. Bỏ "đoạn kín": \(x\) trên \((0;\,1)\) không đạt giá trị lớn nhất.` },
        { x: r`Vì luôn tồn tại, chỉ còn việc tìm nó: thẻ sau cho biết chỉ cần so sánh vài điểm.` },
      ],
    },
    'Chỉ cần so sánh vài điểm': { from: r`Điều kiện cần của cực trị (Bài 1): điểm trong mà \(f\) lớn nhất cũng là điểm cực đại.`, when: r`Tìm giá trị lớn nhất, nhỏ nhất của hàm liên tục trên một đoạn.` },
    'Bất đẳng thức Cô-si': {
      from: r`Một bình phương luôn không âm.`,
      when: r`Tìm giá trị nhỏ nhất của tổng khi tích không đổi, như chi phí, chu vi; kiểm tra nhanh kết quả bằng đạo hàm.`,
      steps: [
        { x: r`Với \(x, k > 0\), viết \(x = (\sqrt x)^2\) và \(\frac kx = \left(\sqrt{\frac kx}\right)^2\).` },
        { t: r`x + \frac kx - 2\sqrt k = \left(\sqrt x - \sqrt{\frac kx}\right)^2 \ge 0`, x: r`Hằng đẳng thức \((u - v)^2 = u^2 - 2uv + v^2\) với \(uv = \sqrt x\cdot\sqrt{\frac kx} = \sqrt k\).` },
        { x: r`Vậy \(x + \frac kx \ge 2\sqrt k\). Dấu bằng khi \(\sqrt x = \sqrt{\frac kx}\), tức \(x = \sqrt k\).` },
        { x: r`Kiểm bằng đạo hàm: \(\left(x + \frac kx\right)' = 1 - \frac{k}{x^2} = 0\) tại \(x = \sqrt k\), đúng điểm dấu bằng.` },
      ],
    },
  },
  '12-3': {
    'Tiệm cận ngang': {
      from: r`Giới hạn của hàm số khi \(x \to \pm\infty\).`,
      when: r`Vẽ đồ thị, mô tả giá trị ổn định lâu dài, như nồng độ thuốc hay dân số tiến tới mức bão hòa.`,
      steps: [
        { x: r`Khoảng cách theo chiều dọc từ điểm \((x;\,f(x))\) của đồ thị tới đường \(y = y_0\) là \(|f(x) - y_0|\).` },
        { x: r`Nếu \(\lim_{x \to +\infty} f(x) = y_0\) thì khoảng cách này dần về 0: đồ thị ôm sát đường \(y = y_0\) ở phía bên phải.` },
        { x: r`Tương tự cho \(x \to -\infty\) ở phía bên trái. Đường \(y = y_0\) gọi là tiệm cận ngang.` },
      ],
    },
    'Tiệm cận đứng': {
      from: r`Giới hạn một bên bằng vô cực, thường tại nghiệm của mẫu.`,
      when: r`Vẽ đồ thị hàm phân thức, hàm lôgarit; tìm giá trị mà tại đó đại lượng tăng vọt.`,
      steps: [
        { x: r`Khi \(x \to x_0^+\) hoặc \(x \to x_0^-\), nếu \(f(x) \to +\infty\) hoặc \(-\infty\), đồ thị đi lên hoặc xuống không giới hạn.` },
        { x: r`Hoành độ của đồ thị lúc đó dần về \(x_0\), nên đồ thị ôm sát đường thẳng đứng \(x = x_0\).` },
        { x: r`Với phân thức, thường gặp tại \(x_0\) làm mẫu bằng 0 mà tử khác 0. Nếu tử cũng bằng 0, phải rút gọn trước rồi mới kết luận.` },
      ],
    },
    'Tiệm cận xiên': {
      from: r`Đường \(y = ax + b\) là tiệm cận xiên khi \(f(x) - (ax + b) \to 0\).`,
      when: r`Vẽ đồ thị hàm phân thức có bậc tử hơn bậc mẫu đúng 1, như \(y = \frac{x^2 + 1}{x}\).`,
      steps: [
        { x: r`Giả sử \(f(x) - ax - b \to 0\) khi \(x \to +\infty\).` },
        { t: r`\frac{f(x)}{x} - a - \frac bx \to 0 \Rightarrow \frac{f(x)}{x} \to a`, x: r`Chia cho \(x\); \(\frac bx \to 0\).` },
        { x: r`Biết \(a\) thì \(f(x) - ax \to b\). Hai giới hạn này cho cách tìm \(a, b\).` },
        { x: r`Ví dụ \(y = \frac{x^2 + 1}{x} = x + \frac1x\): \(\frac1x \to 0\), nên \(y = x\) là tiệm cận xiên.` },
      ],
    },
    'Hàm phân thức bậc nhất': {
      from: r`Định nghĩa tiệm cận đứng và tiệm cận ngang, áp cho \(\frac{ax + b}{cx + d}\) với \(c \ne 0\), \(ad - bc \ne 0\).`,
      when: r`Khảo sát và vẽ nhanh đồ thị hàm \(y = \frac{ax + b}{cx + d}\).`,
      steps: [
        { x: r`Mẫu bằng 0 tại \(x = -\frac dc\), còn tử tại đó bằng \(\frac{bc - ad}{c} \ne 0\), nên hàm tiến ra vô cực: tiệm cận đứng \(x = -\frac dc\).` },
        { t: r`\frac{ax + b}{cx + d} = \frac{a + \frac bx}{c + \frac dx} \to \frac ac`, x: r`Chia tử và mẫu cho \(x\), cho \(x \to \pm\infty\): tiệm cận ngang \(y = \frac ac\).` },
        { x: r`Giao điểm hai tiệm cận \(\left(-\frac dc;\,\frac ac\right)\) là tâm đối xứng của đồ thị.` },
      ],
    },
  },
  '12-4': {
    'Các bước khảo sát': {
      from: r`Mỗi công cụ của chương cho một thông tin: đạo hàm cho chiều biến thiên, giới hạn cho hai đầu và tiệm cận.`,
      when: r`Khảo sát và vẽ đồ thị hàm bậc ba, bậc bốn trùng phương, phân thức.`,
      steps: [
        { x: r`Tìm tập xác định \(D\): biết đồ thị nằm trên những khoảng nào.` },
        { x: r`Tính \(f'\), giải \(f' = 0\), xét dấu: biết khoảng tăng, giảm và các điểm cực trị.` },
        { x: r`Tính giới hạn ở hai đầu tập xác định và tại các điểm loại ra: biết đồ thị đi về đâu, có tiệm cận không.` },
        { x: r`Lập bảng biến thiên gom tất cả lại, rồi lấy thêm vài điểm (giao với hai trục, điểm cực trị) để vẽ đúng chỗ.` },
      ],
    },
    'Tâm đối xứng của bậc ba': { from: r`Tịnh tiến hệ trục về điểm có \(f''(x_0) = 0\), khi đó hàm bậc ba mất số hạng bậc hai và thành hàm lẻ.`, when: r`Vẽ đồ thị bậc ba đối xứng, kiểm tra nhanh hai điểm cực trị đối xứng qua điểm uốn.` },
    'Số nghiệm phương trình': {
      from: r`Nghiệm của \(f(x) = m\) là hoành độ giao điểm của đồ thị \(y = f(x)\) với đường \(y = m\).`,
      when: r`Biện luận số nghiệm theo tham số \(m\).`,
      steps: [
        { x: r`\(x_0\) là nghiệm của \(f(x) = m\) khi và chỉ khi điểm \((x_0;\,m)\) nằm trên đồ thị và trên đường ngang \(y = m\).` },
        { x: r`Vì vậy số nghiệm bằng số giao điểm của đồ thị với đường ngang \(y = m\).` },
        { x: r`Trên bảng biến thiên, trượt mức \(m\) lên xuống, đếm số lần đường ngang cắt các nhánh. Các mốc cần chú ý là giá trị cực đại, cực tiểu và giới hạn ở hai đầu.` },
      ],
    },
  },
  '12-5': {
    'Tốc độ thay đổi': {
      from: r`Định nghĩa đạo hàm của lớp 11, đọc theo nghĩa thực tế.`,
      when: r`Vận tốc, tốc độ tăng dân số, chi phí biên, tốc độ phản ứng: mọi câu hỏi "thay đổi nhanh bao nhiêu".`,
      steps: [
        { x: r`Đại lượng \(y = f(x)\) phụ thuộc \(x\). Khi \(x\) tăng thêm \(\Delta x\), \(y\) tăng thêm \(\Delta y\).` },
        { x: r`\(\frac{\Delta y}{\Delta x}\) là tốc độ thay đổi trung bình: mỗi đơn vị \(x\) làm \(y\) đổi trung bình bao nhiêu.` },
        { x: r`Cho \(\Delta x \to 0\) được tốc độ tức thời \(f'(x_0)\). Đơn vị của \(f'\) là đơn vị của \(y\) chia đơn vị của \(x\), ví dụ m/s, người/năm, đồng/sản phẩm.` },
      ],
    },
    'Quy trình tối ưu': {
      from: r`Đưa bài toán thực tế về bài toán giá trị lớn nhất, nhỏ nhất của một hàm một biến (Bài 2).`,
      when: r`Tối ưu chi phí, diện tích, thể tích, lợi nhuận.`,
      steps: [
        { x: r`Chọn ẩn \(x\) và viết đại lượng cần tối ưu theo \(x\), dùng các điều kiện ràng buộc để khử các ẩn khác.` },
        { x: r`Tìm miền \(D\) của \(x\) từ điều kiện thực tế: độ dài dương, không vượt kích thước cho trước.` },
        { x: r`Tìm giá trị lớn nhất, nhỏ nhất của hàm trên \(D\) bằng đạo hàm và bảng biến thiên.` },
        { x: r`Trả lời theo câu hỏi thực tế, kiểm tra đơn vị và tính hợp lí.` },
      ],
    },
    'Lon hình trụ tiết kiệm': { from: r`Quy trình tối ưu với ràng buộc thể tích \(\pi r^2h = V\) cố định.`, when: r`Thiết kế bao bì, bồn chứa tốn ít vật liệu nhất.` },
  },
  '12-6': {
    'Phép toán vectơ': {
      from: r`Quy tắc ba điểm, hình bình hành của lớp 10, vì mọi bộ ba điểm đều nằm trong một mặt phẳng.`,
      when: r`Biến đổi vectơ trong hình hộp, hình chóp, tứ diện.`,
      steps: [
        { x: r`Ba điểm \(A, B, C\) bất kì trong không gian luôn cùng nằm trong một mặt phẳng.` },
        { x: r`Trong mặt phẳng đó, quy tắc ba điểm của lớp 10 cho \(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\).` },
        { x: r`Tương tự, quy tắc hình bình hành, hiệu, nhân với số và các tính chất giao hoán, kết hợp, phân phối đều giữ nguyên trong không gian.` },
      ],
    },
    'Quy tắc hình hộp': {
      from: r`Quy tắc hình bình hành áp hai lần, trên mặt đáy rồi trên mặt chéo.`,
      when: r`Biểu diễn đường chéo hình hộp, tính độ dài đường chéo, chứng minh đẳng thức vectơ trong hình hộp.`,
      steps: [
        { t: r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}`, x: r`Quy tắc hình bình hành trên đáy \(ABCD\).` },
        { x: r`\(ACC'A'\) là hình bình hành, vì \(AA'\) và \(CC'\) song song và bằng nhau.` },
        { t: r`\overrightarrow{AC} + \overrightarrow{AA'} = \overrightarrow{AC'}`, x: r`Quy tắc hình bình hành trên \(ACC'A'\).` },
        { x: r`Thay \(\overrightarrow{AC}\) vào được \(\overrightarrow{AC'} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AA'}\).` },
      ],
    },
    'Tích vô hướng': {
      from: r`Định nghĩa tích vô hướng của lớp 10, sau khi dời hai vectơ về chung điểm đầu.`,
      when: r`Tính góc, chứng minh vuông góc, tính độ dài trong không gian.`,
      steps: [
        { x: r`Lấy điểm \(O\), dựng \(\overrightarrow{OA} = \vec u\), \(\overrightarrow{OB} = \vec v\). Ba điểm \(O, A, B\) nằm trong một mặt phẳng.` },
        { x: r`Góc \((\vec u, \vec v)\) là góc \(\widehat{AOB}\), không phụ thuộc cách chọn \(O\).` },
        { x: r`Định nghĩa \(\vec u\cdot\vec v = |\vec u||\vec v|\cos(\vec u, \vec v)\) như lớp 10; mọi tính chất giao hoán, phân phối vẫn đúng.` },
      ],
    },
  },
  '12-7': {
    'Tọa độ của điểm': {
      from: r`Phân tích vectơ theo ba vectơ không đồng phẳng \(\vec i, \vec j, \vec k\).`,
      when: r`Đặt hệ trục vào hình không gian để tính bằng số.`,
      steps: [
        { x: r`Chiếu \(M\) xuống mặt \((Oxy)\) được \(M'\). Khi đó \(\overrightarrow{OM} = \overrightarrow{OM'} + \overrightarrow{M'M}\).` },
        { x: r`\(\overrightarrow{OM'}\) nằm trong mặt \((Oxy)\) nên \(\overrightarrow{OM'} = x\vec i + y\vec j\) (tọa độ trong mặt phẳng).` },
        { x: r`\(\overrightarrow{M'M}\) song song với \(Oz\) nên \(\overrightarrow{M'M} = z\vec k\).` },
        { x: r`Vậy \(\overrightarrow{OM} = x\vec i + y\vec j + z\vec k\); cách viết là duy nhất vì \(\vec i, \vec j, \vec k\) không đồng phẳng. Ta viết \(M(x;\,y;\,z)\).` },
      ],
    },
    'Tọa độ vectơ AB': {
      from: r`Quy tắc hiệu \(\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}\), như lớp 10 nhưng có thêm thành phần \(z\).`,
      when: r`Mọi bài tọa độ không gian: vectơ chỉ phương, pháp tuyến, độ dài, góc.`,
      steps: [
        { t: r`\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}`, x: r`Quy tắc hiệu.` },
        { t: r`= (x_B - x_A)\vec i + (y_B - y_A)\vec j + (z_B - z_A)\vec k`, x: r`Viết theo \(\vec i, \vec j, \vec k\) rồi gom từng thành phần.` },
        { x: r`Đọc hệ số: \(\overrightarrow{AB} = (x_B - x_A;\,y_B - y_A;\,z_B - z_A)\), vẫn là cuối trừ đầu.` },
      ],
    },
    'Hình chiếu và đối xứng': {
      from: r`Viết \(\overrightarrow{OM} = a\vec i + b\vec j + c\vec k\) và giữ, bỏ hay đổi dấu từng thành phần.`,
      when: r`Tìm hình chiếu, điểm đối xứng qua mặt tọa độ, trục tọa độ, gốc tọa độ.`,
      steps: [
        { x: r`\(\overrightarrow{OM} = a\vec i + b\vec j + c\vec k\): phần \(c\vec k\) vuông góc với mặt \((Oxy)\).` },
        { x: r`Chiếu lên \((Oxy)\) là bỏ phần vuông góc: được \((a;\,b;\,0)\).` },
        { x: r`Đối xứng qua \((Oxy)\) là đổi chiều phần vuông góc: được \((a;\,b;\,-c)\).` },
        { x: r`Tương tự cho các mặt khác; qua trục \(Ox\) giữ \(a\), đổi dấu \(b, c\); qua gốc \(O\) đổi dấu cả ba.` },
      ],
    },
  },
  '12-8': {
    'Tích vô hướng theo tọa độ': { from: r`Khai triển tích với \(\vec i^2 = \vec j^2 = \vec k^2 = 1\) và các tích chéo bằng 0.`, when: r`Tính góc, kiểm tra vuông góc, tính độ dài khi biết tọa độ.` },
    'Độ dài và khoảng cách': {
      from: r`Bình phương vô hướng \(|\vec a|^2 = \vec a\cdot\vec a\) cộng biểu thức tọa độ của tích vô hướng.`,
      when: r`Tính độ dài cạnh, đường chéo, khoảng cách giữa hai điểm trong không gian.`,
      steps: [
        { t: r`|\vec a|^2 = \vec a\cdot\vec a = x^2 + y^2 + z^2`, x: r`Tích vô hướng của \(\vec a\) với chính nó, góc bằng \(0^\circ\).` },
        { x: r`Lấy căn được \(|\vec a| = \sqrt{x^2 + y^2 + z^2}\).` },
        { x: r`Khoảng cách \(AB = |\overrightarrow{AB}| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}\). Đây là định lí Pythagore áp hai lần: một lần trong mặt đáy, một lần theo chiều cao.` },
      ],
    },
    'Góc giữa hai vectơ': {
      from: r`Định nghĩa tích vô hướng viết ngược lại.`,
      when: r`Tìm góc giữa hai vectơ, góc trong tam giác khi biết tọa độ ba đỉnh, chuẩn bị cho góc giữa đường và mặt.`,
      steps: [
        { t: r`\vec a\cdot\vec b = |\vec a||\vec b|\cos(\vec a, \vec b)`, x: r`Định nghĩa.` },
        { x: r`Khi \(\vec a, \vec b \ne \vec 0\), chia hai vế cho \(|\vec a||\vec b|\) được \(\cos(\vec a, \vec b) = \frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\).` },
        { x: r`Thay tử bằng \(x_1x_2 + y_1y_2 + z_1z_2\), mẫu bằng các công thức độ dài. Tử bằng 0 khi và chỉ khi hai vectơ vuông góc.` },
      ],
    },
    'Tích có hướng': { from: r`Tìm vectơ vuông góc với cả \(\vec a\) và \(\vec b\) bằng cách giải hai phương trình tích vô hướng bằng 0.`, when: r`Tìm pháp tuyến của mặt phẳng qua ba điểm, diện tích tam giác, xét đồng phẳng, khoảng cách giữa hai đường chéo nhau.` },
  },
  '12-9': {
    'Khoảng biến thiên': {
      from: r`Như lớp 10: lấy mút trên của nhóm cuối trừ mút dưới của nhóm đầu.`,
      when: r`Đánh giá nhanh độ trải của mẫu ghép nhóm.`,
      steps: [
        { x: r`Mẫu ghép nhóm \([a_1;\,a_2), \dots, [a_k;\,a_{k+1})\): mọi giá trị nằm trong \([a_1;\,a_{k+1})\).` },
        { x: r`Khoảng biến thiên \(R = a_{k+1} - a_1\) là độ rộng của dải chứa toàn bộ số liệu.` },
        { x: r`Vì không biết giá trị thật lớn nhất, nhỏ nhất, \(R\) chỉ là ước lượng, và một giá trị bất thường ở nhóm đầu hay cuối làm \(R\) thay đổi nhiều.` },
      ],
    },
    'Khoảng tứ phân vị': {
      from: r`Công thức nội suy trung vị của lớp 11, thay vị trí \(\frac n2\) bằng \(\frac n4\) và \(\frac{3n}{4}\).`,
      when: r`So sánh độ phân tán của hai mẫu ghép nhóm, ít bị ảnh hưởng bởi giá trị bất thường.`,
      steps: [
        { x: r`\(Q_1\) là giá trị mà khoảng 25% số liệu nhỏ hơn nó: tìm nhóm chứa vị trí \(\frac n4\) rồi nội suy như trung vị.` },
        { x: r`\(Q_3\) làm tương tự với vị trí \(\frac{3n}{4}\).` },
        { x: r`\(\Delta_Q = Q_3 - Q_1\) là độ rộng của khoảng chứa 50% số liệu ở giữa.` },
      ],
    },
    'Giá trị bất thường': {
      from: r`Quy ước thống kê của Tukey, dùng lại từ lớp 10.`,
      when: r`Phát hiện số liệu cần xem lại trước khi kết luận.`,
      steps: [
        { x: r`Khoảng \([Q_1;\,Q_3]\) chứa nửa giữa của số liệu, rộng \(\Delta_Q\).` },
        { x: r`Nới ra mỗi bên \(1{,}5\Delta_Q\): được khoảng \([Q_1 - 1{,}5\Delta_Q;\ Q_3 + 1{,}5\Delta_Q]\).` },
        { x: r`Giá trị nằm ngoài khoảng này bị coi là bất thường. Hệ số 1,5 là quy ước, không phải định lí, nên được xếp vào quy tắc.` },
      ],
    },
  },
  '12-10': {
    'Tổng độ lệch bằng 0': {
      from: r`Định nghĩa số trung bình \(\bar x = \frac1n\sum n_ix_i\).`,
      when: r`Giải thích vì sao không dùng trung bình của độ lệch để đo độ phân tán.`,
      steps: [
        { x: r`Độ lệch của giá trị \(x_i\) so với trung bình là \(x_i - \bar x\), có thể âm hoặc dương.` },
        { t: r`\sum n_i(x_i - \bar x) = \sum n_ix_i - \bar x\sum n_i`, x: r`Tách tổng.` },
        { t: r`= n\bar x - \bar x\cdot n = 0`, x: r`Vì \(\sum n_ix_i = n\bar x\) và \(\sum n_i = n\).` },
        { x: r`Độ lệch âm và dương luôn bù trừ hết, nên trung bình độ lệch luôn bằng 0. Phải bình phương để chúng không triệt tiêu.` },
      ],
    },
    'Phương sai': {
      from: r`Trung bình của bình phương độ lệch, như lớp 10, với giá trị đại diện của từng nhóm.`,
      when: r`Đo độ phân tán, so sánh độ ổn định của hai mẫu ghép nhóm.`,
      steps: [
        { x: r`Thay mỗi giá trị trong nhóm \(i\) bằng giá trị đại diện \(x_i\), có \(n_i\) giá trị như thế.` },
        { x: r`Bình phương độ lệch \((x_i - \bar x)^2\) để độ lệch không bù trừ, nhân với tần số \(n_i\).` },
        { x: r`Cộng lại, chia cho \(n\): \(s^2 = \frac1n\sum n_i(x_i - \bar x)^2\). Lấy căn được độ lệch chuẩn \(s\), cùng đơn vị với số liệu.` },
      ],
    },
    'Công thức tính gọn': { from: r`Khai triển \((x_i - \bar x)^2\) và dùng \(\sum n_ix_i = n\bar x\).`, when: r`Tính phương sai nhanh bằng bảng hay máy tính.` },
  },
  '12-11': {
    'Nguyên hàm': {
      from: r`Phép toán ngược của đạo hàm: biết tốc độ thay đổi, tìm lại đại lượng.`,
      when: r`Tìm quãng đường từ vận tốc, tìm hàm số từ đạo hàm, và tính tích phân.`,
      steps: [
        { x: r`\(F\) là nguyên hàm của \(f\) trên khoảng \(K\) nếu \(F'(x) = f(x)\) với mọi \(x \in K\).` },
        { x: r`Hằng số có đạo hàm bằng 0, nên \(F + C\) cũng là nguyên hàm với mọi hằng số \(C\).` },
        { x: r`Thẻ sau chứng minh không còn nguyên hàm nào khác, nên viết gọn \(\int f(x)\,dx = F(x) + C\).` },
      ],
    },
    'Mọi nguyên hàm sai khác hằng số': {
      from: r`Định lí Lagrange: hàm có đạo hàm bằng 0 trên một khoảng thì là hằng số.`,
      when: r`Giải thích hằng số \(C\) trong nguyên hàm, tìm nguyên hàm thỏa điều kiện cho trước như \(F(0) = 1\).`,
      steps: [
        { x: r`Giả sử \(F' = G' = f\) trên khoảng \(K\). Đặt \(H = G - F\), thì \(H' = 0\) trên \(K\).` },
        { x: r`Lấy hai điểm \(x_1 < x_2\) trong \(K\). Theo định lí Lagrange, \(H(x_2) - H(x_1) = H'(c)(x_2 - x_1) = 0\).` },
        { x: r`Vậy \(H\) lấy cùng một giá trị \(C\) tại mọi điểm của \(K\): \(G = F + C\).` },
        { x: r`Điều này chỉ đúng trên một khoảng. Trên tập gồm hai khoảng rời nhau, mỗi khoảng có thể có một hằng số riêng.` },
      ],
    },
    'Nguyên hàm của lũy thừa': {
      from: r`Đọc ngược công thức \((x^n)' = nx^{n-1}\).`,
      when: r`Tìm nguyên hàm đa thức, căn thức, phân thức dạng \(\frac{1}{x^k}\).`,
      steps: [
        { x: r`Đạo hàm hạ số mũ đi 1 và nhân với số mũ cũ. Ngược lại, nguyên hàm phải tăng số mũ lên 1 và chia cho số mũ mới.` },
        { t: r`\left(\frac{x^{\alpha + 1}}{\alpha + 1}\right)' = \frac{(\alpha + 1)x^\alpha}{\alpha + 1} = x^\alpha`, x: r`Kiểm tra bằng đạo hàm, với \(\alpha \ne -1\).` },
        { x: r`Với \(\alpha = -1\) phải chia cho 0, nên \(\frac1x\) cần một nguyên hàm khác: thẻ sau.` },
      ],
    },
    'Nguyên hàm của 1/x': {
      from: r`Đạo hàm của hàm lôgarit tự nhiên \((\ln x)' = \frac1x\) (lớp 11).`,
      when: r`Tìm nguyên hàm của \(\frac1x\), \(\frac{1}{ax + b}\), \(\frac{u'}{u}\).`,
      steps: [
        { x: r`Với \(x > 0\): \((\ln x)' = \frac1x\).` },
        { x: r`Với \(x < 0\): \((\ln(-x))' = \frac{-1}{-x} = \frac1x\), theo quy tắc hàm hợp.` },
        { x: r`Gộp hai trường hợp: \(\ln|x|\) là nguyên hàm của \(\frac1x\) trên mỗi khoảng \((-\infty;\,0)\) và \((0;\,+\infty)\).` },
      ],
    },
    'Lượng giác và mũ': {
      from: r`Đọc ngược bảng đạo hàm của lớp 11.`,
      when: r`Tìm nguyên hàm các hàm lượng giác, mũ, và các hàm hợp dạng \(\cos(ax + b)\), \(e^{ax + b}\).`,
      steps: [
        { x: r`\((\sin x)' = \cos x\), nên \(\int\cos x\,dx = \sin x + C\).` },
        { x: r`\((\cos x)' = -\sin x\), nên \((-\cos x)' = \sin x\) và \(\int\sin x\,dx = -\cos x + C\). Chú ý dấu trừ.` },
        { x: r`\((e^x)' = e^x\), nên \(\int e^x\,dx = e^x + C\). Với \(a^x = e^{x\ln a}\): \(\int a^x\,dx = \frac{a^x}{\ln a} + C\).` },
      ],
    },
  },
  '12-12': {
    'Tích phân': {
      from: r`Hiệu giá trị của một nguyên hàm tại hai đầu, không phụ thuộc hằng số \(C\).`,
      when: r`Tính diện tích, quãng đường, thể tích, tổng lượng thay đổi.`,
      steps: [
        { x: r`Lấy \(F\) là một nguyên hàm của \(f\) trên đoạn \([a;\,b]\). Định nghĩa \(\int_a^b f(x)\,dx = F(b) - F(a)\).` },
        { t: r`(F(b) + C) - (F(a) + C) = F(b) - F(a)`, x: r`Đổi sang nguyên hàm khác thì hằng số bị trừ đi, nên kết quả không đổi.` },
        { x: r`Ý nghĩa: nếu \(f\) là tốc độ thay đổi của \(F\), tích phân là tổng lượng \(F\) đã thay đổi từ \(a\) tới \(b\). Ví dụ tích phân vận tốc là quãng đường.` },
      ],
    },
    'Tích phân là diện tích': { from: r`Định nghĩa đạo hàm áp cho hàm diện tích \(S(x)\), kẹp dải mỏng giữa hai hình chữ nhật.`, when: r`Tính diện tích hình phẳng dưới một đồ thị, và hiểu vì sao tích phân đo được diện tích.` },
    'Cộng cận, đổi cận': {
      from: r`Định nghĩa \(\int_a^b f = F(b) - F(a)\).`,
      when: r`Tách tích phân của hàm có trị tuyệt đối hay hàm nhiều khúc; tính diện tích khi đồ thị đổi dấu.`,
      steps: [
        { t: r`\int_a^b f + \int_b^c f = (F(b) - F(a)) + (F(c) - F(b))`, x: r`Viết mỗi tích phân theo nguyên hàm.` },
        { t: r`= F(c) - F(a) = \int_a^c f`, x: r`Hai số hạng \(F(b)\) triệt tiêu.` },
        { x: r`Đổi cận: \(\int_b^a f = F(a) - F(b) = -\int_a^b f\). Đặc biệt \(\int_a^a f = 0\).` },
      ],
    },
  },
  '12-13': {
    'Diện tích giữa hai đồ thị': {
      from: r`Tích phân là diện tích, áp cho chiều cao của mỗi dải là khoảng cách giữa hai đồ thị.`,
      when: r`Tính diện tích hình phẳng giới hạn bởi hai đường cong.`,
      steps: [
        { x: r`Cắt hình thành các dải mỏng thẳng đứng rộng \(\Delta x\). Tại hoành độ \(x\), dải có chiều cao \(|f(x) - g(x)|\).` },
        { x: r`Diện tích dải xấp xỉ \(|f(x) - g(x)|\,\Delta x\). Cộng lại và cho \(\Delta x \to 0\) được tích phân.` },
        { x: r`Khi tính, tìm các giao điểm để tách đoạn \([a;\,b]\) thành những khoảng \(f - g\) không đổi dấu, rồi bỏ trị tuyệt đối trên từng khoảng.` },
      ],
    },
    'Thể tích theo lát cắt': { from: r`Cách lập luận của diện tích: thể tích tăng thêm một lát mỏng có thể tích xấp xỉ \(S(x)\Delta x\).`, when: r`Tính thể tích vật thể biết diện tích mặt cắt vuông góc với một trục.` },
    'Khối tròn xoay': {
      from: r`Thể tích theo lát cắt, với mỗi lát cắt là một hình tròn.`,
      when: r`Tính thể tích khối tạo ra khi quay hình phẳng quanh trục \(Ox\): bình, chum, bóng đèn.`,
      steps: [
        { x: r`Quay hình phẳng giới hạn bởi \(y = f(x)\), trục \(Ox\), \(x = a\), \(x = b\) quanh trục \(Ox\).` },
        { x: r`Cắt bởi mặt phẳng vuông góc với \(Ox\) tại \(x\): được hình tròn bán kính \(|f(x)|\), diện tích \(S(x) = \pi f(x)^2\).` },
        { t: r`V = \int_a^b S(x)\,dx = \pi\int_a^b f(x)^2\,dx`, x: r`Thay vào công thức thể tích theo lát cắt.` },
      ],
    },
  },
  '12-14': {
    'Vectơ pháp tuyến': {
      from: r`Như lớp 10: một hướng vuông góc với mặt phẳng xác định hướng nghiêng của mặt đó.`,
      when: r`Lập phương trình mặt phẳng, tính góc, khoảng cách liên quan đến mặt phẳng.`,
      steps: [
        { x: r`\(\vec n \ne \vec 0\) là pháp tuyến của \((P)\) nếu giá của \(\vec n\) vuông góc với \((P)\).` },
        { x: r`Nhân \(\vec n\) với số \(k \ne 0\) vẫn được pháp tuyến: mọi pháp tuyến cùng phương.` },
        { x: r`Biết hai vectơ không cùng phương \(\vec a, \vec b\) nằm trong \((P)\), tích có hướng \([\vec a, \vec b]\) vuông góc với cả hai (Bài 8), nên là một pháp tuyến.` },
      ],
    },
    'Phương trình mặt phẳng': { from: r`Điều kiện vuông góc \(\vec n\cdot\overrightarrow{M_0M} = 0\), như phương trình đường thẳng lớp 10.`, when: r`Viết phương trình mặt phẳng qua một điểm có pháp tuyến cho trước, qua ba điểm, chứa đường thẳng.` },
    'Phương trình đoạn chắn': {
      from: r`Ba điểm không thẳng hàng xác định một mặt phẳng; kiểm tra ba giao điểm với ba trục.`,
      when: r`Viết nhanh phương trình mặt phẳng cắt ba trục tại ba điểm đã biết.`,
      steps: [
        { x: r`Cho \(A(a;\,0;\,0)\), \(B(0;\,b;\,0)\), \(C(0;\,0;\,c)\) với \(abc \ne 0\). Ba điểm này không thẳng hàng.` },
        { x: r`Phương trình \(\frac xa + \frac yb + \frac zc = 1\) là phương trình bậc nhất, nên biểu diễn một mặt phẳng.` },
        { x: r`Thay \(A\): \(\frac aa + 0 + 0 = 1\), đúng. Tương tự \(B\), \(C\) cũng thỏa.` },
        { x: r`Mặt phẳng này chứa cả ba điểm, mà chỉ có một mặt phẳng như vậy, nên đó là \((ABC)\).` },
      ],
    },
    'Khoảng cách từ điểm tới mặt': { from: r`Hình chiếu của vectơ nối lên phương pháp tuyến, như khoảng cách điểm tới đường thẳng lớp 10.`, when: r`Tính khoảng cách, bán kính mặt cầu tiếp xúc mặt phẳng, chiều cao hình chóp khi biết tọa độ.` },
  },
  '12-15': {
    'Vectơ chỉ phương': {
      from: r`Như lớp 10: hướng của đường thẳng được mô tả bằng một vectơ song song với nó.`,
      when: r`Lập phương trình đường thẳng, tính góc, xét vị trí tương đối.`,
      steps: [
        { x: r`\(\vec u \ne \vec 0\) là vectơ chỉ phương của \(\Delta\) nếu giá của \(\vec u\) song song hoặc trùng với \(\Delta\).` },
        { x: r`Mọi \(k\vec u\) với \(k \ne 0\) cũng là chỉ phương: hướng không đổi khi co giãn hay đảo chiều.` },
        { x: r`Đường thẳng qua hai điểm \(A, B\) có chỉ phương \(\overrightarrow{AB}\). Đường vuông góc với mặt phẳng có chỉ phương là pháp tuyến của mặt đó.` },
      ],
    },
    'Phương trình tham số': {
      from: r`Điều kiện cùng phương \(\overrightarrow{AM} = t\vec u\), như phương trình tham số lớp 10.`,
      when: r`Viết phương trình đường thẳng qua một điểm có chỉ phương; tìm giao điểm với mặt phẳng bằng cách thay \(x, y, z\) theo \(t\).`,
      steps: [
        { x: r`\(\Delta\) đi qua \(A(x_0;\,y_0;\,z_0)\), có chỉ phương \(\vec u = (a;\,b;\,c)\).` },
        { t: r`M \in \Delta \iff \overrightarrow{AM} = t\vec u\ (t \in \mathbb R)`, x: r`\(M\) thuộc \(\Delta\) khi \(\overrightarrow{AM}\) cùng phương với \(\vec u\).` },
        { x: r`Viết theo tọa độ: \(x - x_0 = at\), \(y - y_0 = bt\), \(z - z_0 = ct\). Mỗi số \(t\) cho một điểm của \(\Delta\).` },
      ],
    },
    'Phương trình chính tắc': {
      from: r`Khử tham số \(t\) từ phương trình tham số.`,
      when: r`Viết gọn phương trình đường thẳng khi mọi tọa độ của chỉ phương khác 0.`,
      steps: [
        { x: r`Từ \(x = x_0 + at\) với \(a \ne 0\): \(t = \frac{x - x_0}{a}\). Tương tự cho \(y\) và \(z\).` },
        { x: r`Ba biểu thức cùng bằng \(t\), nên bằng nhau: \(\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}\).` },
        { x: r`Cần \(abc \ne 0\) để chia được. Nếu một tọa độ bằng 0, chẳng hạn \(c = 0\), đường thẳng nằm trong mặt \(z = z_0\) và phải dùng phương trình tham số.` },
      ],
    },
    'Cắt nhau hay chéo nhau': {
      from: r`Tích có hướng vuông góc với mặt phẳng chứa hai hướng (Bài 8), và điều kiện đồng phẳng.`,
      when: r`Xét vị trí tương đối của hai đường thẳng không song song trong không gian.`,
      steps: [
        { x: r`Hai đường qua \(A, B\), chỉ phương \(\vec u, \vec v\) không cùng phương. Chúng cắt nhau khi và chỉ khi cùng nằm trong một mặt phẳng.` },
        { x: r`Nếu đồng phẳng, mặt phẳng ấy chứa \(\vec u\), \(\vec v\) và \(\overrightarrow{AB}\), mà \([\vec u, \vec v]\) vuông góc với mặt đó, nên \([\vec u, \vec v]\cdot\overrightarrow{AB} = 0\).` },
        { x: r`Ngược lại, nếu tích bằng 0, \(\overrightarrow{AB}\) nằm trong mặt phẳng qua \(A\) chứa hai hướng \(\vec u, \vec v\), nên điểm \(B\) và cả đường thứ hai nằm trong mặt đó: hai đường đồng phẳng.` },
        { x: r`Vậy tích bằng 0 thì cắt nhau, khác 0 thì chéo nhau.` },
      ],
    },
  },
  '12-16': {
    'Góc giữa hai đường thẳng': {
      from: r`Góc giữa hai vectơ chỉ phương (Bài 8), cộng quy ước góc giữa hai đường thẳng không quá \(90^\circ\).`,
      when: r`Tính góc giữa hai đường thẳng trong không gian khi biết chỉ phương.`,
      steps: [
        { x: r`Góc giữa hai đường thẳng bằng góc giữa hai chỉ phương \(\vec u, \vec v\), hoặc góc bù của nó nếu góc đó tù.` },
        { x: r`Hai góc bù nhau có côsin đối nhau: \(\cos(\vec u, -\vec v) = -\cos(\vec u, \vec v)\).` },
        { x: r`Góc giữa hai đường không tù nên côsin không âm: \(\cos(\Delta_1, \Delta_2) = \frac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}\).` },
      ],
    },
    'Góc giữa đường và mặt': {
      from: r`Góc giữa đường thẳng và pháp tuyến phụ với góc giữa đường thẳng và mặt phẳng.`,
      when: r`Tính góc giữa cạnh bên và mặt đáy, góc nghiêng của đường thẳng so với mặt phẳng bằng tọa độ.`,
      steps: [
        { x: r`Gọi \(\psi\) là góc giữa \(\Delta\) và đường thẳng chứa \(\vec n\), \(\varphi\) là góc giữa \(\Delta\) và \((P)\).` },
        { x: r`Đường chứa \(\vec n\) vuông góc với \((P)\). Trong mặt phẳng chứa \(\Delta\) và đường đó, hình chiếu của \(\Delta\) lên \((P)\) vuông góc với \(\vec n\), nên \(\varphi + \psi = 90^\circ\).` },
        { t: r`\sin\varphi = \cos\psi = \frac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}`, x: r`Sin của một góc bằng côsin của góc phụ.` },
      ],
    },
    'Góc giữa hai mặt phẳng': {
      from: r`Định nghĩa lớp 11: góc giữa hai mặt bằng góc giữa hai đường lần lượt vuông góc với hai mặt.`,
      when: r`Tính góc giữa mặt bên và mặt đáy bằng tọa độ, góc nhị diện.`,
      steps: [
        { x: r`Đường chứa \(\vec n_1\) vuông góc với \((P)\), đường chứa \(\vec n_2\) vuông góc với \((Q)\).` },
        { x: r`Góc giữa hai mặt phẳng bằng góc giữa hai đường thẳng đó (lớp 11, Bài 25).` },
        { x: r`Áp công thức góc giữa hai đường thẳng: \(\cos((P), (Q)) = \frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}\). Hai mặt vuông góc khi \(\vec n_1\cdot\vec n_2 = 0\).` },
      ],
    },
  },
  '12-17': {
    'Phương trình mặt cầu': {
      from: r`Định nghĩa mặt cầu: tập điểm cách tâm \(I\) một khoảng \(R\), cộng công thức khoảng cách (Bài 8).`,
      when: r`Viết phương trình mặt cầu biết tâm và bán kính, đọc tâm và bán kính từ phương trình.`,
      steps: [
        { x: r`\(M(x;\,y;\,z)\) thuộc mặt cầu tâm \(I(a;\,b;\,c)\), bán kính \(R\) khi và chỉ khi \(IM = R\).` },
        { t: r`IM = \sqrt{(x - a)^2 + (y - b)^2 + (z - c)^2}`, x: r`Công thức khoảng cách.` },
        { x: r`Hai vế của \(IM = R\) không âm nên bình phương tương đương: \((x - a)^2 + (y - b)^2 + (z - c)^2 = R^2\).` },
      ],
    },
    'Dạng khai triển': { from: r`Khai triển dạng chính tắc, rồi gom bình phương như đường tròn lớp 10.`, when: r`Nhận biết phương trình có phải mặt cầu không, tìm tâm và bán kính.` },
    'Mặt cầu và mặt phẳng': { from: r`Định lí Pythagore trong tam giác vuông tạo bởi tâm \(I\), hình chiếu \(H\) của \(I\) và một điểm trên đường tròn giao.`, when: r`Xét vị trí mặt cầu và mặt phẳng, tìm bán kính đường tròn giao, viết mặt phẳng tiếp xúc.` },
  },
  '12-18': {
    'Xác suất có điều kiện': {
      from: r`Thu hẹp không gian mẫu về \(B\) khi đã biết \(B\) xảy ra.`,
      when: r`Cập nhật xác suất khi có thông tin mới; đọc bảng số liệu hai chiều.`,
      steps: [
        { x: r`Biết \(B\) đã xảy ra: các kết quả ngoài \(B\) bị loại, không gian mẫu mới là \(B\).` },
        { x: r`Trong không gian mẫu mới, \(A\) xảy ra ở các kết quả thuộc cả \(A\) và \(B\), tức \(AB\).` },
        { x: r`Với kết quả đồng khả năng: \(P(A\mid B) = \frac{n(AB)}{n(B)}\).` },
        { x: r`Chia cả tử và mẫu cho \(n(\Omega)\): \(\frac{n(AB)/n(\Omega)}{n(B)/n(\Omega)} = \frac{P(AB)}{P(B)}\). Ta lấy công thức này làm định nghĩa chung, với \(P(B) > 0\).` },
      ],
    },
    'Công thức nhân': {
      from: r`Nhân chéo định nghĩa xác suất có điều kiện.`,
      when: r`Tính xác suất hai sự kiện liên tiếp cùng xảy ra, như rút hai bi không hoàn lại; xác suất dọc một nhánh sơ đồ cây.`,
      steps: [
        { t: r`P(A\mid B) = \frac{P(AB)}{P(B)}`, x: r`Định nghĩa, với \(P(B) > 0\).` },
        { t: r`P(AB) = P(B)P(A\mid B)`, x: r`Nhân hai vế với \(P(B)\).` },
        { x: r`Ví dụ hộp 3 đỏ, 2 xanh, rút lần lượt 2 bi không hoàn lại: \(P(\text{cả hai đỏ}) = \frac35\cdot\frac24 = \frac{3}{10}\).` },
      ],
    },
    'Độc lập': {
      from: r`So định nghĩa độc lập của lớp 11 với định nghĩa xác suất có điều kiện.`,
      when: r`Kiểm tra hai biến cố có độc lập không bằng số liệu.`,
      steps: [
        { x: r`Lớp 11: \(A\) và \(B\) độc lập khi \(P(AB) = P(A)P(B)\).` },
        { x: r`Chia hai vế cho \(P(B) > 0\): \(\frac{P(AB)}{P(B)} = P(A)\), tức \(P(A\mid B) = P(A)\).` },
        { x: r`Ý nghĩa: biết \(B\) đã xảy ra không làm thay đổi khả năng của \(A\). Nếu \(P(A\mid B) \ne P(A)\) thì hai biến cố phụ thuộc nhau.` },
      ],
    },
  },
  '12-19': {
    'Xác suất toàn phần': { from: r`Tách \(B\) thành hai phần xung khắc \(AB\) và \(\overline AB\), rồi dùng công thức nhân.`, when: r`Tính xác suất của một sự kiện xảy ra qua nhiều nguồn, như sản phẩm lỗi từ hai nhà máy.` },
    'Công thức Bayes': {
      from: r`Viết \(P(AB)\) theo hai cách bằng công thức nhân.`,
      when: r`Suy ngược nguyên nhân từ kết quả: xét nghiệm dương tính thì xác suất mắc bệnh là bao nhiêu.`,
      steps: [
        { t: r`P(AB) = P(B)P(A\mid B)`, x: r`Công thức nhân, lấy \(B\) làm điều kiện.` },
        { t: r`P(AB) = P(A)P(B\mid A)`, x: r`Công thức nhân, lấy \(A\) làm điều kiện.` },
        { t: r`P(A\mid B) = \frac{P(A)P(B\mid A)}{P(B)}`, x: r`Cho hai vế bằng nhau rồi chia cho \(P(B) > 0\). Mẫu \(P(B)\) thường tính bằng công thức xác suất toàn phần.` },
      ],
    },
    'Tỉ lệ nền': {
      from: r`Công thức Bayes, nhìn vào vai trò của \(P(A)\) ở tử số.`,
      when: r`Đọc đúng kết quả xét nghiệm, cảnh báo, bộ lọc thư rác; tránh kết luận vội.`,
      steps: [
        { x: r`Giả sử bệnh có tỉ lệ \(P(A) = 1\%\). Xét nghiệm đúng 99% với người bệnh, báo nhầm 5% với người khỏe.` },
        { t: r`P(B) = 0{,}01\cdot0{,}99 + 0{,}99\cdot0{,}05 = 0{,}0594`, x: r`Xác suất toàn phần của "dương tính".` },
        { t: r`P(A\mid B) = \frac{0{,}01\cdot0{,}99}{0{,}0594} \approx 0{,}167`, x: r`Bayes: chỉ khoảng 16,7% người dương tính thật sự mắc bệnh.` },
        { x: r`Vì người khỏe đông hơn rất nhiều, 5% báo nhầm trên số đông ấy lớn hơn số ca bệnh thật. Tỉ lệ nền nhỏ kéo kết quả xuống.` },
      ],
    },
  },
};
