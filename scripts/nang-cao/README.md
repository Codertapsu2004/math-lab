# Nội dung phần Dạng nâng cao

Mỗi tệp `.txt` chứa vài dạng. `=== slug | lớp | mục tiêu (dh, hsg) | tên | tên ngắn` mở một dạng, `--- ex | ĐH hoặc HSG | tên` mở một bài mẫu.
Trong lời giải: `# tiêu đề bước`, `? vì sao nghĩ tới`, `$$ công thức đứng riêng`, dòng thường là lời giải, `end:` kết luận, `look:` nhìn lại.

- `python3 scripts/nang-cao/gen.py src/data` dựng lại `advancedIndex.ts`, `advanced10.ts`, `advanced11.ts`, `advanced12.ts`.
- `python3 scripts/nang-cao/check.py` tính lại mọi đáp số (cần numpy, scipy, sympy).
- `python3 scripts/nang-cao/figs.py src/exams/tikz` rồi `npm run tikz` vẽ lại hình `nc-*`.

## Bộ luyện 15 câu của mỗi dạng

Nguồn: `luyen/<slug>.txt`. `intro:` là lời dẫn. `@ Tên câu | 1, 2 hoặc 3` mở một câu (vận dụng, vận dụng cao, mức HSG), các dòng sau là đề bài.
`~fig tuỳ chọn` và `~sfig tuỳ chọn` là hình TikZ của đề và của lời giải. `~ans đáp số | đơn vị` (không quá 4 kí tự). `~sol` là lời giải (`? ` cách nghĩ, `$$ ` công thức đứng riêng). `~chk` là đoạn Python đặt `r` để tính lại đáp số.

- `python3 scripts/nang-cao/luyen.py check` tính lại mọi đáp số và soát cấu trúc.
- `python3 scripts/nang-cao/luyen.py tikz src/exams/tikz` rồi `npm run tikz` vẽ lại hình `lt-*`.
- `python3 scripts/nang-cao/luyen.py data src/data` dựng lại `src/data/luyen/<slug>.ts` (không sửa tay các tệp này).
