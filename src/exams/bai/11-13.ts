import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-13",
 "lid": "11-13",
 "g": 11,
 "t": "Đề luyện sau Bài 13: Hai mặt phẳng song song",
 "sub": "Điều kiện, tính chất của hai mặt phẳng song song, định lí Thalès, hình lăng trụ và hình hộp",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hai mặt phẳng được gọi là song song nếu",
   "opts": [
    "\\text{Chúng không có điểm chung}",
    "\\text{Chúng có đúng một điểm chung}",
    "\\text{Chúng có một đường thẳng chung}",
    "\\text{Chúng cùng song song với một đường thẳng}"
   ],
   "ans": 0,
   "sol": "Định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\). Mặt phẳng \\((ABCD)\\) song song với mặt phẳng",
   "opts": [
    "(A'B'C'D')",
    "(ABB'A')",
    "(ACC'A')",
    "(BCC'B')"
   ],
   "ans": 0,
   "sol": "Hai mặt đáy của hình hộp.",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Nếu mặt phẳng \\((P)\\) chứa hai đường thẳng cắt nhau cùng song song với mặt phẳng \\((Q)\\) thì",
   "opts": [
    "(P) \\parallel (Q)",
    "\\text{$(P)$ cắt $(Q)$}",
    "(P) \\equiv (Q)",
    "\\text{$(P)$ và $(Q)$ có đúng một điểm chung}"
   ],
   "ans": 0,
   "sol": "Điều kiện để hai mặt phẳng song song."
  },
  {
   "lv": "TH",
   "q": "Các mặt bên của một hình lăng trụ là",
   "opts": [
    "\\text{Các hình bình hành}",
    "\\text{Các hình chữ nhật}",
    "\\text{Các tam giác}",
    "\\text{Các hình vuông}"
   ],
   "ans": 0,
   "sol": "Tính chất của hình lăng trụ.",
   "fig": "b11-langtru"
  },
  {
   "lv": "TH",
   "q": "Hình hộp có bao nhiêu mặt là hình bình hành?",
   "opts": [
    "6",
    "4",
    "2",
    "8"
   ],
   "ans": 0,
   "sol": "Tất cả 6 mặt."
  },
  {
   "lv": "TH",
   "q": "Cho hai mặt phẳng song song \\((P)\\) và \\((Q)\\). Mặt phẳng \\((R)\\) cắt \\((P)\\) và \\((Q)\\) lần lượt theo các giao tuyến \\(a\\) và \\(b\\). Khi đó",
   "opts": [
    "a \\parallel b",
    "\\text{$a$ cắt $b$}",
    "\\text{$a$ và $b$ chéo nhau}",
    "\\text{$a$ trùng $b$}"
   ],
   "ans": 0,
   "sol": "Tính chất của hai mặt phẳng song song."
  },
  {
   "lv": "TH",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\). Mặt phẳng \\((ABB'A')\\) song song với mặt phẳng",
   "opts": [
    "(DCC'D')",
    "(BCC'B')",
    "(ADD'A')",
    "(ACC'A')"
   ],
   "ans": 0,
   "sol": "Hai mặt đối diện của hình hộp.",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\). Mặt phẳng \\((A'BD)\\) song song với mặt phẳng",
   "opts": [
    "(CB'D')",
    "(BC'D)",
    "(ACD')",
    "(AB'C)"
   ],
   "ans": 0,
   "sol": "\\(BD \\parallel B'D'\\) và \\(A'B \\parallel D'C\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Ba mặt phẳng song song cắt đường thẳng \\(d\\) tại \\(A, B, C\\) và cắt đường thẳng \\(d'\\) tại \\(A', B', C'\\) (\\(B\\) nằm giữa \\(A\\) và \\(C\\)). Biết \\(AB = 2\\), \\(BC = 3\\), \\(A'B' = 4\\). Độ dài \\(B'C'\\) là",
   "opts": [
    "6",
    "5",
    "\\dfrac{3}{2}",
    "8"
   ],
   "ans": 0,
   "sol": "Định lí Thalès: \\(\\dfrac{AB}{BC} = \\dfrac{A'B'}{B'C'}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Biết diện tích đáy \\(ABCD\\) bằng 40. Mặt phẳng qua trung điểm \\(M\\) của \\(SA\\) và song song với \\((ABCD)\\) cắt hình chóp theo thiết diện có diện tích",
   "opts": [
    "10",
    "20",
    "\\dfrac{40}{3}",
    "5"
   ],
   "ans": 0,
   "sol": "Thiết diện là hình bình hành đồng dạng với \\(ABCD\\) theo tỉ số \\(\\dfrac{1}{2}\\), diện tích bằng \\(\\dfrac{1}{4} \\cdot 40\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Biết diện tích đáy \\(ABCD\\) bằng 45. Mặt phẳng song song với \\((ABCD)\\) cắt \\(SA\\) tại \\(M\\) với \\(SM = \\dfrac{2}{3}SA\\). Diện tích thiết diện là",
   "opts": [
    "20",
    "30",
    "15",
    "\\dfrac{45}{2}"
   ],
   "ans": 0,
   "sol": "Tỉ số đồng dạng \\(\\dfrac{2}{3}\\): \\(\\dfrac{4}{9} \\cdot 45 = 20\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) có \\(AC' = 12\\). Hai mặt phẳng \\((A'BD)\\) và \\((CB'D')\\) cắt \\(AC'\\) tại \\(G_1\\), \\(G_2\\). Độ dài \\(G_1G_2\\) là",
   "opts": [
    "4",
    "6",
    "3",
    "8"
   ],
   "ans": 0,
   "sol": "Hai mặt phẳng chia đường chéo \\(AC'\\) thành ba đoạn bằng nhau, nên \\(G_1G_2 = \\dfrac{12}{3}\\).",
   "fig": "b11-hop"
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
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\).",
   "it": [
    [
     "\\((ABCD) \\parallel (A'B'C'D')\\).",
     true
    ],
    [
     "\\((ADD'A')\\) cắt \\((BCC'B')\\).",
     false
    ],
    [
     "\\((A'BD) \\parallel (CB'D')\\).",
     true
    ],
    [
     "\\((ACC'A') \\parallel (BDD'B')\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\((ADD'A') \\parallel (BCC'B')\\). d) Hai mặt phẳng chéo cùng chứa đường thẳng nối tâm hai đáy nên cắt nhau.",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình lăng trụ tam giác \\(ABC.A'B'C'\\) (hình vẽ).",
   "it": [
    [
     "\\(AA'\\) và \\(BB'\\) chéo nhau.",
     false
    ],
    [
     "Các mặt bên là hình bình hành.",
     true
    ],
    [
     "\\((ABC) \\parallel (A'B'C')\\).",
     true
    ],
    [
     "Hình lăng trụ có 9 cạnh.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(AA' \\parallel BB'\\). d) 3 cạnh bên và 6 cạnh đáy: 9 cạnh.",
   "fig": "b11-langtru"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Mặt phẳng \\((P)\\) đi qua trung điểm \\(M\\) của \\(SA\\) và song song với \\((ABCD)\\), cắt \\(SB, SC, SD\\) lần lượt tại \\(N, P, Q\\).",
   "it": [
    [
     "\\(N\\) là trung điểm \\(SB\\).",
     true
    ],
    [
     "\\(MNPQ\\) là hình bình hành.",
     true
    ],
    [
     "\\(MN = AB\\).",
     false
    ],
    [
     "Diện tích \\(MNPQ\\) bằng một phần tư diện tích \\(ABCD\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: \\(MN = \\dfrac{1}{2}AB\\). d) Tỉ số đồng dạng \\(\\dfrac{1}{2}\\) nên diện tích bằng \\(\\dfrac{1}{4}\\).",
   "fig": "b11-chop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ba mặt phẳng song song cắt đường thẳng \\(d\\) tại \\(A, B, C\\) và cắt đường thẳng \\(d'\\) tại \\(A', B', C'\\) (\\(B\\) nằm giữa \\(A\\) và \\(C\\)). Biết \\(AB = 3\\), \\(BC = 5\\), \\(A'C' = 16\\).",
   "it": [
    [
     "\\(\\dfrac{A'B'}{B'C'} = \\dfrac{5}{3}\\).",
     false
    ],
    [
     "\\(A'B' = 6\\).",
     true
    ],
    [
     "\\(B'C' = 8\\).",
     false
    ],
    [
     "\\(\\dfrac{AC}{A'C'} = \\dfrac{1}{3}\\).",
     false
    ]
   ],
   "sol": "Định lí Thalès. a) Sai, đúng là: \\(\\dfrac{A'B'}{B'C'} = \\dfrac{3}{5}\\). c) Sai, đúng là: \\(B'C' = 10\\). d) \\(\\dfrac{AC}{A'C'} = \\dfrac{8}{16} = \\dfrac{1}{2}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Hình hộp có bao nhiêu cặp mặt song song với nhau?",
   "ans": 3.0,
   "sol": "Ba cặp mặt đối diện."
  },
  {
   "lv": "VD",
   "q": "Hình lăng trụ ngũ giác có bao nhiêu cạnh?",
   "ans": 15.0,
   "sol": "5 cạnh bên và 10 cạnh đáy."
  },
  {
   "lv": "VD",
   "q": "Ba mặt phẳng song song cắt đường thẳng \\(d\\) tại \\(A, B, C\\) và cắt \\(d'\\) tại \\(A', B', C'\\). Biết \\(AB = 2\\), \\(BC = 3\\), \\(A'B' = 5\\). Tính \\(B'C'\\).",
   "ans": 7.5,
   "sol": "\\(B'C' = \\dfrac{A'B' \\cdot BC}{AB} = 7{,}5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Diện tích đáy bằng 36. Mặt phẳng song song với đáy cắt \\(SA\\) tại \\(M\\) với \\(SM = \\dfrac{1}{3}SA\\). Tính diện tích thiết diện.",
   "ans": 4.0,
   "sol": "\\(\\left(\\dfrac{1}{3}\\right)^2 \\cdot 36\\).",
   "fig": "b11-chop"
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) có \\(AC' = 15\\). Tính khoảng cách giữa hai giao điểm của \\(AC'\\) với hai mặt phẳng \\((A'BD)\\) và \\((CB'D')\\).",
   "ans": 5.0,
   "sol": "Hai mặt phẳng chia \\(AC'\\) thành ba phần bằng nhau.",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình chóp \\(S.ABCD\\) có đáy là hình bình hành tâm \\(O\\) (hình vẽ). Diện tích đáy bằng 50. Một mặt phẳng song song với đáy cắt \\(SA\\) tại \\(M\\) và cắt hình chóp theo thiết diện có diện tích 8. Tính tỉ số \\(\\dfrac{SM}{SA}\\).",
   "ans": 0.4,
   "sol": "\\(\\left(\\dfrac{SM}{SA}\\right)^2 = \\dfrac{8}{50} = 0{,}16\\).",
   "fig": "b11-chop"
  }
 ]
};
export default E;
