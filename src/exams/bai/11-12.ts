import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-12",
 "lid": "11-12",
 "g": 11,
 "t": "Đề luyện sau Bài 12: Đường thẳng và mặt phẳng song song",
 "sub": "Điều kiện và tính chất của đường thẳng song song với mặt phẳng, thiết diện",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đường thẳng \\(a\\) song song với mặt phẳng \\((P)\\) nếu",
   "opts": [
    "\\text{$a$ và $(P)$ không có điểm chung}",
    "\\text{$a$ và $(P)$ có đúng một điểm chung}",
    "\\text{$a$ nằm trong $(P)$}",
    "\\text{$a$ song song với một đường thẳng bất kì}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Cho đường thẳng \\(a\\) không nằm trong mặt phẳng \\((P)\\) và song song với đường thẳng \\(b\\) nằm trong \\((P)\\). Khi đó",
   "opts": [
    "a \\parallel (P)",
    "\\text{$a$ cắt $(P)$}",
    "a \\subset (P)",
    "\\text{$a$ chéo $b$}"
   ],
   "ans": 0,
   "sol": "Điều kiện để đường thẳng song song với mặt phẳng."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Đường thẳng \\(AB\\) song song với mặt phẳng",
   "opts": [
    "(SCD)",
    "(SAD)",
    "(SBC)",
    "(SAC)"
   ],
   "ans": 0,
   "sol": "\\(AB \\parallel CD \\subset (SCD)\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "TH",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\). Đường thẳng \\(AB\\) song song với mặt phẳng",
   "opts": [
    "(A'B'C'D')",
    "(ABB'A')",
    "(BCC'B')",
    "(ADD'A')"
   ],
   "ans": 0,
   "sol": "\\(AB \\parallel A'B'\\) nằm trong \\((A'B'C'D')\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\), \\(N\\) là trung điểm \\(AC\\), \\(CD\\). Đường thẳng \\(MN\\) song song với mặt phẳng",
   "opts": [
    "(ABD)",
    "(BCD)",
    "(ACD)",
    "(ABC)"
   ],
   "ans": 0,
   "sol": "\\(MN \\parallel AD \\subset (ABD)\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "TH",
   "q": "Cho đường thẳng \\(a\\) song song với mặt phẳng \\((P)\\). Mặt phẳng \\((Q)\\) chứa \\(a\\) cắt \\((P)\\) theo giao tuyến \\(b\\). Khi đó",
   "opts": [
    "b \\parallel a",
    "\\text{$b$ cắt $a$}",
    "\\text{$b$ chéo $a$}",
    "\\text{$b$ trùng $a$}"
   ],
   "ans": 0,
   "sol": "Tính chất của đường thẳng song song với mặt phẳng."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm của \\(SA\\), \\(SB\\). Đường thẳng \\(MN\\) song song với mặt phẳng",
   "opts": [
    "(ABCD)",
    "(SAB)",
    "(SAD)",
    "(SBC)"
   ],
   "ans": 0,
   "sol": "\\(MN \\parallel AB \\subset (ABCD)\\). \\(MN\\) nằm trong \\((SAB)\\), cắt \\((SAD)\\) tại \\(M\\) và cắt \\((SBC)\\) tại \\(N\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\), \\(G\\) là trọng tâm tam giác \\(ABD\\), \\(M\\) thuộc cạnh \\(BC\\) sao cho \\(BM = 2MC\\). Đường thẳng \\(GM\\) song song với mặt phẳng",
   "opts": [
    "(ACD)",
    "(ABD)",
    "(ABC)",
    "(BCD)"
   ],
   "ans": 0,
   "sol": "Gọi \\(N\\) là trung điểm \\(AD\\): \\(\\dfrac{BG}{BN} = \\dfrac{BM}{BC} = \\dfrac{2}{3}\\) nên \\(GM \\parallel NC \\subset (ACD)\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Một mặt phẳng chứa \\(AB\\) cắt các cạnh \\(SC\\), \\(SD\\) lần lượt tại \\(M\\), \\(N\\) (khác \\(S\\)). Tứ giác \\(ABMN\\) là",
   "opts": [
    "\\text{Hình thang}",
    "\\text{Hình bình hành}",
    "\\text{Hình chữ nhật}",
    "\\text{Tứ giác có các cạnh đối không song song}"
   ],
   "ans": 0,
   "sol": "\\(AB \\parallel (SCD)\\) nên giao tuyến \\(MN\\) song song với \\(AB\\). \\(MN < CD = AB\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\). Thiết diện của tứ diện cắt bởi mặt phẳng qua \\(M\\), song song với \\(AC\\) và \\(BD\\) là",
   "opts": [
    "\\text{Hình bình hành}",
    "\\text{Tam giác}",
    "\\text{Hình thang không là hình bình hành}",
    "\\text{Ngũ giác}"
   ],
   "ans": 0,
   "sol": "Mặt phẳng cắt bốn cạnh \\(AB, BC, CD, DA\\) tại trung điểm; các cạnh đối của thiết diện song song với \\(AC\\) hoặc \\(BD\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Với giả thiết của câu 10, biết \\(AC = 6\\) và \\(BD = 8\\). Chu vi thiết diện là",
   "opts": [
    "14",
    "28",
    "7",
    "24"
   ],
   "ans": 0,
   "sol": "Các cạnh là \\(\\dfrac{AC}{2} = 3\\) và \\(\\dfrac{BD}{2} = 4\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AC = BD = 6\\). Mặt phẳng qua điểm \\(M\\) bất kì trên cạnh \\(AB\\) (khác \\(A, B\\)), song song với \\(AC\\) và \\(BD\\), cắt tứ diện theo một thiết diện. Chu vi thiết diện bằng",
   "opts": [
    "12",
    "6",
    "24",
    "\\text{Phụ thuộc vị trí của $M$}"
   ],
   "ans": 0,
   "sol": "Nếu \\(AM = x \\cdot AB\\) thì thiết diện là hình bình hành với hai cạnh \\((1 - x)AC\\) và \\(x \\cdot BD\\). Chu vi \\(2[(1 - x) \\cdot 6 + x \\cdot 6] = 12\\).",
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
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm của \\(SA\\), \\(SB\\).",
   "it": [
    [
     "\\(MN\\) cắt \\(AB\\).",
     false
    ],
    [
     "\\(MN \\parallel (ABCD)\\).",
     true
    ],
    [
     "\\(MN \\parallel (SCD)\\).",
     true
    ],
    [
     "\\(MN \\parallel (SBC)\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(MN \\parallel AB\\). d) \\(N \\in MN\\) và \\(N \\in (SBC)\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Mặt phẳng \\((P)\\) chứa \\(AD\\) cắt \\(SB\\), \\(SC\\) lần lượt tại \\(M\\), \\(N\\) (khác \\(S, B, C\\)).",
   "it": [
    [
     "\\(BC \\parallel (P)\\).",
     true
    ],
    [
     "\\(MN\\) cắt \\(BC\\).",
     false
    ],
    [
     "Bốn điểm \\(A, M, N, D\\) không đồng phẳng.",
     false
    ],
    [
     "\\(AMND\\) không phải là hình bình hành.",
     true
    ]
   ],
   "sol": "b) Sai: \\((SBC)\\) chứa \\(BC \\parallel (P)\\) nên giao tuyến \\(MN \\parallel BC\\). c) Sai, đúng là: \\(AMND\\) là hình thang. d) \\(MN < BC = AD\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\). Mặt phẳng \\((\\alpha)\\) qua \\(M\\), song song với \\(AC\\) và \\(BD\\).",
   "it": [
    [
     "\\((\\alpha)\\) cắt \\(BC\\) tại điểm \\(N\\) với \\(BN = 2NC\\).",
     false
    ],
    [
     "\\((\\alpha)\\) cắt \\(AD\\) tại trung điểm của \\(AD\\).",
     true
    ],
    [
     "Thiết diện là tam giác.",
     false
    ],
    [
     "Nếu \\(AC = BD\\) thì thiết diện là hình thoi.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\((\\alpha)\\) cắt \\(BC\\) tại trung điểm của \\(BC\\). c) Sai, đúng là: Thiết diện là hình bình hành. d) Khi \\(AC = BD\\), thiết diện chỉ chắc chắn là hình thoi.",
   "fig": "b11-tudien"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\).",
   "it": [
    [
     "\\(AB \\parallel (A'B'C'D')\\).",
     true
    ],
    [
     "\\(AC\\) cắt \\((A'B'C'D')\\).",
     false
    ],
    [
     "\\(A'C'\\) cắt \\((ABCD)\\).",
     false
    ],
    [
     "\\(BD' \\parallel (ABCD)\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(AC \\parallel (A'B'C'D')\\). c) Sai, đúng là: \\(A'C' \\parallel (ABCD)\\). d) \\(BD'\\) cắt \\((ABCD)\\) tại \\(B\\).",
   "fig": "b11-hop"
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Gọi \\(M\\), \\(N\\) là trung điểm \\(SA\\), \\(SB\\). Trong năm mặt phẳng \\((ABCD)\\), \\((SAB)\\), \\((SBC)\\), \\((SCD)\\), \\((SDA)\\), có bao nhiêu mặt phẳng song song với \\(MN\\)?",
   "ans": 2.0,
   "sol": "\\((ABCD)\\) và \\((SCD)\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AC = 9\\), \\(BD = 12\\). Lấy \\(M\\) trên cạnh \\(AB\\) sao cho \\(AM = \\dfrac{1}{3}AB\\). Mặt phẳng qua \\(M\\), song song với \\(AC\\) và \\(BD\\), cắt tứ diện theo thiết diện có chu vi bằng bao nhiêu?",
   "ans": 20.0,
   "sol": "Cạnh song song với \\(AC\\): \\(\\dfrac{BM}{BA} \\cdot AC = \\dfrac{2}{3} \\cdot 9 = 6\\). Cạnh song song với \\(BD\\): \\(\\dfrac{AM}{AB} \\cdot BD = 4\\). Chu vi \\(2(6 + 4)\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Biết \\(AD = 9\\). Mặt phẳng chứa \\(AD\\) cắt \\(SB\\), \\(SC\\) lần lượt tại \\(M\\), \\(N\\) với \\(SM = \\dfrac{1}{3}SB\\). Tính \\(MN\\).",
   "ans": 3.0,
   "sol": "\\(MN \\parallel BC\\) và \\(\\dfrac{MN}{BC} = \\dfrac{SM}{SB} = \\dfrac{1}{3}\\), \\(BC = AD = 9\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\), \\(G\\) là trọng tâm tam giác \\(ABD\\), \\(M\\) thuộc cạnh \\(BC\\) sao cho \\(GM \\parallel (ACD)\\). Tính tỉ số \\(\\dfrac{BM}{BC}\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.67,
   "sol": "Gọi \\(N\\) là trung điểm \\(AD\\). Mặt phẳng \\((BNC)\\) cắt \\((ACD)\\) theo \\(NC\\), nên \\(GM \\parallel NC\\) và \\(\\dfrac{BM}{BC} = \\dfrac{BG}{BN} = \\dfrac{2}{3}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\). Trong sáu mặt phẳng chứa các mặt của hình hộp, có bao nhiêu mặt phẳng song song với đường thẳng \\(AB\\)?",
   "ans": 2.0,
   "sol": "\\((A'B'C'D')\\) và \\((CDD'C')\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AC = 6\\), \\(BD = 8\\). Mặt phẳng qua điểm \\(M\\) trên cạnh \\(AB\\), song song với \\(AC\\) và \\(BD\\), cắt tứ diện theo một hình thoi. Tính chu vi hình thoi đó (làm tròn đến hàng phần mười).",
   "ans": 13.7,
   "sol": "Với \\(AM = x \\cdot AB\\), hai cạnh là \\(6(1 - x)\\) và \\(8x\\). Hình thoi khi \\(6(1 - x) = 8x\\), \\(x = \\dfrac{3}{7}\\), cạnh \\(\\dfrac{24}{7}\\), chu vi \\(\\dfrac{96}{7} \\approx 13{,}7\\).",
   "fig": "b11-tudien"
  }
 ]
};
export default E;
