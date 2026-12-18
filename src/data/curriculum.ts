/** Mục lục SGK Toán Kết nối tri thức với cuộc sống, lớp 10, 11, 12. */
export type Chap = { n: string; t: string; ls: [number, string][] };
/** Mọi bài đã soạn nằm trong src/lessons/lG-NN, tự nhận ra khi dựng, không phải khai báo tay. */
const MODS = import.meta.glob('../lessons/l*/index.tsx');
export const LESSON_LOADERS: Record<string, () => Promise<unknown>> = Object.fromEntries(Object.entries(MODS).map(([p, f]) => {
  const m = /l(\d+)-(\d+)\//.exec(p)!; return [`${+m[1]}-${+m[2]}`, f];
}));
export const READY: Record<string, string> = Object.fromEntries(Object.keys(LESSON_LOADERS).map(k => [k, `#/bai/${k}`]));
export const readyIn = (g: number) => Object.keys(READY).filter(k => k.startsWith(g + '-')).length;
export const GRADES: Record<number, { color: string; tag: string; chaps: Chap[] }> = {
  10: { color: 'linear-gradient(135deg,#4338ff,#38b6ff)', tag: 'Đại số, hình học phẳng, thống kê, tổ hợp', chaps: [
    { n: 'I', t: 'Mệnh đề và tập hợp', ls: [[1, 'Mệnh đề'], [2, 'Tập hợp và các phép toán trên tập hợp']] },
    { n: 'II', t: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', ls: [[3, 'Bất phương trình bậc nhất hai ẩn'], [4, 'Hệ bất phương trình bậc nhất hai ẩn']] },
    { n: 'III', t: 'Hệ thức lượng trong tam giác', ls: [[5, 'Giá trị lượng giác của một góc từ 0° đến 180°'], [6, 'Hệ thức lượng trong tam giác']] },
    { n: 'IV', t: 'Vectơ', ls: [[7, 'Các khái niệm mở đầu'], [8, 'Tổng và hiệu của hai vectơ'], [9, 'Tích của một vectơ với một số'], [10, 'Vectơ trong mặt phẳng tọa độ'], [11, 'Tích vô hướng của hai vectơ']] },
    { n: 'V', t: 'Các số đặc trưng của mẫu số liệu không ghép nhóm', ls: [[12, 'Số gần đúng và sai số'], [13, 'Các số đặc trưng đo xu thế trung tâm'], [14, 'Các số đặc trưng đo độ phân tán']] },
    { n: 'VI', t: 'Hàm số, đồ thị và ứng dụng', ls: [[15, 'Hàm số'], [16, 'Hàm số bậc hai'], [17, 'Dấu của tam thức bậc hai'], [18, 'Phương trình quy về phương trình bậc hai']] },
    { n: 'VII', t: 'Phương pháp tọa độ trong mặt phẳng', ls: [[19, 'Phương trình đường thẳng'], [20, 'Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách'], [21, 'Đường tròn trong mặt phẳng tọa độ'], [22, 'Ba đường conic']] },
    { n: 'VIII', t: 'Đại số tổ hợp', ls: [[23, 'Quy tắc đếm'], [24, 'Hoán vị, chỉnh hợp và tổ hợp'], [25, 'Nhị thức Newton']] },
    { n: 'IX', t: 'Tính xác suất theo định nghĩa cổ điển', ls: [[26, 'Biến cố và định nghĩa cổ điển của xác suất'], [27, 'Thực hành tính xác suất theo định nghĩa cổ điển']] },
  ] },
  11: { color: 'linear-gradient(135deg,#00a36c,#16c4a8)', tag: 'Lượng giác, dãy số, hình không gian, đạo hàm', chaps: [
    { n: 'I', t: 'Hàm số lượng giác và phương trình lượng giác', ls: [[1, 'Giá trị lượng giác của góc lượng giác'], [2, 'Công thức lượng giác'], [3, 'Hàm số lượng giác'], [4, 'Phương trình lượng giác cơ bản']] },
    { n: 'II', t: 'Dãy số. Cấp số cộng và cấp số nhân', ls: [[5, 'Dãy số'], [6, 'Cấp số cộng'], [7, 'Cấp số nhân']] },
    { n: 'III', t: 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm', ls: [[8, 'Mẫu số liệu ghép nhóm'], [9, 'Các số đặc trưng đo xu thế trung tâm']] },
    { n: 'IV', t: 'Quan hệ song song trong không gian', ls: [[10, 'Đường thẳng và mặt phẳng trong không gian'], [11, 'Hai đường thẳng song song'], [12, 'Đường thẳng và mặt phẳng song song'], [13, 'Hai mặt phẳng song song'], [14, 'Phép chiếu song song']] },
    { n: 'V', t: 'Giới hạn. Hàm số liên tục', ls: [[15, 'Giới hạn của dãy số'], [16, 'Giới hạn của hàm số'], [17, 'Hàm số liên tục']] },
    { n: 'VI', t: 'Hàm số mũ và hàm số lôgarit', ls: [[18, 'Lũy thừa với số mũ thực'], [19, 'Lôgarit'], [20, 'Hàm số mũ và hàm số lôgarit'], [21, 'Phương trình, bất phương trình mũ và lôgarit']] },
    { n: 'VII', t: 'Quan hệ vuông góc trong không gian', ls: [[22, 'Hai đường thẳng vuông góc'], [23, 'Đường thẳng vuông góc với mặt phẳng'], [24, 'Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng'], [25, 'Hai mặt phẳng vuông góc'], [26, 'Khoảng cách'], [27, 'Thể tích']] },
    { n: 'VIII', t: 'Các quy tắc tính xác suất', ls: [[28, 'Biến cố hợp, biến cố giao, biến cố độc lập'], [29, 'Công thức cộng xác suất'], [30, 'Công thức nhân xác suất cho hai biến cố độc lập']] },
    { n: 'IX', t: 'Đạo hàm', ls: [[31, 'Định nghĩa và ý nghĩa của đạo hàm'], [32, 'Các quy tắc tính đạo hàm'], [33, 'Đạo hàm cấp hai']] },
  ] },
  12: { color: 'linear-gradient(135deg,#ff5a36,#ff6fb1)', tag: 'Khảo sát hàm số, tích phân, tọa độ không gian, xác suất', chaps: [
    { n: 'I', t: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số', ls: [[1, 'Tính đơn điệu và cực trị của hàm số'], [2, 'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số'], [3, 'Đường tiệm cận của đồ thị hàm số'], [4, 'Khảo sát sự biến thiên và vẽ đồ thị của hàm số'], [5, 'Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn']] },
    { n: 'II', t: 'Vectơ và hệ trục tọa độ trong không gian', ls: [[6, 'Vectơ trong không gian'], [7, 'Hệ trục tọa độ trong không gian'], [8, 'Biểu thức tọa độ của các phép toán vectơ']] },
    { n: 'III', t: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm', ls: [[9, 'Khoảng biến thiên và khoảng tứ phân vị'], [10, 'Phương sai và độ lệch chuẩn']] },
    { n: 'IV', t: 'Nguyên hàm và tích phân', ls: [[11, 'Nguyên hàm'], [12, 'Tích phân'], [13, 'Ứng dụng hình học của tích phân']] },
    { n: 'V', t: 'Phương pháp tọa độ trong không gian', ls: [[14, 'Phương trình mặt phẳng'], [15, 'Phương trình đường thẳng trong không gian'], [16, 'Công thức tính góc trong không gian'], [17, 'Phương trình mặt cầu']] },
    { n: 'VI', t: 'Xác suất có điều kiện', ls: [[18, 'Xác suất có điều kiện'], [19, 'Công thức xác suất toàn phần và công thức Bayes']] },
  ] },
};
export const countLessons = (g: number) => GRADES[g].chaps.reduce((s, c) => s + c.ls.length, 0);

/** Các bài thực hành dự kiến cho Phòng thực hành. */
export const LABS: { g: number; id?: string; t: string; d: string; tool: string }[] = [
  { g: 10, id: '10-16', t: 'Parabol và ba hệ số a, b, c', d: 'Kéo thanh trượt để thấy đồ thị hàm số bậc hai đổi bề lõm, đỉnh, trục đối xứng.', tool: 'Đồ thị kéo được' },
  { g: 10, t: 'Tam giác biết nói', d: 'Kéo đỉnh tam giác, xem góc, cạnh và định lí côsin, sin đổi theo.', tool: 'Hình kéo được' },
  { g: 10, t: 'Cộng vectơ bằng tay', d: 'Kéo hai vectơ, xem quy tắc ba điểm và hình bình hành.', tool: 'Vectơ kéo được' },
  { g: 10, t: 'Miền nghiệm', d: 'Thêm bất phương trình, xem miền nghiệm và điểm tối ưu.', tool: 'Tô miền' },
  { g: 10, t: 'Ba đường conic', d: 'Kéo tiêu điểm để vẽ elip, hypebol, parabol.', tool: 'Vẽ quỹ tích' },
  { g: 11, t: 'Vòng tròn lượng giác', d: 'Quay điểm trên đường tròn, đọc sin, cos và đồ thị chạy theo.', tool: 'Hình động' },
  { g: 11, t: 'Hình chóp xoay được', d: 'Xoay hình không gian, xem thiết diện và quan hệ song song, vuông góc.', tool: 'Hình 3D' },
  { g: 11, t: 'Tiếp tuyến và đạo hàm', d: 'Kéo cát tuyến lại gần, thấy tiếp tuyến và hệ số góc.', tool: 'Đồ thị kéo được' },
  { g: 12, t: 'Khảo sát hàm bậc ba', d: 'Đổi hệ số, xem cực trị, điểm uốn, bảng biến thiên.', tool: 'Đồ thị kéo được' },
  { g: 12, t: 'Tích phân là diện tích', d: 'Chia nhỏ hình chữ nhật, xem tổng Riemann tiến tới tích phân.', tool: 'Hình động' },
  { g: 12, t: 'Mặt phẳng trong Oxyz', d: 'Xoay hệ trục 3D, đổi vectơ pháp tuyến, xem mặt phẳng di chuyển.', tool: 'Hình 3D' },
];
