import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-10",
 "lid": "11-10",
 "g": 11,
 "t": "Đề luyện sau Bài 10: Đường thẳng và mặt phẳng trong không gian",
 "sub": "Các tính chất thừa nhận, cách xác định mặt phẳng, giao tuyến, giao điểm, hình chóp và tứ diện",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Qua ba điểm không thẳng hàng có bao nhiêu mặt phẳng?",
   "opts": [
    "1",
    "0",
    "2",
    "\\text{Vô số}"
   ],
   "ans": 0,
   "sol": "Tính chất thừa nhận: có một và chỉ một mặt phẳng."
  },
  {
   "lv": "NB",
   "q": "Hình chóp tứ giác có bao nhiêu mặt?",
   "opts": [
    "5",
    "4",
    "6",
    "8"
   ],
   "ans": 0,
   "sol": "4 mặt bên và 1 mặt đáy."
  },
  {
   "lv": "TH",
   "q": "Hình tứ diện có bao nhiêu cạnh?",
   "opts": [
    "6",
    "4",
    "8",
    "12"
   ],
   "ans": 0,
   "sol": "\\(C_4^2 = 6\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Giao tuyến của hai mặt phẳng \\((SAC)\\) và \\((ABCD)\\) là",
   "opts": [
    "AC",
    "SO",
    "BD",
    "SA"
   ],
   "ans": 0,
   "sol": "\\(A\\) và \\(C\\) là hai điểm chung của hai mặt phẳng.",
   "fig": "b11-chop"
  },
  {
   "lv": "TH",
   "q": "Một mặt phẳng hoàn toàn được xác định khi biết",
   "opts": [
    "\\text{Hai đường thẳng cắt nhau nằm trong nó}",
    "\\text{Ba điểm nằm trong nó}",
    "\\text{Một điểm và một đường thẳng nằm trong nó}",
    "\\text{Bốn điểm nằm trong nó}"
   ],
   "ans": 0,
   "sol": "Ba điểm phải không thẳng hàng; điểm phải không thuộc đường thẳng."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Lấy \\(M\\) thuộc cạnh \\(SA\\) (khác \\(S, A\\)). Giao điểm của đường thẳng \\(CM\\) với mặt phẳng \\((SBD)\\) là",
   "opts": [
    "\\text{Giao điểm của $CM$ và $SO$}",
    "\\text{Giao điểm của $CM$ và $SB$}",
    "\\text{Giao điểm của $CM$ và $BD$}",
    "\\text{Giao điểm của $CM$ và $SD$}"
   ],
   "ans": 0,
   "sol": "\\(CM\\) và \\(SO\\) cùng nằm trong \\((SAC)\\) và cắt nhau; \\(SO \\subset (SBD)\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "TH",
   "q": "Hình chóp có đáy là đa giác \\(n\\) cạnh thì có bao nhiêu cạnh?",
   "opts": [
    "2n",
    "n + 1",
    "n",
    "3n"
   ],
   "ans": 0,
   "sol": "\\(n\\) cạnh đáy và \\(n\\) cạnh bên."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\). Lấy \\(M\\) thuộc cạnh \\(AB\\), \\(N\\) thuộc cạnh \\(AC\\) sao cho \\(MN\\) không song song với \\(BC\\). Giao điểm của \\(MN\\) với mặt phẳng \\((BCD)\\) là",
   "opts": [
    "\\text{Giao điểm của $MN$ và $BC$}",
    "\\text{Giao điểm của $MN$ và $BD$}",
    "\\text{Giao điểm của $MN$ và $CD$}",
    "\\text{Điểm $D$}"
   ],
   "ans": 0,
   "sol": "\\(MN\\) và \\(BC\\) cùng nằm trong \\((ABC)\\) và cắt nhau; \\(BC \\subset (BCD)\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Bốn điểm không đồng phẳng xác định được bao nhiêu mặt phẳng, mỗi mặt phẳng đi qua ba trong bốn điểm đó?",
   "opts": [
    "4",
    "1",
    "6",
    "3"
   ],
   "ans": 0,
   "sol": "\\(C_4^3 = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\). Thiết diện của tứ diện cắt bởi mặt phẳng đi qua trung điểm của ba cạnh \\(AB\\), \\(AC\\), \\(AD\\) là",
   "opts": [
    "\\text{Một tam giác}",
    "\\text{Một tứ giác}",
    "\\text{Một ngũ giác}",
    "\\text{Một đoạn thẳng}"
   ],
   "ans": 0,
   "sol": "Mặt phẳng cắt ba mặt bên chung đỉnh \\(A\\), không cắt mặt \\((BCD)\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Thiết diện của một hình chóp tứ giác cắt bởi một mặt phẳng có nhiều nhất bao nhiêu cạnh?",
   "opts": [
    "5",
    "4",
    "6",
    "3"
   ],
   "ans": 0,
   "sol": "Mỗi cạnh của thiết diện nằm trên một mặt của hình chóp, hình chóp tứ giác có 5 mặt."
  },
  {
   "lv": "VDC",
   "q": "Cho 6 điểm trong không gian, không có 4 điểm nào đồng phẳng. Số mặt phẳng đi qua 3 trong 6 điểm đó là",
   "opts": [
    "20",
    "120",
    "15",
    "6"
   ],
   "ans": 0,
   "sol": "\\(C_6^3 = 20\\)."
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). ",
   "it": [
    [
     "\\(S\\) và \\(O\\) là hai điểm chung của \\((SAC)\\) và \\((SBD)\\).",
     true
    ],
    [
     "Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là \\(SA\\).",
     false
    ],
    [
     "Giao tuyến của \\((SAB)\\) và \\((SAD)\\) là \\(SA\\).",
     true
    ],
    [
     "Hai đường thẳng \\(AC\\) và \\(SB\\) cắt nhau.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là \\(SO\\). d) \\(AC\\) nằm trong \\((ABCD)\\), \\(SB\\) cắt \\((ABCD)\\) tại \\(B \\notin AC\\), nên hai đường thẳng không cùng nằm trong một mặt phẳng.",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(ABCD\\). Gọi \\(M\\) là trung điểm \\(AB\\), \\(N\\) thuộc cạnh \\(AC\\) sao cho \\(AN = 2NC\\). Gọi \\(I\\) là giao điểm của hai đường thẳng \\(MN\\) và \\(BC\\).",
   "it": [
    [
     "\\(\\dfrac{AM}{AB} = \\dfrac{AN}{AC}\\).",
     false
    ],
    [
     "\\(I\\) thuộc mặt phẳng \\((BCD)\\).",
     true
    ],
    [
     "\\(I\\) là giao điểm của \\(MN\\) với \\((BCD)\\).",
     true
    ],
    [
     "\\(C\\) nằm giữa \\(B\\) và \\(I\\).",
     true
    ]
   ],
   "sol": "Theo định lí Menelaus cho tam giác \\(ABC\\): \\(\\dfrac{MA}{MB} \\cdot \\dfrac{IB}{IC} \\cdot \\dfrac{NC}{NA} = 1\\) nên \\(\\dfrac{IB}{IC} = 2\\), điểm \\(I\\) nằm ngoài đoạn \\(BC\\), về phía \\(C\\). a) Sai: \\(\\dfrac{AM}{AB} = \\dfrac12\\), \\(\\dfrac{AN}{AC} = \\dfrac23\\), hai tỉ số khác nhau nên \\(MN\\) cắt \\(BC\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các mệnh đề sau trong không gian.",
   "it": [
    [
     "Có đúng một mặt phẳng đi qua ba điểm không thẳng hàng.",
     true
    ],
    [
     "Hai mặt phẳng phân biệt có một điểm chung thì có một đường thẳng chung đi qua điểm đó.",
     true
    ],
    [
     "Hai đường thẳng không có điểm chung thì song song.",
     false
    ],
    [
     "Một đường thẳng và một điểm không thuộc nó xác định một mặt phẳng.",
     true
    ]
   ],
   "sol": "c) Hai đường thẳng không có điểm chung có thể chéo nhau."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình thang \\(ABCD\\), \\(AB \\parallel CD\\), \\(AB > CD\\). Gọi \\(E = AD \\cap BC\\), \\(O = AC \\cap BD\\).",
   "it": [
    [
     "\\(E\\) thuộc mặt phẳng \\((SAB)\\).",
     false
    ],
    [
     "Giao tuyến của \\((SAD)\\) và \\((SBC)\\) là \\(SE\\).",
     true
    ],
    [
     "Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là \\(SE\\).",
     false
    ],
    [
     "Giao tuyến của \\((SAB)\\) và \\((SCD)\\) đi qua \\(E\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(E\\) thuộc mặt phẳng \\((SAD)\\). c) Sai, đúng là: Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là \\(SO\\). d) \\(AB \\parallel CD\\) nên giao tuyến của \\((SAB)\\) và \\((SCD)\\) là đường thẳng qua \\(S\\) song song với \\(AB\\); đường này không đi qua \\(E\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Hình chóp ngũ giác có bao nhiêu mặt?",
   "ans": 6.0,
   "sol": "5 mặt bên và 1 mặt đáy."
  },
  {
   "lv": "VD",
   "q": "Hình chóp lục giác có bao nhiêu cạnh?",
   "ans": 12.0,
   "sol": "6 cạnh đáy và 6 cạnh bên."
  },
  {
   "lv": "VD",
   "q": "Cho 5 điểm trong không gian, không có 4 điểm nào đồng phẳng. Có bao nhiêu mặt phẳng đi qua 3 trong 5 điểm đó?",
   "ans": 10.0,
   "sol": "\\(C_5^3\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\), \\(N\\) thuộc cạnh \\(AC\\) sao cho \\(AN = 2NC\\). Gọi \\(I\\) là giao điểm của \\(MN\\) và mặt phẳng \\((BCD)\\). Tính tỉ số \\(\\dfrac{IB}{IC}\\).",
   "ans": 2.0,
   "sol": "\\(I = MN \\cap BC\\). Định lí Menelaus: \\(\\dfrac{MA}{MB} \\cdot \\dfrac{IB}{IC} \\cdot \\dfrac{NC}{NA} = 1\\), tức \\(1 \\cdot \\dfrac{IB}{IC} \\cdot \\dfrac{1}{2} = 1\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Gọi \\(M\\) là trung điểm \\(SC\\), \\(I\\) là giao điểm của \\(AM\\) với mặt phẳng \\((SBD)\\). Tính tỉ số \\(\\dfrac{IA}{IM}\\).",
   "ans": 2.0,
   "sol": "\\(I = AM \\cap SO\\). Trong tam giác \\(SAC\\), \\(AM\\) và \\(SO\\) là hai trung tuyến nên \\(I\\) là trọng tâm: \\(IA = 2IM\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh 6. Tính diện tích thiết diện của tứ diện cắt bởi mặt phẳng đi qua trung điểm của \\(AB\\), \\(AC\\), \\(AD\\) (làm tròn đến hàng phần mười).",
   "ans": 3.9,
   "sol": "Thiết diện là tam giác đều cạnh 3, diện tích \\(\\dfrac{9\\sqrt 3}{4} \\approx 3{,}9\\).",
   "fig": "b11-tudien"
  }
 ]
};
export default E;
