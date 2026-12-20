import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-23",
 "lid": "11-23",
 "g": 11,
 "t": "Đề luyện sau Bài 23: Đường thẳng vuông góc với mặt phẳng",
 "sub": "Định nghĩa, điều kiện, tính chất và các bài toán chứng minh vuông góc",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đường thẳng \\(d\\) vuông góc với mặt phẳng \\((P)\\) nếu",
   "opts": [
    "\\text{$d$ vuông góc với mọi đường thẳng nằm trong $(P)$}",
    "\\text{$d$ vuông góc với một đường thẳng nằm trong $(P)$}",
    "\\text{$d$ vuông góc với hai đường thẳng song song nằm trong $(P)$}",
    "\\text{$d$ không cắt $(P)$}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Nếu đường thẳng \\(d\\) vuông góc với hai đường thẳng cắt nhau cùng nằm trong \\((P)\\) thì",
   "opts": [
    "d \\perp (P)",
    "d \\parallel (P)",
    "d \\subset (P)",
    "\\text{$d$ cắt $(P)$ nhưng không vuông góc}"
   ],
   "ans": 0,
   "sol": "Điều kiện để đường thẳng vuông góc với mặt phẳng."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Đường thẳng \\(BC\\) vuông góc với mặt phẳng",
   "opts": [
    "(SAB)",
    "(SAD)",
    "(SAC)",
    "(SCD)"
   ],
   "ans": 0,
   "sol": "\\(BC \\perp AB\\), \\(BC \\perp SA\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Đường thẳng \\(BD\\) vuông góc với mặt phẳng",
   "opts": [
    "(SAC)",
    "(SAB)",
    "(SAD)",
    "(SBC)"
   ],
   "ans": 0,
   "sol": "\\(BD \\perp AC\\), \\(BD \\perp SA\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Đường thẳng \\(CD\\) vuông góc với mặt phẳng",
   "opts": [
    "(SAD)",
    "(SAB)",
    "(SAC)",
    "(SBC)"
   ],
   "ans": 0,
   "sol": "\\(CD \\perp AD\\), \\(CD \\perp SA\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Qua một điểm cho trước có bao nhiêu mặt phẳng vuông góc với một đường thẳng cho trước?",
   "opts": [
    "1",
    "0",
    "2",
    "\\text{Vô số}"
   ],
   "ans": 0,
   "sol": "Tính chất."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Tam giác \\(SBC\\) là",
   "opts": [
    "\\text{Tam giác vuông tại $B$}",
    "\\text{Tam giác vuông tại $C$}",
    "\\text{Tam giác đều}",
    "\\text{Tam giác vuông tại $S$}"
   ],
   "ans": 0,
   "sol": "\\(BC \\perp (SAB)\\) nên \\(BC \\perp SB\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Gọi \\(H\\) là hình chiếu vuông góc của \\(A\\) trên \\(SB\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "AH \\perp SC",
    "AH \\perp SD",
    "AH \\perp AC",
    "AH \\perp CD"
   ],
   "ans": 0,
   "sol": "\\(BC \\perp (SAB)\\) nên \\(BC \\perp AH\\); thêm \\(AH \\perp SB\\) nên \\(AH \\perp (SBC)\\), suy ra \\(AH \\perp SC\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc. Khẳng định nào sau đây đúng?",
   "opts": [
    "OA \\perp (OBC)",
    "OA \\perp (ABC)",
    "OA \\perp AB",
    "OA \\parallel BC"
   ],
   "ans": 0,
   "sol": "\\(OA \\perp OB\\), \\(OA \\perp OC\\)."
  },
  {
   "lv": "VD",
   "q": "Tập hợp các điểm cách đều hai điểm \\(A\\), \\(B\\) phân biệt trong không gian là",
   "opts": [
    "\\text{Mặt phẳng trung trực của đoạn $AB$}",
    "\\text{Đường trung trực của đoạn $AB$}",
    "\\text{Trung điểm của $AB$}",
    "\\text{Đường thẳng $AB$}"
   ],
   "ans": 0,
   "sol": "Mặt phẳng vuông góc với \\(AB\\) tại trung điểm."
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\) và tam giác \\(ABC\\) vuông tại \\(B\\). Số mặt của hình chóp là tam giác vuông là",
   "opts": [
    "4",
    "3",
    "2",
    "1"
   ],
   "ans": 0,
   "sol": "\\(SAB\\), \\(SAC\\) vuông tại \\(A\\); \\(ABC\\) vuông tại \\(B\\); \\(BC \\perp (SAB)\\) nên \\(SBC\\) vuông tại \\(B\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = a\\). Độ dài \\(SC\\) bằng",
   "opts": [
    "a\\sqrt 3",
    "a\\sqrt 2",
    "2a",
    "a"
   ],
   "ans": 0,
   "sol": "\\(AC = a\\sqrt 2\\), \\(SC^2 = SA^2 + AC^2 = 3a^2\\).",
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). ",
   "it": [
    [
     "\\(SA \\perp BD\\).",
     true
    ],
    [
     "\\(BD \\perp (SAB)\\).",
     false
    ],
    [
     "\\(BC \\perp SB\\).",
     true
    ],
    [
     "\\(CD \\perp SD\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(BD \\perp (SAC)\\). d) \\(CD \\perp AD\\), \\(CD \\perp SA\\) nên \\(CD \\perp (SAD)\\), do đó \\(CD \\perp SD\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), tam giác \\(ABC\\) vuông tại \\(B\\).",
   "it": [
    [
     "\\(BC \\perp (SAB)\\).",
     true
    ],
    [
     "Tam giác \\(SBC\\) vuông tại \\(B\\).",
     true
    ],
    [
     "\\(AB \\perp SC\\).",
     false
    ],
    [
     "Nếu \\(H\\) là hình chiếu của \\(A\\) trên \\(SB\\) thì \\(AH \\perp SA\\).",
     false
    ]
   ],
   "sol": "c) Nếu \\(AB \\perp SC\\), cùng với \\(AB \\perp SA\\) sẽ có \\(AB \\perp (SAC)\\), kéo theo \\(AB \\perp AC\\), vô lí. d) Sai: \\(AH \\perp (SBC)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = OB = OC = 1\\). Gọi \\(H\\) là hình chiếu vuông góc của \\(O\\) trên \\((ABC)\\).",
   "it": [
    [
     "\\(OA \\perp (ABC)\\).",
     false
    ],
    [
     "\\(OA \\perp AB\\).",
     false
    ],
    [
     "\\(H\\) là trực tâm tam giác \\(ABC\\).",
     true
    ],
    [
     "\\(OH = \\dfrac{\\sqrt 3}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(OA \\perp (OBC)\\). b) Sai, đúng là: \\(OA \\perp BC\\). d) \\(\\dfrac{1}{OH^2} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2} = 3\\), \\(OH = \\dfrac{\\sqrt 3}{3}\\)."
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
     "\\(AA' \\perp (ABCD)\\).",
     true
    ],
    [
     "\\(BD \\perp (ACC'A')\\).",
     true
    ],
    [
     "\\(AC' \\perp BD\\).",
     true
    ],
    [
     "\\(A'C \\perp (ABCD)\\).",
     false
    ]
   ],
   "sol": "c) \\(BD \\perp (ACC'A')\\) chứa \\(AC'\\). d) \\(A'C\\) không vuông góc với \\(AC\\).",
   "fig": "b11-hop"
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = 3\\), \\(AB = 4\\). Tính \\(SB\\).",
   "ans": 5.0,
   "sol": "\\(\\sqrt{9 + 16}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB = 2\\). Tính \\(SC\\) (làm tròn đến hàng phần trăm).",
   "ans": 3.46,
   "sol": "\\(SC = \\sqrt{4 + 8} = 2\\sqrt 3 \\approx 3{,}46\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc và \\(OA = OB = OC = 1\\). Tính khoảng cách \\(OH\\) từ \\(O\\) đến mặt phẳng \\((ABC)\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.58,
   "sol": "\\(\\dfrac{1}{OH^2} = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Hình chóp có bao nhiêu mặt bên là tam giác vuông?",
   "ans": 4.0,
   "sol": "\\(SAB, SAD\\) vuông tại \\(A\\); \\(SBC\\) vuông tại \\(B\\); \\(SCD\\) vuông tại \\(D\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), tam giác \\(ABC\\) vuông tại \\(B\\), \\(SA = AB = BC = 2\\). Tính diện tích tam giác \\(SBC\\) (làm tròn đến hàng phần trăm).",
   "ans": 2.83,
   "sol": "Tam giác \\(SBC\\) vuông tại \\(B\\): \\(\\dfrac{1}{2} \\cdot 2\\sqrt 2 \\cdot 2 = 2\\sqrt 2 \\approx 2{,}83\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = 1\\), \\(OB = OC = 2\\). Tính khoảng cách từ \\(O\\) đến mặt phẳng \\((ABC)\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.82,
   "sol": "\\(\\dfrac{1}{h^2} = 1 + \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{3}{2}\\), \\(h = \\sqrt{\\dfrac{2}{3}} \\approx 0{,}82\\)."
  }
 ]
};
export default E;
