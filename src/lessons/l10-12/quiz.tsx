import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Một mảnh vườn hình chữ nhật có hai cạnh đo được \(x = 2{,}56 \pm 0{,}01\) m và \(y = 4{,}2 \pm 0{,}01\) m. Chu vi của mảnh vườn là`, opts: [r`13{,}52 \pm 0{,}04\ \text{m}`, r`13{,}52 \pm 0{,}02\ \text{m}`, r`13{,}52 \pm 0{,}01\ \text{m}`, r`10{,}75 \pm 0{,}04\ \text{m}`], ans: 0, sol: r`P = 2(x + y) = 13{,}52;\ \text{sai số cộng dồn: } 2(0{,}01 + 0{,}01) = 0{,}04.` },
  { lv: 'VD', q: r`Số quy tròn của số gần đúng \(37\,975\,421\) với độ chính xác \(d = 150\) là`, opts: [r`37\,975\,000`, r`37\,975\,400`, r`37\,976\,000`, r`37\,970\,000`], ans: 0, sol: r`d = 150 \text{ ở hàng trăm nên quy tròn đến hàng nghìn.}` },
  { lv: 'VDC', q: r`Một hình vuông có cạnh đo được \(a = 10 \pm 0{,}02\) cm. Sai số tương đối của diện tích \(S \approx 100\ \text{cm}^2\) không vượt quá khoảng`, opts: [r`0{,}4\%`, r`0{,}2\%`, r`0{,}04\%`, r`2\%`], ans: 0, sol: r`9{,}98^2 \approx 99{,}60 \le S \le 10{,}02^2 \approx 100{,}40, \text{ sai số tuyệt đối} \le 0{,}4, \text{ tương đối} \le 0{,}4\%.` },
  { q: 'Quy tròn số \\(2\\,841\\,675\\) với độ chính xác \\(d = 300\\) được', opts: ['2\\,841\\,700', '2\\,842\\,000', '2\\,840\\,000', '2\\,841\\,000'], ans: 1, sol: '300 < 1000 \\Rightarrow \\text{quy tròn đến hàng nghìn}.' },
  { q: 'Quy tròn số \\(a = 3{,}1415926\\) với độ chính xác \\(d = 0{,}002\\) được', opts: ['3{,}14', '3{,}142', '3{,}1', '3{,}1416'], ans: 0, sol: '0{,}002 < 0{,}01 \\Rightarrow \\text{hàng phần trăm}.' },
  { q: 'Phép đo \\(200 \\pm 0{,}5\\) m có sai số tương đối không vượt quá', opts: ['0{,}5\\%', '0{,}25\\%', '2{,}5\\%', '0{,}025\\%'], ans: 1, sol: '\\tfrac{0{,}5}{200} = 0{,}0025 = 0{,}25\\%.' },
  { q: 'Biết \\(\\bar a\\) nằm trong đoạn \\([4{,}1;\\,4{,}3]\\). Có thể viết', opts: ['\\bar a = 4{,}2 \\pm 0{,}1', '\\bar a = 4{,}2 \\pm 0{,}2', '\\bar a = 4{,}1 \\pm 0{,}2', '\\bar a = 4{,}3 \\pm 0{,}1'], ans: 0, sol: 'a = \\tfrac{4{,}1 + 4{,}3}{2},\\ d = \\tfrac{4{,}3 - 4{,}1}{2}.' },
  { q: 'Lấy \\(\\sqrt2 \\approx 1{,}41\\). Biết \\(1{,}414 < \\sqrt2 < 1{,}415\\), trong các số sau, độ chính xác nhỏ nhất có thể lấy là', opts: ['0{,}001', '0{,}005', '0{,}01', '0{,}1'], ans: 1, sol: '|\\sqrt2 - 1{,}41| < 1{,}415 - 1{,}41 = 0{,}005.' },
  { q: 'Phép đo nào chính xác hơn: A: \\(50 \\pm 1\\) m; B: \\(5 \\pm 0{,}2\\) m?', opts: ['\\text{A}', '\\text{B}', '\\text{Như nhau}', '\\text{Không so sánh được}'], ans: 0, sol: '\\tfrac{1}{50} = 2\\% < \\tfrac{0{,}2}{5} = 4\\%.' },
  { q: 'Quy tròn \\(0{,}04823\\) đến hàng phần nghìn được', opts: ['0{,}048', '0{,}049', '0{,}05', '0{,}0482'], ans: 0, sol: '\\text{Chữ số sau là 2} < 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-12-best" />;
