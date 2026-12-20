import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-22",
 "lid": "11-22",
 "g": 11,
 "t": "Đề luyện sau Bài 22: Hai đường thẳng vuông góc",
 "sub": "Góc giữa hai đường thẳng, hai đường thẳng vuông góc",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Góc giữa hai đường thẳng trong không gian có số đo thuộc đoạn",
   "opts": [
    "[0^\\circ; 90^\\circ]",
    "[0^\\circ; 180^\\circ]",
    "(0^\\circ; 90^\\circ)",
    "[0^\\circ; 360^\\circ)"
   ],
   "ans": 0,
   "sol": "Định nghĩa góc giữa hai đường thẳng."
  },
  {
   "lv": "NB",
   "q": "Hai đường thẳng \\(a\\) và \\(b\\) vuông góc với nhau nếu",
   "opts": [
    "\\text{Góc giữa chúng bằng $90^\\circ$}",
    "\\text{Chúng cắt nhau}",
    "\\text{Chúng chéo nhau}",
    "\\text{Chúng cùng nằm trong một mặt phẳng}"
   ],
   "ans": 0,
   "sol": "Định nghĩa; hai đường thẳng vuông góc có thể không cắt nhau."
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Góc giữa hai đường thẳng \\(AB\\) và \\(B'C'\\) bằng",
   "opts": [
    "90^\\circ",
    "45^\\circ",
    "60^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(B'C' \\parallel BC \\perp AB\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Góc giữa hai đường thẳng \\(AB\\) và \\(A'C'\\) bằng",
   "opts": [
    "45^\\circ",
    "90^\\circ",
    "60^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(A'C' \\parallel AC\\), góc \\(BAC = 45^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Góc giữa hai đường thẳng \\(AD'\\) và \\(BC'\\) bằng",
   "opts": [
    "0^\\circ",
    "45^\\circ",
    "60^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "\\(AD' \\parallel BC'\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Góc giữa hai đường thẳng \\(A'B\\) và \\(B'C\\) bằng",
   "opts": [
    "60^\\circ",
    "45^\\circ",
    "90^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(A'B \\parallel D'C\\); tam giác \\(B'CD'\\) đều (các cạnh là đường chéo mặt).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho ba đường thẳng \\(a, b, c\\) với \\(a \\parallel b\\) và \\(c \\perp a\\). Khi đó",
   "opts": [
    "c \\perp b",
    "c \\parallel b",
    "\\text{$c$ cắt $b$}",
    "\\text{$c$ và $b$ chéo nhau}"
   ],
   "ans": 0,
   "sol": "Góc giữa \\(c\\) và \\(b\\) bằng góc giữa \\(c\\) và \\(a\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện đều \\(ABCD\\). Góc giữa hai đường thẳng \\(AB\\) và \\(CD\\) bằng",
   "opts": [
    "90^\\circ",
    "60^\\circ",
    "45^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "Gọi \\(M\\) là trung điểm \\(CD\\): \\(CD \\perp AM\\), \\(CD \\perp BM\\) nên \\(CD \\perp (ABM)\\), suy ra \\(CD \\perp AB\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AB = CD = 2a\\). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm của \\(BC\\), \\(AD\\), biết \\(MN = a\\sqrt 3\\). Góc giữa hai đường thẳng \\(AB\\) và \\(CD\\) bằng",
   "opts": [
    "60^\\circ",
    "30^\\circ",
    "90^\\circ",
    "45^\\circ"
   ],
   "ans": 0,
   "sol": "Gọi \\(P\\) là trung điểm \\(AC\\): \\(PM = PN = a\\), \\(\\cos\\widehat{MPN} = \\dfrac{a^2 + a^2 - 3a^2}{2a^2} = -\\dfrac{1}{2}\\), góc \\(MPN = 120^\\circ\\). Góc giữa hai đường thẳng bằng \\(60^\\circ\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông cạnh \\(a\\) và tất cả các cạnh bên bằng \\(a\\). Góc giữa hai đường thẳng \\(SA\\) và \\(CD\\) bằng",
   "opts": [
    "60^\\circ",
    "45^\\circ",
    "90^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(CD \\parallel AB\\), tam giác \\(SAB\\) đều.",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(AB = 1\\), \\(AD = 2\\), \\(AA' = 2\\). Côsin của góc giữa hai đường thẳng \\(AC\\) và \\(B'D\\) bằng",
   "opts": [
    "\\dfrac{\\sqrt 5}{5}",
    "\\dfrac{2\\sqrt 5}{5}",
    "\\dfrac{1}{3}",
    "\\dfrac{\\sqrt 5}{3}"
   ],
   "ans": 0,
   "sol": "Đặt \\(A\\) là gốc, \\(\\overrightarrow{AC} = (1; 2; 0)\\), \\(\\overrightarrow{B'D} = (-1; 2; -2)\\). \\(\\cos = \\dfrac{|-1 + 4|}{\\sqrt 5 \\cdot 3}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc và \\(OA = OB = OC\\). Gọi \\(M\\) là trung điểm \\(AB\\). Góc giữa hai đường thẳng \\(OM\\) và \\(BC\\) bằng",
   "opts": [
    "60^\\circ",
    "45^\\circ",
    "90^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "Gọi \\(N\\) là trung điểm \\(AC\\): \\(MN \\parallel BC\\). Tam giác \\(OMN\\) có ba cạnh bằng nhau (bằng \\(\\dfrac{\\sqrt 2}{2}OA\\)) nên đều."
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
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). ",
   "it": [
    [
     "\\(AB \\perp BB'\\).",
     true
    ],
    [
     "Góc giữa \\(AC\\) và \\(A'C'\\) bằng \\(90^\\circ\\).",
     false
    ],
    [
     "\\(AB' \\perp CD'\\).",
     true
    ],
    [
     "Góc giữa \\(AB'\\) và \\(BC'\\) bằng \\(90^\\circ\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Góc giữa \\(AC\\) và \\(A'C'\\) bằng \\(0^\\circ\\). c) \\(AB' \\parallel DC'\\), mà \\(DC' \\perp CD'\\) (hai đường chéo của hình vuông). d) \\(BC' \\parallel AD'\\), tam giác \\(AB'D'\\) đều nên góc bằng \\(60^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh \\(a\\), \\(M\\) là trung điểm \\(CD\\).",
   "it": [
    [
     "Góc giữa \\(AB\\) và \\(CD\\) bằng \\(60^\\circ\\).",
     false
    ],
    [
     "\\(AM \\perp CD\\).",
     true
    ],
    [
     "\\(BM \\perp CD\\).",
     true
    ],
    [
     "Góc giữa \\(AB\\) và \\(BC\\) bằng \\(60^\\circ\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(AB \\perp CD\\). d) Tam giác \\(ABC\\) đều nên góc bằng \\(60^\\circ\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông cạnh \\(a\\), tất cả các cạnh bên bằng \\(a\\).",
   "it": [
    [
     "Tam giác \\(SAB\\) đều.",
     true
    ],
    [
     "Góc giữa \\(SA\\) và \\(CD\\) bằng \\(60^\\circ\\).",
     true
    ],
    [
     "Góc giữa \\(SA\\) và \\(SC\\) bằng \\(60^\\circ\\).",
     false
    ],
    [
     "Góc giữa \\(SB\\) và \\(AD\\) bằng \\(60^\\circ\\).",
     true
    ]
   ],
   "sol": "c) Sai: \\(SA^2 + SC^2 = 2a^2 = AC^2\\). d) \\(AD \\parallel BC\\), tam giác \\(SBC\\) đều nên góc bằng \\(60^\\circ\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc và \\(OA = OB = OC = 1\\).",
   "it": [
    [
     "Góc giữa \\(OA\\) và \\(BC\\) bằng \\(45^\\circ\\).",
     false
    ],
    [
     "\\(AB = \\sqrt 2\\).",
     true
    ],
    [
     "Tam giác \\(ABC\\) vuông.",
     false
    ],
    [
     "Góc giữa \\(OM\\) và \\(BC\\) bằng \\(90^\\circ\\), với \\(M\\) là trung điểm \\(AB\\).",
     false
    ]
   ],
   "sol": "a) Sai: \\(OA \\perp (OBC)\\). c) Sai, đúng là: Tam giác \\(ABC\\) đều. d) Góc bằng \\(60^\\circ\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tính góc giữa hai đường thẳng \\(A'C'\\) và \\(BD\\) (đơn vị độ).",
   "ans": 90.0,
   "sol": "\\(A'C' \\parallel AC \\perp BD\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tính góc giữa hai đường thẳng \\(A'C\\) và \\(C'D'\\) (đơn vị độ, làm tròn đến hàng phần mười).",
   "ans": 54.7,
   "sol": "\\(C'D' \\parallel CD\\), tam giác \\(A'DC\\) vuông tại \\(D\\) nên \\(\\cos\\widehat{A'CD} = \\dfrac{CD}{A'C} = \\dfrac{1}{\\sqrt 3}\\), góc \\(\\approx 54{,}7^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tính góc giữa hai đường thẳng \\(AB\\) và \\(DC'\\) (đơn vị độ).",
   "ans": 45.0,
   "sol": "\\(AB \\parallel DC\\), góc \\(CDC' = 45^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AB = 6\\), \\(CD = 8\\). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm \\(BC\\), \\(AD\\), biết \\(MN = 5\\). Tính góc giữa \\(AB\\) và \\(CD\\) (đơn vị độ).",
   "ans": 90.0,
   "sol": "Với \\(P\\) là trung điểm \\(AC\\): \\(PM = 3\\), \\(PN = 4\\), \\(MN = 5\\) nên góc \\(MPN = 90^\\circ\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(AB = 2\\), \\(AD = 3\\), \\(AA' = 1\\). Tính côsin góc giữa \\(AC\\) và \\(B'D\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.37,
   "sol": "Đặt \\(A\\) làm gốc tọa độ: \\(\\overrightarrow{AC} = (2; 3; 0)\\), \\(\\overrightarrow{B'D} = (-2; 3; -1)\\), \\(\\cos = \\dfrac{|-4 + 9|}{\\sqrt{13} \\cdot \\sqrt{14}} = \\dfrac{5}{\\sqrt{182}} \\approx 0{,}37\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABC\\) có \\(SA = SB = SC = AB = AC = a\\) và \\(BC = a\\sqrt 2\\). Tính góc giữa hai đường thẳng \\(SC\\) và \\(AB\\) (đơn vị độ).",
   "ans": 60.0,
   "sol": "\\(\\overrightarrow{SC} \\cdot \\overrightarrow{AB} = (\\overrightarrow{AC} - \\overrightarrow{AS}) \\cdot \\overrightarrow{AB} = 0 - \\dfrac{a^2}{2}\\) (vì \\(AC \\perp AB\\), tam giác \\(SAB\\) đều). \\(\\cos = \\dfrac{1}{2}\\), góc \\(60^\\circ\\)."
  }
 ]
};
export default E;
