import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-27",
 "lid": "11-27",
 "g": 11,
 "t": "Đề luyện sau Bài 27: Thể tích",
 "sub": "Thể tích khối chóp, khối lăng trụ, khối hộp và khối chóp cụt đều",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Thể tích khối chóp có diện tích đáy \\(B\\) và chiều cao \\(h\\) là",
   "opts": [
    "\\dfrac{1}{3}Bh",
    "Bh",
    "\\dfrac{1}{2}Bh",
    "3Bh"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "NB",
   "q": "Thể tích khối lăng trụ có diện tích đáy \\(B\\) và chiều cao \\(h\\) là",
   "opts": [
    "Bh",
    "\\dfrac{1}{3}Bh",
    "\\dfrac{1}{2}Bh",
    "2Bh"
   ],
   "ans": 0,
   "sol": "Công thức."
  },
  {
   "lv": "TH",
   "q": "Thể tích khối lập phương cạnh 3 là",
   "opts": [
    "27",
    "9",
    "18",
    "81"
   ],
   "ans": 0,
   "sol": "\\(3^3\\)."
  },
  {
   "lv": "TH",
   "q": "Thể tích khối hộp chữ nhật có ba kích thước 2, 3, 4 là",
   "opts": [
    "24",
    "9",
    "26",
    "12"
   ],
   "ans": 0,
   "sol": "\\(2 \\cdot 3 \\cdot 4\\)."
  },
  {
   "lv": "TH",
   "q": "Thể tích khối chóp có đáy là hình vuông cạnh 3 và chiều cao 4 là",
   "opts": [
    "12",
    "36",
    "4",
    "48"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{3} \\cdot 9 \\cdot 4\\)."
  },
  {
   "lv": "TH",
   "q": "Khối lăng trụ đứng có đáy là tam giác vuông cân với cạnh góc vuông bằng 2, chiều cao 3. Thể tích khối lăng trụ là",
   "opts": [
    "6",
    "12",
    "2",
    "4"
   ],
   "ans": 0,
   "sol": "Diện tích đáy \\(2\\), thể tích \\(2 \\cdot 3\\).",
   "fig": "b11-langtru"
  },
  {
   "lv": "TH",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc và \\(OA = OB = OC = a\\). Thể tích khối tứ diện là",
   "opts": [
    "\\dfrac{a^3}{6}",
    "\\dfrac{a^3}{3}",
    "\\dfrac{a^3}{2}",
    "a^3"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{3} \\cdot \\dfrac{a^2}{2} \\cdot a\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Thể tích khối chóp \\(S.ABCD\\) là",
   "opts": [
    "\\dfrac{a^3}{3}",
    "a^3",
    "\\dfrac{a^3}{6}",
    "\\dfrac{a^3}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{3} \\cdot a^2 \\cdot a\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Thể tích khối chóp tứ giác đều có cạnh đáy và cạnh bên đều bằng \\(a\\) là",
   "opts": [
    "\\dfrac{a^3\\sqrt 2}{6}",
    "\\dfrac{a^3\\sqrt 2}{3}",
    "\\dfrac{a^3}{3}",
    "\\dfrac{a^3\\sqrt 3}{6}"
   ],
   "ans": 0,
   "sol": "\\(SO = \\dfrac{a\\sqrt 2}{2}\\), \\(V = \\dfrac{1}{3} \\cdot a^2 \\cdot \\dfrac{a\\sqrt 2}{2}\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Thể tích khối tứ diện đều cạnh \\(a\\) là",
   "opts": [
    "\\dfrac{a^3\\sqrt 2}{12}",
    "\\dfrac{a^3\\sqrt 3}{12}",
    "\\dfrac{a^3\\sqrt 2}{4}",
    "\\dfrac{a^3}{6}"
   ],
   "ans": 0,
   "sol": "Chiều cao \\(\\dfrac{a\\sqrt 6}{3}\\), đáy \\(\\dfrac{a^2\\sqrt 3}{4}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Khối chóp cụt tứ giác đều có cạnh đáy lớn 4, cạnh đáy nhỏ 2 và chiều cao 3. Thể tích khối chóp cụt là",
   "opts": [
    "28",
    "36",
    "20",
    "84"
   ],
   "ans": 0,
   "sol": "\\(V = \\dfrac{h}{3}\\left(S + S' + \\sqrt{SS'}\\right) = 1 \\cdot (16 + 4 + 8)\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho khối chóp \\(S.ABC\\). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm của \\(SB\\), \\(SC\\). Tỉ số \\(\\dfrac{V_{S.AMN}}{V_{S.ABC}}\\) bằng",
   "opts": [
    "\\dfrac{1}{4}",
    "\\dfrac{1}{2}",
    "\\dfrac{1}{8}",
    "\\dfrac{1}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{SA}{SA} \\cdot \\dfrac{SM}{SB} \\cdot \\dfrac{SN}{SC} = \\dfrac{1}{4}\\)."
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = 3\\), \\(AB = 2\\).",
   "it": [
    [
     "Diện tích đáy bằng 2.",
     false
    ],
    [
     "\\(V_{S.ABCD} = 4\\).",
     true
    ],
    [
     "\\(V_{S.ABC} = 2\\).",
     true
    ],
    [
     "\\(V_{S.ABD} = 4\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Diện tích đáy bằng 4. d) \\(V_{S.ABD} = \\dfrac{1}{2}V_{S.ABCD} = 2\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình lăng trụ đứng \\(ABC.A'B'C'\\) có đáy là tam giác đều cạnh 2 và \\(AA' = 3\\).",
   "it": [
    [
     "Diện tích đáy bằng \\(\\sqrt 3\\).",
     true
    ],
    [
     "Thể tích khối lăng trụ bằng \\(\\sqrt 3\\).",
     false
    ],
    [
     "\\(V_{A'.ABC} = 3\\sqrt 3\\).",
     false
    ],
    [
     "\\(V_{A'.BCC'B'} = 2\\sqrt 3\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Thể tích khối lăng trụ bằng \\(3\\sqrt 3\\). c) Sai, đúng là: \\(V_{A'.ABC} = \\sqrt 3\\). d) \\(V_{A'.BCC'B'} = V - V_{A'.ABC} = 2\\sqrt 3\\).",
   "fig": "b11-langtru"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh 6.",
   "it": [
    [
     "Chiều cao của tứ diện bằng \\(3\\sqrt 3\\).",
     false
    ],
    [
     "Diện tích mỗi mặt bằng \\(9\\sqrt 3\\).",
     true
    ],
    [
     "Thể tích khối tứ diện bằng \\(36\\sqrt 2\\).",
     false
    ],
    [
     "Mặt phẳng qua trung điểm của \\(AB, AC, AD\\) cắt ra khối tứ diện nhỏ có thể tích \\(\\dfrac{9\\sqrt 2}{4}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Chiều cao của tứ diện bằng \\(2\\sqrt 6\\). c) Sai, đúng là: Thể tích khối tứ diện bằng \\(18\\sqrt 2\\). d) Khối nhỏ đồng dạng tỉ số \\(\\dfrac{1}{2}\\), thể tích bằng \\(\\dfrac{1}{8} \\cdot 18\\sqrt 2 = \\dfrac{9\\sqrt 2}{4}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một bể nước dạng hình hộp chữ nhật có chiều dài 2 m, rộng 1,5 m và cao 1 m.",
   "it": [
    [
     "Thể tích bể là 3 m³.",
     true
    ],
    [
     "Bể chứa được tối đa 300 lít nước.",
     false
    ],
    [
     "Đổ vào bể 1800 lít nước thì mực nước cao 0,9 m.",
     false
    ],
    [
     "Bơm nước vào bể rỗng với tốc độ 10 lít mỗi phút thì sau 3 giờ bể đầy.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Bể chứa được tối đa 3000 lít nước. c) Sai: \\(\\dfrac{1{,}8}{2 \\cdot 1{,}5}\\). d) Cần \\(\\dfrac{3000}{10} = 300\\) phút, tức 5 giờ."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính thể tích khối chóp có đáy là hình vuông cạnh 6 và chiều cao 5.",
   "ans": 60.0,
   "sol": "\\(\\dfrac{1}{3} \\cdot 36 \\cdot 5\\)."
  },
  {
   "lv": "VD",
   "q": "Tính thể tích khối lăng trụ đứng có đáy là hình vuông cạnh 3 và chiều cao 4.",
   "ans": 36.0,
   "sol": "\\(9 \\cdot 4\\)."
  },
  {
   "lv": "VD",
   "q": "Tính thể tích khối tứ diện đều cạnh 3 (làm tròn đến hàng phần trăm).",
   "ans": 3.18,
   "sol": "\\(\\dfrac{27\\sqrt 2}{12} \\approx 3{,}18\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Tính thể tích khối chóp tứ giác đều có cạnh đáy và cạnh bên đều bằng 2 (làm tròn đến hàng phần trăm).",
   "ans": 1.89,
   "sol": "\\(\\dfrac{1}{3} \\cdot 4 \\cdot \\sqrt 2 \\approx 1{,}89\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Tính thể tích khối chóp cụt tứ giác đều có cạnh đáy lớn 6, cạnh đáy nhỏ 3 và chiều cao 4.",
   "ans": 84.0,
   "sol": "\\(\\dfrac{4}{3}(36 + 9 + 18) = 84\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho khối chóp \\(S.ABCD\\) có đáy là hình bình hành và thể tích bằng 48. Gọi \\(M\\) là trung điểm \\(SC\\); mặt phẳng \\((ABM)\\) cắt \\(SD\\) tại \\(N\\). Tính thể tích khối chóp \\(S.ABMN\\).",
   "ans": 18.0,
   "sol": "\\(N\\) là trung điểm \\(SD\\) (vì \\(MN \\parallel CD\\)). \\(V_{S.ABM} = \\dfrac{1}{2}V_{S.ABC} = 12\\), \\(V_{S.AMN} = \\dfrac{1}{4}V_{S.ACD} = 6\\). Tổng 18.",
   "fig": "b11-chop"
  }
 ]
};
export default E;
