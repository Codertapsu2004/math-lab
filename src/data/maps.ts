/** Sơ đồ tư duy cuối mỗi bài. Chữ viết công thức trong \( \); ý bắt đầu bằng "$$" là một công thức đứng riêng. */
export type MapBranch = { t: string; c: 'brand' | 'mint' | 'accent' | 'grape' | 'sun' | 'pink' | 'sky' | 'ok'; items: string[] };
export type MapData = { center: string; sub: string; key?: string; idea?: string; branches: MapBranch[] };

export const MAPS: Record<string, MapData> = {
  '10-3': {
    center: 'Bất phương trình bậc nhất hai ẩn',
    sub: 'Toán 10 · Bài 3',
    key: 'ax + by \\le c',
    idea: 'Một bất phương trình hai ẩn có cả một vùng nghiệm: một nửa mặt phẳng.',
    branches: [
      { t: 'Khái niệm', c: 'brand', items: [
        'Dạng \\(ax + by < c\\), \\(ax + by > c\\), \\(ax + by \\le c\\), \\(ax + by \\ge c\\)',
        '\\(a, b, c\\) là số thực, \\(a\\) và \\(b\\) không đồng thời bằng 0',
        'Nghiệm: cặp số \\((x_0;\\,y_0)\\) làm bất đẳng thức đúng',
        'Thường có vô số nghiệm',
      ] },
      { t: 'Miền nghiệm', c: 'mint', items: [
        'Đường thẳng \\(d: ax + by = c\\) chia mặt phẳng thành hai nửa',
        'Một nửa gồm các điểm thỏa \\(ax + by < c\\), nửa kia thỏa \\(ax + by > c\\)',
        'Miền nghiệm là một nửa mặt phẳng bờ \\(d\\)',
        'Dấu \\(\\le, \\ge\\): kể cả bờ, vẽ nét liền. Dấu \\(<, >\\): không kể bờ, vẽ nét đứt',
      ] },
      { t: 'Cách biểu diễn', c: 'accent', items: [
        'Bước 1. Vẽ đường thẳng \\(d: ax + by = c\\)',
        'Bước 2. Lấy điểm \\(M_0(x_0;\\,y_0) \\notin d\\), thường là \\(O(0;\\,0)\\)',
        'Bước 3. Tính \\(ax_0 + by_0\\) rồi so với \\(c\\): đúng thì miền nghiệm chứa \\(M_0\\), sai thì là nửa kia',
        'Bước 4. Tô phần bị loại, để trống miền nghiệm',
      ] },
      { t: 'Trường hợp đặc biệt', c: 'grape', items: [
        '\\(b = 0\\): bờ thẳng đứng \\(x = \\frac{c}{a}\\)',
        '\\(a = 0\\): bờ nằm ngang \\(y = \\frac{c}{b}\\)',
        '\\(c = 0\\): bờ đi qua \\(O\\), thử điểm \\((1;\\,0)\\) hoặc \\((0;\\,1)\\)',
        'Đổi \\(c\\): bờ trượt song song. Đổi chiều dấu: miền nghiệm sang nửa kia',
      ] },
      { t: 'Ứng dụng', c: 'sun', items: [
        'Đi chợ 200 nghìn: \\(20x + 40y \\le 200\\)',
        'Xưởng may 120 giờ công: \\(2x + 3y \\le 120\\)',
        'Đủ 60 g đạm: \\(20x + 10y \\ge 60\\), tức \\(2x + y \\ge 6\\)',
        'Số lượng thực tế thêm điều kiện \\(x \\ge 0\\) và \\(y \\ge 0\\)',
      ] },
      { t: 'Lỗi hay gặp', c: 'pink', items: [
        'Chọn điểm thử nằm ngay trên bờ',
        'Nhầm nét liền và nét đứt khi vẽ bờ',
        'Tô nhầm miền nghiệm thay vì tô phần bị loại',
        'Xem \\(x^2 + y \\le 1\\) là bậc nhất: có \\(x^2\\) nên không phải',
      ] },
    ],
  },
  '12-12': {
    center: 'Tích phân',
    sub: 'Toán 12 · Bài 12',
    key: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
    idea: 'Cộng vô số dải mỏng lại được một con số. Nhờ nguyên hàm, con số đó tính bằng một phép trừ.',
    branches: [
      { t: 'Định nghĩa', c: 'brand', items: [
        '\\(f\\) liên tục trên \\([a;\\,b]\\), \\(F\\) là một nguyên hàm của \\(f\\)',
        '$$\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)',
        'Không phụ thuộc cách chọn \\(F\\): hằng số \\(C\\) bị trừ mất',
        'Không phụ thuộc tên biến: \\(\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt\\)',
      ] },
      { t: 'Ý nghĩa hình học', c: 'mint', items: [
        'Xuất phát từ tổng diện tích các dải mỏng dưới đồ thị',
        '\\(f \\ge 0\\) trên \\([a;\\,b]\\): tích phân là diện tích hình thang cong giới hạn bởi đồ thị, trục \\(Ox\\), \\(x = a\\), \\(x = b\\)',
        'Phần đồ thị dưới trục hoành cho đóng góp âm: tích phân là diện tích có dấu',
      ] },
      { t: 'Tính chất', c: 'accent', items: [
        '$$\\int_a^a f = 0,\\qquad \\int_b^a f = -\\int_a^b f',
        '$$\\int_a^b kf = k\\int_a^b f',
        '$$\\int_a^b (f \\pm g) = \\int_a^b f \\pm \\int_a^b g',
        '$$\\int_a^c f = \\int_a^b f + \\int_b^c f',
        'Nếu \\(f \\ge 0\\) trên \\([a;\\,b]\\) thì \\(\\int_a^b f \\ge 0\\)',
      ] },
      { t: 'Cách tính', c: 'grape', items: [
        'Tìm một nguyên hàm \\(F\\), không cần \\(+C\\)',
        'Tính \\(F(b)\\), \\(F(a)\\) rồi lấy hiệu',
        'Có trị tuyệt đối: tách đoạn tại chỗ biểu thức đổi dấu, ví dụ \\(\\int_0^2 |x - 1|\\,dx = \\tfrac12 + \\tfrac12 = 1\\)',
        'Hàm lẻ trên đoạn đối xứng: \\(\\int_{-a}^{a} f(x)\\,dx = 0\\)',
      ] },
      { t: 'Kết quả hay dùng', c: 'sky', items: [
        '\\(\\int_0^{\\pi} \\sin x\\,dx = 2\\), \\(\\int_0^{\\pi/2} \\cos x\\,dx = 1\\)',
        '\\(\\int_1^{e} \\tfrac1x\\,dx = 1\\), \\(\\int_0^{1} e^x\\,dx = e - 1\\)',
        '\\(\\int_1^{4} \\sqrt x\\,dx = \\tfrac{14}{3}\\)',
        '\\(\\int_1^2 \\left(2x + \\tfrac1x\\right)dx = 3 + \\ln 2\\)',
      ] },
      { t: 'Ứng dụng: chuyển động', c: 'sun', items: [
        'Độ dời: \\(\\int_{t_1}^{t_2} v(t)\\,dt\\), có thể âm',
        'Quãng đường đi được: \\(\\int_{t_1}^{t_2} |v(t)|\\,dt\\)',
        'Độ dời bằng quãng đường chỉ khi \\(v\\) không đổi dấu',
      ] },
    ],
  },
};
