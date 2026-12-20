import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-6",
 "lid": "12-6",
 "g": 12,
 "t": "Đề luyện sau Bài 6: Vectơ trong không gian",
 "sub": "Các phép toán vectơ, quy tắc hình hộp, tích vô hướng trong không gian",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Vectơ \\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}\\) bằng",
   "opts": [
    "\\overrightarrow{AC'}",
    "\\overrightarrow{AC}",
    "\\overrightarrow{BD'}",
    "\\overrightarrow{CA'}"
   ],
   "ans": 0,
   "sol": "Quy tắc hình hộp.",
   "fig": "b11-hop"
  },
  {
   "lv": "NB",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Vectơ nào sau đây bằng vectơ \\(\\overrightarrow{AB}\\)?",
   "opts": [
    "\\overrightarrow{D'C'}",
    "\\overrightarrow{C'D'}",
    "\\overrightarrow{BA}",
    "\\overrightarrow{A'D'}"
   ],
   "ans": 0,
   "sol": "\\(ABC'D'\\) là hình bình hành.",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Vectơ \\(\\overrightarrow{AB} + \\overrightarrow{B'C'}\\) bằng",
   "opts": [
    "\\overrightarrow{AC}",
    "\\overrightarrow{AC'}",
    "\\overrightarrow{BC}",
    "\\overrightarrow{AB'}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{B'C'} = \\overrightarrow{BC}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho tứ diện \\(ABCD\\), \\(G\\) là trọng tâm tam giác \\(BCD\\). Vectơ \\(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\) bằng",
   "opts": [
    "3\\overrightarrow{AG}",
    "\\overrightarrow{AG}",
    "2\\overrightarrow{AG}",
    "\\overrightarrow{0}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Tích vô hướng \\(\\overrightarrow{AB} \\cdot \\overrightarrow{A'C'}\\) bằng",
   "opts": [
    "a^2",
    "a^2\\sqrt 2",
    "0",
    "\\dfrac{a^2}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{A'C'} = \\overrightarrow{AC}\\), \\(AB \\cdot AC \\cdot \\cos 45^\\circ = a \\cdot a\\sqrt 2 \\cdot \\dfrac{\\sqrt 2}{2}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Góc giữa hai vectơ \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{C'D'}\\) bằng",
   "opts": [
    "180^\\circ",
    "0^\\circ",
    "90^\\circ",
    "45^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{C'D'} = -\\overrightarrow{AB}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "TH",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh \\(a\\). Độ dài \\(|\\overrightarrow{AC'}|\\) bằng",
   "opts": [
    "a\\sqrt 3",
    "a\\sqrt 2",
    "3a",
    "2a"
   ],
   "ans": 0,
   "sol": "Đường chéo hình lập phương.",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh \\(a\\). Tích vô hướng \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\) bằng",
   "opts": [
    "\\dfrac{a^2}{2}",
    "a^2",
    "0",
    "\\dfrac{a^2\\sqrt 3}{2}"
   ],
   "ans": 0,
   "sol": "Góc giữa hai vectơ là \\(60^\\circ\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện đều \\(ABCD\\). Tích vô hướng \\(\\overrightarrow{AB} \\cdot \\overrightarrow{CD}\\) bằng",
   "opts": [
    "0",
    "\\dfrac{a^2}{2}",
    "-\\dfrac{a^2}{2}",
    "a^2"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} \\cdot (\\overrightarrow{AD} - \\overrightarrow{AC}) = \\dfrac{a^2}{2} - \\dfrac{a^2}{2}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). Vectơ \\(\\overrightarrow{AC'} - \\overrightarrow{AB}\\) bằng",
   "opts": [
    "\\overrightarrow{BC'}",
    "\\overrightarrow{C'B}",
    "\\text{$\\overrightarrow{AD'}$ và $\\overrightarrow{BC}$}",
    "\\overrightarrow{BC}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AC'} - \\overrightarrow{AB} = \\overrightarrow{BC'}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 1. Tích vô hướng \\(\\overrightarrow{AB'} \\cdot \\overrightarrow{BC'}\\) bằng",
   "opts": [
    "1",
    "\\dfrac{1}{2}",
    "0",
    "2"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{BC'} = \\overrightarrow{AD'}\\). Tam giác \\(AB'D'\\) đều cạnh \\(\\sqrt 2\\): \\(\\sqrt 2 \\cdot \\sqrt 2 \\cdot \\cos 60^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho tứ diện \\(ABCD\\), \\(M\\), \\(N\\) lần lượt là trung điểm \\(AB\\), \\(CD\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{MN} = \\dfrac{1}{2}(\\overrightarrow{AD} + \\overrightarrow{BC})",
    "\\overrightarrow{MN} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{CD})",
    "\\overrightarrow{MN} = \\overrightarrow{AD} + \\overrightarrow{BC}",
    "\\overrightarrow{MN} = \\dfrac{1}{2}(\\overrightarrow{AC} - \\overrightarrow{BD})"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AD} + \\overrightarrow{DN}\\) và \\(\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BC} + \\overrightarrow{CN}\\), cộng lại rồi chia 2.",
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
   "q": "Cho hình hộp \\(ABCD.A'B'C'D'\\) (hình vẽ). ",
   "it": [
    [
     "\\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{CA'}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} = \\overrightarrow{D'C'}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{BD}\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}\\). d) \\(\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}\\).",
   "fig": "b11-hop"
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
     "\\(|\\overrightarrow{AC'}| = \\sqrt 3\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 1\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\sqrt 2\\).",
     false
    ],
    [
     "Góc giữa hai vectơ \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{CD}\\) bằng \\(180^\\circ\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0\\). c) Sai, đúng là: \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1\\). d) Hai vectơ ngược hướng, góc \\(180^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh 2, \\(G\\) là trọng tâm tam giác \\(BCD\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{CD} = 0\\).",
     true
    ],
    [
     "\\(|\\overrightarrow{AB} + \\overrightarrow{AC}| = 4\\).",
     false
    ],
    [
     "\\(|\\overrightarrow{AG}| = \\dfrac{2\\sqrt 6}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2\\). c) Sai: \\(|\\overrightarrow{AB} + \\overrightarrow{AC}|^2 = 4 + 4 + 2 \\cdot 2 = 12\\). d) \\(AG = \\dfrac{2\\sqrt 6}{3}\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ba lực \\(\\vec F_1, \\vec F_2, \\vec F_3\\) cùng tác dụng vào một vật, đôi một vuông góc, có độ lớn lần lượt 3 N, 4 N, 12 N.",
   "it": [
    [
     "Hợp lực có độ lớn 13 N.",
     true
    ],
    [
     "\\(\\vec F_1 \\cdot \\vec F_2 = 12\\).",
     false
    ],
    [
     "\\(|\\vec F_1 + \\vec F_2| = 7\\) N.",
     false
    ],
    [
     "\\(|\\vec F_1 + \\vec F_2 + \\vec F_3| = 19\\) N.",
     false
    ]
   ],
   "sol": "a) \\(\\sqrt{9 + 16 + 144} = 13\\). b) Sai, đúng là: \\(\\vec F_1 \\cdot \\vec F_2 = 0\\). c) Sai, đúng là: \\(|\\vec F_1 + \\vec F_2| = 5\\) N."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình lập phương cạnh 2. Tính độ dài đường chéo \\(|\\overrightarrow{AC'}|\\) (làm tròn đến hàng phần trăm).",
   "ans": 3.46,
   "sol": "\\(2\\sqrt 3\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\) cạnh 3. Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).",
   "ans": 9.0,
   "sol": "\\(3 \\cdot 3\\sqrt 2 \\cdot \\cos 45^\\circ\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Cho tứ diện đều \\(ABCD\\) cạnh 4. Tính \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).",
   "ans": 8.0,
   "sol": "\\(16 \\cdot \\cos 60^\\circ\\).",
   "fig": "b11-tudien"
  },
  {
   "lv": "VD",
   "q": "Ba lực đôi một vuông góc có độ lớn 3 N, 4 N, 12 N. Tính độ lớn hợp lực (N).",
   "ans": 13.0,
   "sol": "\\(\\sqrt{9 + 16 + 144}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp chữ nhật có ba kích thước 2, 3, 6. Tính độ dài đường chéo \\(|\\overrightarrow{AC'}|\\).",
   "ans": 7.0,
   "sol": "\\(\\sqrt{49}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình lập phương \\(ABCD.A'B'C'D'\\). Tính côsin góc giữa hai vectơ \\(\\overrightarrow{AC'}\\) và \\(\\overrightarrow{AB}\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.58,
   "sol": "\\(\\overrightarrow{AC'} \\cdot \\overrightarrow{AB} = a^2\\), \\(\\cos = \\dfrac{a^2}{a\\sqrt 3 \\cdot a} = \\dfrac{\\sqrt 3}{3}\\).",
   "fig": "b11-hop"
  }
 ]
};
export default E;
