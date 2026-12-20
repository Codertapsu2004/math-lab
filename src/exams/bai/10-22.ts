import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-22",
 "lid": "10-22",
 "g": 10,
 "t": "Đề luyện sau Bài 22: Ba đường conic",
 "sub": "Elip, hypebol, parabol: phương trình chính tắc, tiêu điểm, tính chất và ứng dụng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Phương trình nào sau đây là phương trình chính tắc của một elip?",
   "opts": [
    "\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1",
    "\\dfrac{x^2}{25} - \\dfrac{y^2}{9} = 1",
    "y^2 = 8x",
    "\\dfrac{x^2}{9} + \\dfrac{y^2}{25} = -1"
   ],
   "ans": 0,
   "sol": "Dạng \\(\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1\\), \\(a > b > 0\\)."
  },
  {
   "lv": "NB",
   "q": "Elip trong hình bên có phương trình chính tắc là",
   "opts": [
    "\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1",
    "\\dfrac{x^2}{5} + \\dfrac{y^2}{3} = 1",
    "\\dfrac{x^2}{9} + \\dfrac{y^2}{25} = 1",
    "\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1"
   ],
   "ans": 0,
   "sol": "\\(a = 5\\), \\(b = 3\\).",
   "fig": "b10-22-elip"
  },
  {
   "lv": "TH",
   "q": "Elip \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1\\) có tiêu cự bằng",
   "opts": [
    "8",
    "4",
    "16",
    "10"
   ],
   "ans": 0,
   "sol": "\\(c = \\sqrt{25 - 9} = 4\\), tiêu cự \\(2c = 8\\)."
  },
  {
   "lv": "TH",
   "q": "Parabol \\(y^2 = 12x\\) có tiêu điểm là",
   "opts": [
    "(3;\\,0)",
    "(6;\\,0)",
    "(12;\\,0)",
    "(0;\\,3)"
   ],
   "ans": 0,
   "sol": "\\(2p = 12\\), \\(p = 6\\), tiêu điểm \\(\\left(\\tfrac p2;\\,0\\right)\\)."
  },
  {
   "lv": "TH",
   "q": "Hypebol \\(\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1\\) có hai tiêu điểm là",
   "opts": [
    "\\text{$(-5;\\,0)$ và $(5;\\,0)$}",
    "\\text{$(-\\sqrt7;\\,0)$ và $(\\sqrt7;\\,0)$}",
    "\\text{$(-4;\\,0)$ và $(4;\\,0)$}",
    "\\text{$(0;\\,-5)$ và $(0;\\,5)$}"
   ],
   "ans": 0,
   "sol": "\\(c^2 = a^2 + b^2 = 25\\)."
  },
  {
   "lv": "TH",
   "q": "Với \\(M\\) bất kì trên elip ở câu 2 (hình bên), tổng \\(MF_1 + MF_2\\) bằng",
   "opts": [
    "10",
    "8",
    "6",
    "25"
   ],
   "ans": 0,
   "sol": "\\(MF_1 + MF_2 = 2a = 10\\).",
   "fig": "b10-22-elip"
  },
  {
   "lv": "TH",
   "q": "Đường chuẩn của parabol \\(y^2 = 8x\\) là",
   "opts": [
    "x = -2",
    "x = 2",
    "x = -4",
    "y = -2"
   ],
   "ans": 0,
   "sol": "\\(p = 4\\), đường chuẩn \\(x = -\\tfrac p2\\)."
  },
  {
   "lv": "VD",
   "q": "Elip có độ dài trục lớn 10 và tiêu cự 6 có phương trình chính tắc",
   "opts": [
    "\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1",
    "\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1",
    "\\dfrac{x^2}{100} + \\dfrac{y^2}{36} = 1",
    "\\dfrac{x^2}{16} + \\dfrac{y^2}{25} = 1"
   ],
   "ans": 0,
   "sol": "\\(a = 5\\), \\(c = 3\\), \\(b^2 = 16\\)."
  },
  {
   "lv": "VD",
   "q": "Điểm \\(M\\) thuộc parabol \\(y^2 = 4x\\) và cách tiêu điểm một khoảng bằng 5. Hoành độ của \\(M\\) là",
   "opts": [
    "4",
    "5",
    "3",
    "1"
   ],
   "ans": 0,
   "sol": "\\(MF = x_M + \\tfrac p2 = x_M + 1 = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Một chảo ăng-ten có mặt cắt là parabol \\(y^2 = 2px\\), miệng chảo rộng 80 cm, sâu 20 cm. Đầu thu đặt tại tiêu điểm cách đáy chảo",
   "opts": [
    "20 \\text{ cm}",
    "40 \\text{ cm}",
    "10 \\text{ cm}",
    "80 \\text{ cm}"
   ],
   "ans": 0,
   "sol": "Điểm \\((20;\\,40)\\) thuộc parabol: \\(1600 = 40p\\), \\(p = 40\\). Tiêu điểm cách đỉnh \\(\\tfrac p2 = 20\\) cm."
  },
  {
   "lv": "VDC",
   "q": "Cho elip \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1\\) với hai tiêu điểm \\(F_1, F_2\\). Điểm \\(M\\) trên elip sao cho \\(MF_1 = 2MF_2\\) có hoành độ là",
   "opts": [
    "\\dfrac{25}{9}",
    "\\dfrac{10}{3}",
    "\\dfrac{5}{3}",
    "3"
   ],
   "ans": 0,
   "sol": "\\(MF_1 + MF_2 = 10\\) nên \\(MF_2 = \\tfrac{10}{3}\\). Với \\(c = 3\\): \\(MF_2 = a - \\tfrac ca x = 5 - \\tfrac35x = \\tfrac{10}{3}\\), \\(x = \\tfrac{25}{9}\\)."
  },
  {
   "lv": "VDC",
   "q": "Một đường hầm có mặt cắt là nửa elip, chiều rộng 8 m, chiều cao 3 m. Một xe tải rộng 2,4 m đi chính giữa đường hầm. Chiều cao tối đa của xe (làm tròn đến hàng phần trăm) là",
   "opts": [
    "2{,}86 \\text{ m}",
    "2{,}40 \\text{ m}",
    "3{,}00 \\text{ m}",
    "2{,}62 \\text{ m}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{x^2}{16} + \\tfrac{y^2}{9} = 1\\). Tại \\(x = 1{,}2\\): \\(y = 3\\sqrt{1 - 0{,}09} \\approx 2{,}86\\)."
  }
 ],
 "p2": [
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho elip \\((E)\\colon \\dfrac{x^2}{16} + \\dfrac{y^2}{7} = 1\\).",
   "it": [
    [
     "Độ dài trục lớn bằng 8.",
     true
    ],
    [
     "Hai tiêu điểm là \\((-\\sqrt{23};\\,0)\\) và \\((\\sqrt{23};\\,0)\\).",
     false
    ],
    [
     "Điểm \\(A(4;\\,0)\\) thuộc \\((E)\\).",
     true
    ],
    [
     "Độ dài trục nhỏ bằng 7.",
     false
    ]
   ],
   "sol": "b) Sai: \\(c^2 = 16 - 7 = 9\\). d) \\(2b = 2\\sqrt7\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho parabol \\((P)\\colon y^2 = 6x\\).",
   "it": [
    [
     "Tiêu điểm là \\(F(3;\\,0)\\).",
     false
    ],
    [
     "Đường chuẩn là \\(x = -\\tfrac32\\).",
     true
    ],
    [
     "Điểm \\(M(6;\\,6)\\) thuộc \\((P)\\).",
     true
    ],
    [
     "Khoảng cách từ \\(M(6;\\,6)\\) đến tiêu điểm bằng 7,5.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Tiêu điểm là \\(F\\left(\\tfrac32;\\,0\\right)\\). c) \\(36 = 36\\). d) \\(MF = 6 + \\tfrac32 = 7{,}5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Sao chổi Halley chuyển động theo quỹ đạo elip nhận tâm Mặt Trời là một tiêu điểm. Khoảng cách gần nhất và xa nhất từ sao chổi đến Mặt Trời xấp xỉ 0,6 AU và 35 AU.",
   "it": [
    [
     "Độ dài trục lớn của quỹ đạo khoảng 35,6 AU.",
     true
    ],
    [
     "Bán trục lớn \\(a \\approx 17{,}8\\) AU.",
     true
    ],
    [
     "Khoảng cách từ tâm elip đến Mặt Trời \\(c \\approx 18{,}4\\) AU.",
     false
    ],
    [
     "Tâm sai \\(e = \\tfrac ca\\) của quỹ đạo lớn hơn 0,9.",
     true
    ]
   ],
   "sol": "\\(a - c = 0{,}6\\), \\(a + c = 35\\): \\(a = 17{,}8\\), \\(c = 17{,}2\\). c) Sai, đúng là: Khoảng cách từ tâm elip đến Mặt Trời \\(c \\approx 17{,}2\\) AU. d) \\(e \\approx 0{,}97\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hypebol \\((H)\\colon \\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1\\).",
   "it": [
    [
     "Hai đỉnh của \\((H)\\) là \\((0;\\,-4)\\) và \\((0;\\,4)\\).",
     false
    ],
    [
     "Tiêu cự bằng 10.",
     true
    ],
    [
     "Với \\(M\\) thuộc \\((H)\\): \\(|MF_1 - MF_2| = 10\\).",
     false
    ],
    [
     "Điểm \\(M(5;\\,4)\\) thuộc \\((H)\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Hai đỉnh của \\((H)\\) là \\((-3;\\,0)\\) và \\((3;\\,0)\\). b) \\(c = 5\\). c) Sai: \\(2a = 6\\). d) \\(\\tfrac{25}{9} - 1 = \\tfrac{16}{9} \\ne 1\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính độ dài trục nhỏ của elip \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1\\).",
   "ans": 6.0,
   "sol": "\\(2b = 6\\)."
  },
  {
   "lv": "VD",
   "q": "Elip có tiêu điểm \\(F_2(4;\\,0)\\) và đi qua \\(M(5;\\,0)\\). Tính \\(b^2\\).",
   "ans": 9.0,
   "sol": "\\(a = 5\\), \\(c = 4\\), \\(b^2 = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Điểm \\(M\\) trên parabol \\(y^2 = 16x\\) cách tiêu điểm 10 đơn vị. Tính hoành độ của \\(M\\).",
   "ans": 6.0,
   "sol": "\\(\\tfrac p2 = 4\\), \\(x_M = 10 - 4 = 6\\)."
  },
  {
   "lv": "VD",
   "q": "Một cổng có dạng nửa elip rộng 10 m, cao 4 m. Tại điểm cách tâm 3 m theo phương ngang, cổng cao bao nhiêu mét (làm tròn đến hàng phần mười)?",
   "ans": 3.2,
   "sol": "\\(\\tfrac{x^2}{25} + \\tfrac{y^2}{16} = 1\\). \\(x = 3\\): \\(y = 4 \\cdot \\tfrac45 = 3{,}2\\)."
  },
  {
   "lv": "VD",
   "q": "Đèn pha ô tô có chóa đèn là mặt tròn xoay, mặt cắt là parabol, đường kính miệng chóa 20 cm, sâu 5 cm. Bóng đèn đặt tại tiêu điểm cách đỉnh bao nhiêu cm?",
   "ans": 5,
   "sol": "Parabol \\(y^2 = 2px\\) đi qua \\((5;\\,10)\\): \\(100 = 10p\\), \\(p = 10\\). Tiêu điểm cách đỉnh \\(\\tfrac p2 = 5\\) cm."
  },
  {
   "lv": "VDC",
   "q": "Cho elip \\(\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1\\). Tìm giá trị lớn nhất của \\(x + y\\) với \\((x;\\,y)\\) thuộc elip (làm tròn đến hàng phần trăm).",
   "ans": 3.61,
   "sol": "Đặt \\(x = 3\\cos t\\), \\(y = 2\\sin t\\) hoặc dùng bất đẳng thức \\((x + y)^2 = \\left(3 \\cdot \\tfrac x3 + 2 \\cdot \\tfrac y2\\right)^2 \\le (9 + 4)\\left(\\tfrac{x^2}{9} + \\tfrac{y^2}{4}\\right) = 13\\). Lớn nhất \\(\\sqrt{13} \\approx 3{,}61\\)."
  }
 ]
};
export default E;
