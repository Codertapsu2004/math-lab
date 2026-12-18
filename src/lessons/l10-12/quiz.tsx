import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Sai số tuyệt đối của số gần đúng \\(a\\) của số đúng \\(\\bar a\\) là', opts: ['\\bar a - a', '|\\bar a - a|', '\\tfrac{|\\bar a - a|}{|a|}', 'a + \\bar a'], ans: 1, sol: '\\Delta_a = |\\bar a - a|.' },
  { q: 'Viết \\(\\bar a = 3{,}25 \\pm 0{,}01\\) nghĩa là', opts: ['3{,}24 \\le \\bar a \\le 3{,}26', '\\bar a = 3{,}26', '3{,}25 \\le \\bar a \\le 3{,}26', '\\bar a < 3{,}25'], ans: 0, sol: 'a - d \\le \\bar a \\le a + d.' },
  { q: 'Quy tròn số \\(12{,}4567\\) đến hàng phần trăm được', opts: ['12{,}45', '12{,}46', '12{,}5', '12{,}457'], ans: 1, sol: '\\text{Chữ số sau hàng phần trăm là 6} \\ge 5.' },
  { q: 'Quy tròn số \\(2\\,841\\,675\\) với độ chính xác \\(d = 300\\) được', opts: ['2\\,841\\,700', '2\\,842\\,000', '2\\,840\\,000', '2\\,841\\,000'], ans: 1, sol: '300 < 1000 \\Rightarrow \\text{quy tròn đến hàng nghìn}.' },
  { q: 'Quy tròn số \\(a = 3{,}1415926\\) với độ chính xác \\(d = 0{,}002\\) được', opts: ['3{,}14', '3{,}142', '3{,}1', '3{,}1416'], ans: 0, sol: '0{,}002 < 0{,}01 \\Rightarrow \\text{hàng phần trăm}.' },
  { q: 'Phép đo \\(200 \\pm 0{,}5\\) m có sai số tương đối không vượt quá', opts: ['0{,}5\\%', '0{,}25\\%', '2{,}5\\%', '0{,}025\\%'], ans: 1, sol: '\\tfrac{0{,}5}{200} = 0{,}0025 = 0{,}25\\%.' },
  { q: 'Biết \\(\\bar a\\) nằm trong đoạn \\([4{,}1;\\,4{,}3]\\). Có thể viết', opts: ['\\bar a = 4{,}2 \\pm 0{,}1', '\\bar a = 4{,}2 \\pm 0{,}2', '\\bar a = 4{,}1 \\pm 0{,}2', '\\bar a = 4{,}3 \\pm 0{,}1'], ans: 0, sol: 'a = \\tfrac{4{,}1 + 4{,}3}{2},\\ d = \\tfrac{4{,}3 - 4{,}1}{2}.' },
  { q: 'Lấy \\(\\sqrt2 \\approx 1{,}41\\). Biết \\(1{,}414 < \\sqrt2 < 1{,}415\\), độ chính xác có thể lấy là', opts: ['0{,}001', '0{,}005', '0{,}01', '0{,}1'], ans: 1, sol: '|\\sqrt2 - 1{,}41| < 1{,}415 - 1{,}41 = 0{,}005.' },
  { q: 'Phép đo nào chính xác hơn: A: \\(50 \\pm 1\\) m; B: \\(5 \\pm 0{,}2\\) m?', opts: ['\\text{A}', '\\text{B}', '\\text{Như nhau}', '\\text{Không so sánh được}'], ans: 0, sol: '\\tfrac{1}{50} = 2\\% < \\tfrac{0{,}2}{5} = 4\\%.' },
  { q: 'Quy tròn \\(0{,}04823\\) đến hàng phần nghìn được', opts: ['0{,}048', '0{,}049', '0{,}05', '0{,}0482'], ans: 0, sol: '\\text{Chữ số sau là 2} < 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-12-best" />;
