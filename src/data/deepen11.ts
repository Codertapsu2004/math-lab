import type { Deepen } from './derive';
const r = String.raw;
/** Phần bổ sung cho "Công thức từ đâu ra" lớp 11. Chỉ thêm vào chỗ còn thiếu; nội dung đã có trong derive11 giữ nguyên. */
export const DEEPEN11: Deepen = {
  '11-1': {
    'Đơn vị radian': { from: r`Độ dài cung tỉ lệ với số đo góc ở tâm; chọn đơn vị để hệ số tỉ lệ bằng 1 trên đường tròn bán kính 1.`, when: r`Đổi độ sang radian, tính độ dài cung \(l = R\alpha\), diện tích hình quạt \(\frac12R^2\alpha\), và mọi công thức đạo hàm lượng giác về sau.` },
    'Góc cùng điểm cuối': {
      from: r`Mỗi vòng quay đủ là \(2\pi\) rad và đưa tia về đúng chỗ cũ.`,
      when: r`Viết họ nghiệm của phương trình lượng giác, tìm góc lượng giác cùng điểm cuối với góc đã cho.`,
      steps: [
        { x: r`Một vòng quay đủ là \(360^\circ = 2\pi\) rad, sau đó tia \(OM\) trở lại vị trí ban đầu.` },
        { x: r`Quay thêm \(k\) vòng theo chiều dương (\(k > 0\)) hay chiều âm (\(k < 0\)) cũng trở lại chỗ cũ.` },
        { x: r`Vậy các góc \(\alpha + k2\pi\), \(k \in \mathbb Z\), có chung điểm cuối \(M\), nên có chung mọi giá trị lượng giác.` },
      ],
    },
    'Giá trị lượng giác': { from: r`Định nghĩa của lớp 10 trên nửa đường tròn đơn vị, mở rộng ra cả đường tròn và góc lượng giác bất kì.`, when: r`Tính sin, côsin, tang, côtang của mọi góc; xét dấu theo góc phần tư.` },
    'Hệ thức cơ bản': {
      from: r`Định lí Pythagore cho điểm \(M(\cos\alpha;\,\sin\alpha)\) trên đường tròn bán kính 1.`,
      when: r`Biết một giá trị lượng giác, tính các giá trị còn lại; rút gọn và chứng minh đẳng thức lượng giác.`,
      steps: [
        { x: r`\(M(\cos\alpha;\,\sin\alpha)\) nằm trên đường tròn tâm \(O\) bán kính 1, nên \(OM = 1\).` },
        { t: r`OM^2 = \cos^2\alpha + \sin^2\alpha = 1`, x: r`Công thức khoảng cách từ \(O\) tới \(M\).` },
        { t: r`1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}`, x: r`Chia hai vế cho \(\cos^2\alpha \ne 0\), dùng \(\tan\alpha = \frac{\sin\alpha}{\cos\alpha}\).` },
        { t: r`1 + \cot^2\alpha = \frac{1}{\sin^2\alpha}`, x: r`Chia hai vế cho \(\sin^2\alpha \ne 0\).` },
      ],
    },
    'Góc có liên quan đặc biệt': { from: r`Phép đối xứng trên đường tròn đơn vị: qua trục hoành, trục tung, gốc tọa độ và đường phân giác \(y = x\).`, when: r`Đưa góc bất kì về góc nhọn để tính giá trị, rút gọn biểu thức có \(\pi - \alpha\), \(\pi + \alpha\), \(\frac\pi2 - \alpha\).` },
  },
  '11-2': {
    'Côsin của một hiệu': { from: r`Tính tích vô hướng \(\overrightarrow{OM}\cdot\overrightarrow{ON}\) bằng tọa độ và bằng định nghĩa (lớp 10, Bài 11).`, when: r`Gốc của mọi công thức cộng; tính giá trị lượng giác của góc như \(15^\circ = 45^\circ - 30^\circ\).` },
    'Các công thức cộng còn lại': { from: r`Từ \(\cos(a - b)\): thay \(b\) bằng \(-b\), và dùng \(\sin x = \cos\left(\frac\pi2 - x\right)\).`, when: r`Khai triển, rút gọn biểu thức, tính giá trị đặc biệt, chứng minh đẳng thức lượng giác.` },
    'Nhân đôi và hạ bậc': { from: r`Công thức cộng với \(b = a\), rồi thay \(\sin^2 a = 1 - \cos^2 a\).`, when: r`Đổi góc đôi về góc đơn; hạ bậc \(\sin^2 a, \cos^2 a\) khi giải phương trình hay tính tích phân.` },
    'Tích thành tổng, tổng thành tích': { from: r`Cộng hoặc trừ vế theo vế hai công thức \(\cos(a \pm b)\), \(\sin(a \pm b)\).`, when: r`Giải phương trình có tổng hai sin, hai cos; rút gọn tích; tính tích phân của tích lượng giác.` },
  },
  '11-3': {
    'Tập giá trị của sin, cos': {
      from: r`Định nghĩa: \(\sin x\), \(\cos x\) là tọa độ của một điểm trên đường tròn bán kính 1.`,
      when: r`Tìm giá trị lớn nhất, nhỏ nhất của biểu thức lượng giác; kiểm tra phương trình \(\sin x = m\) có nghiệm không.`,
      steps: [
        { x: r`Điểm \(M(\cos x;\,\sin x)\) thuộc đường tròn tâm \(O\) bán kính 1.` },
        { x: r`Mỗi tọa độ của \(M\) có trị tuyệt đối không vượt quá \(OM = 1\), vì \(\cos^2 x \le \cos^2 x + \sin^2 x = 1\).` },
        { x: r`Vậy \(-1 \le \sin x \le 1\), \(-1 \le \cos x \le 1\).` },
        { x: r`Mọi số \(m \in [-1;\,1]\) đều đạt được: đường ngang \(y = m\) luôn cắt đường tròn. Nên tập giá trị đúng bằng \([-1;\,1]\).` },
      ],
    },
    'Tính chẵn, lẻ': { from: r`Góc \(-x\) và góc \(x\) có điểm cuối đối xứng qua trục hoành.`, when: r`Xét tính chẵn lẻ của hàm lượng giác, vẽ đồ thị (cos đối xứng qua trục tung, sin đối xứng qua gốc).` },
    'Tính tuần hoàn': { from: r`Góc cùng điểm cuối \(x + k2\pi\) (Bài 1); với tan còn dùng điểm đối xứng qua gốc \(O\).`, when: r`Vẽ đồ thị chỉ trên một chu kì rồi lặp lại; viết họ nghiệm.` },
    'Chu kì của f(bx)': {
      from: r`Chu kì của \(\sin t\) là \(2\pi\), áp cho \(t = bx\).`,
      when: r`Tìm chu kì của các hàm như \(\sin 3x\), \(\cos\frac x2\), dao động điều hòa.`,
      steps: [
        { x: r`Cần tìm số dương \(T\) nhỏ nhất để \(\sin(b(x + T)) = \sin(bx)\) với mọi \(x\).` },
        { t: r`\sin(b(x + T)) = \sin(bx + bT)`, x: r`Khai triển trong ngoặc.` },
        { x: r`Đặt \(t = bx\) chạy khắp \(\mathbb R\). \(\sin(t + bT) = \sin t\) với mọi \(t\) khi và chỉ khi \(bT\) là bội của \(2\pi\).` },
        { x: r`Bội dương nhỏ nhất là \(|b|T = 2\pi\), nên \(T = \frac{2\pi}{|b|}\). Với \(\tan(bx)\), làm tương tự được \(T = \frac{\pi}{|b|}\).` },
      ],
    },
  },
  '11-4': {
    'Phương trình sin x = sin α': { from: r`Đường ngang \(y = \sin\alpha\) cắt đường tròn đơn vị tại hai điểm đối xứng qua trục tung, ứng với góc \(\alpha\) và \(\pi - \alpha\).`, when: r`Giải phương trình \(\sin x = m\), \(|m| \le 1\), và các phương trình đưa về dạng đó.` },
    'Phương trình cos x = cos α': {
      from: r`Đường đứng \(x = \cos\alpha\) cắt đường tròn tại hai điểm đối xứng qua trục hoành.`,
      when: r`Giải phương trình \(\cos x = m\), \(|m| \le 1\).`,
      steps: [
        { x: r`Các góc có \(\cos x = \cos\alpha\) có điểm cuối nằm trên đường thẳng đứng \(x = \cos\alpha\).` },
        { x: r`Đường thẳng đó cắt đường tròn đơn vị tại hai điểm đối xứng qua trục hoành, ứng với góc \(\alpha\) và \(-\alpha\) (vì \(\cos(-\alpha) = \cos\alpha\)).` },
        { x: r`Mỗi điểm cuối ứng với cả họ góc cộng thêm \(k2\pi\) (Bài 1).` },
        { x: r`Vậy \(x = \alpha + k2\pi\) hoặc \(x = -\alpha + k2\pi\), viết gọn \(x = \pm\alpha + k2\pi\). Khi \(\alpha = 0\) hay \(\pi\), hai điểm trùng nhau và hai họ gộp làm một.` },
      ],
    },
    'Phương trình tan x = tan α': {
      from: r`\(\tan x\) là hệ số góc của đường thẳng \(OM\); hai góc có cùng tan khi điểm cuối nằm trên cùng một đường qua \(O\).`,
      when: r`Giải phương trình \(\tan x = m\) với mọi \(m\), nhớ điều kiện \(\cos x \ne 0\).`,
      steps: [
        { x: r`\(\tan x = \frac{\sin x}{\cos x}\) là hệ số góc của đường thẳng \(OM\), với \(M\) là điểm cuối của góc \(x\).` },
        { x: r`Hai góc có cùng tan khi điểm cuối của chúng nằm trên cùng một đường thẳng qua \(O\).` },
        { x: r`Đường thẳng qua \(O\) cắt đường tròn tại hai điểm đối xứng qua \(O\), ứng với \(\alpha\) và \(\alpha + \pi\).` },
        { x: r`Cộng thêm các vòng \(k2\pi\) và gộp hai họ, được \(x = \alpha + k\pi\).` },
      ],
    },
    'Góc là một biểu thức': {
      from: r`Đặt \(t = ax + b\), giải phương trình cơ bản theo \(t\), rồi đổi lại theo \(x\).`,
      when: r`Giải các phương trình như \(\sin\left(2x - \frac\pi3\right) = \frac12\), \(\cos 3x = \cos x\).`,
      steps: [
        { x: r`Coi \(t = ax + b\) là góc. Phương trình \(\sin t = \sin\alpha\) cho \(t = \alpha + k2\pi\) hoặc \(t = \pi - \alpha + k2\pi\).` },
        { t: r`ax + b = \alpha + k2\pi \Rightarrow x = \frac{\alpha - b}{a} + k\frac{2\pi}{a}`, x: r`Chuyển \(b\) sang vế phải rồi chia cho \(a\).` },
        { x: r`Phần \(k2\pi\) cũng bị chia cho \(a\): khoảng cách giữa hai nghiệm liên tiếp là \(\frac{2\pi}{|a|}\), không phải \(2\pi\). Quên chia là lỗi hay gặp.` },
      ],
    },
  },
  '11-5': {
    'Dãy số': {
      from: r`Một hàm số mà biến chỉ nhận các số nguyên dương 1, 2, 3, ...`,
      when: r`Mô tả các đại lượng thay đổi theo từng bước: số tiền sau mỗi tháng, chiều cao sau mỗi lần nảy.`,
      steps: [
        { x: r`Đánh số các vị trí 1, 2, 3, ... Mỗi vị trí \(n\) được gán đúng một số \(u_n\).` },
        { x: r`Như vậy dãy số là hàm số \(u\) xác định trên \(\mathbb N^*\), viết \(u_n\) thay cho \(u(n)\).` },
        { x: r`Dãy cho được bằng công thức số hạng tổng quát, bằng hệ thức truy hồi (\(u_{n+1}\) tính từ \(u_n\)), hoặc bằng lời mô tả.` },
      ],
    },
    'Dãy tăng, giảm': { from: r`Định nghĩa hàm đồng biến (lớp 10) áp cho các số nguyên liên tiếp.`, when: r`Xét tính đơn điệu bằng hiệu \(u_{n+1} - u_n\) hay tỉ số \(\frac{u_{n+1}}{u_n}\) khi các số hạng dương.` },
    'Dãy bị chặn': {
      from: r`Tương tự hàm số bị chặn: đồ thị nằm giữa hai đường thẳng ngang.`,
      when: r`Chuẩn bị cho giới hạn dãy số: dãy tăng và bị chặn trên thì có giới hạn.`,
      steps: [
        { x: r`Dãy bị chặn trên nếu có \(M\) với \(u_n \le M\) mọi \(n\); bị chặn dưới nếu có \(m\) với \(u_n \ge m\) mọi \(n\); bị chặn nếu có cả hai.` },
        { x: r`Ví dụ \(u_n = \frac{n}{n + 1} = 1 - \frac{1}{n + 1}\).` },
        { x: r`\(n \ge 1\) nên \(0 < \frac{1}{n + 1} \le \frac12\), suy ra \(\frac12 \le u_n < 1\): dãy bị chặn.` },
      ],
    },
  },
  '11-6': {
    'Số hạng tổng quát': {
      from: r`Định nghĩa cấp số cộng: mỗi số hạng bằng số hạng trước cộng với công sai \(d\).`,
      when: r`Tìm một số hạng bất kì, tìm \(u_1\) và \(d\) từ hai số hạng đã biết.`,
      steps: [
        { t: r`u_2 = u_1 + d,\quad u_3 = u_2 + d = u_1 + 2d`, x: r`Mỗi bước thêm đúng một \(d\).` },
        { x: r`Giả sử \(u_k = u_1 + (k - 1)d\). Khi đó \(u_{k+1} = u_k + d = u_1 + kd\), công thức đúng cho \(k + 1\).` },
        { x: r`Theo quy nạp, \(u_n = u_1 + (n - 1)d\) với mọi \(n\). Từ \(u_1\) tới \(u_n\) có \(n - 1\) bước.` },
      ],
    },
    'Ba số hạng liên tiếp': {
      from: r`Viết hai số hạng kề bên qua số hạng ở giữa: \(u_{k-1} = u_k - d\), \(u_{k+1} = u_k + d\).`,
      when: r`Kiểm tra ba số có lập cấp số cộng không; tìm tham số để ba số lập cấp số cộng.`,
      steps: [
        { x: r`Trong cấp số cộng công sai \(d\): \(u_{k-1} = u_k - d\) và \(u_{k+1} = u_k + d\).` },
        { t: r`u_{k-1} + u_{k+1} = (u_k - d) + (u_k + d) = 2u_k`, x: r`Hai lần \(d\) triệt tiêu nhau.` },
        { x: r`Chia cho 2 được \(u_k = \frac{u_{k-1} + u_{k+1}}{2}\). Ngược lại, nếu ba số thỏa đẳng thức này thì hai khoảng cách bằng nhau, nên chúng lập cấp số cộng.` },
      ],
    },
    'Tổng n số hạng đầu': { from: r`Cách cộng hai lần của Gauss: viết tổng theo thứ tự xuôi và ngược.`, when: r`Tính tổng các số cách đều, ví dụ số ghế trong hội trường, tổng tiền tiết kiệm tăng đều.` },
  },
  '11-7': {
    'Số hạng tổng quát': {
      from: r`Định nghĩa cấp số nhân: mỗi số hạng bằng số hạng trước nhân với công bội \(q\).`,
      when: r`Tìm số hạng bất kì; bài toán tăng trưởng theo phần trăm, phân rã, lãi kép.`,
      steps: [
        { t: r`u_2 = u_1q,\quad u_3 = u_2q = u_1q^2`, x: r`Mỗi bước nhân thêm một \(q\).` },
        { x: r`Giả sử \(u_k = u_1q^{k-1}\). Khi đó \(u_{k+1} = u_kq = u_1q^k\), đúng cho \(k + 1\).` },
        { x: r`Theo quy nạp, \(u_n = u_1q^{n-1}\): từ \(u_1\) tới \(u_n\) nhân \(q\) đúng \(n - 1\) lần.` },
      ],
    },
    'Ba số hạng liên tiếp': {
      from: r`Viết hai số hạng kề bên qua số hạng ở giữa: \(u_{k-1} = \frac{u_k}{q}\), \(u_{k+1} = u_kq\).`,
      when: r`Kiểm tra ba số có lập cấp số nhân không; tìm tham số để ba số lập cấp số nhân.`,
      steps: [
        { x: r`Với \(q \ne 0\): \(u_{k-1} = \frac{u_k}{q}\) và \(u_{k+1} = u_kq\).` },
        { t: r`u_{k-1}u_{k+1} = \frac{u_k}{q}\cdot u_kq = u_k^2`, x: r`Công bội triệt tiêu.` },
        { x: r`Khi các số hạng dương, \(u_k = \sqrt{u_{k-1}u_{k+1}}\): số ở giữa là trung bình nhân của hai số bên cạnh.` },
      ],
    },
    'Tổng n số hạng đầu': { from: r`Nhân tổng với \(q\) để dịch dãy đi một vị trí, rồi trừ cho tổng ban đầu.`, when: r`Tính tổng tiền gửi góp hằng tháng, tổng quãng đường quả bóng nảy, số hạt thóc trên bàn cờ.` },
    'Lãi kép': {
      from: r`Mỗi kì tiền lãi được nhập vào vốn, nên số tiền sau mỗi kì gấp \(1 + r\) lần kì trước: một cấp số nhân.`,
      when: r`Tính tiền gửi tiết kiệm, khoản vay, dân số tăng theo tỉ lệ cố định.`,
      steps: [
        { x: r`Gửi \(A\) đồng, lãi suất \(r\) mỗi kì. Sau kì 1 có \(A + Ar = A(1 + r)\).` },
        { x: r`Kì 2 tính lãi trên cả số tiền mới: \(A(1 + r) + A(1 + r)r = A(1 + r)^2\).` },
        { x: r`Mỗi kì nhân thêm \(1 + r\), nên số tiền sau các kì là cấp số nhân công bội \(1 + r\).` },
        { t: r`A_n = A(1 + r)^n`, x: r`Số hạng tổng quát của cấp số nhân, với \(A_0 = A\).` },
      ],
    },
  },
  '11-8': {
    'Nhóm và tần số': {
      from: r`Khi số liệu nhiều và rải rác, gom các giá trị gần nhau vào từng khoảng để dễ đọc.`,
      when: r`Lập bảng tần số ghép nhóm, vẽ biểu đồ tần số, chuẩn bị tính các số đặc trưng.`,
      steps: [
        { x: r`Chia khoảng chứa số liệu thành các nhóm \([u_1;\,u_2), [u_2;\,u_3), \dots, [u_k;\,u_{k+1})\), thường có cùng độ dài.` },
        { x: r`Mỗi nhóm lấy mút trái, không lấy mút phải, nên mỗi giá trị rơi vào đúng một nhóm.` },
        { x: r`Đếm số giá trị trong mỗi nhóm được tần số \(n_i\). Vì không giá trị nào bị đếm hai lần hay bị bỏ, \(n_1 + \dots + n_k = n\).` },
      ],
    },
    'Giá trị đại diện': {
      from: r`Giả thiết các giá trị trải đều trong nhóm, nên trung bình của chúng nằm ở giữa nhóm.`,
      when: r`Tính số trung bình, phương sai của mẫu ghép nhóm.`,
      steps: [
        { x: r`Sau khi ghép nhóm, ta chỉ biết nhóm \(i\) có \(n_i\) giá trị, không biết từng giá trị.` },
        { x: r`Nếu các giá trị trải đều trong \([u_i;\,u_{i+1})\), trung bình của chúng gần trung điểm \(c_i = \frac{u_i + u_{i+1}}{2}\).` },
        { x: r`Vì đây là giả thiết, mọi kết quả tính từ \(c_i\) chỉ là xấp xỉ của số đặc trưng của mẫu gốc.` },
      ],
    },
    'Nhóm số nguyên': {
      from: r`Yêu cầu các nhóm nối liền nhau trong khi số liệu nguyên có khoảng trống giữa hai số liên tiếp.`,
      when: r`Số liệu là số nguyên (điểm, tuổi, số người) được ghép theo các đoạn như \([40;\,49]\), \([50;\,59]\).`,
      steps: [
        { x: r`Nhóm \([40;\,49]\) và \([50;\,59]\) không nối liền: khoảng \((49;\,50)\) không thuộc nhóm nào.` },
        { x: r`Số liệu nguyên không có giá trị nào trong \((49;\,50)\), nên có thể dời mút ra giữa khoảng trống mà không đổi nhóm của giá trị nào.` },
        { x: r`Đổi thành \([39{,}5;\,49{,}5)\), \([49{,}5;\,59{,}5)\): các nhóm nối liền, dùng được công thức trung vị, tứ phân vị.` },
      ],
    },
  },
  '11-9': {
    'Số trung bình': {
      from: r`Thay mỗi giá trị bằng giá trị đại diện của nhóm, rồi dùng công thức trung bình của lớp 10.`,
      when: r`Ước lượng mức trung bình của mẫu ghép nhóm, như thời gian dùng điện thoại trung bình.`,
      steps: [
        { x: r`Nhóm \(i\) có \(n_i\) giá trị, mỗi giá trị được coi như bằng \(c_i\).` },
        { x: r`Tổng các giá trị của nhóm \(i\) xấp xỉ \(n_ic_i\).` },
        { t: r`\bar x \approx \frac{n_1c_1 + n_2c_2 + \cdots + n_kc_k}{n}`, x: r`Cộng tổng các nhóm rồi chia cho cỡ mẫu.` },
      ],
    },
    'Trung vị': { from: r`Giả thiết các giá trị trải đều trong nhóm chứa trung vị, rồi nội suy tuyến tính.`, when: r`Ước lượng trung vị, tứ phân vị của mẫu ghép nhóm (tứ phân vị làm tương tự với \(\frac n4\), \(\frac{3n}{4}\)).` },
    'Mốt': { from: r`Nội suy trên biểu đồ tần số: mốt lệch về phía nhóm kề có tần số gần với nhóm đông nhất hơn.`, when: r`Ước lượng giá trị phổ biến nhất của mẫu ghép nhóm.` },
  },
  '11-10': {
    'Các tính chất thừa nhận': {
      from: r`Kinh nghiệm thực tế về mặt bàn, tờ giấy: những điều hiển nhiên được chọn làm điểm xuất phát.`,
      when: r`Làm căn cứ cho mọi chứng minh trong hình học không gian: xác định mặt phẳng, tìm giao tuyến, chứng minh đồng phẳng.`,
      steps: [
        { x: r`Qua hai điểm phân biệt có đúng một đường thẳng; qua ba điểm không thẳng hàng có đúng một mặt phẳng.` },
        { x: r`Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.` },
        { x: r`Tồn tại bốn điểm không cùng thuộc một mặt phẳng: không gian không phải chỉ là một mặt phẳng.` },
        { x: r`Hai mặt phẳng phân biệt có một điểm chung thì có một đường thẳng chung đi qua điểm đó (giao tuyến).` },
      ],
    },
    'Ba cách xác định mặt phẳng': {
      from: r`Tính chất thừa nhận: ba điểm không thẳng hàng xác định một mặt phẳng.`,
      when: r`Gọi tên mặt phẳng trong bài toán, chọn mặt phẳng phụ để tìm giao điểm, giao tuyến.`,
      steps: [
        { x: r`Cách gốc: ba điểm không thẳng hàng (thừa nhận).` },
        { x: r`Đường thẳng \(d\) và điểm \(A \notin d\): lấy hai điểm \(B, C\) trên \(d\), được ba điểm \(A, B, C\) không thẳng hàng. Mặt phẳng \((ABC)\) chứa cả \(d\) vì chứa hai điểm của \(d\).` },
        { x: r`Hai đường \(a, b\) cắt nhau tại \(O\): lấy \(A \in a\), \(B \in b\) khác \(O\), được ba điểm \(O, A, B\) không thẳng hàng. Mặt phẳng này chứa cả \(a\) lẫn \(b\).` },
      ],
    },
    'Tìm giao tuyến': {
      from: r`Tính chất thừa nhận: hai mặt phẳng có điểm chung thì cắt nhau theo một đường thẳng, và đường thẳng được xác định bởi hai điểm.`,
      when: r`Mọi bài tìm giao tuyến của hai mặt phẳng, bước đầu của bài thiết diện.`,
      steps: [
        { x: r`Tìm điểm chung thứ nhất \(A\): thường là điểm nằm trên cả hai mặt phẳng, như đỉnh chung hay giao điểm của hai đường lần lượt nằm trong hai mặt.` },
        { x: r`Tìm điểm chung thứ hai \(B\) theo cách tương tự. Trong mặt đáy, kéo dài hai đường thẳng đồng phẳng cho chúng cắt nhau.` },
        { x: r`Giao tuyến là đường thẳng \(AB\), vì nó là đường thẳng duy nhất chứa cả hai điểm chung.` },
      ],
    },
    'Tìm giao điểm của d và (P)': {
      from: r`Đưa về hình phẳng: trong một mặt phẳng, hai đường không song song luôn cắt nhau.`,
      when: r`Tìm giao điểm của đường thẳng với mặt phẳng, dựng thiết diện.`,
      steps: [
        { x: r`Chọn mặt phẳng phụ \((Q)\) chứa \(d\) sao cho dễ tìm giao tuyến \(\Delta = (Q)\cap(P)\).` },
        { x: r`\(d\) và \(\Delta\) cùng nằm trong \((Q)\) nên cắt nhau được (nếu không song song). Gọi giao điểm là \(I\).` },
        { x: r`\(I \in \Delta \subset (P)\) và \(I \in d\), nên \(I\) là điểm chung của \(d\) và \((P)\).` },
      ],
    },
  },
  '11-11': {
    'Song song và chéo nhau': {
      from: r`So sánh với hình học phẳng: trong không gian có hai đường không cắt nhau mà vẫn không song song.`,
      when: r`Xác định vị trí tương đối của hai đường thẳng trong không gian.`,
      steps: [
        { x: r`Hai đường thẳng cùng nằm trong một mặt phẳng: hoặc cắt nhau, hoặc song song, hoặc trùng nhau như hình phẳng.` },
        { x: r`Không cùng nằm trong mặt phẳng nào: chúng không thể có điểm chung, gọi là chéo nhau. Ví dụ một cạnh đáy và một cạnh bên không chung đỉnh của hình chóp.` },
        { x: r`Vì vậy "song song" phải đòi hai điều: đồng phẳng và không có điểm chung. Chỉ "không có điểm chung" thì có thể là chéo nhau.` },
      ],
    },
    'Định lí ba giao tuyến': { from: r`Mỗi cặp giao tuyến cùng nằm trong một mặt phẳng, và dùng tính chất thừa nhận về điểm chung.`, when: r`Chứng minh ba đường thẳng đồng quy, hoặc chứng minh song song khi đã có hai giao tuyến song song.` },
    'Hệ quả': {
      from: r`Định lí ba giao tuyến với hai giao tuyến đã biết là song song.`,
      when: r`Tìm giao tuyến của hai mặt phẳng lần lượt chứa hai đường thẳng song song: giao tuyến song song với chúng.`,
      steps: [
        { x: r`Ba mặt phẳng: \((P)\), \((Q)\) và \((R)\) là mặt phẳng chứa hai đường song song \(a, b\).` },
        { x: r`Ba giao tuyến là \(a = (P)\cap(R)\), \(b = (Q)\cap(R)\) và \(c = (P)\cap(Q)\).` },
        { x: r`Theo định lí ba giao tuyến, ba đường này đồng quy hoặc đôi một song song. Vì \(a \parallel b\) nên không đồng quy được.` },
        { x: r`Vậy \(c \parallel a\) và \(c \parallel b\) (hoặc trùng một trong hai).` },
      ],
    },
    'Bắc cầu': { from: r`Hệ quả của định lí ba giao tuyến áp cho hai mặt phẳng cùng chứa \(c\).`, when: r`Chứng minh hai đường thẳng song song nhờ đường thẳng thứ ba trung gian.` },
  },
  '11-12': {
    'Ba vị trí tương đối': {
      from: r`Đếm số điểm chung, kết hợp tính chất thừa nhận: hai điểm chung kéo theo cả đường thẳng nằm trong mặt phẳng.`,
      when: r`Xác định vị trí của đường thẳng so với mặt phẳng trước khi chứng minh song song hay tìm giao điểm.`,
      steps: [
        { x: r`Nếu đường thẳng \(d\) và mặt phẳng \((P)\) có từ hai điểm chung trở lên thì \(d \subset (P)\) (thừa nhận).` },
        { x: r`Nếu có đúng một điểm chung thì \(d\) cắt \((P)\).` },
        { x: r`Nếu không có điểm chung thì \(d \parallel (P)\). Ba trường hợp này loại trừ nhau và vét hết mọi khả năng.` },
      ],
    },
    'Điều kiện song song': { from: r`Mặt phẳng chứa \(d\) và \(a\) cắt \((P)\) theo đúng đường \(a\).`, when: r`Chứng minh đường thẳng song song với mặt phẳng: chỉ ra một đường trong mặt phẳng song song với nó.` },
    'Giao tuyến song song': {
      from: r`\(d\) không có điểm chung với \((P)\), nên không có điểm chung với mọi đường nằm trong \((P)\).`,
      when: r`Dựng giao tuyến khi biết một đường thẳng song song với mặt phẳng, dựng thiết diện song song.`,
      steps: [
        { x: r`Gọi \(\Delta = (Q)\cap(P)\). Khi đó \(\Delta \subset (P)\) và \(\Delta \subset (Q)\).` },
        { x: r`\(d \parallel (P)\) nên \(d\) không có điểm chung với \((P)\), do đó không có điểm chung với \(\Delta\).` },
        { x: r`\(d\) và \(\Delta\) cùng nằm trong \((Q)\), đồng phẳng mà không có điểm chung, nên \(\Delta \parallel d\).` },
      ],
    },
  },
  '11-13': {
    'Điều kiện song song': { from: r`Phản chứng: nếu \((P)\) cắt \((Q)\) thì giao tuyến song song với cả \(a\) và \(b\) (Bài 12), mà \(a, b\) cắt nhau.`, when: r`Chứng minh hai mặt phẳng song song: tìm hai đường cắt nhau trong mặt này cùng song song với mặt kia.` },
    'Hai giao tuyến song song': {
      from: r`Hai mặt phẳng song song không có điểm chung, cộng với việc hai giao tuyến đồng phẳng.`,
      when: r`Dựng thiết diện của hình lăng trụ, hình hộp; chứng minh hai đường thẳng song song.`,
      steps: [
        { x: r`Gọi \(a = (R)\cap(P)\), \(b = (R)\cap(Q)\). Hai đường đều nằm trong \((R)\), nên đồng phẳng.` },
        { x: r`\(a \subset (P)\), \(b \subset (Q)\), mà \((P)\) và \((Q)\) không có điểm chung, nên \(a\) và \(b\) không có điểm chung.` },
        { x: r`Hai đường đồng phẳng không có điểm chung thì song song: \(a \parallel b\).` },
      ],
    },
    'Định lí Thalès trong không gian': { from: r`Định lí Thalès trong mặt phẳng, áp hai lần nhờ một đường chéo phụ.`, when: r`Tính tỉ số đoạn thẳng khi có các mặt phẳng song song cắt hai cát tuyến.` },
  },
  '11-14': {
    'Phép chiếu song song': {
      from: r`Hình ảnh bóng nắng: tia sáng song song chiếu vật lên mặt đất.`,
      when: r`Vẽ hình không gian lên giấy, hiểu vì sao hình vẽ giữ song song mà không giữ góc vuông.`,
      steps: [
        { x: r`Cho mặt phẳng chiếu \((P)\) và phương chiếu \(l\) cắt \((P)\).` },
        { x: r`Với điểm \(M\), kẻ đường qua \(M\) song song với \(l\) (hoặc trùng \(l\)). Đường này cắt \((P)\) tại đúng một điểm \(M'\).` },
        { x: r`\(M'\) là hình chiếu của \(M\). Hình chiếu của một hình là tập các hình chiếu của mọi điểm của nó.` },
      ],
    },
    'Giữ thẳng hàng': {
      from: r`Các đường chiếu qua những điểm của một đường thẳng cùng nằm trong một mặt phẳng.`,
      when: r`Vẽ hình biểu diễn: đường thẳng vẽ thành đường thẳng, ba điểm thẳng hàng vẫn thẳng hàng.`,
      steps: [
        { x: r`Nếu \(d\) song song với \(l\), mọi điểm của \(d\) chiếu thành cùng một điểm. Bỏ qua trường hợp này.` },
        { x: r`Ngược lại, các đường qua các điểm của \(d\) và song song với \(l\) tạo thành một mặt phẳng \((Q)\) chứa \(d\).` },
        { x: r`\((Q)\cap(P)\) là một đường thẳng \(d'\), chứa mọi hình chiếu của các điểm thuộc \(d\). Vậy \(A', B', C'\) thẳng hàng.` },
      ],
    },
    'Giữ tỉ số trên một đường': {
      from: r`Định lí Thalès trong mặt phẳng \((Q)\) chứa \(d\) và hình chiếu \(d'\).`,
      when: r`Vẽ trung điểm, trọng tâm, điểm chia đoạn theo tỉ số trên hình biểu diễn.`,
      steps: [
        { x: r`\(A, B, C\) trên \(d\) chiếu thành \(A', B', C'\) trên \(d'\), cả hai đường nằm trong mặt phẳng \((Q)\).` },
        { x: r`Ba đường chiếu \(AA', BB', CC'\) song song (cùng song song với \(l\)).` },
        { x: r`Theo Thalès phẳng, ba đường song song chắn trên hai đường \(d\), \(d'\) các đoạn tỉ lệ: \(\frac{A'B'}{B'C'} = \frac{AB}{BC}\).` },
        { x: r`Hệ quả: trung điểm chiếu thành trung điểm, hình bình hành chiếu thành hình bình hành.` },
      ],
    },
    'Không giữ độ dài, góc': {
      from: r`Phép chiếu nén hình theo phương \(l\): đoạn thẳng nghiêng so với mặt chiếu bị co lại hoặc giãn ra.`,
      when: r`Hiểu vì sao trên hình vẽ hình chóp, góc vuông có thể trông như góc nhọn và cạnh bằng nhau trông dài ngắn khác nhau.`,
      steps: [
        { x: r`Lấy hình vuông \(ABCD\) và mặt chiếu nằm nghiêng so với nó.` },
        { x: r`Phép chiếu giữ song song và trung điểm, nên ảnh là một hình bình hành.` },
        { x: r`Đổi mặt chiếu hay phương chiếu, ảnh có thể là hình bình hành bất kì: cạnh không còn bằng nhau, góc không còn vuông.` },
        { x: r`Vậy trên hình biểu diễn, không được đo độ dài hay góc để kết luận; chỉ tin quan hệ song song và tỉ số trên cùng một đường.` },
      ],
    },
  },
  '11-15': {
    'Giới hạn 0': {
      from: r`Ý "càng ngày càng gần 0" được nói chính xác bằng sai số \(\varepsilon\) tùy chọn.`,
      when: r`Định nghĩa gốc cho mọi giới hạn dãy số; \(\lim u_n = a\) nghĩa là \(\lim(u_n - a) = 0\).`,
      steps: [
        { x: r`Cho trước một sai số \(\varepsilon > 0\), nhỏ bao nhiêu cũng được.` },
        { x: r`Dãy có giới hạn 0 nếu kể từ một số hạng nào đó trở đi, mọi số hạng đều có \(|u_n| < \varepsilon\).` },
        { x: r`Ví dụ \(u_n = \frac1n\): muốn \(\frac1n < 0{,}001\) chỉ cần \(n > 1000\). Chọn \(\varepsilon\) nhỏ hơn thì phải đi xa hơn, nhưng luôn tìm được.` },
      ],
    },
    'Hai giới hạn cơ bản': { from: r`Định nghĩa giới hạn 0: chỉ ra được \(n\) đủ lớn để số hạng nhỏ hơn \(\varepsilon\).`, when: r`Gốc để tính các giới hạn phân thức theo \(n\) và tổng cấp số nhân lùi vô hạn.` },
    'Phép toán giới hạn': { from: r`Bất đẳng thức tam giác \(|x + y| \le |x| + |y|\) cho sai số của tổng.`, when: r`Tính giới hạn của tổng, hiệu, tích, thương khi đã biết giới hạn từng dãy.` },
    'Cấp số nhân lùi vô hạn': { from: r`Công thức tổng \(n\) số hạng đầu của cấp số nhân (Bài 7) và \(q^n \to 0\).`, when: r`Tính tổng vô hạn, đổi số thập phân vô hạn tuần hoàn ra phân số, tổng quãng đường quả bóng nảy mãi.` },
    'Phân thức theo n': {
      from: r`Hai giới hạn cơ bản \(\frac{c}{n^k} \to 0\) và phép toán giới hạn của thương.`,
      when: r`Tính giới hạn của phân thức, căn thức theo \(n\).`,
      steps: [
        { t: r`\frac{2n^2 + 1}{3n^2 - n} = \frac{2 + \frac{1}{n^2}}{3 - \frac1n}`, x: r`Chia cả tử và mẫu cho \(n^2\), lũy thừa cao nhất ở mẫu.` },
        { x: r`\(\frac{1}{n^2} \to 0\) và \(\frac1n \to 0\), nên tử \(\to 2\), mẫu \(\to 3 \ne 0\).` },
        { x: r`Theo phép toán giới hạn của thương, giới hạn bằng \(\frac23\). Quy tắc chung: bậc tử bằng bậc mẫu thì giới hạn là tỉ số hai hệ số cao nhất.` },
      ],
    },
  },
  '11-16': {
    'Giới hạn tại một điểm': {
      from: r`Dùng giới hạn dãy số: cho \(x\) đến gần \(x_0\) theo mọi dãy \(x_n \to x_0\), \(x_n \ne x_0\).`,
      when: r`Tính giới hạn hàm số, định nghĩa đạo hàm và tính liên tục.`,
      steps: [
        { x: r`Xét mọi dãy \(x_n\) trong tập xác định, \(x_n \ne x_0\), có \(x_n \to x_0\).` },
        { x: r`Nếu với mọi dãy như vậy, dãy giá trị \(f(x_n)\) đều dần tới cùng một số \(L\), ta nói \(\lim_{x \to x_0} f(x) = L\).` },
        { x: r`Điều kiện \(x_n \ne x_0\) cho thấy giá trị \(f(x_0)\) không tham gia: \(f\) có thể không xác định tại \(x_0\) mà vẫn có giới hạn.` },
      ],
    },
    'Phép toán và thay trực tiếp': { from: r`Phép toán giới hạn dãy số (Bài 15) áp cho các dãy \(x_n \to x_0\).`, when: r`Tính giới hạn đa thức, phân thức khi mẫu khác 0 tại \(x_0\): chỉ cần thay số.` },
    'Giới hạn một bên': {
      from: r`Tách các dãy \(x_n \to x_0\) thành dãy đi từ bên trái và dãy đi từ bên phải.`,
      when: r`Hàm cho bởi nhiều công thức, hàm có trị tuyệt đối hay căn, và xét liên tục tại điểm nối.`,
      steps: [
        { x: r`\(\lim_{x \to x_0^-}\) chỉ xét các \(x < x_0\); \(\lim_{x \to x_0^+}\) chỉ xét các \(x > x_0\).` },
        { x: r`Nếu có giới hạn hai phía bằng \(L\) thì mọi dãy, dù từ trái hay phải, cho \(f(x_n) \to L\), nên hai giới hạn một bên đều bằng \(L\).` },
        { x: r`Ngược lại, nếu hai giới hạn một bên cùng bằng \(L\): một dãy bất kì tiến tới \(x_0\) có các số hạng ở bên trái và bên phải, phần nào cũng cho giá trị tiến tới \(L\), nên cả dãy giá trị tiến tới \(L\).` },
        { x: r`Hai giới hạn một bên khác nhau thì không có giới hạn, ví dụ \(\frac{|x|}{x}\) tại 0 cho \(-1\) và \(1\).` },
      ],
    },
    'Dạng 0/0': {
      from: r`Giới hạn tại \(x_0\) không dùng giá trị tại \(x_0\), nên được rút gọn nhân tử bằng 0 tại đó.`,
      when: r`Thay trực tiếp ra \(\frac00\): phân tích nhân tử, nhân liên hợp với căn thức.`,
      steps: [
        { x: r`Thay \(x = x_0\) được \(\frac00\): tử và mẫu đều có nghiệm \(x_0\), nên đều chia hết cho \(x - x_0\).` },
        { t: r`\frac{(x - x_0)A(x)}{(x - x_0)B(x)} = \frac{A(x)}{B(x)}`, x: r`Rút gọn được vì khi tính giới hạn, \(x \ne x_0\) nên \(x - x_0 \ne 0\).` },
        { x: r`Thay trực tiếp vào \(\frac{A(x)}{B(x)}\) nếu \(B(x_0) \ne 0\). Ví dụ \(\lim_{x \to 2}\frac{x^2 - 4}{x - 2} = \lim_{x \to 2}(x + 2) = 4\).` },
      ],
    },
  },
  '11-17': {
    'Liên tục tại một điểm': {
      from: r`Ý "đồ thị liền nét, không bị đứt" được viết bằng giới hạn.`,
      when: r`Xét tính liên tục, tìm tham số để hàm liên tục, và trước khi dùng định lí giá trị trung gian.`,
      steps: [
        { x: r`Điều 1: \(f(x_0)\) xác định. Thiếu điều này, đồ thị có một lỗ thủng tại \(x_0\).` },
        { x: r`Điều 2: có \(\lim_{x \to x_0} f(x)\). Thiếu điều này, đồ thị nhảy bậc hoặc dao động tại \(x_0\).` },
        { x: r`Điều 3: giới hạn bằng \(f(x_0)\). Thiếu điều này, đồ thị có một điểm bị lệch ra khỏi đường.` },
        { x: r`Đủ cả ba điều thì \(f\) liên tục tại \(x_0\).` },
      ],
    },
    'Hàm sơ cấp liên tục': {
      from: r`Quy tắc thay trực tiếp của Bài 16 chính là "giới hạn bằng giá trị".`,
      when: r`Kết luận nhanh tính liên tục trên từng khoảng của tập xác định.`,
      steps: [
        { x: r`Với đa thức \(P\), Bài 16 cho \(\lim_{x \to x_0} P(x) = P(x_0)\) tại mọi \(x_0\): đúng định nghĩa liên tục.` },
        { x: r`Với phân thức \(\frac PQ\), tại \(x_0\) có \(Q(x_0) \ne 0\), giới hạn của thương bằng thương các giới hạn, nên cũng liên tục.` },
        { x: r`Các hàm \(\sin x\), \(\cos x\), \(\sqrt x\) liên tục trên tập xác định (thừa nhận trong chương trình). Tổng, tích, thương, hợp của hàm liên tục là liên tục.` },
      ],
    },
    'Tính chất giá trị trung gian': {
      from: r`Hình ảnh đồ thị liền nét đi từ dưới trục hoành lên trên trục hoành.`,
      when: r`Chứng minh phương trình có nghiệm trong một khoảng, đếm số nghiệm, tìm nghiệm gần đúng bằng chia đôi.`,
      steps: [
        { x: r`\(f\) liên tục trên đoạn \([a;\,b]\) và \(f(a)\), \(f(b)\) trái dấu.` },
        { x: r`Đồ thị đi liền nét từ điểm \((a;\,f(a))\) ở một phía trục hoành tới \((b;\,f(b))\) ở phía kia, nên phải cắt trục hoành tại một điểm \(c \in (a;\,b)\).` },
        { x: r`Phải kiểm tra \(f\) liên tục trên cả đoạn. Ví dụ \(\frac1x\) trên \([-1;\,1]\) có hai đầu trái dấu nhưng không có nghiệm, vì gián đoạn tại 0.` },
      ],
    },
    'Tìm tham số': {
      from: r`Định nghĩa liên tục tại điểm nối, qua giới hạn một bên (Bài 16).`,
      when: r`Hàm cho bởi nhiều công thức có tham số: tìm tham số để hàm liên tục tại điểm nối hay trên \(\mathbb R\).`,
      steps: [
        { x: r`Trên từng khúc, hàm là đa thức hay phân thức nên đã liên tục. Chỉ còn phải xét tại điểm nối \(x_0\).` },
        { x: r`Tính giới hạn bên trái bằng công thức của khúc trái, giới hạn bên phải bằng công thức của khúc phải, và \(f(x_0)\).` },
        { x: r`Cho ba số bằng nhau, giải phương trình theo tham số.` },
      ],
    },
  },
  '11-18': {
    'Mũ 0 và mũ âm': { from: r`Giữ quy tắc \(a^m\cdot a^n = a^{m+n}\) đúng cho cả số mũ 0 và số mũ âm.`, when: r`Tính và rút gọn biểu thức lũy thừa với số mũ nguyên.` },
    'Mũ hữu tỉ': { from: r`Giữ quy tắc \((a^\alpha)^\beta = a^{\alpha\beta}\) đúng cho số mũ là phân số.`, when: r`Đổi căn thức sang lũy thừa để rút gọn, so sánh, tính đạo hàm.` },
    'Mũ thực': {
      from: r`Số vô tỉ là giới hạn của dãy số hữu tỉ, và lũy thừa hữu tỉ đã được định nghĩa.`,
      when: r`Định nghĩa hàm số mũ \(y = a^x\) trên cả \(\mathbb R\), như \(2^{\sqrt2}\), \(e^x\).`,
      steps: [
        { x: r`Số vô tỉ \(\alpha\), ví dụ \(\sqrt2\), là giới hạn của một dãy số hữu tỉ \(r_n\): \(1;\ 1{,}4;\ 1{,}41;\ 1{,}414;\ \dots\)` },
        { x: r`Với mỗi \(r_n\) hữu tỉ, \(a^{r_n}\) đã có nghĩa (căn thức).` },
        { x: r`Dãy \(a^{r_n}\) có giới hạn, và giới hạn không phụ thuộc dãy \(r_n\) đã chọn (thừa nhận). Ta định nghĩa \(a^\alpha = \lim a^{r_n}\).` },
        { x: r`Các quy tắc của lũy thừa hữu tỉ vẫn đúng sau khi lấy giới hạn, nên dùng được cho mọi số mũ thực.` },
      ],
    },
    'So sánh lũy thừa': { from: r`Với \(a > 1\): \(a^t > 1\) khi \(t > 0\), nên \(a^\alpha = a^\beta\cdot a^{\alpha - \beta} > a^\beta\) khi \(\alpha > \beta\).`, when: r`So sánh hai lũy thừa cùng cơ số, giải bất phương trình mũ.` },
  },
  '11-19': {
    'Định nghĩa': {
      from: r`Câu hỏi ngược của lũy thừa: biết cơ số và kết quả, tìm số mũ.`,
      when: r`Giải phương trình mũ, đo độ lớn theo thang lôgarit như độ pH, độ to âm thanh, độ lớn động đất.`,
      steps: [
        { x: r`Lũy thừa hỏi: \(a\) mũ \(\alpha\) bằng bao nhiêu? Lôgarit hỏi ngược lại: \(a\) mũ bao nhiêu thì bằng \(b\)?` },
        { x: r`Với \(a > 0\), \(a \ne 1\), hàm \(a^x\) đơn điệu và nhận mọi giá trị dương, nên mỗi \(b > 0\) ứng với đúng một số mũ \(\alpha\). Gọi số đó là \(\log_a b\).` },
        { x: r`Cần \(b > 0\) vì \(a^\alpha\) luôn dương; cần \(a \ne 1\) vì \(1^\alpha = 1\) với mọi \(\alpha\), không xác định được số mũ.` },
        { x: r`Hai đẳng thức hay dùng: \(a^{\log_a b} = b\) và \(\log_a a^\alpha = \alpha\).` },
      ],
    },
    'Lôgarit của tích': { from: r`Quy tắc nhân hai lũy thừa cùng cơ số: \(a^x\cdot a^y = a^{x+y}\).`, when: r`Tách lôgarit của tích thành tổng, rút gọn biểu thức, giải phương trình lôgarit.` },
    'Lôgarit của lũy thừa': {
      from: r`Quy tắc lũy thừa của lũy thừa: \((a^x)^\alpha = a^{\alpha x}\).`,
      when: r`Đưa số mũ ra ngoài lôgarit, tính lôgarit của căn, giải phương trình có ẩn ở số mũ.`,
      steps: [
        { x: r`Đặt \(x = \log_a b\), tức \(b = a^x\).` },
        { t: r`b^\alpha = (a^x)^\alpha = a^{\alpha x}`, x: r`Lũy thừa của lũy thừa thì nhân số mũ.` },
        { x: r`Theo định nghĩa lôgarit, \(\log_a b^\alpha = \alpha x = \alpha\log_a b\). Đặc biệt \(\log_a\sqrt[n]{b} = \frac1n\log_a b\).` },
      ],
    },
    'Đổi cơ số': { from: r`Lấy lôgarit cơ số \(c\) hai vế của \(a^x = b\), rồi dùng lôgarit của lũy thừa.`, when: r`Tính lôgarit bằng máy tính (đổi về \(\ln\) hay \(\log\)), so sánh và rút gọn lôgarit khác cơ số.` },
  },
  '11-20': {
    'Hàm số mũ': {
      from: r`Lũy thừa với số mũ thực (Bài 18), giữ cơ số cố định và cho số mũ thay đổi.`,
      when: r`Mô hình tăng trưởng, phân rã theo tỉ lệ cố định; vẽ đồ thị, so sánh giá trị.`,
      steps: [
        { x: r`Với \(a > 0\), \(a \ne 1\), \(a^x\) có nghĩa với mọi \(x\) thực, nên tập xác định là \(\mathbb R\).` },
        { x: r`\(a^x > 0\) với mọi \(x\), và \(a^0 = 1\): đồ thị nằm trên trục hoành, đi qua \((0;\,1)\).` },
        { x: r`Đồng biến khi \(a > 1\), nghịch biến khi \(0 < a < 1\): đó chính là tính chất so sánh lũy thừa ở Bài 18.` },
        { x: r`Hàm nhận mọi giá trị dương, nên tập giá trị là \((0;\,+\infty)\).` },
      ],
    },
    'Hàm số lôgarit': { from: r`Hàm ngược của \(y = a^x\): đổi vai trò của \(x\) và \(y\) nhờ định nghĩa lôgarit.`, when: r`Mô hình các đại lượng tăng chậm dần; vẽ đồ thị, tìm tập xác định của biểu thức có lôgarit.` },
    'Hai đồ thị đối xứng': {
      from: r`\(y = \log_a x \Leftrightarrow x = a^y\): hai hàm đổi chỗ \(x\) và \(y\) cho nhau.`,
      when: r`Vẽ đồ thị lôgarit từ đồ thị hàm mũ, so sánh tính chất của hai hàm.`,
      steps: [
        { x: r`\((p;\,q)\) thuộc đồ thị \(y = a^x\) khi \(q = a^p\).` },
        { x: r`Theo định nghĩa lôgarit, \(q = a^p \Leftrightarrow p = \log_a q\), tức điểm \((q;\,p)\) thuộc đồ thị \(y = \log_a x\).` },
        { x: r`Hai điểm \((p;\,q)\) và \((q;\,p)\) đối xứng nhau qua đường \(y = x\): trung điểm \(\left(\frac{p+q}{2};\,\frac{p+q}{2}\right)\) nằm trên đường đó, và đoạn nối chúng vuông góc với đường đó.` },
        { x: r`Mỗi điểm của đồ thị này có điểm đối xứng thuộc đồ thị kia, nên hai đồ thị đối xứng qua \(y = x\).` },
      ],
    },
  },
  '11-21': {
    'Phương trình mũ cơ bản': {
      from: r`Định nghĩa lôgarit: \(\log_a b\) là số mũ duy nhất để \(a\) lũy thừa lên bằng \(b\).`,
      when: r`Giải phương trình \(a^x = b\), và mọi phương trình mũ sau khi đưa về dạng này.`,
      steps: [
        { x: r`Nếu \(b \le 0\): \(a^x > 0\) với mọi \(x\), nên phương trình vô nghiệm.` },
        { x: r`Nếu \(b > 0\): hàm \(a^x\) đơn điệu và nhận mọi giá trị dương, nên có đúng một \(x\) để \(a^x = b\).` },
        { x: r`Số \(x\) đó chính là \(\log_a b\) theo định nghĩa. Ví dụ \(2^x = 5 \Leftrightarrow x = \log_2 5 \approx 2{,}32\).` },
      ],
    },
    'Cùng cơ số': {
      from: r`Hàm số mũ đơn điệu (Bài 20): mỗi giá trị đạt được tại đúng một số mũ.`,
      when: r`Giải phương trình mũ đưa được hai vế về cùng cơ số, như \(4^x = 8^{x-1}\).`,
      steps: [
        { x: r`Hàm \(t \mapsto a^t\) với \(a > 0\), \(a \ne 1\) đồng biến hoặc nghịch biến trên \(\mathbb R\).` },
        { x: r`Hàm đơn điệu thì hai giá trị bằng nhau chỉ khi hai biến bằng nhau: \(a^u = a^v \Leftrightarrow u = v\).` },
        { x: r`Áp cho \(u = f(x)\), \(v = g(x)\): \(a^{f(x)} = a^{g(x)} \Leftrightarrow f(x) = g(x)\). Ví dụ \(4^x = 8^{x-1} \Leftrightarrow 2^{2x} = 2^{3x - 3} \Leftrightarrow x = 3\).` },
      ],
    },
    'Phương trình lôgarit': {
      from: r`Hàm lôgarit đơn điệu, nhưng chỉ xác định khi biểu thức bên trong dương.`,
      when: r`Giải phương trình lôgarit; luôn đặt điều kiện trước hoặc thử lại nghiệm sau.`,
      steps: [
        { x: r`\(\log_a f(x)\) và \(\log_a g(x)\) chỉ có nghĩa khi \(f(x) > 0\), \(g(x) > 0\).` },
        { x: r`Hàm \(\log_a\) đơn điệu nên trên miền đó, \(\log_a f = \log_a g \Leftrightarrow f = g\).` },
        { x: r`Khi đã có \(f = g\), chỉ cần một trong hai dương. Vậy \(\log_a f = \log_a g \Leftrightarrow f = g > 0\). Bỏ điều kiện dương dễ nhận nghiệm ngoại lai.` },
      ],
    },
    'Bất phương trình': {
      from: r`Hàm đồng biến giữ thứ tự, hàm nghịch biến đảo thứ tự.`,
      when: r`Giải bất phương trình mũ và lôgarit, ví dụ thời gian để số tiền vượt một mức.`,
      steps: [
        { x: r`Với \(a > 1\), \(t \mapsto a^t\) đồng biến: số mũ lớn hơn cho giá trị lớn hơn, nên \(a^f > a^g \Leftrightarrow f > g\).` },
        { x: r`Với \(0 < a < 1\), hàm nghịch biến: \(a^f > a^g \Leftrightarrow f < g\), phải đổi chiều.` },
        { x: r`Lôgarit làm giống hệt, thêm điều kiện các biểu thức dưới lôgarit dương. Chỉ cần nhìn cơ số so với 1 để biết có đổi chiều không.` },
      ],
    },
  },
  '11-22': {
    'Góc giữa hai đường thẳng': { from: r`Góc giữa hai đường thẳng cắt nhau trong mặt phẳng, cộng phép dời song song.`, when: r`Tính góc giữa hai đường chéo nhau trong hình chóp, hình lăng trụ.` },
    'Dời song song': {
      from: r`Định nghĩa góc giữa hai đường thẳng: thay mỗi đường bằng đường song song với nó.`,
      when: r`Chứng minh hai đường vuông góc nhờ một đường thứ ba song song.`,
      steps: [
        { x: r`Góc giữa \(a\) và \(c\) được tính bằng góc giữa \(a\) và một đường bất kì song song với \(c\).` },
        { x: r`\(b \parallel c\) nên có thể chọn chính \(b\): \((a, c) = (a, b)\).` },
        { x: r`\(a \perp b\) nên \((a, b) = 90^\circ\), suy ra \((a, c) = 90^\circ\), tức \(a \perp c\).` },
      ],
    },
    'Tính bằng định lí côsin': {
      from: r`Định lí côsin (lớp 10) trong tam giác tạo ra sau khi dời hai đường về chung một điểm.`,
      when: r`Tính số đo góc giữa hai đường chéo nhau khi biết độ dài các cạnh.`,
      steps: [
        { x: r`Dời song song hai đường về cùng đi qua một điểm \(A\), tạo thành tam giác \(ABC\) có các cạnh tính được.` },
        { t: r`\cos\widehat{BAC} = \frac{AB^2 + AC^2 - BC^2}{2\,AB\cdot AC}`, x: r`Định lí côsin.` },
        { x: r`Góc trong tam giác có thể tù, nhưng góc giữa hai đường thẳng không quá \(90^\circ\) và bằng góc đó hoặc góc bù của nó. Lấy trị tuyệt đối của côsin.` },
      ],
    },
  },
  '11-23': {
    'Định nghĩa': {
      from: r`Hình ảnh cột cờ đứng thẳng trên sân: vuông góc với mọi đường kẻ trên sân.`,
      when: r`Hiểu ý nghĩa đường cao hình chóp; suy ra đường thẳng vuông góc với một đường nằm trong mặt phẳng.`,
      steps: [
        { x: r`\(d \perp (P)\) khi \(d\) vuông góc với mọi đường thẳng nằm trong \((P)\).` },
        { x: r`Định nghĩa dùng chữ "mọi", nên không thể kiểm tra từng đường. Cần một dấu hiệu dễ dùng hơn: điều kiện vuông góc ở thẻ sau.` },
        { x: r`Chiều ngược lại dùng rất nhiều: đã biết \(d \perp (P)\) thì \(d\) vuông góc với bất kì đường nào trong \((P)\).` },
      ],
    },
    'Điều kiện vuông góc': { from: r`Mọi vectơ trong mặt phẳng phân tích được theo hai vectơ chỉ phương của hai đường cắt nhau, rồi dùng tích vô hướng.`, when: r`Chứng minh đường thẳng vuông góc với mặt phẳng: chỉ cần vuông góc với hai đường cắt nhau trong mặt phẳng.` },
    'Định lí ba đường vuông góc': { from: r`Điều kiện vuông góc áp cho mặt phẳng \((SHM)\) chứa \(SH\) và \(SM\).`, when: r`Chứng minh vuông góc, dựng khoảng cách và góc giữa hai mặt phẳng trong hình chóp.` },
    'Hai đường cùng vuông góc một mặt': {
      from: r`Tính duy nhất: qua một điểm có đúng một đường thẳng vuông góc với một mặt phẳng.`,
      when: r`Chứng minh hai đường song song; nhận ra các cạnh bên của lăng trụ đứng song song.`,
      steps: [
        { x: r`Gọi \(A\) là một điểm trên \(a\). Qua \(A\) kẻ đường \(b'\) song song với \(b\).` },
        { x: r`\(b \perp (P)\) nên \(b'\) cũng vuông góc với \((P)\): góc với mọi đường trong \((P)\) không đổi khi dời song song (Bài 22).` },
        { x: r`Qua \(A\) chỉ có một đường vuông góc với \((P)\), nên \(b'\) trùng \(a\).` },
        { x: r`Vậy \(a \parallel b\) (hoặc trùng nhau).` },
      ],
    },
  },
  '11-24': {
    'Phép chiếu vuông góc': {
      from: r`Phép chiếu song song (Bài 14) với phương chiếu vuông góc với mặt phẳng chiếu.`,
      when: r`Tìm hình chiếu để tính góc giữa đường và mặt, khoảng cách, diện tích hình chiếu.`,
      steps: [
        { x: r`Chọn phương chiếu \(l \perp (P)\). Mỗi điểm \(M\) chiếu thành chân \(H\) của đường vuông góc hạ từ \(M\) xuống \((P)\).` },
        { x: r`Vì là một phép chiếu song song, nó vẫn giữ thẳng hàng, giữ song song và giữ tỉ số trên một đường.` },
        { x: r`Hình chiếu của đường thẳng không vuông góc với \((P)\) là một đường thẳng; của đường vuông góc với \((P)\) là một điểm.` },
      ],
    },
    'Góc giữa đường và mặt': { from: r`Góc giữa hai đường thẳng (Bài 22) giữa \(d\) và hình chiếu của nó.`, when: r`Tính góc giữa cạnh bên và mặt đáy của hình chóp, độ dốc của một con dốc.` },
    'Độ dài hình chiếu': {
      from: r`Tỉ số lượng giác trong tam giác vuông tạo bởi đoạn thẳng, hình chiếu và đoạn vuông góc.`,
      when: r`Tính độ dài bóng của một đoạn, chiều dài thật của dốc khi biết chiều dài trên bản đồ.`,
      steps: [
        { x: r`Đoạn \(AB\) dài \(L\), có hình chiếu \(A'B'\) dài \(L'\) trên \((P)\), tạo với \((P)\) góc \(\varphi\).` },
        { x: r`Dời \(A'B'\) song song lên tới \(A\): được đoạn \(AC\), với \(AC = L'\), \(AC \parallel (P)\) và \(BC \perp (P)\).` },
        { x: r`Tam giác \(ABC\) vuông tại \(C\), góc tại \(A\) bằng \(\varphi\), nên \(AC = AB\cos\varphi\), tức \(L' = L\cos\varphi\).` },
      ],
    },
  },
  '11-25': {
    'Góc giữa hai mặt phẳng': {
      from: r`Hình ảnh cuốn sách mở: độ mở được đo bằng góc giữa hai đường vuông góc với gáy sách.`,
      when: r`Tính góc giữa mặt bên và mặt đáy của hình chóp, độ nghiêng của mái nhà.`,
      steps: [
        { x: r`Hai mặt phẳng \((P)\), \((Q)\) cắt nhau theo giao tuyến \(c\).` },
        { x: r`Tại một điểm \(O\) trên \(c\), kẻ \(a \subset (P)\) và \(b \subset (Q)\) cùng vuông góc với \(c\). Góc giữa \(a\) và \(b\) là góc giữa hai mặt phẳng.` },
        { x: r`Lấy điểm \(O'\) khác trên \(c\), hai đường mới song song với \(a\), \(b\) (cùng vuông góc với \(c\) trong mỗi mặt), nên góc không đổi. Định nghĩa không phụ thuộc cách chọn \(O\).` },
      ],
    },
    'Điều kiện vuông góc': {
      from: r`Định nghĩa góc giữa hai mặt phẳng, với \(a\) đóng vai đường vuông góc với giao tuyến trong \((P)\).`,
      when: r`Chứng minh hai mặt phẳng vuông góc: tìm trong mặt này một đường vuông góc với mặt kia.`,
      steps: [
        { x: r`Gọi \(c = (P)\cap(Q)\) và \(O\) là giao điểm của \(a\) với \((Q)\); \(O\) nằm trên \(c\).` },
        { x: r`\(a \perp (Q)\) nên \(a \perp c\) (vì \(c \subset (Q)\)). Vậy \(a\) là đường trong \((P)\) vuông góc với giao tuyến tại \(O\).` },
        { x: r`Trong \((Q)\) kẻ \(b \perp c\) tại \(O\). Vì \(a \perp (Q)\) nên \(a \perp b\).` },
        { x: r`Góc giữa hai mặt là góc giữa \(a\) và \(b\), bằng \(90^\circ\). Vậy \((P) \perp (Q)\).` },
      ],
    },
    'Tính góc nhờ hình chiếu': {
      from: r`Định lí ba đường vuông góc (Bài 23): \(SM \perp c \Leftrightarrow HM \perp c\) khi \(SH \perp (Q)\).`,
      when: r`Tính góc giữa mặt bên \((SBC)\) và mặt đáy của hình chóp có chân đường cao \(H\).`,
      steps: [
        { x: r`Hạ \(SH \perp (Q)\). Trong \((P)\), kẻ \(SM \perp c\) với \(M\) trên giao tuyến \(c\).` },
        { x: r`Theo định lí ba đường vuông góc, \(SM \perp c\) kéo theo \(HM \perp c\).` },
        { x: r`\(SM\) và \(HM\) là hai đường lần lượt nằm trong hai mặt, cùng vuông góc với giao tuyến tại \(M\), nên góc giữa hai mặt là \(\widehat{SMH}\).` },
        { x: r`Tam giác \(SHM\) vuông tại \(H\): \(\tan\widehat{SMH} = \frac{SH}{HM}\).` },
      ],
    },
    'Giao tuyến vuông góc': {
      from: r`Điều kiện vuông góc của hai mặt phẳng và tính duy nhất của đường vuông góc qua một điểm.`,
      when: r`Chứng minh cạnh bên của hình chóp vuông góc với đáy khi hai mặt bên cùng vuông góc với đáy.`,
      steps: [
        { x: r`Gọi \(d = (P)\cap(Q)\) và \(A\) là một điểm trên \(d\). Qua \(A\) kẻ đường \(\Delta \perp (R)\).` },
        { x: r`\((P) \perp (R)\) và \((P)\) chứa \(A\), nên đường qua \(A\) vuông góc với \((R)\) nằm trong \((P)\). Tương tự, \(\Delta\) nằm trong \((Q)\).` },
        { x: r`\(\Delta\) nằm trong cả \((P)\) lẫn \((Q)\) nên trùng với giao tuyến \(d\). Vậy \(d \perp (R)\).` },
      ],
    },
  },
  '11-26': {
    'Từ điểm tới mặt phẳng': {
      from: r`Đoạn vuông góc là đoạn ngắn nhất từ một điểm tới một mặt phẳng.`,
      when: r`Tính chiều cao hình chóp, khoảng cách từ điểm tới mặt phẳng trong hình không gian.`,
      steps: [
        { x: r`Hạ \(MH \perp (P)\), \(H \in (P)\).` },
        { x: r`Với điểm \(N\) bất kì khác \(H\) trong \((P)\): \(MH \perp HN\), nên tam giác \(MHN\) vuông tại \(H\).` },
        { x: r`Cạnh huyền \(MN\) lớn hơn cạnh góc vuông \(MH\). Vậy \(MH\) là khoảng cách ngắn nhất, ta gọi đó là khoảng cách từ \(M\) tới \((P)\).` },
      ],
    },
    'Đối tượng song song': {
      from: r`Hai đoạn vuông góc hạ từ hai điểm của \(a\) xuống \((P)\) song song và cùng với \(a\) tạo thành hình chữ nhật.`,
      when: r`Đổi khoảng cách từ đường thẳng hoặc mặt phẳng song song về khoảng cách từ một điểm dễ tính hơn.`,
      steps: [
        { x: r`Lấy hai điểm \(A, B\) trên \(a\), hạ \(AH\), \(BK\) vuông góc với \((P)\).` },
        { x: r`\(AH \parallel BK\) (cùng vuông góc với \((P)\)), và \(HK\) là hình chiếu của \(AB\), song song với \(a\) vì \(a \parallel (P)\).` },
        { x: r`Tứ giác \(ABKH\) có hai cặp cạnh đối song song và góc tại \(H\) vuông, nên là hình chữ nhật: \(AH = BK\).` },
        { x: r`Mọi điểm của \(a\) cách \((P)\) bằng nhau, nên khoảng cách từ \(a\) tới \((P)\) bằng khoảng cách từ một điểm bất kì của \(a\).` },
      ],
    },
    'Hai đường chéo nhau': {
      from: r`Mặt phẳng \((Q)\) chứa \(b\) và song song với \(a\), cộng với thẻ "Đối tượng song song".`,
      when: r`Tính khoảng cách giữa hai cạnh chéo nhau của hình chóp, hình lăng trụ.`,
      steps: [
        { x: r`Qua một điểm của \(b\) kẻ \(a' \parallel a\). Mặt phẳng \((Q)\) chứa \(b\) và \(a'\) thì song song với \(a\).` },
        { x: r`Mọi điểm của \(a\) cách \((Q)\) cùng một khoảng \(h\). Mọi điểm của \(b\) nằm trong \((Q)\).` },
        { x: r`Đoạn nối một điểm của \(a\) với một điểm của \(b\) không ngắn hơn \(h\), và có một đoạn đúng bằng \(h\): đoạn vuông góc chung.` },
        { x: r`Vậy \(d(a, b) = d(a, (Q)) = d(A, (Q))\) với \(A\) bất kì trên \(a\).` },
      ],
    },
    'Đổi điểm': {
      from: r`Định lí Thalès cho hai đoạn vuông góc song song cùng xuất phát từ đường thẳng \(AB\) cắt \((P)\) tại \(I\).`,
      when: r`Khoảng cách từ \(A\) khó tính trực tiếp: đổi sang điểm \(B\) dễ hơn, như chân đường cao.`,
      steps: [
        { x: r`Đường thẳng \(AB\) cắt \((P)\) tại \(I\). Hạ \(AH\), \(BK\) vuông góc với \((P)\).` },
        { x: r`\(AH \parallel BK\), và \(H, K, I\) cùng nằm trên hình chiếu của đường \(AB\).` },
        { x: r`Trong mặt phẳng chứa \(AB\) và \(AH\), định lí Thalès cho \(\frac{AH}{BK} = \frac{IA}{IB}\).` },
        { x: r`Vậy \(d(A, (P)) = \frac{IA}{IB}\,d(B, (P))\). Khi \(I\) là trung điểm \(AB\) thì hai khoảng cách bằng nhau.` },
      ],
    },
    'Đường cao tam giác vuông': {
      from: r`Tính diện tích tam giác vuông theo hai cách, cộng định lí Pythagore.`,
      when: r`Tính khoảng cách từ chân đường cao tới mặt bên của hình chóp: gặp tam giác vuông có đường cao.`,
      steps: [
        { x: r`Tam giác vuông có hai cạnh góc vuông \(b, c\), cạnh huyền \(a\), đường cao ứng với cạnh huyền \(h\).` },
        { t: r`2S = bc = ah \Rightarrow h = \frac{bc}{a}`, x: r`Diện tích tính theo hai cạnh góc vuông, hoặc theo cạnh huyền và đường cao.` },
        { t: r`\frac{1}{h^2} = \frac{a^2}{b^2c^2} = \frac{b^2 + c^2}{b^2c^2} = \frac{1}{b^2} + \frac{1}{c^2}`, x: r`Dùng \(a^2 = b^2 + c^2\).` },
      ],
    },
  },
  '11-27': {
    'Khối lăng trụ': {
      from: r`Với hình hộp chữ nhật, thể tích là số khối lập phương đơn vị xếp vừa; nguyên lí Cavalieri mở rộng cho lăng trụ bất kì.`,
      when: r`Tính thể tích lăng trụ, hình hộp, bể nước, khối gỗ.`,
      steps: [
        { x: r`Hình hộp chữ nhật kích thước \(a, b, c\) nguyên: xếp được \(a\cdot b\) khối lập phương đơn vị ở mỗi lớp, có \(c\) lớp. Thể tích \(abc = Sh\).` },
        { x: r`Hai khối có cùng chiều cao, và mọi mặt cắt ngang ở cùng độ cao có diện tích bằng nhau, thì thể tích bằng nhau (nguyên lí Cavalieri, thừa nhận).` },
        { x: r`Mọi mặt cắt ngang của lăng trụ đều bằng đáy, có diện tích \(S\), giống hình hộp chữ nhật đáy \(S\), cao \(h\).` },
        { x: r`Vậy \(V = Sh\) cho mọi lăng trụ, kể cả lăng trụ xiên (\(h\) là chiều cao, không phải cạnh bên).` },
      ],
    },
    'Khối chóp': { from: r`Chia lăng trụ tam giác thành ba khối chóp có thể tích bằng nhau.`, when: r`Tính thể tích hình chóp, chóp tứ giác đều, tứ diện; tính ngược chiều cao hay khoảng cách từ thể tích.` },
    'Tỉ số thể tích chóp tam giác': { from: r`Công thức \(V = \frac13Sh\) và diện tích tam giác \(\frac12ab\sin C\).`, when: r`Tính thể tích khối nhỏ bị cắt ra từ chóp tam giác bởi mặt phẳng.` },
    'Khối chóp cụt': { from: r`Hiệu thể tích của hai khối chóp đồng dạng chung đỉnh.`, when: r`Tính thể tích xô, chậu, đèn chụp có dạng chóp cụt.` },
  },
  '11-28': {
    'Hợp và giao': {
      from: r`Phép hợp, giao của tập hợp (lớp 10) áp cho các tập kết quả.`,
      when: r`Diễn đạt các biến cố "A hoặc B", "cả A và B" trước khi tính xác suất.`,
      steps: [
        { x: r`Mỗi biến cố là một tập con của không gian mẫu \(\Omega\).` },
        { x: r`"\(A\) hoặc \(B\) xảy ra" gồm các kết quả thuộc ít nhất một tập: đó là \(A \cup B\).` },
        { x: r`"Cả \(A\) và \(B\) xảy ra" gồm các kết quả thuộc cả hai tập: đó là \(A \cap B\), viết gọn \(AB\).` },
      ],
    },
    'Xung khắc': {
      from: r`Hai tập rời nhau: giao bằng rỗng.`,
      when: r`Tách một biến cố thành các trường hợp không trùng nhau để cộng xác suất.`,
      steps: [
        { x: r`\(A\) và \(B\) xung khắc khi \(AB = \varnothing\): không có kết quả nào làm cả hai cùng xảy ra.` },
        { x: r`Ví dụ gieo một xúc xắc: "ra mặt 1" và "ra mặt chẵn" xung khắc.` },
        { x: r`\(A\) và \(\overline A\) luôn xung khắc. Nhưng hai biến cố xung khắc chưa chắc là đối nhau: hợp của chúng có thể không bằng \(\Omega\).` },
      ],
    },
    'Độc lập': {
      from: r`Ý "biết \(A\) không thay đổi khả năng của \(B\)", viết thành tích xác suất.`,
      when: r`Các lần thử tách rời như các lần gieo, các máy chạy riêng: nhân xác suất.`,
      steps: [
        { x: r`\(A\) và \(B\) độc lập khi việc \(A\) xảy ra hay không không làm thay đổi xác suất của \(B\), và ngược lại.` },
        { x: r`Khi đó \(P(AB) = P(A)P(B)\), dùng đẳng thức này làm dấu hiệu.` },
        { x: r`Nếu \(A, B\) độc lập thì \(A, \overline B\) cũng độc lập: \(P(A\overline B) = P(A) - P(AB) = P(A)(1 - P(B)) = P(A)P(\overline B)\).` },
        { x: r`Không nhầm với xung khắc: hai biến cố xung khắc có xác suất dương thì không độc lập, vì \(P(AB) = 0 \ne P(A)P(B)\).` },
      ],
    },
    'Đúng một biến cố': {
      from: r`Tách "đúng một" thành hai trường hợp không trùng nhau.`,
      when: r`Tính xác suất có đúng một trong hai sự kiện xảy ra, như đúng một xạ thủ bắn trúng.`,
      steps: [
        { x: r`"Đúng một trong hai xảy ra" là: \(A\) xảy ra và \(B\) không, hoặc \(A\) không và \(B\) xảy ra.` },
        { x: r`Viết thành biến cố: \(A\overline B \cup \overline AB\).` },
        { x: r`Hai trường hợp xung khắc nên cộng được. Nếu \(A, B\) độc lập: \(P = P(A)(1 - P(B)) + (1 - P(A))P(B)\).` },
      ],
    },
  },
  '11-29': {
    'Biến cố xung khắc': { from: r`Đếm hợp hai tập rời nhau trong định nghĩa cổ điển.`, when: r`Tách biến cố thành các trường hợp không trùng nhau rồi cộng.` },
    'Hai biến cố bất kì': { from: r`Công thức số phần tử của hợp hai tập (lớp 10, Bài 2) chia cho \(n(\Omega)\).`, when: r`Tính xác suất "A hoặc B" khi hai biến cố có thể cùng xảy ra.` },
  },
  '11-30': {
    'Quy tắc nhân': { from: r`Quy tắc nhân trong đếm: mỗi kết quả của phép thử thứ nhất ghép với mỗi kết quả của phép thử thứ hai.`, when: r`Tính xác suất các biến cố độc lập cùng xảy ra.` },
    'Ít nhất một': {
      from: r`Biến cố đối và quy tắc nhân cho các biến cố độc lập.`,
      when: r`Hệ thống có nhiều bộ phận, nhiều lần thử: xác suất có ít nhất một lần thành công.`,
      steps: [
        { x: r`Biến cố đối của "ít nhất một trong \(A_1, \dots, A_n\) xảy ra" là "không cái nào xảy ra": \(\overline{A_1}\,\overline{A_2}\cdots\overline{A_n}\).` },
        { x: r`Nếu các \(A_i\) độc lập thì các \(\overline{A_i}\) cũng độc lập (Bài 28), nên xác suất của giao là tích.` },
        { t: r`P = 1 - P(\overline{A_1})P(\overline{A_2})\cdots P(\overline{A_n})`, x: r`Ví dụ ba xạ thủ trúng với xác suất 0,7; 0,8; 0,9: \(P = 1 - 0{,}3\cdot0{,}2\cdot0{,}1 = 0{,}994\).` },
      ],
    },
    'Sơ đồ cây': {
      from: r`Quy tắc nhân (dọc một nhánh) và quy tắc cộng cho các biến cố xung khắc (giữa các nhánh).`,
      when: r`Phép thử nhiều bước, nhiều trường hợp; rút bi không hoàn lại.`,
      steps: [
        { x: r`Mỗi bước của phép thử là một tầng của cây, mỗi nhánh ghi xác suất của lựa chọn đó.` },
        { x: r`Đi dọc một nhánh từ gốc tới lá là một giao các biến cố, nên nhân các xác suất trên nhánh.` },
        { x: r`Các nhánh khác nhau là các biến cố xung khắc, nên cộng xác suất của các nhánh thuộc biến cố cần tính.` },
      ],
    },
  },
  '11-31': {
    'Đạo hàm tại một điểm': {
      from: r`Vận tốc tức thời: vận tốc trung bình trên khoảng thời gian rất ngắn.`,
      when: r`Tính tốc độ thay đổi tức thời, hệ số góc tiếp tuyến; gốc của mọi quy tắc đạo hàm.`,
      steps: [
        { x: r`Cho \(x\) thay đổi từ \(x_0\) tới \(x_0 + \Delta x\). Hàm số thay đổi một lượng \(\Delta y = f(x_0 + \Delta x) - f(x_0)\).` },
        { x: r`Tỉ số \(\frac{\Delta y}{\Delta x}\) là tốc độ thay đổi trung bình trên đoạn đó. Ví dụ quãng đường chia thời gian là vận tốc trung bình.` },
        { x: r`Cho \(\Delta x \to 0\): đoạn co về điểm \(x_0\). Nếu tỉ số có giới hạn hữu hạn, giới hạn đó là tốc độ tức thời tại \(x_0\), kí hiệu \(f'(x_0)\).` },
      ],
    },
    'Hệ số góc tiếp tuyến': { from: r`Hệ số góc của cát tuyến là \(\frac{\Delta y}{\Delta x}\), lấy giới hạn khi điểm thứ hai chạy về tiếp điểm.`, when: r`Viết phương trình tiếp tuyến tại một điểm, biết hệ số góc, hay song song với một đường cho trước.` },
    'Đạo hàm của x^n': { from: r`Khai triển nhị thức Newton (lớp 10) cho \((x + \Delta x)^n\).`, when: r`Đạo hàm đa thức, và cùng quy tắc tích, thương để đạo hàm mọi phân thức.` },
    'Đạo hàm của căn x': {
      from: r`Định nghĩa đạo hàm và phép nhân liên hợp để khử dạng \(\frac00\).`,
      when: r`Đạo hàm các hàm có căn, cùng với quy tắc hàm hợp: \((\sqrt u)' = \frac{u'}{2\sqrt u}\).`,
      steps: [
        { t: r`\frac{\Delta y}{\Delta x} = \frac{\sqrt{x + \Delta x} - \sqrt x}{\Delta x}`, x: r`Theo định nghĩa, với \(x > 0\).` },
        { t: r`= \frac{(x + \Delta x) - x}{\Delta x\left(\sqrt{x + \Delta x} + \sqrt x\right)} = \frac{1}{\sqrt{x + \Delta x} + \sqrt x}`, x: r`Nhân cả tử và mẫu với liên hợp \(\sqrt{x + \Delta x} + \sqrt x\).` },
        { x: r`Cho \(\Delta x \to 0\): mẫu tiến tới \(2\sqrt x\), nên \((\sqrt x)' = \frac{1}{2\sqrt x}\). Đây chính là \(x^n\) với \(n = \frac12\): \(\frac12 x^{-\frac12}\).` },
      ],
    },
  },
  '11-32': {
    'Đạo hàm của tổng': {
      from: r`Số gia của tổng bằng tổng các số gia, rồi dùng giới hạn của tổng.`,
      when: r`Đạo hàm đa thức và mọi tổng, hiệu của các hàm.`,
      steps: [
        { x: r`Đặt \(y = u + v\). Khi \(x\) thay đổi \(\Delta x\): \(\Delta y = \Delta u + \Delta v\).` },
        { t: r`\frac{\Delta y}{\Delta x} = \frac{\Delta u}{\Delta x} + \frac{\Delta v}{\Delta x}`, x: r`Chia hai vế cho \(\Delta x\).` },
        { x: r`Cho \(\Delta x \to 0\), giới hạn của tổng bằng tổng các giới hạn: \(y' = u' + v'\). Hiệu làm tương tự.` },
      ],
    },
    'Đạo hàm của tích': { from: r`Diện tích hình chữ nhật cạnh \(u, v\) khi cả hai cạnh cùng tăng.`, when: r`Đạo hàm tích hai hàm, như \(x^2\sin x\), \(xe^x\).` },
    'Đạo hàm của thương': {
      from: r`Quy tắc tích áp cho \(u = \frac uv\cdot v\).`,
      when: r`Đạo hàm phân thức, như \(\frac{2x + 1}{x - 3}\), \(\tan x = \frac{\sin x}{\cos x}\).`,
      steps: [
        { x: r`Đặt \(w = \frac uv\) với \(v \ne 0\). Khi đó \(u = wv\).` },
        { t: r`u' = w'v + wv'`, x: r`Quy tắc tích.` },
        { t: r`w' = \frac{u' - wv'}{v} = \frac{u' - \frac uv v'}{v} = \frac{u'v - uv'}{v^2}`, x: r`Giải ra \(w'\), thay \(w = \frac uv\) rồi quy đồng.` },
      ],
    },
    'Hàm hợp': {
      from: r`Viết tỉ số số gia qua biến trung gian \(u\): \(\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}\).`,
      when: r`Đạo hàm các hàm như \((2x + 1)^5\), \(\sin 3x\), \(e^{x^2}\), \(\sqrt{1 - x^2}\).`,
      steps: [
        { x: r`\(y = f(u)\) với \(u = g(x)\). Khi \(x\) đổi \(\Delta x\), \(u\) đổi \(\Delta u\), rồi \(y\) đổi \(\Delta y\).` },
        { t: r`\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}`, x: r`Khi \(\Delta u \ne 0\), nhân và chia cho \(\Delta u\).` },
        { x: r`\(g\) có đạo hàm nên liên tục: \(\Delta x \to 0\) kéo theo \(\Delta u \to 0\). Thừa số thứ nhất tiến tới \(y'_u\), thừa số thứ hai tiến tới \(u'_x\).` },
        { x: r`Vậy \(y'_x = y'_u\cdot u'_x\). (Trường hợp \(\Delta u = 0\) với \(\Delta x\) nhỏ cần một cách viết khác, chương trình thừa nhận kết quả.)` },
      ],
    },
    'Đạo hàm của sin': { from: r`Công thức biến tổng thành tích (Bài 2) và giới hạn \(\lim_{t \to 0}\frac{\sin t}{t} = 1\).`, when: r`Đạo hàm các hàm lượng giác; cùng quy tắc hàm hợp cho \(\sin u\), \(\cos u\), \(\tan u\).` },
    'Mũ và lôgarit': { from: r`Cách chọn số \(e\) để \(\lim_{t \to 0}\frac{e^t - 1}{t} = 1\); lôgarit là hàm ngược của mũ.`, when: r`Đạo hàm \(a^x\), \(\log_a x\) (đổi về cơ số \(e\)), mô hình tăng trưởng liên tục.` },
  },
  '11-33': {
    'Đạo hàm cấp hai': {
      from: r`Đạo hàm của một hàm số lại là một hàm số, nên đạo hàm tiếp được.`,
      when: r`Tính gia tốc, xét độ cong của đồ thị, và dùng ở lớp 12 để xét cực trị.`,
      steps: [
        { x: r`\(f'\) là một hàm số của \(x\): mỗi \(x\) cho một tốc độ thay đổi \(f'(x)\).` },
        { x: r`Đạo hàm của \(f'\) là \(f'' = (f')'\): tốc độ thay đổi của tốc độ thay đổi.` },
        { x: r`Tính bằng đúng các quy tắc cũ, áp hai lần. Ví dụ \(f = x^3\): \(f' = 3x^2\), \(f'' = 6x\).` },
      ],
    },
    'Gia tốc': {
      from: r`Ý nghĩa vật lí của đạo hàm: vận tốc là đạo hàm của quãng đường theo thời gian.`,
      when: r`Bài chuyển động: biết phương trình chuyển động, tìm vận tốc và gia tốc tại một thời điểm.`,
      steps: [
        { x: r`Vật chuyển động theo phương trình \(s = s(t)\).` },
        { x: r`Vận tốc là tốc độ thay đổi của quãng đường: \(v(t) = s'(t)\).` },
        { x: r`Gia tốc là tốc độ thay đổi của vận tốc: \(a(t) = v'(t) = s''(t)\). Ví dụ rơi tự do \(s = \frac12gt^2\): \(v = gt\), \(a = g\).` },
      ],
    },
    'Dao động điều hòa': {
      from: r`Đạo hàm của hàm hợp \(\cos(\omega t + \varphi)\), áp hai lần.`,
      when: r`Chuyển động của con lắc, lò xo: liên hệ gia tốc với li độ.`,
      steps: [
        { t: r`x' = -A\omega\sin(\omega t + \varphi)`, x: r`\((\cos u)' = -u'\sin u\) với \(u = \omega t + \varphi\), \(u' = \omega\).` },
        { t: r`x'' = -A\omega^2\cos(\omega t + \varphi)`, x: r`\((\sin u)' = u'\cos u\).` },
        { x: r`So với \(x = A\cos(\omega t + \varphi)\): \(x'' = -\omega^2 x\). Gia tốc luôn ngược dấu và tỉ lệ với li độ, kéo vật về vị trí cân bằng.` },
      ],
    },
  },
};
