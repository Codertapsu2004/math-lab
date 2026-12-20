import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-26",
 "lid": "11-26",
 "g": 11,
 "t": "Đề luyện sau Bài 26: Khoảng cách",
 "sub": "Khoảng cách từ điểm đến đường thẳng, mặt phẳng; giữa hai đường thẳng chéo nhau",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Khoảng cách từ điểm \\(M\\) đến mặt phẳng \\((P)\\) là",
   "opts": [
    "\\text{Độ dài $MH$, với $H$ là hình chiếu vuông góc của $M$ trên $(P)$}",
    "\\text{Độ dài $MA$ với $A$ bất kì thuộc $(P)$}",
    "\\text{Độ dài lớn nhất từ $M$ đến $(P)$}",
    "\\text{Luôn bằng 0}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Khoảng cách giữa hai mặt phẳng song song bằng",
   "opts": [
    "\\text{Khoảng cách từ một điểm bất kì của mặt phẳng này đến mặt phẳng kia}",
    "\\text{Độ dài một đoạn thẳng bất kì nối hai mặt phẳng}",
    "0",
    "\\text{Không xác định được}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = a\\). Khoảng cách từ \\(S\\) đến mặt phẳng \\((ABCD)\\) bằng",
   "opts": [
    "a",
    "a\\sqrt 2",
    "\\dfrac{a}{2}",
    "a\\sqrt 3"
   ],
   "ans": 0,
   "sol": "\\(SA \\perp (ABCD)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\\) đến mặt phẳng \\((BCC'B')\\) bằng",
   "opts": [
    "a",
    "a\\sqrt 2",
    "\\dfrac{a}{2}",
    "a\\sqrt 3"
   ],
   "ans": 0,
   "sol": "\\(AB \\perp (BCC'B')\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương cạnh \\(a\\). Khoảng cách giữa hai mặt phẳng \\((ABCD)\\) và \\((A'B'C'D')\\) bằng",
   "opts": [
    "a",
    "a\\sqrt 2",
    "2a",
    "a\\sqrt 3"
   ],
   "ans": 0,
   "sol": "Bằng độ dài cạnh bên.",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\). Khoảng cách từ \\(B\\) đến mặt phẳng \\((SAD)\\) bằng",
   "opts": [
    "a",
    "a\\sqrt 2",
    "\\dfrac{a}{2}",
    "\\dfrac{a\\sqrt 2}{2}"
   ],
   "ans": 0,
   "sol": "\\(AB \\perp (SAD)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Khoảng cách từ \\(A\\) đến đường thẳng \\(CC'\\) bằng",
   "opts": [
    "a\\sqrt 2",
    "a",
    "a\\sqrt 3",
    "\\dfrac{a\\sqrt 2}{2}"
   ],
   "ans": 0,
   "sol": "\\(AC \\perp CC'\\), \\(AC = a\\sqrt 2\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Khoảng cách từ \\(A\\) đến mặt phẳng \\((SBC)\\) bằng",
   "opts": [
    "\\dfrac{a\\sqrt 2}{2}",
    "a",
    "\\dfrac{a\\sqrt 3}{3}",
    "a\\sqrt 2"
   ],
   "ans": 0,
   "sol": "Kẻ \\(AH \\perp SB\\) thì \\(AH \\perp (SBC)\\); \\(AH = \\dfrac{SA \\cdot AB}{SB}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Khoảng cách từ \\(A\\) đến mặt phẳng \\((SBD)\\) bằng",
   "opts": [
    "\\dfrac{a\\sqrt 3}{3}",
    "\\dfrac{a\\sqrt 2}{2}",
    "\\dfrac{a}{2}",
    "a"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{h^2} = \\dfrac{1}{SA^2} + \\dfrac{1}{AB^2} + \\dfrac{1}{AD^2} = \\dfrac{3}{a^2}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Khoảng cách giữa hai đường thẳng \\(AB\\) và \\(CC'\\) bằng",
   "opts": [
    "a",
    "a\\sqrt 2",
    "\\dfrac{a}{2}",
    "a\\sqrt 3"
   ],
   "ans": 0,
   "sol": "\\(BC\\) vuông góc với cả \\(AB\\) và \\(CC'\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Khoảng cách từ \\(A\\) đến mặt phẳng \\((A'BD)\\) bằng",
   "opts": [
    "\\dfrac{a\\sqrt 3}{3}",
    "\\dfrac{a\\sqrt 2}{2}",
    "\\dfrac{a}{2}",
    "a\\sqrt 3"
   ],
   "ans": 0,
   "sol": "Tứ diện \\(AA'BD\\) vuông tại \\(A\\): \\(\\dfrac{1}{h^2} = \\dfrac{3}{a^2}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Khoảng cách giữa hai đường thẳng \\(AB\\) và \\(SC\\) bằng",
   "opts": [
    "\\dfrac{a\\sqrt 2}{2}",
    "a",
    "\\dfrac{a\\sqrt 3}{3}",
    "a\\sqrt 2"
   ],
   "ans": 0,
   "sol": "\\(AB \\parallel (SCD)\\) nên khoảng cách bằng \\(d(A, (SCD)) = \\dfrac{SA \\cdot AD}{SD} = \\dfrac{a}{\\sqrt 2}\\).",
   "fig": "b11-chopvu"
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\).",
   "it": [
    [
     "\\(d(S, (ABCD)) = a\\).",
     true
    ],
    [
     "\\(d(C, (SAB)) = a\\sqrt 2\\).",
     false
    ],
    [
     "\\(d(A, (SBC)) = \\dfrac{a\\sqrt 2}{2}\\).",
     true
    ],
    [
     "\\(d(A, (SBD)) = \\dfrac{a\\sqrt 3}{3}\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(d(C, (SAB)) = a\\). d) \\(d(A, (SBD)) = \\dfrac{a\\sqrt 3}{3}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 1.",
   "it": [
    [
     "\\(d(A, (BCC'B')) = 1\\).",
     true
    ],
    [
     "\\(d(A, (BDD'B')) = \\dfrac{\\sqrt 2}{2}\\).",
     true
    ],
    [
     "\\(d(A, (A'BD)) = \\dfrac{\\sqrt 2}{2}\\).",
     false
    ],
    [
     "Khoảng cách giữa \\(BD\\) và \\(B'D'\\) bằng \\(\\sqrt 2\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(d(A, (A'BD)) = \\dfrac{\\sqrt 3}{3}\\). d) Hai đường thẳng song song nằm trong hai mặt đáy, khoảng cách bằng 1.",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = OB = OC = 1\\).",
   "it": [
    [
     "\\(d(O, (ABC)) = \\dfrac{\\sqrt 2}{2}\\).",
     false
    ],
    [
     "\\(d(A, (OBC)) = \\sqrt 2\\).",
     false
    ],
    [
     "Khoảng cách giữa \\(OA\\) và \\(BC\\) bằng \\(\\dfrac{\\sqrt 2}{2}\\).",
     true
    ],
    [
     "Khoảng cách từ \\(C\\) đến đường thẳng \\(AB\\) bằng \\(\\dfrac{\\sqrt 6}{2}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(d(O, (ABC)) = \\dfrac{\\sqrt 3}{3}\\). b) Sai, đúng là: \\(d(A, (OBC)) = 1\\). c) Đoạn vuông góc chung là \\(OM\\), \\(M\\) là trung điểm \\(BC\\). d) Tam giác \\(ABC\\) đều cạnh \\(\\sqrt 2\\), đường cao \\(\\dfrac{\\sqrt 6}{2}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một căn phòng có dạng hình hộp chữ nhật dài 6 m, rộng 4 m, cao 3 m.",
   "it": [
    [
     "Khoảng cách giữa sàn và trần là 3 m.",
     true
    ],
    [
     "Khoảng cách giữa hai bức tường đối diện song song với chiều dài phòng là 4 m.",
     true
    ],
    [
     "Khoảng cách từ một góc sàn đến góc trần đối diện xấp xỉ 7,81 m.",
     true
    ],
    [
     "Khoảng cách từ một góc sàn đến góc trần đối diện là 7 m.",
     false
    ]
   ],
   "sol": "c) \\(\\sqrt{36 + 16 + 9} = \\sqrt{61}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = 2\\). Tính khoảng cách từ \\(A\\) đến \\((SBC)\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.41,
   "sol": "\\(\\dfrac{2 \\cdot 2}{2\\sqrt 2} = \\sqrt 2\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 3. Tính khoảng cách từ \\(A\\) đến \\((A'BD)\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.73,
   "sol": "\\(\\dfrac{3}{\\sqrt 3} = \\sqrt 3\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = 2\\), \\(OB = 3\\), \\(OC = 6\\). Tính khoảng cách từ \\(O\\) đến \\((ABC)\\) (làm tròn đến hàng phần mười).",
   "ans": 1.6,
   "sol": "\\(\\dfrac{1}{h^2} = \\dfrac{1}{4} + \\dfrac{1}{9} + \\dfrac{1}{36} = \\dfrac{14}{36}\\), \\(h = \\dfrac{6}{\\sqrt{14}} \\approx 1{,}6\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 2. Tính khoảng cách từ \\(A\\) đến đường thẳng \\(CC'\\) (làm tròn đến hàng phần trăm).",
   "ans": 2.83,
   "sol": "\\(AC = 2\\sqrt 2 \\approx 2{,}83\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = 1\\). Tính khoảng cách giữa \\(AB\\) và \\(SC\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.71,
   "sol": "\\(d(A, (SCD)) = \\dfrac{\\sqrt 2}{2} \\approx 0{,}71\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy và cạnh bên đều bằng 2. Tính khoảng cách từ \\(A\\) đến mặt phẳng \\((SCD)\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.63,
   "sol": "\\(SO = \\sqrt 2\\), \\(OM = 1\\) (\\(M\\) trung điểm \\(CD\\)): \\(d(O, (SCD)) = \\dfrac{SO \\cdot OM}{SM} = \\sqrt{\\dfrac{2}{3}}\\). Vì \\(AC = 2OC\\) nên \\(d(A, (SCD)) = 2\\sqrt{\\dfrac{2}{3}} \\approx 1{,}63\\).",
   "fig": "b11-chop"
  }
 ]
};
export default E;
