# Nội dung phần Dạng nâng cao

Mỗi tệp `.txt` chứa vài dạng. `=== slug | lớp | mục tiêu (dh, hsg) | tên | tên ngắn` mở một dạng, `--- ex | ĐH hoặc HSG | tên` mở một bài mẫu.
Trong lời giải: `# tiêu đề bước`, `? vì sao nghĩ tới`, `$$ công thức đứng riêng`, dòng thường là lời giải, `end:` kết luận, `look:` nhìn lại.

- `python3 scripts/nang-cao/gen.py src/data` dựng lại `advancedIndex.ts`, `advanced10.ts`, `advanced11.ts`, `advanced12.ts`.
- `python3 scripts/nang-cao/check.py` tính lại mọi đáp số (cần numpy, scipy, sympy).
- `python3 scripts/nang-cao/figs.py src/exams/tikz` rồi `npm run tikz` vẽ lại hình `nc-*`.
