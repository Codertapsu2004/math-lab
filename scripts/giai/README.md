# Lời giải chi tiết

Mỗi câu hỏi có một khối trong `noi-dung/<mã>.txt`. Chạy `node scripts/giai/dung.mjs in <mã>` để in đề, `node scripts/giai/dung.mjs <mã>` để kiểm tra và dựng ra `src/giai/d/<mã>.json`.
Mã: `10-03` (kiểm tra 15 phút), `bai-10-03` (đề sau bài), `10-hk1`, `tn-1` (đề tổng hợp), `them-10-03` (bộ câu bổ sung ở `src/data/them`).

    =1            câu thứ 1 theo thứ tự trong tệp đề gốc
    B ...         một bước giải (nhiều dòng B là nhiều bước), công thức viết trong $ $
    T ...         tính chất đã dùng
    0 ...         vì sao phương án 0 (thứ tự gốc, đếm từ 0) sai; thêm " || <hình>" để vẽ hình của phương án sai
    a ... d ...   giải thích từng ý của câu đúng sai
    X 12: ...     câu trả lời ngắn: đáp số sai hay gặp và lí do
    V ...         hình vẽ

Kiểu hình (ngăn tùy chọn bằng " | "):

    mien x+2y<=8; x>=0 | F=3x+2y max | diem (1,2) ; (3,2) | dientich | nguyen | ngan | de
    dt x^2-4x+3 ; 2x-5 | diem (2,-1) I | truc 2 | tc x=1 y=2 | to -1 3 | to 2 -1 3 | tt 1 | xd 0 4 | khung x0 x1 y0 y1 | am | duong | giong | leo | lo (2,4)   (lo: chấm rỗng; hàm từng khúc viết `x+2 @ (-inf,0) ; x^2+2 @ [0,inf)`)
    bbt x^3-3x | tren [-2,2] | cuc 1 | ten f
    dau x^2-5x+6 <= 0 | tung x-2; x-3 | mau x+1
    truc A=[-1,3) ; B=(1,inf) ; A giao B=(1,3) | diem 2
    lg 30; 150 | tan        lg - | ke sin 1/2
    mp A(1,2); B(4,6); doan AB nhan 5; vt AB nhan u; duong 2x-y=1 d; tron A 3; elip 5 3; hyp 4 3 (thêm ` tran` để bỏ tiệm cận); par 2; cong x^2; da ABC; vuong ABC; goc ABC 60°; dam AB; dut AB | an | giau A B   (giau: không hiện tên các điểm này)
    kg A(0,0,0); S(0,0,4); doan SAB; dut AC; dam SA nhan a; vt AB; da ABC; vuong SAB; goc SCA 45°
    sl cot 5:2 6:4 | tb 6 | tv 6 | mot 6      sl hist 0~10:5 10~20:8      sl hop 2 4 6 8 11
    cay A 0.6 (B 0.3, B' 0.7); A' 0.4 (B 0.2, B' 0.8) | to A.B A'.B
    ven 12 5 8 | ten Toán, Văn | ngoai 5 | to a giao b ngoai      (7 số là ba tập: chỉ A, AB, chỉ B, AC, cả ba, BC, chỉ C)
    o 5 4 3 | viec Trưởng; Phó; Thư kí        luoi i+j=7 | co 6 6 | cap   (cap: chỉ xét cặp không thứ tự)
    day 2n+1 1 6 | gh 0 | noi                 bang x & 1 & 2 ; y & 3 & 4!
    Mọi kiểu nhận thêm | ghi <chú thích>
