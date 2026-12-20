import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-24",
 "lid": "11-24",
 "g": 11,
 "t": "Đề luyện sau Bài 24: Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
 "sub": "Hình chiếu vuông góc, góc giữa đường thẳng và mặt phẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nếu đường thẳng \\(d\\) vuông góc với mặt phẳng \\((P)\\) thì góc giữa \\(d\\) và \\((P)\\) bằng",
   "opts": [
    "90^\\circ",
    "0^\\circ",
    "45^\\circ",
    "180^\\circ"
   ],
   "ans": 0,
   "sol": "Quy ước."
  },
  {
   "lv": "NB",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Hình chiếu vuông góc của \\(S\\) trên mặt phẳng \\((ABCD)\\) là",
   "opts": [
    "A",
    "B",
    "C",
    "\\text{Tâm của hình vuông}"
   ],
   "ans": 0,
   "sol": "\\(SA \\perp (ABCD)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Góc giữa đường thẳng \\(SC\\) và mặt phẳng \\((ABCD)\\) là",
   "opts": [
    "\\widehat{SCA}",
    "\\widehat{SCB}",
    "\\widehat{SCD}",
    "\\widehat{CSA}"
   ],
   "ans": 0,
   "sol": "Hình chiếu của \\(SC\\) trên \\((ABCD)\\) là \\(AC\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Góc giữa đường thẳng \\(SB\\) và mặt phẳng \\((ABCD)\\) là",
   "opts": [
    "\\widehat{SBA}",
    "\\widehat{SBC}",
    "\\widehat{BSA}",
    "\\widehat{SBD}"
   ],
   "ans": 0,
   "sol": "Hình chiếu của \\(SB\\) là \\(AB\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Góc giữa \\(SB\\) và \\((ABCD)\\) bằng",
   "opts": [
    "45^\\circ",
    "60^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "Tam giác \\(SAB\\) vuông cân tại \\(A\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 2\\). Góc giữa \\(SC\\) và \\((ABCD)\\) bằng",
   "opts": [
    "45^\\circ",
    "60^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(AC = a\\sqrt 2 = SA\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tang của góc giữa đường thẳng \\(A'C\\) và mặt phẳng \\((ABCD)\\) bằng",
   "opts": [
    "\\dfrac{\\sqrt 2}{2}",
    "\\sqrt 2",
    "1",
    "\\dfrac{\\sqrt 3}{3}"
   ],
   "ans": 0,
   "sol": "Góc \\(A'CA\\): \\(\\tan = \\dfrac{AA'}{AC} = \\dfrac{a}{a\\sqrt 2}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 3\\). Góc giữa \\(SB\\) và \\((ABCD)\\) bằng",
   "opts": [
    "60^\\circ",
    "30^\\circ",
    "45^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\tan\\widehat{SBA} = \\sqrt 3\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 2\\). Góc giữa \\(SC\\) và mặt phẳng \\((SAB)\\) bằng",
   "opts": [
    "30^\\circ",
    "45^\\circ",
    "60^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(BC \\perp (SAB)\\) nên góc cần tìm là \\(\\widehat{CSB}\\): \\(\\tan = \\dfrac{BC}{SB} = \\dfrac{a}{a\\sqrt 3}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp tứ giác đều có cạnh đáy và cạnh bên đều bằng \\(a\\). Góc giữa cạnh bên và mặt đáy bằng",
   "opts": [
    "45^\\circ",
    "60^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(AO = \\dfrac{a\\sqrt 2}{2}\\), \\(\\cos\\widehat{SAO} = \\dfrac{AO}{SA} = \\dfrac{\\sqrt 2}{2}\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp tam giác đều có cạnh đáy bằng \\(a\\), cạnh bên bằng \\(2a\\). Côsin của góc giữa cạnh bên và mặt đáy bằng",
   "opts": [
    "\\dfrac{\\sqrt 3}{6}",
    "\\dfrac{\\sqrt 3}{3}",
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 3}{2}"
   ],
   "ans": 0,
   "sol": "Khoảng cách từ đỉnh đáy đến tâm là \\(\\dfrac{a\\sqrt 3}{3}\\), \\(\\cos = \\dfrac{a\\sqrt 3/3}{2a}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình lăng trụ đứng \\(ABC.A'B'C'\\) có đáy là tam giác đều cạnh \\(a\\) và \\(AA' = a\\). Sin của góc giữa \\(AC'\\) và mặt phẳng \\((ABB'A')\\) bằng",
   "opts": [
    "\\dfrac{\\sqrt 6}{4}",
    "\\dfrac{\\sqrt 3}{2}",
    "\\dfrac{\\sqrt 2}{4}",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Gọi \\(M\\) là trung điểm \\(A'B'\\): \\(C'M \\perp (ABB'A')\\), \\(C'M = \\dfrac{a\\sqrt 3}{2}\\), \\(AC' = a\\sqrt 2\\).",
   "fig": "b11-langtru"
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 2\\).",
   "it": [
    [
     "Hình chiếu vuông góc của \\(SC\\) trên \\((ABCD)\\) là \\(SA\\).",
     false
    ],
    [
     "Góc giữa \\(SC\\) và \\((ABCD)\\) bằng \\(45^\\circ\\).",
     true
    ],
    [
     "Tang của góc giữa \\(SB\\) và \\((ABCD)\\) bằng \\(\\sqrt 2\\).",
     true
    ],
    [
     "Góc giữa \\(SD\\) và \\((ABCD)\\) bằng \\(45^\\circ\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Hình chiếu vuông góc của \\(SC\\) trên \\((ABCD)\\) là \\(AC\\). c) \\(\\dfrac{SA}{AB} = \\sqrt 2\\). d) Góc \\(SDA\\) có \\(\\tan = \\sqrt 2\\), không bằng \\(45^\\circ\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). ",
   "it": [
    [
     "Hình chiếu vuông góc của \\(A'C\\) trên \\((ABCD)\\) là \\(AC\\).",
     true
    ],
    [
     "Tang góc giữa \\(A'C\\) và \\((ABCD)\\) bằng \\(\\sqrt 2\\).",
     false
    ],
    [
     "Góc giữa \\(A'B\\) và \\((ABCD)\\) bằng \\(60^\\circ\\).",
     false
    ],
    [
     "Góc giữa \\(A'C\\) và \\((ABCD)\\) nhỏ hơn \\(45^\\circ\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Tang góc giữa \\(A'C\\) và \\((ABCD)\\) bằng \\(\\dfrac{\\sqrt 2}{2}\\). c) Sai, đúng là: Góc giữa \\(A'B\\) và \\((ABCD)\\) bằng \\(45^\\circ\\). d) \\(\\tan = \\dfrac{\\sqrt 2}{2} \\ne 1\\).",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy và cạnh bên bằng 2, \\(O\\) là tâm đáy.",
   "it": [
    [
     "\\(A\\) là hình chiếu vuông góc của \\(S\\) trên \\((ABCD)\\).",
     false
    ],
    [
     "\\(SO = \\sqrt 2\\).",
     true
    ],
    [
     "Góc giữa \\(SA\\) và \\((ABCD)\\) bằng \\(60^\\circ\\).",
     false
    ],
    [
     "Góc giữa \\(SA\\) và \\((SBD)\\) bằng \\(45^\\circ\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(O\\) là hình chiếu vuông góc của \\(S\\) trên \\((ABCD)\\). c) Sai, đúng là: Góc giữa \\(SA\\) và \\((ABCD)\\) bằng \\(45^\\circ\\). d) \\(AO \\perp (SBD)\\), góc cần tìm là \\(\\widehat{ASO} = 45^\\circ\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một chiếc thang dài 5 m dựa vào bức tường thẳng đứng, chân thang cách chân tường 3 m trên mặt sân phẳng.",
   "it": [
    [
     "Đầu thang cao 4 m so với mặt sân.",
     true
    ],
    [
     "Côsin góc giữa thang và mặt sân bằng \\(\\dfrac{4}{5}\\).",
     false
    ],
    [
     "Góc giữa thang và mặt sân xấp xỉ \\(36{,}9^\\circ\\).",
     false
    ],
    [
     "Góc giữa thang và mặt tường xấp xỉ \\(53{,}1^\\circ\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Côsin góc giữa thang và mặt sân bằng \\(\\dfrac{3}{5}\\). c) Sai, đúng là: Góc giữa thang và mặt sân xấp xỉ \\(53{,}1^\\circ\\). d) Góc với tường bằng \\(90^\\circ - 53{,}1^\\circ \\approx 36{,}9^\\circ\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = 2AB\\). Tính tang góc giữa \\(SD\\) và \\((ABCD)\\).",
   "ans": 2.0,
   "sol": "\\(AD\\) là hình chiếu của \\(SD\\), \\(\\tan\\widehat{SDA} = \\dfrac{SA}{AD} = 2\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = 1\\), \\(SA = \\sqrt 6\\). Tính góc giữa \\(SC\\) và \\((ABCD)\\) (đơn vị độ).",
   "ans": 60.0,
   "sol": "\\(\\tan\\widehat{SCA} = \\dfrac{\\sqrt 6}{\\sqrt 2} = \\sqrt 3\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tính côsin góc giữa \\(A'C\\) và \\((ABCD)\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.82,
   "sol": "\\(AC\\) là hình chiếu của \\(A'C\\): \\(\\cos = \\dfrac{AC}{A'C} = \\dfrac{\\sqrt 2}{\\sqrt 3} \\approx 0{,}82\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp tam giác đều có cạnh đáy bằng 3, cạnh bên bằng 2. Tính góc giữa cạnh bên và mặt đáy (đơn vị độ).",
   "ans": 30.0,
   "sol": "Khoảng cách từ đỉnh đáy đến tâm đáy là \\(\\sqrt 3\\). \\(\\cos = \\dfrac{\\sqrt 3}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB\\). Tính góc giữa \\(SC\\) và mặt phẳng \\((SAB)\\) (đơn vị độ, làm tròn đến hàng phần mười).",
   "ans": 35.3,
   "sol": "Góc \\(CSB\\): \\(\\tan = \\dfrac{BC}{SB} = \\dfrac{1}{\\sqrt 2}\\), góc \\(\\approx 35{,}3^\\circ\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VDC",
   "q": "Cho hình lăng trụ đứng \\(ABC.A'B'C'\\) có đáy là tam giác đều cạnh 2 và \\(AA' = 1\\). Tính sin góc giữa \\(AC'\\) và mặt phẳng \\((ABB'A')\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.77,
   "sol": "Hạ \\(C'H \\perp A'B'\\) thì \\(C'H \\perp (ABB'A')\\), \\(C'H = \\sqrt 3\\), \\(AC' = \\sqrt{4 + 1} = \\sqrt 5\\), \\(\\sin = \\dfrac{\\sqrt 3}{\\sqrt 5} \\approx 0{,}77\\).",
   "fig": "b11-langtru"
  }
 ]
};
export default E;
