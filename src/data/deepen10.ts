import type { Deepen } from './derive';
const r = String.raw;
/** Phần bổ sung cho "Công thức từ đâu ra" lớp 10: nguồn gốc, lúc dùng, và chứng minh đủ bước cho các thẻ còn ngắn.
 *  Chỉ thêm vào chỗ còn thiếu; nội dung đã có trong derive10 giữ nguyên. */
export const DEEPEN10: Deepen = {
  '10-1': {
    'Phủ định': { from: r`Từ "không" trong tiếng Việt: nói ngược lại một khẳng định.`, when: r`Lập mệnh đề phủ định, và mọi lúc cần chứng minh phản chứng: giả sử điều cần chứng minh sai.` },
    'Mệnh đề tương đương': { from: r`Ghép hai mệnh đề kéo theo theo hai chiều \(P \Rightarrow Q\) và \(Q \Rightarrow P\).`, when: r`Phát biểu "điều kiện cần và đủ", và khi biến đổi phương trình: mỗi bước biến đổi tương đương giữ nguyên tập nghiệm.` },
    'Phủ định của mệnh đề có lượng từ': { from: r`Từ nghĩa của "với mọi": chỉ cần một trường hợp không đúng là khẳng định chung bị đổ.`, when: r`Phủ định mệnh đề có \(\forall\), \(\exists\), và khi muốn bác bỏ một khẳng định chung: chỉ cần một phản ví dụ.` },
    'Điều kiện cần, điều kiện đủ': { from: r`Đọc lại mệnh đề kéo theo \(P \Rightarrow Q\) theo hai góc nhìn: nhìn từ \(P\) và nhìn từ \(Q\).`, when: r`Phát biểu định lí dưới dạng "điều kiện cần", "điều kiện đủ" và nhận ra định lí đảo.` },
  },
  '10-2': {
    'Giao, hợp, hiệu': { from: r`Từ ba chữ "và", "hoặc", "không" của mệnh đề (Bài 1), áp vào việc thuộc hay không thuộc một tập.`, when: r`Tìm tập nghiệm của hệ (giao), của "hoặc" (hợp), và tập xác định khi phải bỏ đi một số giá trị (hiệu).` },
    'Hai tập bằng nhau': {
      from: r`Từ định nghĩa tập con: \(A \subset B\) nghĩa là mọi phần tử của \(A\) đều thuộc \(B\).`,
      steps: [
        { x: r`Hai tập bằng nhau nghĩa là có đúng cùng các phần tử: \(x \in A \Leftrightarrow x \in B\).` },
        { x: r`Chiều \(x \in A \Rightarrow x \in B\) với mọi \(x\) chính là \(A \subset B\).` },
        { x: r`Chiều \(x \in B \Rightarrow x \in A\) với mọi \(x\) chính là \(B \subset A\).` },
        { x: r`Mệnh đề tương đương là hai chiều kéo theo cùng đúng (Bài 1), nên \(A = B \Leftrightarrow A \subset B\) và \(B \subset A\).` },
      ],
    },
    'Số phần tử của hợp': { from: r`Chia hợp thành ba phần rời nhau rồi đếm, không cần học thuộc.` },
  },
  '10-3': {
    'Đường thẳng chia đôi mặt phẳng': { from: r`Từ việc biểu thức \(ax + by\) thay đổi liên tục khi điểm di chuyển: muốn đổi dấu so với \(c\) phải đi qua chỗ bằng \(c\), tức là qua \(d\).`, when: r`Biểu diễn miền nghiệm của bất phương trình bậc nhất hai ẩn.` },
  },
  '10-4': {
    'Miền nghiệm của hệ': {
      from: r`Từ phép giao tập hợp (Bài 2): nghiệm của hệ là nghiệm chung của mọi bất phương trình.`,
      when: r`Biểu diễn miền nghiệm của hệ, bước đầu của mọi bài toán tối ưu có điều kiện ràng buộc.`,
      steps: [
        { x: r`Điểm \(M\) là nghiệm của hệ khi \(M\) thỏa bất phương trình thứ nhất và thứ hai và ... thứ \(k\).` },
        { x: r`"Thỏa bất phương trình thứ \(i\)" nghĩa là \(M \in S_i\). Chữ "và" ứng với phép giao, nên \(M \in S_1 \cap S_2 \cap \dots \cap S_k\).` },
        { x: r`Vẽ từng bờ và tô phần bị loại của từng bất phương trình. Phần không bị tô lần nào là giao các miền: miền nghiệm của hệ, thường là một đa giác.` },
      ],
    },
    'Cực trị đạt tại đỉnh': { from: r`Từ Bài 3: mỗi đường thẳng \(ax + by = F_0\) chia mặt phẳng làm hai phía, một phía \(F > F_0\), phía kia \(F < F_0\).` },
  },
  '10-5': {
    'Giá trị lượng giác trên nửa đường tròn đơn vị': { from: r`Từ tỉ số lượng giác của góc nhọn trong tam giác vuông có cạnh huyền bằng 1.`, when: r`Tính sin, côsin, tang của góc từ \(0^\circ\) đến \(180^\circ\), nhất là góc tù trong tam giác.` },
    'Hệ thức cơ bản': { from: r`Định lí Pythagore áp vào tam giác vuông tạo bởi \(OM\) và hai hình chiếu của \(M\) lên hai trục.`, when: r`Biết một giá trị lượng giác, tìm các giá trị còn lại; rút gọn biểu thức lượng giác.` },
    'Hai góc bù nhau': { from: r`Từ phép đối xứng qua trục tung trên nửa đường tròn đơn vị.` },
  },
  '10-6': {
    'Định lí sin': { from: r`Góc nội tiếp chắn nửa đường tròn là góc vuông, và hai góc nội tiếp cùng chắn một cung thì bằng nhau.` },
    'Diện tích tam giác': { from: r`Công thức "nửa đáy nhân cao", với chiều cao viết qua sin của góc kề.`, when: r`Biết hai cạnh và góc xen giữa; hoặc biết ba cạnh (Heron); hoặc cần nối diện tích với bán kính đường tròn ngoại tiếp, nội tiếp.` },
  },
  '10-7': {
    'Vectơ': { from: r`Từ các đại lượng vật lí cần cả độ lớn và hướng như lực, vận tốc, độ dời.`, when: r`Mô tả độ dời, lực; và là ngôn ngữ chung để chứng minh các bài hình học ở các bài sau.` },
    'Hai vectơ bằng nhau': {
      from: r`Từ ý: một vectơ chỉ chở hai thông tin là hướng và độ dài, không chở vị trí đặt.`,
      steps: [
        { x: r`Một vectơ được xác định bởi hướng và độ dài. Vị trí điểm đầu không nằm trong định nghĩa.` },
        { x: r`Vì vậy hai vectơ mang cùng hướng và cùng độ dài thì không phân biệt được: ta gọi là bằng nhau.` },
        { x: r`Hệ quả: cho trước \(\vec a\) và điểm \(O\), có đúng một điểm \(A\) để \(\overrightarrow{OA} = \vec a\). Ta được phép "dời" vectơ đi đâu cũng được.` },
      ],
    },
    'Vectơ bằng nhau và hình bình hành': { from: r`Từ định nghĩa hai vectơ bằng nhau và dấu hiệu nhận biết hình bình hành có một cặp cạnh đối song song, bằng nhau.`, when: r`Chứng minh tứ giác là hình bình hành, hoặc tìm điểm thứ tư của hình bình hành.` },
  },
  '10-8': {
    'Quy tắc ba điểm': {
      from: r`Từ ý nghĩa vật lí: hai độ dời liên tiếp \(A \to B\) rồi \(B \to C\) cho cùng kết quả với một độ dời \(A \to C\).`,
      steps: [
        { x: r`Phép cộng vectơ được định nghĩa bằng cách đặt nối đuôi: muốn cộng \(\vec a\) và \(\vec b\), lấy \(\overrightarrow{AB} = \vec a\), rồi lấy \(\overrightarrow{BC} = \vec b\).` },
        { x: r`Tổng là vectơ đi từ điểm đầu của vectơ thứ nhất tới điểm cuối của vectơ thứ hai: \(\vec a + \vec b = \overrightarrow{AC}\).` },
        { x: r`Đổi điểm \(A\) khác thì cả hình bị tịnh tiến, \(\overrightarrow{AC}\) đổi chỗ nhưng không đổi hướng, độ dài, nên tổng không phụ thuộc cách đặt.` },
        { x: r`Quy tắc mở rộng cho nhiều điểm: \(\overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CD} = \overrightarrow{AD}\), chèn điểm nào ở giữa cũng được.` },
      ],
    },
    'Quy tắc hình bình hành': {
      from: r`Từ quy tắc ba điểm, thay một cạnh bằng cạnh đối bằng nó của hình bình hành.`,
      when: r`Cộng hai vectơ chung điểm đầu, ví dụ tìm hợp lực của hai lực cùng đặt vào một vật.`,
      steps: [
        { x: r`\(ABCD\) là hình bình hành nên \(\overrightarrow{AD} = \overrightarrow{BC}\) (Bài 7).` },
        { t: r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AB} + \overrightarrow{BC}`, x: r`Thay vectơ bằng vectơ bằng nó.` },
        { t: r`= \overrightarrow{AC}`, x: r`Quy tắc ba điểm. Tổng hai cạnh chung đỉnh \(A\) là đường chéo xuất phát từ \(A\).` },
      ],
    },
    'Hiệu hai vectơ': {
      from: r`Định nghĩa \(\vec a - \vec b = \vec a + (-\vec b)\), với \(-\overrightarrow{OA} = \overrightarrow{AO}\).`,
      when: r`Viết một vectơ qua hai vectơ chung gốc \(O\), cơ sở của tọa độ vectơ \(\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}\).`,
      steps: [
        { x: r`Trừ là cộng với vectơ đối: \(\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{OB} + (-\overrightarrow{OA})\).` },
        { t: r`-\overrightarrow{OA} = \overrightarrow{AO}`, x: r`Vectơ đối có cùng độ dài, ngược hướng: đổi chỗ điểm đầu và điểm cuối.` },
        { t: r`\overrightarrow{OB} + \overrightarrow{AO} = \overrightarrow{AO} + \overrightarrow{OB} = \overrightarrow{AB}`, x: r`Đổi chỗ hai số hạng rồi dùng quy tắc ba điểm.` },
      ],
    },
    'Trung điểm, trọng tâm': { from: r`Hai vectơ đối nhau cộng lại bằng \(\vec 0\), và trọng tâm chia trung tuyến theo tỉ lệ \(2 : 1\).`, when: r`Chứng minh đẳng thức vectơ có trung điểm, trọng tâm; tìm điểm thỏa một đẳng thức vectơ.` },
  },
  '10-9': {
    'Tích vectơ với một số': {
      from: r`Từ phép cộng lặp lại: \(\vec a + \vec a = 2\vec a\) dài gấp đôi và cùng hướng \(\vec a\).`,
      when: r`Diễn tả hai vectơ cùng phương, ba điểm thẳng hàng, và chia một đoạn theo tỉ số cho trước.`,
      steps: [
        { x: r`Cộng \(\vec a\) với chính nó \(n\) lần được vectơ cùng hướng, dài gấp \(n\) lần: gọi là \(n\vec a\).` },
        { x: r`Mở rộng cho số \(k\) bất kì: \(k\vec a\) có độ dài \(|k|\,|\vec a|\).` },
        { x: r`Hướng: cùng hướng \(\vec a\) khi \(k > 0\), ngược hướng khi \(k < 0\). Đặc biệt \((-1)\vec a = -\vec a\) và \(0\vec a = \vec 0\).` },
        { x: r`Các tính chất \(k(\vec a + \vec b) = k\vec a + k\vec b\), \((h + k)\vec a = h\vec a + k\vec a\) giống phép nhân số, nên biến đổi được như đại số.` },
      ],
    },
    'Điều kiện cùng phương': { from: r`Từ định nghĩa tích với một số: \(k\vec a\) luôn cùng phương với \(\vec a\).` },
    'Trung điểm với điểm bất kì': { from: r`Quy tắc ba điểm chèn điểm \(I\), cộng với \(\overrightarrow{IA} + \overrightarrow{IB} = \vec 0\).`, when: r`Rút gọn tổng hai vectơ chung điểm đầu hướng tới hai đầu một đoạn thẳng, hay gặp trong bài tìm tập hợp điểm và cực trị độ dài.` },
    'Phân tích theo hai vectơ': { from: r`Dựng hình bình hành có đường chéo là \(\vec x\), hai cạnh nằm trên giá của \(\vec a\) và \(\vec b\).`, when: r`Biểu diễn một vectơ qua hai vectơ cho trước, chứng minh thẳng hàng, và là ý tưởng gốc của hệ tọa độ.` },
  },
  '10-10': {
    'Tọa độ của vectơ': {
      from: r`Định lí phân tích một vectơ theo hai vectơ không cùng phương (Bài 9), áp cho \(\vec i\) và \(\vec j\).`,
      when: r`Đổi mọi bài toán vectơ thành tính toán với số.`,
      steps: [
        { x: r`\(\vec i = (1;\,0)\) và \(\vec j = (0;\,1)\) là hai vectơ đơn vị trên hai trục, không cùng phương.` },
        { x: r`Theo Bài 9, mọi \(\vec u\) viết được dưới dạng \(\vec u = x\vec i + y\vec j\).` },
        { x: r`Cách viết là duy nhất: nếu \(x\vec i + y\vec j = x'\vec i + y'\vec j\) thì \((x - x')\vec i = (y' - y)\vec j\). Hai vectơ không cùng phương chỉ bằng nhau khi cả hai bằng \(\vec 0\), nên \(x = x'\), \(y = y'\).` },
        { x: r`Vì duy nhất nên cặp số \((x;\,y)\) đại diện được cho \(\vec u\): đó là tọa độ.` },
      ],
    },
    'Vectơ nối hai điểm': {
      from: r`Quy tắc hiệu \(\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}\) (Bài 8).`,
      when: r`Mọi bài tọa độ: tìm vectơ, độ dài, kiểm tra thẳng hàng, song song, vuông góc.`,
      steps: [
        { t: r`\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}`, x: r`Quy tắc hiệu (Bài 8).` },
        { x: r`Tọa độ điểm là tọa độ của vectơ từ gốc: \(\overrightarrow{OA} = x_A\vec i + y_A\vec j\), \(\overrightarrow{OB} = x_B\vec i + y_B\vec j\).` },
        { t: r`\overrightarrow{AB} = (x_B - x_A)\vec i + (y_B - y_A)\vec j`, x: r`Trừ từng hệ số, nên \(\overrightarrow{AB} = (x_B - x_A;\,y_B - y_A)\): cuối trừ đầu.` },
      ],
    },
    'Phép toán theo tọa độ': {
      from: r`Tính chất phân phối của phép cộng vectơ và phép nhân vectơ với số (Bài 9).`,
      when: r`Cộng, trừ, nhân số các vectơ khi đã biết tọa độ.`,
      steps: [
        { t: r`\vec u + \vec v = (x\vec i + y\vec j) + (x'\vec i + y'\vec j)`, x: r`Viết hai vectơ theo \(\vec i, \vec j\).` },
        { t: r`= (x + x')\vec i + (y + y')\vec j`, x: r`Gom các số hạng cùng \(\vec i\), cùng \(\vec j\), như gom số hạng đồng dạng.` },
        { t: r`k\vec u = k(x\vec i + y\vec j) = (kx)\vec i + (ky)\vec j`, x: r`Nhân phân phối. Đọc hệ số được tọa độ mới.` },
      ],
    },
    'Độ dài và khoảng cách': {
      from: r`Định lí Pythagore trong tam giác vuông có hai cạnh góc vuông song song hai trục.`,
      when: r`Tính độ dài đoạn thẳng, chu vi, kiểm tra tam giác cân, vuông, và lập phương trình đường tròn (Bài 21).`,
      steps: [
        { x: r`Từ \(A\) kẻ đường song song trục hoành, từ \(B\) kẻ đường song song trục tung; hai đường cắt nhau tại \(H\), góc \(H\) vuông.` },
        { x: r`Hai cạnh góc vuông dài \(AH = |x_B - x_A|\) và \(BH = |y_B - y_A|\).` },
        { t: r`AB^2 = AH^2 + BH^2 = (x_B - x_A)^2 + (y_B - y_A)^2`, x: r`Định lí Pythagore; bình phương nên bỏ được dấu giá trị tuyệt đối.` },
        { x: r`Lấy căn hai vế được công thức. Với vectơ \(\vec u = (x;\,y)\) thì \(|\vec u| = \sqrt{x^2 + y^2}\).` },
      ],
    },
    'Trung điểm, trọng tâm': { from: r`Đẳng thức vectơ \(\overrightarrow{OI} = \frac12(\overrightarrow{OA} + \overrightarrow{OB})\) và \(\overrightarrow{OG} = \frac13(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})\), viết theo tọa độ.`, when: r`Tìm tọa độ trung điểm, trọng tâm, hay tìm đỉnh còn thiếu khi biết trung điểm hoặc trọng tâm.` },
    'Điều kiện cùng phương': { from: r`Điều kiện \(\vec v = k\vec u\) của Bài 9, viết cho từng tọa độ rồi khử \(k\).`, when: r`Kiểm tra ba điểm thẳng hàng, hai đường thẳng song song.` },
  },
  '10-11': {
    'Tích vô hướng': { from: r`Từ công của lực trong vật lí: chỉ phần lực dọc theo hướng chuyển động mới sinh công.`, when: r`Tính góc giữa hai vectơ, chứng minh vuông góc (\(\vec a \cdot \vec b = 0\)), tính độ dài qua bình phương vô hướng.` },
    'Biểu thức tọa độ': { from: r`Khai triển \((x\vec i + y\vec j)\cdot(x'\vec i + y'\vec j)\) với \(\vec i^2 = \vec j^2 = 1\), \(\vec i\cdot\vec j = 0\).`, when: r`Tính tích vô hướng, góc, kiểm tra vuông góc khi đã có tọa độ.` },
    'Góc giữa hai vectơ': { from: r`Định nghĩa tích vô hướng viết ngược lại, rồi thay biểu thức tọa độ và công thức độ dài.`, when: r`Tìm góc giữa hai vectơ, góc của tam giác khi biết tọa độ ba đỉnh.` },
    'Bình phương độ dài tổng': {
      from: r`Bình phương vô hướng \(\vec a^2 = |\vec a|^2\) và tính phân phối của tích vô hướng.`,
      steps: [
        { t: r`|\vec a + \vec b|^2 = (\vec a + \vec b)\cdot(\vec a + \vec b)`, x: r`Độ dài bình phương bằng bình phương vô hướng, vì góc của một vectơ với chính nó là \(0^\circ\).` },
        { t: r`= \vec a\cdot\vec a + \vec a\cdot\vec b + \vec b\cdot\vec a + \vec b\cdot\vec b`, x: r`Phân phối.` },
        { t: r`= |\vec a|^2 + 2\vec a\cdot\vec b + |\vec b|^2`, x: r`Giao hoán: \(\vec a\cdot\vec b = \vec b\cdot\vec a\).` },
        { x: r`Khi \(\vec a \perp \vec b\) thì số hạng giữa bằng 0: được lại định lí Pythagore. Định lí côsin (Bài 6) chính là công thức này với \(\vec a = \overrightarrow{AC}\), \(\vec b = -\overrightarrow{AB}\).` },
      ],
      when: r`Tính độ dài của tổng hay hiệu hai vectơ, đường trung tuyến, và chứng minh hai vectơ vuông góc.`,
    },
  },
  '10-12': {
    'Sai số tuyệt đối và độ chính xác': { from: r`Từ thực tế đo đạc: mọi dụng cụ đo đều có vạch chia nhỏ nhất, ta chỉ biết số đúng nằm trong một khoảng.`, when: r`Ghi kết quả đo dạng \(a \pm d\), so sánh hai phép đo cùng cỡ.` },
    'Số gần đúng từ một đoạn': {
      from: r`Định nghĩa độ chính xác: số \(d\) nhỏ nhất bảo đảm \(|\bar a - a| \le d\) khi chỉ biết \(\bar a\) thuộc một đoạn.`,
      when: r`Biết số đúng nằm giữa hai giá trị (ví dụ \(3{,}14 < \pi < 3{,}15\)) và cần viết dạng \(a \pm d\).`,
      steps: [
        { x: r`Số đúng \(\bar a \in [\alpha;\,\beta]\), nhưng không biết nằm chỗ nào trong đoạn.` },
        { x: r`Chọn \(a\) trong đoạn. Trường hợp xấu nhất, \(\bar a\) nằm ở đầu mút xa \(a\) hơn, nên sai số có thể tới \(\max(a - \alpha,\ \beta - a)\).` },
        { x: r`Hai số \(a - \alpha\) và \(\beta - a\) có tổng không đổi bằng \(\beta - \alpha\), nên số lớn hơn nhỏ nhất khi hai số bằng nhau, tức \(a\) là điểm giữa.` },
        { x: r`Khi đó \(a = \frac{\alpha + \beta}{2}\) và \(|\bar a - a| \le \frac{\beta - \alpha}{2} = d\).` },
      ],
    },
    'Sai số tương đối': {
      from: r`Chia sai số cho độ lớn của số đo, để biết sai số chiếm bao nhiêu phần của số đo.`,
      steps: [
        { x: r`Sai 1 cm khi đo bút dài 15 cm: sai \(\frac{1}{15} \approx 6{,}7\%\). Sai 1 cm khi đo sân dài 100 m: sai \(\frac{1}{10\,000} = 0{,}01\%\).` },
        { x: r`Hai phép đo có cùng sai số tuyệt đối nhưng chất lượng rất khác, nên cần chia cho độ lớn: \(\delta_a = \frac{\Delta_a}{|a|}\).` },
        { x: r`Không biết \(\Delta_a\) nhưng biết \(\Delta_a \le d\), nên \(\delta_a \le \frac{d}{|a|}\). Số \(\frac{d}{|a|}\) thường được viết dạng phần trăm.` },
      ],
      when: r`So sánh độ chính xác của hai phép đo khác cỡ.`,
    },
    'Quy tròn theo độ chính xác': { from: r`Chữ số ở hàng nhỏ hơn độ chính xác đã chịu ảnh hưởng của sai số nên không còn đáng tin.`, when: r`Viết số quy tròn của một số gần đúng khi biết độ chính xác \(d\).` },
  },
  '10-13': {
    'Số trung bình': { from: r`Từ ý "chia đều": tổng không đổi nếu thay mỗi giá trị bằng \(\bar x\).`, when: r`Đại diện cho mẫu khi số liệu tương đối đều, không có giá trị quá chênh lệch.` },
    'Trung vị': {
      from: r`Sắp xếp mẫu rồi lấy vị trí ở giữa, để số giá trị bên trái bằng số giá trị bên phải.`,
      when: r`Đại diện cho mẫu khi có giá trị bất thường, ví dụ thu nhập có vài người rất cao.`,
      steps: [
        { x: r`Sắp xếp mẫu theo thứ tự không giảm: \(x_1 \le x_2 \le \dots \le x_n\).` },
        { x: r`\(n\) lẻ: số thứ \(\frac{n + 1}{2}\) có đúng \(\frac{n - 1}{2}\) số đứng trước và \(\frac{n - 1}{2}\) số đứng sau, nên nó là trung vị.` },
        { x: r`\(n\) chẵn: không có số nào đứng chính giữa. Hai số thứ \(\frac n2\) và \(\frac n2 + 1\) chia đôi mẫu, nên lấy trung bình cộng của chúng.` },
        { x: r`Giá trị lớn nhất tăng lên bao nhiêu thì vị trí ở giữa vẫn giữ nguyên, nên trung vị không đổi. Đó là lí do trung vị ít bị giá trị bất thường kéo lệch.` },
      ],
    },
    'Tứ phân vị': {
      from: r`Dùng lại cách tìm trung vị: tìm trung vị của cả mẫu, rồi của từng nửa.`,
      when: r`Mô tả cách số liệu trải ra, vẽ biểu đồ hộp, tìm khoảng tứ phân vị và giá trị bất thường (Bài 14).`,
      steps: [
        { x: r`Sắp xếp mẫu. \(Q_2\) là trung vị của cả mẫu.` },
        { x: r`\(Q_1\) là trung vị của nửa dưới (các số đứng trước \(Q_2\)); \(Q_3\) là trung vị của nửa trên.` },
        { x: r`Khi \(n\) lẻ, không tính số đứng giữa vào hai nửa. Khi \(n\) chẵn, mỗi nửa có \(\frac n2\) số.` },
        { x: r`Ba số \(Q_1, Q_2, Q_3\) cắt mẫu thành bốn phần, mỗi phần có khoảng 25% số liệu.` },
      ],
    },
    'Mốt': {
      from: r`Đếm tần số của từng giá trị rồi chọn giá trị xuất hiện nhiều nhất.`,
      when: r`Số liệu định tính hoặc khi cần biết lựa chọn phổ biến nhất, ví dụ cỡ giày bán chạy nhất.`,
      steps: [
        { x: r`Lập bảng tần số: mỗi giá trị xuất hiện bao nhiêu lần.` },
        { x: r`Giá trị có tần số lớn nhất là mốt. Một mẫu có thể có nhiều mốt nếu nhiều giá trị cùng tần số lớn nhất.` },
        { x: r`Mốt không cần cộng hay sắp xếp số liệu, nên dùng được cả với dữ liệu không phải số.` },
      ],
    },
  },
  '10-14': {
    'Khoảng biến thiên, khoảng tứ phân vị': {
      from: r`Đo độ trải bằng hiệu giữa hai mốc: hai đầu mút của mẫu, hoặc hai tứ phân vị.`,
      when: r`So sánh mức độ phân tán của hai mẫu; \(\Delta_Q\) dùng khi mẫu có giá trị bất thường.`,
      steps: [
        { x: r`Muốn biết số liệu trải rộng bao nhiêu, lấy giá trị lớn nhất trừ giá trị nhỏ nhất: \(R = x_{\max} - x_{\min}\).` },
        { x: r`\(R\) chỉ dùng hai giá trị ở hai đầu, nên một giá trị bất thường làm \(R\) thay đổi mạnh.` },
        { x: r`Bỏ 25% số liệu ở mỗi đầu, đo độ trải của phần giữa: \(\Delta_Q = Q_3 - Q_1\). Phần giữa không chứa giá trị bất thường nên \(\Delta_Q\) ổn định hơn.` },
      ],
    },
    'Phương sai': { from: r`Đo độ lệch của từng giá trị so với trung bình, bình phương để độ lệch âm và dương không triệt tiêu nhau.`, when: r`So sánh độ ổn định, độ đồng đều của hai mẫu có cùng đơn vị; lấy căn được độ lệch chuẩn cùng đơn vị với số liệu.` },
    'Công thức tính nhanh': { from: r`Khai triển \((x_i - \bar x)^2 = x_i^2 - 2\bar x x_i + \bar x^2\) rồi lấy trung bình từng phần.`, when: r`Tính phương sai bằng máy tính hay bảng số liệu, không cần tính từng độ lệch.` },
    'Giá trị ngoại lệ': {
      from: r`Từ biểu đồ hộp: lấy hai mép hộp \(Q_1, Q_3\) và nới ra mỗi bên 1,5 lần chiều dài hộp.`,
      when: r`Phát hiện giá trị nghi do nhập sai hoặc rất đặc biệt trước khi tính trung bình, phương sai.`,
      steps: [
        { x: r`Hộp \([Q_1;\,Q_3]\) chứa 50% số liệu ở giữa, dài \(\Delta_Q\).` },
        { x: r`Cho phép số liệu nằm ngoài hộp nhưng không quá xa: tới \(Q_1 - 1{,}5\Delta_Q\) bên trái và \(Q_3 + 1{,}5\Delta_Q\) bên phải.` },
        { x: r`Giá trị vượt quá hai mốc này bị coi là bất thường. Hệ số 1,5 là quy ước thống kê, không phải định lí, nên được ghi là quy tắc.` },
      ],
    },
  },
  '10-15': {
    'Hàm số': {
      from: r`Từ các quy luật mà mỗi đầu vào cho đúng một kết quả, ví dụ quãng đường theo thời gian, tiền điện theo số điện.`,
      when: r`Nhận biết một quan hệ có phải hàm số không, tìm tập xác định, đọc giá trị từ bảng, công thức, đồ thị.`,
      steps: [
        { x: r`Hàm số \(f\) gắn mỗi \(x\) thuộc tập \(D\) với đúng một số \(y = f(x)\).` },
        { x: r`Trên đồ thị: mỗi \(x\) chỉ có một điểm, nên mọi đường thẳng đứng cắt đồ thị nhiều nhất tại một điểm.` },
        { x: r`Tập xác định \(D\): các \(x\) làm biểu thức có nghĩa, tức mẫu khác 0 và biểu thức dưới căn bậc hai không âm.` },
      ],
    },
    'Đồng biến, nghịch biến': {
      from: r`Từ việc đọc đồ thị từ trái sang phải: đi lên hay đi xuống.`,
      when: r`Lập bảng biến thiên, so sánh hai giá trị của hàm số, tìm giá trị lớn nhất, nhỏ nhất trên một khoảng.`,
      steps: [
        { x: r`Lấy hai số bất kì \(x_1 < x_2\) trong khoảng \(K\).` },
        { x: r`Nếu luôn có \(f(x_1) < f(x_2)\): \(x\) tăng thì \(y\) tăng, gọi là đồng biến trên \(K\).` },
        { x: r`Nếu luôn có \(f(x_1) > f(x_2)\): \(x\) tăng thì \(y\) giảm, gọi là nghịch biến.` },
        { x: r`Chữ "luôn" quan trọng: phải đúng với mọi cặp \(x_1 < x_2\) trong \(K\), không chỉ vài cặp thử.` },
      ],
    },
    'Xét bằng tỉ số': { from: r`Định nghĩa đồng biến: \(x_2 - x_1\) và \(f(x_2) - f(x_1)\) cùng dấu.`, when: r`Chứng minh một hàm số đồng biến hay nghịch biến trên một khoảng bằng đại số, trước khi học đạo hàm.` },
  },
  '10-16': {
    'Dạng chính tắc': { from: r`Phép thêm bớt để hoàn thành bình phương: \(x^2 + \frac ba x = \left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\).`, when: r`Đọc đỉnh, trục đối xứng, giá trị lớn nhất, nhỏ nhất và vẽ nhanh parabol.` },
    'Đỉnh và giá trị lớn nhất, nhỏ nhất': { from: r`Dạng chính tắc: phần chứa \(x\) là một bình phương nhân với \(a\).`, when: r`Bài toán tìm giá trị lớn nhất, nhỏ nhất, như lợi nhuận lớn nhất hay độ cao lớn nhất của quả bóng.` },
    'Trục đối xứng': {
      from: r`Dạng chính tắc: \(y\) chỉ phụ thuộc vào khoảng cách từ \(x\) tới \(-\frac{b}{2a}\).`,
      when: r`Vẽ parabol: vẽ một nửa rồi lấy đối xứng; tìm điểm còn lại khi biết một điểm của parabol.`,
      steps: [
        { t: r`y = a\left(x + \tfrac{b}{2a}\right)^2 - \tfrac{\Delta}{4a}`, x: r`Dạng chính tắc.` },
        { x: r`Thay \(x = -\frac{b}{2a} + t\): ngoặc bằng \(t\), nên \(y = at^2 - \frac{\Delta}{4a}\).` },
        { x: r`Thay \(x = -\frac{b}{2a} - t\): ngoặc bằng \(-t\), bình phương vẫn là \(t^2\), nên \(y\) như trên.` },
        { x: r`Hai điểm cách đều đường thẳng \(x = -\frac{b}{2a}\) có cùng tung độ, nên đường thẳng đó là trục đối xứng.` },
      ],
    },
    'Khoảng đồng biến, nghịch biến': {
      from: r`Dạng chính tắc và tính chất của hàm \(t^2\): giảm khi \(t < 0\), tăng khi \(t > 0\).`,
      when: r`Lập bảng biến thiên của hàm bậc hai, so sánh giá trị, tìm cực trị trên một đoạn.`,
      steps: [
        { x: r`Đặt \(t = x + \frac{b}{2a}\), khi đó \(y = at^2 - \frac{\Delta}{4a}\).` },
        { x: r`Khi \(x < -\frac{b}{2a}\) thì \(t < 0\); \(x\) tăng làm \(t\) tiến về 0, nên \(t^2\) giảm.` },
        { x: r`Khi \(x > -\frac{b}{2a}\) thì \(t > 0\); \(x\) tăng làm \(t\) tăng, nên \(t^2\) tăng.` },
        { x: r`Với \(a > 0\), \(y\) đổi cùng chiều \(t^2\): nghịch biến rồi đồng biến. Với \(a < 0\) thì ngược lại: đồng biến rồi nghịch biến.` },
      ],
    },
  },
  '10-17': {
    'Trường hợp \\(\\Delta > 0\\)': { from: r`Phân tích tam thức thành nhân tử nhờ hai nghiệm (định lí Viète), rồi xét dấu từng thừa số.`, when: r`Xét dấu tam thức, giải bất phương trình bậc hai khi tam thức có hai nghiệm.` },
    'Trường hợp \\(\\Delta \\le 0\\)': { from: r`Dạng chính tắc của Bài 16, đặt \(a\) ra ngoài.`, when: r`Kết luận tam thức không đổi dấu, giải bất phương trình bậc hai vô nghiệm hoặc nghiệm đúng mọi \(x\).` },
    'Luôn dương với mọi x': {
      from: r`Định lí về dấu của tam thức bậc hai.`,
      steps: [
        { x: r`Nếu \(\Delta > 0\), tam thức trái dấu \(a\) giữa hai nghiệm, nên có chỗ không dương. Loại.` },
        { x: r`Nếu \(\Delta = 0\), tam thức bằng 0 tại nghiệm kép, nên không dương tại đó. Loại.` },
        { x: r`Vậy phải có \(\Delta < 0\). Khi đó tam thức luôn cùng dấu \(a\), nên cần thêm \(a > 0\).` },
        { x: r`Ngược lại, nếu \(a > 0\) và \(\Delta < 0\) thì \(f(x)\) cùng dấu \(a\) với mọi \(x\), tức luôn dương. Hai chiều đều đúng.` },
      ],
    },
  },
  '10-18': {
    'Phép bình phương': { from: r`Tính chất: với \(A, B \ge 0\) thì \(A = B \Leftrightarrow A^2 = B^2\); khi \(B < 0\) bình phương có thể sinh nghiệm ngoại lai.`, when: r`Giải phương trình dạng \(\sqrt{f(x)} = g(x)\).` },
    'Hai căn bằng nhau': {
      from: r`Định nghĩa căn bậc hai số học: \(\sqrt A\) chỉ có nghĩa khi \(A \ge 0\), và hai căn bằng nhau khi hai số dưới căn bằng nhau.`,
      when: r`Giải phương trình dạng \(\sqrt{f(x)} = \sqrt{g(x)}\).`,
      steps: [
        { x: r`Cả hai vế đều không âm, nên bình phương hai vế là phép biến đổi tương đương: \(f(x) = g(x)\).` },
        { x: r`Cần thêm điều kiện để hai căn có nghĩa: \(f(x) \ge 0\) và \(g(x) \ge 0\).` },
        { x: r`Khi đã có \(f(x) = g(x)\), chỉ cần một trong hai không âm là cái kia cũng không âm. Chọn biểu thức đơn giản hơn để kiểm.` },
      ],
    },
  },
  '10-19': {
    'Phương trình tham số': { from: r`Điều kiện cùng phương: \(M\) thuộc đường thẳng khi \(\overrightarrow{M_0M} = t\vec u\) (Bài 9).`, when: r`Biết một điểm và vectơ chỉ phương; mô tả chuyển động thẳng đều theo thời gian \(t\).` },
    'Phương trình tổng quát': { from: r`Hai vectơ vuông góc khi tích vô hướng bằng 0 (Bài 11): \(\vec n\cdot\overrightarrow{M_0M} = 0\).`, when: r`Biết một điểm và vectơ pháp tuyến; tính khoảng cách, góc, xét vị trí tương đối.` },
    'Từ pháp tuyến sang chỉ phương': {
      from: r`Vectơ chỉ phương và vectơ pháp tuyến của một đường thẳng luôn vuông góc với nhau.`,
      when: r`Đổi qua lại giữa phương trình tham số và phương trình tổng quát.`,
      steps: [
        { x: r`Đường thẳng có pháp tuyến \(\vec n = (a;\,b)\). Vectơ chỉ phương \(\vec u\) phải vuông góc với \(\vec n\).` },
        { t: r`(a;\,b)\cdot(-b;\,a) = -ab + ba = 0`, x: r`Thử \(\vec u = (-b;\,a)\): tích vô hướng bằng 0 nên vuông góc.` },
        { x: r`Mọi vectơ chỉ phương khác cùng phương với \((-b;\,a)\), ví dụ \((b;\,-a)\) cũng dùng được.` },
      ],
    },
    'Hệ số góc': {
      from: r`Đưa phương trình tổng quát về dạng \(y = kx + m\) đã học ở hàm số bậc nhất.`,
      when: r`Viết phương trình đường thẳng biết hệ số góc; xét song song (\(k\) bằng nhau), vuông góc (\(k_1k_2 = -1\)).`,
      steps: [
        { x: r`Từ \(ax + by + c = 0\) với \(b \ne 0\): \(y = -\frac ab x - \frac cb\). Hệ số của \(x\) là \(k = -\frac ab\).` },
        { x: r`Với chỉ phương \(\vec u = (u_1;\,u_2)\), \(u_1 \ne 0\): đi ngang \(u_1\) thì lên \(u_2\), nên đi ngang 1 thì lên \(\frac{u_2}{u_1}\).` },
        { x: r`Hai cách cho cùng kết quả vì có thể lấy \(\vec u = (-b;\,a)\): \(\frac{u_2}{u_1} = \frac{a}{-b}\). Khi \(b = 0\), đường thẳng đứng, không có hệ số góc.` },
      ],
    },
  },
  '10-20': {
    'Vị trí tương đối': { from: r`Số nghiệm của hệ hai phương trình bậc nhất hai ẩn.`, when: r`Xét hai đường thẳng cắt nhau, song song hay trùng nhau, và tìm giao điểm.` },
    'Góc giữa hai đường thẳng': {
      from: r`Công thức góc giữa hai vectơ (Bài 11) áp cho hai pháp tuyến.`,
      when: r`Tính góc giữa hai đường thẳng, kiểm tra vuông góc khi \(\vec n_1\cdot\vec n_2 = 0\).`,
      steps: [
        { x: r`Pháp tuyến vuông góc với đường thẳng. Quay đường thẳng \(90^\circ\) thì pháp tuyến cũng quay \(90^\circ\), nên góc giữa hai pháp tuyến bằng góc giữa hai đường hoặc bù với nó.` },
        { x: r`Hai góc bù nhau có côsin đối nhau, nên \(|\cos(\vec n_1, \vec n_2)| = \cos\varphi\).` },
        { x: r`Góc giữa hai đường thẳng được quy ước từ \(0^\circ\) đến \(90^\circ\), nên \(\cos\varphi \ge 0\): lấy trị tuyệt đối của tích vô hướng.` },
      ],
    },
    'Khoảng cách từ điểm đến đường thẳng': { from: r`Hình chiếu vuông góc và tích vô hướng với vectơ pháp tuyến.`, when: r`Tính khoảng cách, bán kính đường tròn tiếp xúc đường thẳng, chiều cao tam giác biết tọa độ.` },
  },
  '10-21': {
    'Phương trình chính tắc': {
      from: r`Định nghĩa đường tròn: tập hợp điểm cách tâm một khoảng \(R\), cộng công thức khoảng cách (Bài 10).`,
      when: r`Viết phương trình đường tròn biết tâm và bán kính, hoặc đọc tâm, bán kính từ phương trình.`,
      steps: [
        { x: r`\(M(x;\,y)\) thuộc đường tròn tâm \(I(a;\,b)\), bán kính \(R\) khi và chỉ khi \(IM = R\).` },
        { x: r`Hai vế không âm nên \(IM = R \Leftrightarrow IM^2 = R^2\).` },
        { t: r`IM^2 = (x - a)^2 + (y - b)^2`, x: r`Công thức khoảng cách (Bài 10).` },
        { x: r`Vậy \((x - a)^2 + (y - b)^2 = R^2\) là điều kiện cần và đủ để \(M\) thuộc đường tròn.` },
      ],
    },
    'Dạng khai triển': { from: r`Khai triển dạng chính tắc, rồi ngược lại gom bình phương như Bài 16.`, when: r`Nhận biết phương trình đã cho có phải đường tròn không, và tìm tâm, bán kính của nó.` },
    'Tiếp tuyến tại một điểm': {
      from: r`Tính chất tiếp tuyến vuông góc với bán kính tại tiếp điểm, cộng phương trình tổng quát qua điểm có pháp tuyến (Bài 19).`,
      steps: [
        { x: r`Tiếp tuyến tại \(M_0\) vuông góc với bán kính \(IM_0\), nên \(\overrightarrow{IM_0} = (x_0 - a;\,y_0 - b)\) là vectơ pháp tuyến.` },
        { x: r`Tiếp tuyến đi qua \(M_0(x_0;\,y_0)\).` },
        { t: r`(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0`, x: r`Thay vào dạng \(a(x - x_0) + b(y - y_0) = 0\) của Bài 19.` },
      ],
    },
  },
  '10-22': {
    'Elip': { from: r`Định nghĩa \(MF_1 + MF_2 = 2a\), chọn hệ trục có hai tiêu điểm trên trục hoành, đối xứng qua gốc.`, when: r`Quỹ đạo hành tinh, mặt cắt của bể, vòm; viết phương trình chính tắc khi biết trục và tiêu cự.` },
    'Hypebol': { from: r`Định nghĩa \(|MF_1 - MF_2| = 2a\), làm như elip nhưng với hiệu.`, when: r`Định vị bằng hiệu thời gian nhận tín hiệu; tháp làm mát; viết phương trình khi biết tiêu cự và trục thực.` },
    'Parabol': { from: r`Định nghĩa cách đều tiêu điểm \(F\left(\frac p2;\,0\right)\) và đường chuẩn \(x = -\frac p2\).`, when: r`Gương, chảo thu sóng hội tụ tia về tiêu điểm; viết phương trình khi biết tiêu điểm hoặc đường chuẩn.` },
  },
  '10-23': {
    'Quy tắc cộng': { from: r`Từ việc đếm hợp hai tập rời nhau: \(n(A \cup B) = n(A) + n(B)\) khi \(A \cap B = \varnothing\) (Bài 2).`, when: r`Công việc làm theo một trong các phương án, các phương án không có cách chung.` },
    'Quy tắc nhân': { from: r`Liệt kê bằng sơ đồ cây: mỗi nhánh ở công đoạn 1 tỏa ra cùng số nhánh ở công đoạn 2.`, when: r`Công việc làm qua nhiều công đoạn liên tiếp, số cách của mỗi công đoạn không phụ thuộc lựa chọn trước.` },
    'Thứ tự xử lí': {
      from: r`Điều kiện để dùng quy tắc nhân: số cách của mỗi bước phải cố định, không phụ thuộc bước trước.`,
      steps: [
        { x: r`Ví dụ: lập số có 3 chữ số khác nhau từ 0 đến 9. Chữ số đầu phải khác 0.` },
        { x: r`Làm chữ số đầu trước: 9 cách (từ 1 đến 9). Chữ số thứ hai: 9 cách (bỏ chữ số đã dùng, được dùng 0). Thứ ba: 8 cách. Có \(9 \cdot 9 \cdot 8 = 648\) số.` },
        { x: r`Nếu làm chữ số cuối trước, số cách của chữ số đầu sẽ là 8 hay 9 tùy chữ số cuối có bằng 0 không: không nhân được một số cố định.` },
        { x: r`Quy tắc: xử lí vị trí có điều kiện trước, khi đó mỗi bước sau có số cách cố định và quy tắc nhân dùng được.` },
      ],
    },
  },
  '10-24': {
    'Hoán vị': {
      from: r`Quy tắc nhân áp cho việc xếp từng chỗ một.`,
      when: r`Xếp toàn bộ \(n\) đối tượng khác nhau thành một hàng có thứ tự.`,
      steps: [
        { x: r`Xếp \(n\) người vào \(n\) chỗ, lần lượt từ chỗ 1 đến chỗ \(n\).` },
        { x: r`Chỗ 1: \(n\) cách. Chỗ 2: \(n - 1\) cách, vì đã bỏ người ở chỗ 1. Mỗi chỗ sau ít hơn chỗ trước một cách. Chỗ cuối: 1 cách.` },
        { x: r`Số cách ở mỗi bước không phụ thuộc ai đã được xếp, nên quy tắc nhân dùng được: \(n(n - 1)\cdots 2 \cdot 1 = n!\).` },
      ],
    },
    'Chỉnh hợp': {
      from: r`Như hoán vị nhưng dừng lại sau \(k\) chỗ.`,
      when: r`Chọn \(k\) đối tượng từ \(n\) và thứ tự có ý nghĩa: bầu chức vụ, xếp giải nhất nhì ba.`,
      steps: [
        { x: r`Chọn có thứ tự \(k\) người từ \(n\) người, tức xếp \(k\) chỗ.` },
        { t: r`A_n^k = n(n - 1)\cdots(n - k + 1)`, x: r`Quy tắc nhân cho \(k\) chỗ, chỗ thứ \(k\) còn \(n - k + 1\) cách.` },
        { t: r`= \frac{n(n-1)\cdots(n-k+1)\cdot(n-k)!}{(n-k)!} = \frac{n!}{(n-k)!}`, x: r`Nhân và chia cho \((n - k)!\) để viết gọn.` },
      ],
    },
    'Tổ hợp': { from: r`Đếm chỉnh hợp theo hai cách: chọn nhóm trước rồi xếp thứ tự trong nhóm.`, when: r`Chọn \(k\) đối tượng từ \(n\) mà thứ tự không quan trọng: lập nhóm, chọn đề, rút bài.` },
    'Tính chất đối xứng': {
      from: r`Phép tương ứng một đổi một giữa nhóm được chọn và nhóm còn lại.`,
      when: r`Tính nhanh \(C_n^k\) khi \(k\) lớn, ví dụ \(C_{20}^{18} = C_{20}^2 = 190\); giải thích tam giác Pascal đối xứng.`,
      steps: [
        { x: r`Mỗi cách chọn \(k\) người đi xác định đúng một nhóm \(n - k\) người ở lại, và ngược lại.` },
        { x: r`Hai cách đếm cùng một số lựa chọn, nên \(C_n^k = C_n^{n-k}\).` },
        { t: r`C_n^{n-k} = \frac{n!}{(n-k)!\,(n-(n-k))!} = \frac{n!}{(n-k)!\,k!}`, x: r`Kiểm tra bằng công thức: mẫu số chỉ đổi thứ tự hai thừa số.` },
      ],
    },
  },
  '10-25': {
    'Nhị thức Newton': { from: r`Quy tắc nhân và tổ hợp: chọn ngoặc nào cho \(b\).`, when: r`Khai triển \((a + b)^n\), tìm hệ số của một lũy thừa, tính gần đúng.` },
    'Số hạng tổng quát': {
      from: r`Đọc ra từ công thức khai triển: số hạng đứng ở vị trí \(k + 1\).`,
      steps: [
        { x: r`Trong \((a + b)^n = \sum_{k=0}^{n} C_n^k a^{n-k}b^k\), các số hạng được đánh số theo \(k = 0, 1, \dots, n\).` },
        { x: r`Số hạng ứng với \(k\) là số hạng thứ \(k + 1\), vì đếm bắt đầu từ \(k = 0\).` },
        { x: r`Nó có dạng \(C_n^k a^{n-k}b^k\): chọn \(b\) ở \(k\) ngoặc, \(a\) ở \(n - k\) ngoặc còn lại.` },
        { x: r`Muốn tìm số hạng chứa \(x^m\): viết số hạng tổng quát, gom lũy thừa của \(x\), giải phương trình số mũ bằng \(m\) để tìm \(k\).` },
      ],
      when: r`Tìm hệ số của \(x^m\), số hạng không chứa \(x\), số hạng thứ mấy trong khai triển.`,
    },
    'Tổng các hệ số': {
      from: r`Thay giá trị đặc biệt \(a = b = 1\) vào nhị thức Newton.`,
      when: r`Tính tổng các hệ số, đếm số tập con của một tập \(n\) phần tử.`,
      steps: [
        { t: r`(1 + 1)^n = \sum_{k=0}^{n} C_n^k \cdot 1^{n-k}\cdot 1^k = \sum_{k=0}^{n} C_n^k`, x: r`Mỗi số hạng chỉ còn đúng hệ số của nó.` },
        { x: r`Vế trái bằng \(2^n\).` },
        { x: r`Ý nghĩa đếm: \(C_n^k\) là số tập con có \(k\) phần tử. Mỗi phần tử có 2 lựa chọn (lấy hoặc không), nên có \(2^n\) tập con. Hai cách đếm khớp nhau.` },
      ],
    },
  },
  '10-26': {
    'Định nghĩa cổ điển': { from: r`Ý tưởng các kết quả "đồng khả năng", như các mặt xúc xắc cân đối.`, when: r`Phép thử có hữu hạn kết quả, mọi kết quả có khả năng như nhau.` },
    'Tính chất': {
      from: r`Định nghĩa cổ điển và việc \(A\) là tập con của \(\Omega\).`,
      when: r`Kiểm tra kết quả tính xác suất có hợp lí không: luôn nằm trong đoạn \([0;\,1]\).`,
      steps: [
        { x: r`\(A \subset \Omega\) nên \(0 \le n(A) \le n(\Omega)\).` },
        { x: r`Chia cho \(n(\Omega) > 0\): \(0 \le P(A) \le 1\).` },
        { x: r`\(A = \Omega\) (chắc chắn xảy ra): \(P = \frac{n(\Omega)}{n(\Omega)} = 1\). \(A = \varnothing\) (không thể xảy ra): \(P = 0\).` },
      ],
    },
    'Biến cố đối': {
      from: r`\(A\) và \(\overline A\) không có kết quả chung và gộp lại được cả không gian mẫu.`,
      when: r`Khi đếm trường hợp ngược lại dễ hơn, đặc biệt các câu hỏi "ít nhất một".`,
      steps: [
        { x: r`\(\overline A = \Omega \setminus A\): gồm các kết quả không thuộc \(A\).` },
        { t: r`n(A) + n(\overline A) = n(\Omega)`, x: r`Mỗi kết quả của \(\Omega\) thuộc đúng một trong hai tập.` },
        { x: r`Chia hai vế cho \(n(\Omega)\): \(P(A) + P(\overline A) = 1\), nên \(P(\overline A) = 1 - P(A)\).` },
      ],
    },
  },
  '10-27': {
    'Chọn công cụ đếm': { from: r`Hai câu hỏi: có kể thứ tự không, có được lặp lại không.`, when: r`Bước đầu của mọi bài xác suất cổ điển: đếm \(n(\Omega)\) và \(n(A)\).` },
    'Tử và mẫu đếm cùng cách': {
      from: r`Định nghĩa cổ điển đòi hỏi \(A\) là tập con của đúng không gian mẫu \(\Omega\) đã chọn.`,
      when: r`Mọi bài rút bi, chọn người, tung xúc xắc: kiểm tra trước khi chia.`,
      steps: [
        { x: r`Chọn cách mô tả kết quả: có thứ tự hay không. Cách đó quyết định \(\Omega\).` },
        { x: r`\(A\) phải là tập con của chính \(\Omega\), nên \(n(A)\) phải đếm theo cùng cách mô tả.` },
        { x: r`Ví dụ rút 2 bi từ 5 bi: không thứ tự thì \(n(\Omega) = C_5^2 = 10\); có thứ tự thì \(A_5^2 = 20\). Cả tử cũng nhân đôi khi đổi sang có thứ tự, nên tỉ số không đổi nếu đếm nhất quán.` },
        { x: r`Sai thường gặp: mẫu dùng \(A_n^k\), tử dùng \(C_n^k\), kết quả nhỏ đi \(k!\) lần.` },
      ],
    },
    'Biến cố đối cho "ít nhất một"': {
      from: r`Công thức biến cố đối \(P(A) = 1 - P(\overline A)\) của Bài 26.`,
      when: r`Câu hỏi có chữ "ít nhất một", "có ít nhất".`,
      steps: [
        { x: r`\(A\): "có ít nhất một" gồm các trường hợp có 1, có 2, ..., phải đếm và cộng nhiều phần.` },
        { x: r`\(\overline A\): "không có cái nào" chỉ là một trường hợp, đếm một lần.` },
        { x: r`Ví dụ chọn 3 bạn từ 5 nam, 4 nữ, tìm xác suất có ít nhất 1 nữ: \(P(\overline A) = \frac{C_5^3}{C_9^3} = \frac{10}{84}\), nên \(P(A) = 1 - \frac{10}{84} = \frac{37}{42}\).` },
      ],
    },
  },
};
