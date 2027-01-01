# Math Lab · Phòng thực hành Toán

Web học Toán THPT theo SGK Kết nối tri thức: phòng thực hành, ôn bài theo SGK, luyện thi và Toán đời sống.

Mã nguồn ở thư mục gốc (Vite, React, TypeScript, KaTeX). Bản dựng sẵn ở `docs/`. Cloudflare Pages (https://math-lab-c0l.pages.dev, thư mục docs) và GitHub Pages cùng phục vụ từ nhánh `main`, thư mục `/docs`.

Chạy thử: `npm install`, rồi `npm run dev`. Dựng lại: `npm run build`, rồi chép `dist/` sang `docs/` và giữ tệp `docs/.nojekyll`.

## Máy chủ tài khoản

Web đọc địa chỉ máy chủ từ `ml-config.json` nằm cạnh `index.html`.

- Tệp để trống: web dùng tạm máy chủ chung với Physics Lab.
- Điền `supabaseUrl` và khoá công khai (`anon` hoặc `publishable`) của dự án riêng: web dùng máy chủ riêng của Math Lab. Không bao giờ dán khoá `service_role` hay `secret` vào đây, vì ai mở web cũng đọc được tệp này.
- Dự án riêng cài bằng `supabase/cai_dat_math_lab.sql`. Tệp trong `supabase/cu/` là bản cũ dùng chung, chỉ giữ để tra lại.

Học sinh có tài khoản từ hồi dùng chung chỉ cần đăng nhập bằng email và mật khẩu cũ: web mở tài khoản ở máy chủ mới rồi chép dữ liệu học Toán sang (`src/store/chuyen.ts`), không xoá gì ở máy chủ cũ.

Dựng lại `docs/` thì giữ nguyên `docs/ml-config.json` đang dùng, không chép đè bằng bản trống trong `public/`.
