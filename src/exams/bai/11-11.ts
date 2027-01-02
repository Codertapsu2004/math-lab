import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-11",
 "lid": "11-11",
 "g": 11,
 "t": "Đề luyện sau Bài 11: Hai đường thẳng song song",
 "sub": "Vị trí tương đối của hai đường thẳng, định lí về giao tuyến của ba mặt phẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hai đường thẳng được gọi là chéo nhau nếu",
   "opts": [
    "\\text{Chúng không cùng nằm trong một mặt phẳng}",
    "\\text{Chúng không có điểm chung}",
    "\\text{Chúng không song song}",
    "\\text{Chúng cùng nằm trong một mặt phẳng và không cắt nhau}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì",
   "opts": [
    "\\text{Song song với nhau}",
    "\\text{Chéo nhau}",
    "\\text{Cắt nhau}",
    "\\text{Trùng nhau}"
   ],
   "ans": 0,
   "sol": "Tính chất bắc cầu của quan hệ song song."
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Giao tuyến của hai mặt phẳng \\((SAB)\\) và \\((SCD)\\) là",
   "opts": [
    "\\text{Đường thẳng qua $S$ và song song với $AB$}",
    "\\text{Đường thẳng $SO$}",
    "\\text{Đường thẳng qua $S$ và song song với $AD$}",
    "\\text{Đường thẳng qua $S$ và song song với $AC$}"
   ],
   "ans": 0,
   "sol": "Hai mặt phẳng có điểm chung \\(S\\) và chứa hai đường thẳng song song \\(AB\\), \\(CD\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Hai đường thẳng \\(AB\\) và \\(SC\\) là hai đường thẳng",
   "opts": [
    "\\text{Chéo nhau}",
    "\\text{Song song}",
    "\\text{Cắt nhau}",
    "\\text{Trùng nhau}"
   ],
   "ans": 0,
   "sol": "\\(SC\\) cắt \\((ABCD)\\) tại \\(C \\notin AB\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "TH",
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\), \\(N\\) lần lượt là trung điểm của \\(AB\\), \\(AC\\). Đường thẳng \\(MN\\) song song với",
   "opts": [
    "BC",
    "CD",
    "BD",
    "AD"
   ],
   "ans": 0,
   "sol": "\\(MN\\) là đường trung bình của tam giác \\(ABC\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "TH",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Đường thẳng \\(AB\\) song song với",
   "opts": [
    "C'D'",
    "B'C'",
    "CC'",
    "A'D'"
   ],
   "ans": 0,
   "sol": "\\(AB \\parallel CD \\parallel C'D'\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Giao tuyến của hai mặt phẳng \\((SAD)\\) và \\((SBC)\\) song song với",
   "opts": [
    "AD",
    "AB",
    "SC",
    "AC"
   ],
   "ans": 0,
   "sol": "\\(AD \\parallel BC\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\). Gọi \\(M, N, P, Q\\) lần lượt là trung điểm của \\(AB, BC, CD, DA\\). Tứ giác \\(MNPQ\\) là",
   "opts": [
    "\\text{Hình bình hành}",
    "\\text{Hình chữ nhật}",
    "\\text{Hình vuông}",
    "\\text{Hình thang không là hình bình hành}"
   ],
   "ans": 0,
   "sol": "\\(MN \\parallel AC \\parallel PQ\\) và \\(MN = PQ = \\dfrac{AC}{2}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hai đường thẳng \\(a\\), \\(b\\) chéo nhau và đường thẳng \\(c\\) song song với \\(a\\). Khi đó \\(c\\) và \\(b\\)",
   "opts": [
    "\\text{Chéo nhau hoặc cắt nhau}",
    "\\text{Song song với nhau}",
    "\\text{Luôn chéo nhau}",
    "\\text{Luôn cắt nhau}"
   ],
   "ans": 0,
   "sol": "Nếu \\(c \\parallel b\\) thì \\(a \\parallel b\\), vô lí. Cả hai trường hợp còn lại đều xảy ra được."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\). Gọi \\(G_1\\), \\(G_2\\) lần lượt là trọng tâm của tam giác \\(ABC\\) và \\(ABD\\). Đường thẳng \\(G_1G_2\\) song song với",
   "opts": [
    "CD",
    "AB",
    "BC",
    "AD"
   ],
   "ans": 0,
   "sol": "Gọi \\(M\\), \\(N\\) là trung điểm \\(BC\\), \\(BD\\). \\(\\dfrac{AG_1}{AM} = \\dfrac{AG_2}{AN} = \\dfrac{2}{3}\\) nên \\(G_1G_2 \\parallel MN \\parallel CD\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Với giả thiết của câu 10, tỉ số \\(\\dfrac{G_1G_2}{CD}\\) bằng",
   "opts": [
    "\\dfrac{1}{3}",
    "\\dfrac{2}{3}",
    "\\dfrac{1}{2}",
    "\\dfrac{1}{4}"
   ],
   "ans": 0,
   "sol": "\\(G_1G_2 = \\dfrac{2}{3}MN = \\dfrac{2}{3} \\cdot \\dfrac{CD}{2}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Gọi \\(M\\), \\(N\\) lần lượt là trung điểm của \\(SA\\), \\(SB\\). Tứ giác \\(MNCD\\) là",
   "opts": [
    "\\text{Hình thang}",
    "\\text{Hình bình hành}",
    "\\text{Hình chữ nhật}",
    "\\text{Tứ giác không phẳng}"
   ],
   "ans": 0,
   "sol": "\\(MN \\parallel AB \\parallel CD\\) và \\(MN = \\dfrac{CD}{2} \\ne CD\\).",
   "fig": "b11-chop"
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
     "\\(AB \\parallel CD\\).",
     true
    ],
    [
     "Giao tuyến của \\((SAB)\\) và \\((SCD)\\) song song với \\(AD\\).",
     false
    ],
    [
     "Giao tuyến của \\((SAD)\\) và \\((SBC)\\) song song với \\(AD\\).",
     true
    ],
    [
     "\\(SA\\) và \\(BC\\) chéo nhau.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Giao tuyến của \\((SAB)\\) và \\((SCD)\\) song song với \\(AB\\). c) Giao tuyến đó song song với \\(AD\\) và \\(BC\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện \\(ABCD\\). Gọi \\(M, N, P, Q\\) lần lượt là trung điểm của \\(AB, BC, CD, DA\\).",
   "it": [
    [
     "\\(MN \\parallel AC\\).",
     true
    ],
    [
     "\\(PQ \\parallel AC\\).",
     true
    ],
    [
     "\\(MN = 2PQ\\).",
     false
    ],
    [
     "Nếu \\(AC = BD\\) thì \\(MNPQ\\) là hình vuông.",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(MN = PQ = \\dfrac{AC}{2}\\). d) Khi \\(AC = BD\\) thì \\(MN = NP\\), ta chỉ có hình thoi.",
   "fig": "b11-tudien"
  },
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
     "\\(MN \\parallel AB\\).",
     true
    ],
    [
     "\\(MN \\parallel CD\\).",
     true
    ],
    [
     "\\(MN = \\dfrac{1}{2}CD\\).",
     true
    ],
    [
     "\\(DM\\) và \\(CN\\) chéo nhau.",
     false
    ]
   ],
   "sol": "d) \\(M, N, C, D\\) cùng nằm trên một mặt phẳng (hình thang \\(MNCD\\)) nên \\(DM\\) và \\(CN\\) cắt nhau.",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ).",
   "it": [
    [
     "\\(AA'\\) và \\(CC'\\) chéo nhau.",
     false
    ],
    [
     "\\(A'B'\\) và \\(CD\\) chéo nhau.",
     false
    ],
    [
     "\\(AB \\parallel C'D'\\).",
     true
    ],
    [
     "\\(BD\\) và \\(A'C'\\) chéo nhau.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(AA' \\parallel CC'\\). b) Sai, đúng là: \\(A'B' \\parallel CD\\). c) \\(AB \\parallel C'D'\\). d) \\(BD \\parallel B'D'\\), mà \\(B'D'\\) cắt \\(A'C'\\), nên \\(BD\\) không song song với \\(A'C'\\); hai đường thẳng cũng không có điểm chung.",
   "fig": "b11-hop"
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho tứ diện \\(ABCD\\) có \\(BC = 8\\). Gọi \\(M\\), \\(N\\) là trung điểm \\(AB\\), \\(AC\\). Tính \\(MN\\).",
   "ans": 4.0,
   "sol": "Đường trung bình."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\) có \\(AC = 6\\), \\(BD = 10\\). Gọi \\(M, N, P, Q\\) lần lượt là trung điểm của \\(AB, BC, CD, DA\\). Tính chu vi tứ giác \\(MNPQ\\).",
   "ans": 16.0,
   "sol": "\\(MN = PQ = 3\\), \\(NP = MQ = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện \\(ABCD\\) có \\(CD = 9\\). Gọi \\(G_1\\), \\(G_2\\) lần lượt là trọng tâm tam giác \\(ABC\\) và \\(ABD\\). Tính \\(G_1G_2\\).",
   "ans": 3.0,
   "sol": "\\(G_1G_2 = \\dfrac{1}{3}CD\\)."
  },
  {
   "lv": "VD",
   "q": "Hình hộp \\(ABCD.A'B'C'D'\\) có bao nhiêu cạnh (khác \\(AB\\)) song song với \\(AB\\)?",
   "ans": 3.0,
   "sol": "\\(CD\\), \\(A'B'\\), \\(C'D'\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Hình hộp \\(ABCD.A'B'C'D'\\) có bao nhiêu cạnh chéo nhau với \\(AB\\)?",
   "ans": 4.0,
   "sol": "Trong 11 cạnh còn lại: 3 cạnh song song, 4 cạnh cắt \\(AB\\) (\\(AD, BC, AA', BB'\\)), còn 4 cạnh chéo nhau: \\(CC', DD', A'D', B'C'\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Một hình lập phương có bao nhiêu cặp cạnh chéo nhau?",
   "ans": 24.0,
   "sol": "Mỗi cạnh chéo nhau với 4 cạnh. Có \\(\\dfrac{12 \\cdot 4}{2} = 24\\) cặp."
  }
 ]
};
export default E;
