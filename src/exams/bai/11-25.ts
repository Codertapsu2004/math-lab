import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-25",
 "lid": "11-25",
 "g": 11,
 "t": "Đề luyện sau Bài 25: Hai mặt phẳng vuông góc",
 "sub": "Góc giữa hai mặt phẳng, góc nhị diện, điều kiện hai mặt phẳng vuông góc",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hai mặt phẳng vuông góc với nhau nếu",
   "opts": [
    "\\text{Góc giữa chúng bằng $90^\\circ$}",
    "\\text{Chúng cắt nhau}",
    "\\text{Chúng không có điểm chung}",
    "\\text{Chúng cùng chứa một đường thẳng}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Nếu mặt phẳng \\((P)\\) chứa một đường thẳng vuông góc với mặt phẳng \\((Q)\\) thì",
   "opts": [
    "(P) \\perp (Q)",
    "(P) \\parallel (Q)",
    "(P) \\equiv (Q)",
    "\\text{Góc giữa $(P)$ và $(Q)$ bằng $45^\\circ$}"
   ],
   "ans": 0,
   "sol": "Điều kiện để hai mặt phẳng vuông góc."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Mặt phẳng \\((SAB)\\) vuông góc với mặt phẳng",
   "opts": [
    "(ABCD)",
    "(SCD)",
    "\\text{$(SAC)$ và chỉ mặt phẳng đó}",
    "(SBD)"
   ],
   "ans": 0,
   "sol": "\\((SAB)\\) chứa \\(SA \\perp (ABCD)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Mặt phẳng \\((SBC)\\) vuông góc với mặt phẳng",
   "opts": [
    "(SAB)",
    "(SCD)",
    "(SAD)",
    "(SBD)"
   ],
   "ans": 0,
   "sol": "\\(BC \\perp (SAB)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Mặt phẳng \\((SAC)\\) vuông góc với mặt phẳng",
   "opts": [
    "(SBD)",
    "(SAB)",
    "(SBC)",
    "(SCD)"
   ],
   "ans": 0,
   "sol": "\\(BD \\perp (SAC)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "TH",
   "q": "Hình hộp chữ nhật có bao nhiêu cặp mặt vuông góc với nhau?",
   "opts": [
    "12",
    "6",
    "8",
    "24"
   ],
   "ans": 0,
   "sol": "Mỗi mặt vuông góc với 4 mặt khác: \\(\\dfrac{6 \\cdot 4}{2} = 12\\)."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Góc nhị diện \\([S, BC, A]\\) có số đo bằng số đo của góc",
   "opts": [
    "\\widehat{SBA}",
    "\\widehat{SCA}",
    "\\widehat{SBC}",
    "\\widehat{BSA}"
   ],
   "ans": 0,
   "sol": "\\(AB \\perp BC\\), \\(SB \\perp BC\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(SA = AB\\). Số đo góc nhị diện \\([S, BC, A]\\) bằng",
   "opts": [
    "45^\\circ",
    "60^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "Tam giác \\(SAB\\) vuông cân.",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 3\\). Số đo góc nhị diện \\([S, BC, A]\\) bằng",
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
   "q": "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy \\(a\\) và chiều cao \\(\\dfrac{a}{2}\\). Góc giữa mặt bên và mặt đáy bằng",
   "opts": [
    "45^\\circ",
    "60^\\circ",
    "30^\\circ",
    "90^\\circ"
   ],
   "ans": 0,
   "sol": "Với \\(M\\) là trung điểm \\(CD\\): \\(OM = \\dfrac{a}{2} = SO\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp tứ giác đều có cạnh đáy và cạnh bên đều bằng \\(a\\). Tang của góc giữa mặt bên và mặt đáy bằng",
   "opts": [
    "\\sqrt 2",
    "1",
    "\\sqrt 3",
    "\\dfrac{\\sqrt 2}{2}"
   ],
   "ans": 0,
   "sol": "\\(SO = \\dfrac{a\\sqrt 2}{2}\\), \\(OM = \\dfrac{a}{2}\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Côsin của góc giữa hai mặt của một tứ diện đều bằng",
   "opts": [
    "\\dfrac{1}{3}",
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 3}{3}",
    "\\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "Với \\(M\\) là trung điểm cạnh chung, \\(\\cos\\widehat{AMD} = \\dfrac{MA^2 + MD^2 - AD^2}{2MA \\cdot MD} = \\dfrac{1}{3}\\).",
   "fig": "b11-tudien"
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = a\\), \\(SA = a\\sqrt 3\\).",
   "it": [
    [
     "\\((SAB) \\perp (ABCD)\\).",
     true
    ],
    [
     "\\((SAB) \\perp (SCD)\\).",
     false
    ],
    [
     "Số đo góc nhị diện \\([S, CD, A]\\) bằng \\(60^\\circ\\).",
     true
    ],
    [
     "\\((SBC) \\perp (SCD)\\).",
     false
    ]
   ],
   "sol": "b) Sai: \\(CD \\perp (SAD)\\). c) Góc \\(SDA\\) có \\(\\tan = \\sqrt 3\\). d) Hai mặt phẳng này không vuông góc (có thể kiểm bằng tọa độ).",
   "fig": "b11-chopvu"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp tứ giác đều \\(S.ABCD\\) có cạnh đáy 2, chiều cao \\(SO = \\sqrt 3\\). Gọi \\(M\\) là trung điểm \\(CD\\).",
   "it": [
    [
     "\\(SM \\perp SO\\).",
     false
    ],
    [
     "\\(OM = 1\\).",
     true
    ],
    [
     "Góc giữa \\((SCD)\\) và \\((ABCD)\\) bằng \\(60^\\circ\\).",
     true
    ],
    [
     "\\(SM = 2\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(SM \\perp CD\\). c) \\(\\tan\\widehat{SMO} = \\sqrt 3\\). d) \\(SM = \\sqrt{3 + 1} = 2\\).",
   "fig": "b11-chop"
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
     "\\((ABCD) \\perp (ABB'A')\\).",
     true
    ],
    [
     "\\((ACC'A') \\perp (BDD'B')\\).",
     true
    ],
    [
     "Tang góc giữa \\((A'BD)\\) và \\((ABCD)\\) bằng \\(\\dfrac{\\sqrt 2}{2}\\).",
     false
    ],
    [
     "\\((A'BD)\\) không vuông góc với \\((ABCD)\\).",
     true
    ]
   ],
   "sol": "c) Sai: Gọi \\(O\\) là tâm đáy: góc \\(A'OA\\), \\(\\tan = \\dfrac{a}{a\\sqrt 2/2} = \\sqrt 2\\). d) Góc giữa hai mặt phẳng có tang bằng \\(\\sqrt 2\\) nên không bằng \\(90^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một mái nhà gồm hai mái nghiêng đối xứng, mỗi mái tạo với mặt phẳng nằm ngang góc \\(30^\\circ\\). Nhà rộng 8 m (khoảng cách giữa hai chân mái).",
   "it": [
    [
     "Đỉnh mái cao hơn chân mái khoảng 4 m.",
     false
    ],
    [
     "Mỗi mái dài khoảng 4,62 m theo chiều dốc.",
     true
    ],
    [
     "Góc nhị diện giữa hai mái bằng \\(60^\\circ\\).",
     false
    ],
    [
     "Nếu mỗi mái nghiêng \\(45^\\circ\\) thì đỉnh mái cao hơn chân mái 8 m.",
     false
    ]
   ],
   "sol": "a) Sai: \\(4\\tan 30^\\circ \\approx 2{,}31\\). b) \\(\\dfrac{4}{\\cos 30^\\circ} \\approx 4{,}62\\). c) Sai: \\(180^\\circ - 2 \\cdot 30^\\circ\\). d) Cao \\(4\\tan 45^\\circ = 4\\) m."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Biết \\(AB = 3\\), \\(SA = \\sqrt 3\\). Tính số đo góc nhị diện \\([S, BC, A]\\) (đơn vị độ).",
   "ans": 30.0,
   "sol": "\\(BC \\perp (SAB)\\) nên góc phẳng nhị diện là \\(\\widehat{SBA}\\), \\(\\tan = \\dfrac{\\sqrt 3}{3}\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình vuông, \\(SA \\perp (ABCD)\\) (hình vẽ). Trong năm mặt phẳng \\((SAB)\\), \\((SAD)\\), \\((SBC)\\), \\((SCD)\\), \\((SAC)\\), có bao nhiêu mặt phẳng vuông góc với \\((ABCD)\\)?",
   "ans": 3.0,
   "sol": "Các mặt chứa \\(SA\\): \\((SAB)\\), \\((SAD)\\), \\((SAC)\\).",
   "fig": "b11-chopvu"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp tứ giác đều có cạnh đáy 2 và chiều cao \\(\\sqrt 3\\). Tính góc giữa mặt bên và mặt đáy (đơn vị độ).",
   "ans": 60.0,
   "sol": "\\(\\tan = \\dfrac{\\sqrt 3}{1}\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp tam giác đều có cạnh đáy \\(2\\sqrt 3\\) và chiều cao 1. Tính góc giữa mặt bên và mặt đáy (đơn vị độ).",
   "ans": 45.0,
   "sol": "Bán kính đường tròn nội tiếp đáy là \\(\\dfrac{2\\sqrt 3 \\cdot \\sqrt 3}{6} = 1\\), \\(\\tan = \\dfrac{1}{1}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) (hình vẽ). Tính tang góc giữa hai mặt phẳng \\((A'BD)\\) và \\((ABCD)\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.41,
   "sol": "\\(\\sqrt 2 \\approx 1{,}41\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABC\\) có \\(SA \\perp (ABC)\\), tam giác \\(ABC\\) đều cạnh 2, \\(SA = 1\\). Tính góc giữa \\((SBC)\\) và \\((ABC)\\) (đơn vị độ).",
   "ans": 30.0,
   "sol": "Gọi \\(M\\) là trung điểm \\(BC\\): \\(AM = \\sqrt 3\\), góc \\(SMA\\) có \\(\\tan = \\dfrac{1}{\\sqrt 3}\\)."
  }
 ]
};
export default E;
