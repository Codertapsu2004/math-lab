/** Lộ trình "Dạng nâng cao": các dạng câu phân loại mức 8+ lặp lại nhiều nhất trong đề thi thử tốt nghiệp THPT 2025–2026.
 *  Mỗi dạng ghép hai phía: kiến thức cơ bản phải vững (bài SGK + công thức) và cách làm dạng nâng cao.
 *  Ví dụ phỏng theo ý tưởng các câu trong đề thi thử (số liệu và lời văn soạn lại), đáp số đã tính lại.
 *  Chuỗi dùng $…$ cho công thức trong dòng. */
export type AdvEx = { src: string; href: string; q: string; hint: string;
  /** Câu trả lời ngắn (Phần III) có ans, tol; câu đúng sai (Phần II) có 4 ý trong tf. */
  ans?: number; tol?: number; unit?: string; tf?: [string, boolean][]; sol: string[]; fig?: string; solFig?: string };
export type Adv = {
  slug: string; n: number; t: string; short: string; freq: string; seen: string;
  lessons: string[]; formulas: { k: string; tex: string }[]; know: string[];
  sign: string[]; think: string[]; steps: string[]; traps: string[]; ex: AdvEx[];
};

const TM = 'https://toanmath.com/';

export const ADV: Adv[] = [
  {
    slug: 'xac-suat', n: 1, t: 'Xác suất có điều kiện, toàn phần và Bayes', short: 'Xác suất có điều kiện',
    freq: '9 trên 39 bài vận dụng đọc được', seen: 'Câu chặn điểm 9–10 ở Phần III, có khi là ý d của Phần II.',
    lessons: ['10-26', '11-28', '11-29', '11-30', '12-18', '12-19'],
    formulas: [
      { k: 'Xác suất có điều kiện', tex: 'P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}' },
      { k: 'Công thức nhân', tex: 'P(A\\cap B)=P(B)\\cdot P(A\\mid B)' },
      { k: 'Xác suất toàn phần', tex: 'P(A)=P(B)P(A\\mid B)+P(\\overline B)P(A\\mid \\overline B)' },
      { k: 'Bayes', tex: 'P(B\\mid A)=\\dfrac{P(B)P(A\\mid B)}{P(A)}' },
      { k: 'Biến cố đối', tex: 'P(\\text{ít nhất một})=1-P(\\text{không có cái nào})' },
    ],
    know: ['Phân biệt biến cố giao, biến cố hợp, biến cố độc lập.', 'Tính xác suất cổ điển bằng đếm: số kết quả thuận lợi chia số kết quả có thể.'],
    sign: ['Đề có cụm "biết rằng…", "nếu đã…", "trong số những người…".', 'Có hai tầng: một sự việc xảy ra trước (chọn hộp, có bệnh, bấm giỏ hàng) rồi mới đến kết quả quan sát được.', 'Đề cho tỉ lệ phần trăm theo từng nhóm.'],
    think: ['Sự việc nào xảy ra trước, sự việc nào quan sát được sau? Đó là tầng 1 và tầng 2 của sơ đồ cây.', 'Đề hỏi xác suất "xuôi" (từ nguyên nhân ra kết quả) hay "ngược" (biết kết quả, hỏi nguyên nhân)? Hỏi ngược là Bayes.', 'Chữ "biết rằng" đứng trước biến cố nào? Biến cố đó nằm ở mẫu số.'],
    steps: ['Đặt tên biến cố bằng chữ, viết rõ mỗi chữ nghĩa là gì.', 'Vẽ sơ đồ cây: tầng 1 là các nguyên nhân, tầng 2 là kết quả; ghi xác suất lên từng nhánh.', 'Nhân dọc theo nhánh để được xác suất giao; cộng các nhánh cùng kết quả để được xác suất toàn phần.', 'Hỏi ngược thì lấy nhánh cần tìm chia cho tổng các nhánh cùng kết quả.', 'Giữ phân số đến cuối, chỉ làm tròn ở bước ghi đáp số.'],
    traps: ['Nhầm $P(A\\mid B)$ với $P(B\\mid A)$.', 'Quên nhánh "không xảy ra" khi tính toàn phần.', 'Làm tròn ở bước giữa nên lệch ở chữ số cuối.'],
    ex: [
      {
        src: 'Phỏng theo câu bán hàng livestream, đề liên trường THPT Nghệ An lần 5 (2026)', href: TM + '2026/06/de-thi-thu-tn-thpt-2026-lan-5-mon-toan-lien-truong-thpt-nghe-an.html',
        q: 'Trong một buổi livestream, 40% người xem bấm vào giỏ hàng. Người đã bấm giỏ hàng thì 75% chốt đơn; người không bấm thì chỉ 15% chốt đơn. Chọn ngẫu nhiên một người xem.',
        tf: [
          ['Xác suất người đó không bấm vào giỏ hàng là 0,6.', true],
          ['Biết người đó không bấm vào giỏ hàng, xác suất người đó chốt đơn là 0,85.', false],
          ['Xác suất người đó chốt đơn là 0,39.', true],
          ['Biết người đó đã chốt đơn, xác suất người đó đã bấm vào giỏ hàng lớn hơn 0,8.', false],
        ],
        hint: 'Ý d là câu hỏi ngược: biết đã chốt đơn, hỏi có bấm giỏ hàng không.',
        sol: ['Gọi $G$: "bấm giỏ hàng", $C$: "chốt đơn". Ta có $P(G)=0,4$, $P(C\\mid G)=0,75$, $P(C\\mid \\overline G)=0,15$.', 'a) Đúng: $P(\\overline G)=1-0,4=0,6$. b) Sai: $P(C\\mid \\overline G)=0,15$.', 'Nhánh bấm rồi chốt: $0,4\\cdot 0,75=0,3$. Nhánh không bấm mà chốt: $0,6\\cdot 0,15=0,09$.', 'c) Đúng. Xác suất toàn phần: $P(C)=0,3+0,09=0,39$.', 'd) Sai. Bayes: $P(G\\mid C)=\\dfrac{0,3}{0,39}\\approx 0,77<0,8$.'],
      },
      {
        src: 'Phỏng theo câu hai hệ thống kiểm định, đề THPT chuyên Trần Đại Nghĩa, TP.HCM (2026)', href: TM + '2026/06/de-thi-thu-tn-thpt-2026-mon-toan-truong-thpt-chuyen-tran-dai-nghia-tp-hcm.html',
        q: 'Một nhà máy có 5% sản phẩm lỗi. Hai hệ thống A và B kiểm tra độc lập. Với sản phẩm lỗi, A báo lỗi với xác suất 0,9 và B với xác suất 0,8. Với sản phẩm tốt, A báo nhầm là lỗi với xác suất 0,1 và B với xác suất 0,05. Một sản phẩm bị cả hai hệ thống báo lỗi. Xác suất nó thực ra là sản phẩm tốt bằng bao nhiêu (làm tròn đến hàng phần trăm)?',
        ans: 0.12, tol: 0.006, hint: 'Hai hệ thống độc lập nên xác suất cùng báo lỗi là tích hai xác suất, tính riêng cho sản phẩm lỗi và sản phẩm tốt.',
        sol: ['Cùng báo lỗi khi sản phẩm lỗi: $0,9\\cdot 0,8=0,72$. Khi sản phẩm tốt: $0,1\\cdot 0,05=0,005$.', 'Nhánh lỗi: $0,05\\cdot 0,72=0,036$. Nhánh tốt: $0,95\\cdot 0,005=0,00475$.', '$P(\\text{tốt}\\mid \\text{cùng báo lỗi})=\\dfrac{0,00475}{0,036+0,00475}\\approx 0,12$.', 'Nhận xét: dù cả hai cùng báo lỗi, vẫn có khoảng 12% là sản phẩm tốt, vì sản phẩm tốt chiếm rất đông.'],
      },
    ],
  },
  {
    slug: 'toi-uu', n: 2, t: 'Tối ưu thực tế bằng đạo hàm', short: 'Tối ưu bằng đạo hàm',
    freq: '7 trên 39 bài', seen: 'Phần III, thường là bài chi phí, quãng đường, thời gian hoặc thể tích.',
    lessons: ['11-31', '11-32', '12-1', '12-2', '12-5'],
    formulas: [
      { k: 'Đạo hàm căn', tex: '\\left(\\sqrt{u}\\right)\'=\\dfrac{u\'}{2\\sqrt{u}}' },
      { k: 'Điểm có thể đạt cực trị', tex: 'f\'(x)=0\\ \\text{hoặc}\\ f\'(x)\\ \\text{không xác định}' },
      { k: 'GTLN, GTNN trên đoạn', tex: '\\max_{[a;b]} f=\\max\\{f(a),f(b),f(x_i)\\}' },
      { k: 'Pythagore cho đoạn chéo', tex: 'd=\\sqrt{x^2+h^2}' },
    ],
    know: ['Lập bảng biến thiên và đọc giá trị lớn nhất, nhỏ nhất.', 'Biểu diễn diện tích, thể tích, quãng đường theo một biến.'],
    sign: ['Đề hỏi "chi phí ít nhất", "thời gian ngắn nhất", "thể tích lớn nhất".', 'Có một điểm chưa biết vị trí trên bờ, trên cạnh hoặc trên đường.'],
    think: ['Đại lượng nào tự chọn được? Đó là biến $x$.', 'Mọi độ dài khác có viết được theo $x$ không? Đoạn chéo thường là cạnh huyền.', '$x$ được phép chạy từ đâu đến đâu?', 'Đề hỏi giá trị của $x$ hay giá trị nhỏ nhất của chi phí?'],
    steps: ['Vẽ hình, đặt biến $x$ và ghi miền xác định.', 'Viết hàm cần tối ưu $f(x)$.', 'Giải $f\'(x)=0$, giữ nghiệm nằm trong miền.', 'So sánh $f$ tại nghiệm đó và hai đầu mút.', 'Trả lời đúng đại lượng đề hỏi, đúng đơn vị.'],
    traps: ['Quên kiểm tra đầu mút.', 'Lẫn km/h với phút, triệu với nghìn.', 'Ghi giá trị $x$ trong khi đề hỏi chi phí.'],
    ex: [
      {
        src: 'Phỏng theo câu đường ống ra đảo, đề liên trường THPT Nghệ An (tháng 5/2026)', href: TM + '2026/05/de-thi-thu-tot-nghiep-thpt-nam-2026-mon-toan-lien-truong-thpt-nghe-an.html',
        fig: 'nc-ong-nuoc',
        q: 'Một hòn đảo cách bờ biển (coi là đường thẳng) 3 km, chân đường vuông góc từ đảo xuống bờ là H. Nhà máy nước nằm trên bờ, cách H 8 km. Ống trên bờ giá 50 triệu đồng/km, ống dưới nước giá 130 triệu đồng/km. Ống đi dọc bờ đến điểm M rồi đi thẳng ra đảo. Chi phí ít nhất là bao nhiêu triệu đồng?',
        ans: 760, tol: 0.6, unit: 'triệu đồng', hint: 'Đặt $x=HM$. Đoạn dưới nước dài $\\sqrt{x^2+9}$.',
        sol: ['Đặt $x=HM$ với $0\\le x\\le 8$. Chi phí $C(x)=50(8-x)+130\\sqrt{x^2+9}$.', '$C\'(x)=-50+\\dfrac{130x}{\\sqrt{x^2+9}}=0\\Rightarrow 130x=50\\sqrt{x^2+9}\\Rightarrow 144x^2=225\\Rightarrow x=1,25$.', '$C(1,25)=50\\cdot 6,75+130\\cdot 3,25=337,5+422,5=760$. So với $C(0)=790$ và $C(8)\\approx 1110,7$.', 'Chi phí ít nhất là 760 triệu đồng.'],
      },
      {
        src: 'Phỏng theo câu chạy rồi bơi, đề Sở GD&ĐT Sơn La lần 5 (2025)', href: TM + '2025/06/de-thi-thu-tot-nghiep-thpt-2025-mon-toan-lan-5-so-gddt-son-la.html',
        fig: 'nc-chay-boi',
        q: 'Một người đứng ở A trên bờ hồ thẳng, cần đến phao B cách bờ 0,3 km. Hình chiếu của B lên bờ cách A 2 km. Người đó chạy trên bờ 10 km/h rồi bơi thẳng ra phao 2 km/h. Thời gian ngắn nhất là bao nhiêu phút (làm tròn đến hàng phần mười)?',
        ans: 20.8, tol: 0.06, unit: 'phút', hint: 'Đặt $x$ là khoảng cách từ điểm xuống nước đến hình chiếu của B.',
        sol: ['Đặt $x$ (km) là khoảng cách từ điểm xuống nước đến hình chiếu của B, $0\\le x\\le 2$.', '$T(x)=\\dfrac{2-x}{10}+\\dfrac{\\sqrt{x^2+0,09}}{2}$ (giờ).', '$T\'(x)=-\\dfrac1{10}+\\dfrac{x}{2\\sqrt{x^2+0,09}}=0\\Rightarrow 5x=\\sqrt{x^2+0,09}\\Rightarrow x=\\dfrac{0,3}{\\sqrt{24}}\\approx 0,061$.', '$T\\approx 0,3470$ giờ $\\approx 20,8$ phút.'],
      },
    ],
  },
  {
    slug: 'to-hop', n: 3, t: 'Đếm tổ hợp có ràng buộc', short: 'Đếm tổ hợp',
    freq: '5 trên 39 bài', seen: 'Câu điền số khó nhất, như câu chặn điểm 10 của đề chính thức 2026.',
    lessons: ['10-23', '10-24'],
    formulas: [
      { k: 'Chia kẹo Euler', tex: 'x_1+\\dots+x_k=n,\\ x_i\\ge 0:\\ \\binom{n+k-1}{k-1}\\ \\text{cách}' },
      { k: 'Bao hàm – loại trừ', tex: '|A\\cup B|=|A|+|B|-|A\\cap B|' },
      { k: 'Tổ hợp, chỉnh hợp', tex: '\\binom nk=\\dfrac{n!}{k!(n-k)!},\\quad A_n^k=\\dfrac{n!}{(n-k)!}' },
      { k: 'Tô màu dãy kề nhau khác màu', tex: 'k\\cdot (k-1)^{n-1}' },
    ],
    know: ['Quy tắc cộng khi chia trường hợp, quy tắc nhân khi làm theo công đoạn.', 'Phân biệt có thứ tự (chỉnh hợp) và không thứ tự (tổ hợp).'],
    sign: ['Có điều kiện chặn: "mỗi người từ … đến …", "ít nhất", "không quá".', 'Có điều kiện vị trí: "hai ghế kề nhau", "không đứng cạnh nhau".', 'Có điều kiện ràng buộc: "chọn A thì phải chọn B".'],
    think: ['Các đồ vật giống nhau hay khác nhau? Giống nhau thường là bài chia kẹo.', 'Chặn dưới thì đổi biến để bỏ đi; chặn trên thì đếm phần vượt rồi trừ.', 'Đếm trực tiếp khó thì đếm phần bù có dễ hơn không?', 'Đếm lần lượt từng vị trí, mỗi vị trí còn bao nhiêu lựa chọn?'],
    steps: ['Viết bài toán thành phương trình hoặc dãy vị trí.', 'Đổi biến $y=x-a$ để mọi biến bắt đầu từ 0.', 'Đếm tất cả bằng chia kẹo, trừ các trường hợp vượt chặn trên (bao hàm – loại trừ).', 'Kiểm tra lại bằng một trường hợp nhỏ dễ đếm tay.'],
    traps: ['Đếm trùng khi chia trường hợp chồng lên nhau.', 'Quên trường hợp lấy 0 phần tử.', 'Dùng chỉnh hợp khi thứ tự không quan trọng.'],
    ex: [
      {
        src: 'Phỏng theo câu phân phối hàng, đề liên trường THPT Nghệ An lần 5 (2026)', href: TM + '2026/06/de-thi-thu-tn-thpt-2026-lan-5-mon-toan-lien-truong-thpt-nghe-an.html',
        q: 'Một hợp tác xã chia 30 thùng hàng giống nhau cho 4 cửa hàng, mỗi cửa hàng nhận từ 5 đến 10 thùng. Có bao nhiêu cách chia?',
        ans: 146, tol: 0.4, unit: 'cách', hint: 'Đặt $y_i=x_i-5$ thì $0\\le y_i\\le 5$ và tổng $y_i$ bằng 10.',
        sol: ['Đặt $y_i=x_i-5$: $y_1+y_2+y_3+y_4=10$ với $0\\le y_i\\le 5$.', 'Không chặn trên: $\\binom{13}{3}=286$ cách.', 'Có một $y_i\\ge 6$: đặt $z_i=y_i-6$, tổng còn 4, có $\\binom 73=35$ cách; nhân 4 vị trí được 140.', 'Hai biến cùng $\\ge 6$ thì tổng $\\ge 12>10$, không có. Đáp số $286-140=146$.'],
      },
      {
        src: 'Phỏng theo câu xếp mã đề, đề THPT chuyên Lê Hồng Phong, TP.HCM (2026)', href: TM + '2026/05/de-thi-thu-tn-thpt-2026-mon-toan-truong-thpt-chuyen-le-hong-phong-tp-hcm.html',
        q: 'Một dãy 8 ghế thẳng hàng. Mỗi ghế được phát một trong 3 mã đề sao cho hai ghế kề nhau luôn khác mã. Có bao nhiêu cách phát đề?',
        ans: 384, tol: 0.4, unit: 'cách', hint: 'Ghế đầu có 3 lựa chọn; mỗi ghế sau chỉ cần khác ghế ngay trước.',
        sol: ['Ghế 1: 3 cách.', 'Mỗi ghế từ 2 đến 8 chỉ cần khác mã ghế ngay trước: 2 cách mỗi ghế.', 'Số cách: $3\\cdot 2^7=384$.', 'Mở rộng: nếu ghế xếp thành vòng tròn thì phải trừ thêm trường hợp ghế đầu trùng ghế cuối. Đây là phần làm đề khó hơn.'],
      },
    ],
  },
  {
    slug: 'oxyz', n: 4, t: 'Hình không gian và Oxyz trong bối cảnh thực', short: 'Oxyz thực tế',
    freq: '5 trên 39 bài', seen: 'Phần III và ý c, d của câu đúng/sai về tọa độ.',
    lessons: ['11-27', '12-6', '12-7', '12-8', '12-14', '12-15', '12-17'],
    formulas: [
      { k: 'Vị trí theo thời gian', tex: 'M(t)=M_0+t\\cdot \\vec v' },
      { k: 'Khoảng cách hai điểm', tex: 'AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}' },
      { k: 'Khoảng cách điểm – mặt phẳng', tex: 'd=\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}' },
      { k: 'Mặt cầu', tex: '(x-a)^2+(y-b)^2+(z-c)^2=R^2' },
    ],
    know: ['Viết phương trình mặt phẳng, đường thẳng, mặt cầu.', 'Tích vô hướng để kiểm tra vuông góc.'],
    sign: ['Máy bay, drone, tia sáng, cảm biến, mái nhà, bể nước.', 'Đề hỏi "khi nào", "gần nhất", "bán kính đường tròn tiếp điểm".'],
    think: ['Đặt gốc tọa độ ở đâu để nhiều tọa độ bằng 0 nhất?', 'Có chuyển động không? Nếu có, viết vị trí theo $t$.', 'Bình phương khoảng cách theo $t$ thường là hàm bậc hai, dùng đỉnh parabol hoặc giải phương trình.', 'Tiếp xúc với mặt cầu nghĩa là vuông góc với bán kính tại tiếp điểm.'],
    steps: ['Dựng hệ trục và đổi mọi đơn vị về cùng một loại.', 'Viết tọa độ các điểm, hoặc vị trí theo $t$ nếu có chuyển động.', 'Lập biểu thức (khoảng cách, tích vô hướng) và giải.', 'Kiểm tra điều kiện thực tế: $t\\ge 0$, điểm nằm trong vùng cho phép.'],
    traps: ['Lẫn dm với cm, phút với giây.', 'Quên lấy căn ở bước cuối.', 'Chọn nghiệm $t$ lớn trong khi đề hỏi "lần đầu tiên".'],
    ex: [
      {
        src: 'Phỏng theo câu hai máy bay, đề khảo sát Sở GD&ĐT Ninh Bình lần 4 (2026)', href: TM + '2026/05/de-khao-sat-toan-12-lan-4-nam-2025-2026-so-gddt-ninh-binh.html',
        fig: 'nc-may-bay',
        q: 'Trong hệ tọa độ (km), máy bay A ở vị trí $(8t;\\ 6t;\\ 10)$ và máy bay B ở vị trí $(100-6t;\\ 8t;\\ 9)$ sau $t$ phút. Sau bao nhiêu phút thì khoảng cách giữa hai máy bay lần đầu bằng 20 km (làm tròn đến hàng phần mười)?',
        ans: 6.0, tol: 0.06, unit: 'phút', hint: 'Viết vectơ $\\overrightarrow{AB}$ theo $t$ rồi cho $AB^2=400$.',
        sol: ['$\\overrightarrow{AB}=(100-14t;\\ 2t;\\ -1)$.', '$AB^2=(100-14t)^2+4t^2+1=400\\Leftrightarrow 200t^2-2800t+9601=0$.', 'Hai nghiệm $t\\approx 6,0$ và $t\\approx 8,0$. "Lần đầu" lấy nghiệm nhỏ.', 'Đáp số: khoảng 6,0 phút (360 giây).'],
      },
      {
        src: 'Phỏng theo câu đèn và mặt cầu, đề liên trường THPT chuyên Đà Nẵng lần 3 (2026)', href: TM + '2026/06/de-thi-thu-tn-thpt-2026-mon-toan-lan-3-lien-truong-thpt-chuyen-da-nang.html',
        fig: 'nc-den-cau',
        q: 'Quả cầu có phương trình $x^2+y^2+z^2=9$. Một bóng đèn đặt tại $M(t;\\ t;\\ 6)$. Các tia sáng tiếp xúc quả cầu chạm nó theo một đường tròn nằm trong một mặt phẳng. Biết mặt phẳng đó đi qua $D(2;\\ 0;\\ 1)$. Tính $OM$ (làm tròn đến hàng phần trăm).',
        ans: 6.36, tol: 0.006, hint: 'Tiếp điểm $T$ thỏa $\\overrightarrow{OT}\\perp\\overrightarrow{MT}$, suy ra $\\overrightarrow{OT}\\cdot\\overrightarrow{OM}=R^2$.',
        sol: ['Tiếp điểm $T$ có $\\overrightarrow{OT}\\perp \\overrightarrow{MT}$ nên $\\overrightarrow{OT}\\cdot\\overrightarrow{OM}=OT^2=9$.', 'Vậy mọi tiếp điểm nằm trên mặt phẳng $tx+ty+6z=9$.', 'Mặt phẳng qua $D(2;0;1)$: $2t+6=9\\Rightarrow t=1,5$.', '$OM=\\sqrt{1,5^2+1,5^2+36}=\\sqrt{40,5}\\approx 6,36$.'],
      },
    ],
  },
  {
    slug: 'quy-hoach', n: 5, t: 'Quy hoạch tuyến tính', short: 'Quy hoạch tuyến tính',
    freq: '4 trên 39 bài', seen: 'Phần III, bài lợi nhuận hoặc chi phí với hai đại lượng.',
    lessons: ['10-3', '10-4'],
    formulas: [
      { k: 'Miền nghiệm', tex: 'ax+by\\le c\\ \\text{là nửa mặt phẳng bờ}\\ ax+by=c' },
      { k: 'Định lí đỉnh', tex: 'F=px+qy\\ \\text{đạt max, min tại một đỉnh của miền}' },
    ],
    know: ['Biểu diễn miền nghiệm của hệ bất phương trình bậc nhất hai ẩn.', 'Tìm giao điểm hai đường thẳng.'],
    sign: ['Hai loại sản phẩm, hai loại gói, hai ca làm việc.', 'Mỗi loại tiêu tốn tài nguyên khác nhau, tài nguyên có giới hạn.'],
    think: ['Hai ẩn là gì? Thường là số lượng mỗi loại.', 'Mỗi tài nguyên cho một bất phương trình; còn ràng buộc ẩn không âm và giới hạn trên.', 'Lời giải có cần là số nguyên không?'],
    steps: ['Lập bảng: hàng là loại sản phẩm, cột là tài nguyên và lợi nhuận.', 'Viết hệ bất phương trình và hàm mục tiêu.', 'Vẽ miền nghiệm, tìm tọa độ các đỉnh.', 'Tính hàm mục tiêu tại từng đỉnh, chọn giá trị lớn nhất hoặc nhỏ nhất.'],
    traps: ['Bỏ sót ràng buộc $x\\ge 0$, $y\\ge 0$ hoặc giới hạn trên.', 'Đỉnh có tọa độ lẻ trong khi số sản phẩm phải nguyên.'],
    ex: [
      {
        src: 'Phỏng theo câu thực phẩm bổ sung, đề THPT chuyên ĐH Vinh lần 2 (2025)', href: TM + '2025/06/de-thi-thu-tn-thpt-2025-mon-toan-lan-2-truong-thpt-chuyen-dh-vinh-nghe-an.html',
        solFig: 'nc-mien-goi',
        q: 'Gói X chứa 3 đơn vị canxi, 1 đơn vị sắt, 2 đơn vị vitamin, giá 8 nghìn đồng. Gói Y chứa 1 đơn vị canxi, 2 đơn vị sắt, 2 đơn vị vitamin, giá 6 nghìn đồng. Mỗi ngày cần ít nhất 9 đơn vị canxi, 8 đơn vị sắt và 10 đơn vị vitamin, mỗi loại dùng không quá 12 gói. Chi phí mỗi ngày ít nhất là bao nhiêu nghìn đồng?',
        ans: 34, tol: 0.4, unit: 'nghìn đồng', hint: 'Ba đường biên $3x+y=9$, $x+2y=8$, $x+y=5$ cùng đi qua một điểm.',
        sol: ['Gọi $x$, $y$ là số gói X, Y. Ràng buộc: $3x+y\\ge 9$, $x+2y\\ge 8$, $2x+2y\\ge 10$, $0\\le x,y\\le 12$.', 'Hàm chi phí $F=8x+6y$.', 'Các đỉnh của miền: $(0;9)$, $(2;3)$, $(8;0)$, $(12;0)$, $(12;12)$, $(0;12)$.', '$F(0;9)=54$, $F(2;3)=34$, $F(8;0)=64$; các đỉnh còn lại lớn hơn. Chi phí ít nhất 34 nghìn đồng với 2 gói X và 3 gói Y.'],
      },
      {
        src: 'Phỏng theo câu lợi nhuận hai máy, đề khảo sát Sở GD&ĐT Thanh Hóa lần 2 (2025)', href: TM + '2025/04/de-khao-sat-chat-luong-toan-12-lan-2-nam-2024-2025-so-gddt-thanh-hoa.html',
        solFig: 'nc-mien-may',
        q: 'Sản phẩm A cần 2 giờ máy I và 1 giờ máy II, lãi 3 triệu đồng. Sản phẩm B cần 1 giờ máy I và 2 giờ máy II, lãi 4 triệu đồng. Mỗi tuần máy I chạy tối đa 40 giờ, máy II tối đa 50 giờ. Lợi nhuận lớn nhất mỗi tuần là bao nhiêu triệu đồng?',
        ans: 110, tol: 0.4, unit: 'triệu đồng', hint: 'Đỉnh quan trọng là giao của $2x+y=40$ và $x+2y=50$.',
        sol: ['Ràng buộc: $2x+y\\le 40$, $x+2y\\le 50$, $x,y\\ge 0$. Hàm lợi nhuận $F=3x+4y$.', 'Các đỉnh: $(0;0)$, $(20;0)$, $(0;25)$ và giao điểm $(10;20)$.', '$F=0;\\ 60;\\ 100;\\ 110$.', 'Lợi nhuận lớn nhất 110 triệu đồng với 10 sản phẩm A và 20 sản phẩm B.'],
      },
    ],
  },
  {
    slug: 'tich-phan', n: 6, t: 'Tích phân và tốc độ biến thiên cho vật thể', short: 'Tích phân, vật thể',
    freq: '3 trên 39 bài', seen: 'Phần III: dung tích bình, thể tích khối tròn xoay, tốc độ nước dâng.',
    lessons: ['11-31', '12-11', '12-12', '12-13'],
    formulas: [
      { k: 'Thể tích quay quanh Ox', tex: 'V=\\pi\\int_a^b f^2(x)\\,dx' },
      { k: 'Thể tích theo thiết diện', tex: 'V=\\int_a^b S(x)\\,dx' },
      { k: 'Tốc độ nước dâng', tex: '\\dfrac{dV}{dt}=S(h)\\cdot\\dfrac{dh}{dt}' },
      { k: 'Đổi đơn vị', tex: '1\\ \\text{lít}=1\\ \\text{dm}^3=1000\\ \\text{cm}^3' },
    ],
    know: ['Tìm phương trình parabol, elip qua điểm và điều kiện tiếp xúc.', 'Tính tích phân đa thức.'],
    sign: ['Bình hoa, chậu, bồn, cốc có thành cong.', 'Đề hỏi dung tích (lít) hoặc mực nước dâng nhanh bao nhiêu.'],
    think: ['Trục quay là trục nào? Đặt trục tọa độ trùng trục quay.', 'Đường cong là gì, đi qua những điểm nào? Từ đó tìm hệ số.', 'Bài tốc độ dâng: thể tích là hàm của mực nước $h$, đạo hàm theo thời gian.'],
    steps: ['Đặt hệ trục, viết phương trình đường sinh từ dữ kiện.', 'Lập công thức thể tích theo tích phân.', 'Tính, rồi đổi sang đơn vị đề hỏi.', 'Bài tốc độ: tìm $V(h)$, đạo hàm, thay $h$ và lưu lượng.'],
    traps: ['Quay quanh Oy mà vẫn dùng công thức quay quanh Ox.', 'Quên đổi cm³ sang lít.'],
    ex: [
      {
        src: 'Phỏng theo câu chậu thiết diện parabol, đề THPT chuyên Lê Hồng Phong, TP.HCM (2026)', href: TM + '2026/05/de-thi-thu-tn-thpt-2026-mon-toan-truong-thpt-chuyen-le-hong-phong-tp-hcm.html',
        fig: 'nc-chau',
        q: 'Một chậu có lòng là mặt tròn xoay tạo bởi parabol $y=\\dfrac{x^2}{10}$ (cm) quay quanh trục Oy. Nước chảy vào chậu 2 lít mỗi phút. Khi mực nước cao 10 cm, mực nước dâng với tốc độ bao nhiêu cm/phút (làm tròn đến hàng phần trăm)?',
        ans: 6.37, tol: 0.006, unit: 'cm/phút', hint: 'Mặt nước ở độ cao $y$ là hình tròn bán kính $x$ với $x^2=10y$.',
        sol: ['Ở độ cao $y$, mặt cắt là hình tròn có $x^2=10y$, diện tích $10\\pi y$.', '$V(h)=\\int_0^h 10\\pi y\\,dy=5\\pi h^2$ (cm³).', '$\\dfrac{dV}{dt}=10\\pi h\\cdot\\dfrac{dh}{dt}=2000$ cm³/phút.', 'Tại $h=10$: $\\dfrac{dh}{dt}=\\dfrac{2000}{100\\pi}\\approx 6,37$ cm/phút.'],
      },
      {
        src: 'Phỏng theo câu bình hoa tròn xoay, đề THPT Gia Định, TP.HCM (2026)', href: TM + '2026/05/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-truong-thpt-gia-dinh-tp-hcm.html',
        fig: 'nc-binh',
        q: 'Một bình hoa cao 20 cm có thành là mặt tròn xoay tạo bởi đường $y=6-\\dfrac{(x-10)^2}{50}$ với $0\\le x\\le 20$ (cm) quay quanh trục Ox (trục của bình). Dung tích của bình là bao nhiêu lít (làm tròn đến hàng phần trăm)?',
        ans: 1.81, tol: 0.006, unit: 'lít', hint: 'Đặt $u=x-10$ cho tích phân gọn hơn.',
        sol: ['$V=\\pi\\int_0^{20}\\left(6-\\dfrac{(x-10)^2}{50}\\right)^2dx$. Đặt $u=x-10$, $u$ chạy từ $-10$ đến $10$.', '$\\left(6-\\dfrac{u^2}{50}\\right)^2=36-\\dfrac{6u^2}{25}+\\dfrac{u^4}{2500}$.', 'Tích phân: $720-160+16=576$, nên $V=576\\pi\\approx 1809,6$ cm³.', 'Đổi đơn vị: khoảng 1,81 lít.'],
      },
    ],
  },
  {
    slug: 'cap-so', n: 7, t: 'Cấp số, giới hạn và lãi kép', short: 'Cấp số, lãi kép',
    freq: '4 trên 39 bài', seen: 'Phần III: hình lặp vô hạn, chia phần theo quy luật, gửi tiết kiệm nhiều lần.',
    lessons: ['11-5', '11-6', '11-7', '11-15', '11-18'],
    formulas: [
      { k: 'Cấp số cộng', tex: 'u_n=u_1+(n-1)d,\\quad S_n=\\dfrac{n(u_1+u_n)}{2}' },
      { k: 'Cấp số nhân', tex: 'u_n=u_1q^{n-1},\\quad S_n=u_1\\dfrac{1-q^n}{1-q}' },
      { k: 'Tổng vô hạn', tex: 'S=\\dfrac{u_1}{1-q}\\quad (|q|<1)' },
      { k: 'Lãi kép', tex: 'A=A_0(1+r)^n' },
    ],
    know: ['Nhận ra dãy cộng thêm một số (cấp số cộng) hay nhân với một số (cấp số nhân).', 'Tính giới hạn của $q^n$ khi $|q|<1$.'],
    sign: ['Hình lặp: mỗi bước thêm hoặc bớt theo tỉ lệ.', 'Gửi tiết kiệm nhiều lần, mỗi lần một số tiền khác nhau.'],
    think: ['Viết ba số hạng đầu: chúng hơn kém nhau một số hay gấp nhau một số?', 'Mỗi bước có bao nhiêu phần mới, mỗi phần nhỏ đi bao nhiêu lần?', 'Mỗi khoản tiền gửi nằm trong ngân hàng bao nhiêu kì?'],
    steps: ['Tính tay bước 1, 2, 3.', 'Tìm công bội hoặc công sai.', 'Áp dụng công thức tổng (hữu hạn hoặc vô hạn).', 'Bài lãi kép: tính riêng từng khoản rồi cộng.'],
    traps: ['Nhầm số kì lãi của khoản gửi sau cùng.', 'Quên phần ban đầu khi cộng tổng diện tích.'],
    ex: [
      {
        src: 'Phỏng theo câu bông tuyết Koch, đề liên trường THPT chuyên Đà Nẵng lần 3 (2026)', href: TM + '2026/06/de-thi-thu-tn-thpt-2026-mon-toan-lan-3-lien-truong-thpt-chuyen-da-nang.html',
        q: 'Bắt đầu từ tam giác đều cạnh 9 cm. Mỗi bước, trên một phần ba giữa của mỗi cạnh hiện có, dựng ra phía ngoài một tam giác đều nhỏ. Lặp mãi. Diện tích giới hạn của hình là bao nhiêu cm² (làm tròn đến hàng phần mười)?',
        ans: 56.1, tol: 0.06, unit: 'cm²', hint: 'Bước $n$ thêm $3\\cdot 4^{n-1}$ tam giác, mỗi tam giác có diện tích $S_0/9^n$.',
        sol: ['$S_0=\\dfrac{81\\sqrt3}{4}$. Bước 1 thêm 3 tam giác, mỗi tam giác $\\dfrac{S_0}{9}$.', 'Bước $n$ thêm $3\\cdot 4^{n-1}$ tam giác, mỗi tam giác $\\dfrac{S_0}{9^n}$: cấp số nhân với $u_1=\\dfrac{S_0}{3}$, $q=\\dfrac49$.', 'Tổng phần thêm: $\\dfrac{S_0/3}{1-4/9}=\\dfrac{3S_0}{5}$.', 'Diện tích giới hạn: $\\dfrac{8S_0}{5}=\\dfrac{162\\sqrt3}{5}\\approx 56,1$ cm².'],
      },
      {
        src: 'Phỏng theo câu gửi tiết kiệm nhiều lần, đề khảo sát Sở GD&ĐT Hải Phòng lần 2 (2025)', href: TM + '2025/05/de-khao-sat-tot-nghiep-thpt-2025-mon-toan-lan-2-so-gddt-hai-phong.html',
        q: 'Đầu mỗi năm, bạn An gửi thêm vào ngân hàng lần lượt 10, 20, 30, 40, 50 triệu đồng (5 năm liền), lãi kép 6% mỗi năm. Cuối năm thứ 5, An có bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?',
        ans: 172.3, tol: 0.06, unit: 'triệu đồng', hint: 'Khoản gửi đầu năm thứ $k$ được tính lãi $6-k$ năm.',
        sol: ['Khoản gửi đầu năm $k$ (số tiền $10k$) được tính lãi $6-k$ năm.', 'Tổng: $10\\cdot 1,06^5+20\\cdot 1,06^4+30\\cdot 1,06^3+40\\cdot 1,06^2+50\\cdot 1,06$.', '$\\approx 13,38+25,25+35,73+44,94+53,00$.', 'Khoảng 172,3 triệu đồng.'],
      },
    ],
  },
];
export const advBySlug = (s: string) => ADV.find(a => a.slug === s);
