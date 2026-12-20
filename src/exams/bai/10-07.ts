import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-7",
 "lid": "10-7",
 "g": 10,
 "t": "Đề luyện sau Bài 7: Các khái niệm mở đầu",
 "sub": "Vectơ, độ dài, cùng phương, cùng hướng, hai vectơ bằng nhau, vectơ-không",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Vectơ có điểm đầu \\(A\\), điểm cuối \\(B\\) được kí hiệu là",
   "opts": [
    "\\overrightarrow{AB}",
    "\\overrightarrow{BA}",
    "AB",
    "\\overline{AB}"
   ],
   "ans": 0,
   "sol": "Theo định nghĩa."
  },
  {
   "lv": "NB",
   "q": "Hai vectơ khác \\(\\vec 0\\) được gọi là cùng phương nếu",
   "opts": [
    "\\text{giá của chúng song song hoặc trùng nhau}",
    "\\text{chúng có cùng độ dài}",
    "\\text{chúng có chung điểm đầu}",
    "\\text{giá của chúng vuông góc với nhau}"
   ],
   "ans": 0,
   "sol": "Theo định nghĩa hai vectơ cùng phương."
  },
  {
   "lv": "TH",
   "q": "Cho hình bình hành \\(ABCD\\). Vectơ nào sau đây bằng \\(\\overrightarrow{AB}\\)?",
   "opts": [
    "\\overrightarrow{DC}",
    "\\overrightarrow{CD}",
    "\\overrightarrow{BA}",
    "\\overrightarrow{AC}"
   ],
   "ans": 0,
   "sol": "\\(AB\\) và \\(DC\\) song song, cùng độ dài, cùng hướng."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\). Số vectơ khác \\(\\vec 0\\) có điểm đầu và điểm cuối là các đỉnh của tam giác là",
   "opts": [
    "6",
    "3",
    "9",
    "4"
   ],
   "ans": 0,
   "sol": "Mỗi cặp hai đỉnh có thứ tự cho một vectơ: \\(3 \\cdot 2 = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Cho lục giác đều \\(ABCDEF\\) tâm \\(O\\). Số vectơ khác \\(\\vec 0\\), bằng \\(\\overrightarrow{OA}\\), có điểm đầu và điểm cuối thuộc tập \\(\\{A, B, C, D, E, F, O\\}\\) (không kể chính \\(\\overrightarrow{OA}\\)) là",
   "opts": [
    "3",
    "2",
    "4",
    "6"
   ],
   "ans": 0,
   "sol": "Đó là \\(\\overrightarrow{DO}\\), \\(\\overrightarrow{CB}\\), \\(\\overrightarrow{EF}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho hình vuông \\(ABCD\\) cạnh \\(a\\). Độ dài của \\(\\overrightarrow{AC}\\) là",
   "opts": [
    "a\\sqrt2",
    "a",
    "2a",
    "\\dfrac{a\\sqrt2}{2}"
   ],
   "ans": 0,
   "sol": "Đường chéo hình vuông cạnh \\(a\\) dài \\(a\\sqrt2\\)."
  },
  {
   "lv": "TH",
   "q": "Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{Hai vectơ cùng hướng thì cùng phương.}",
    "\\text{Hai vectơ cùng phương thì cùng hướng.}",
    "\\text{Hai vectơ bằng nhau thì có cùng điểm đầu.}",
    "\\text{Vectơ-không không cùng phương với vectơ nào.}"
   ],
   "ans": 0,
   "sol": "Cùng hướng đòi hỏi cùng phương trước. Vectơ-không cùng phương, cùng hướng với mọi vectơ."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác đều \\(ABC\\) cạnh \\(a\\), \\(M\\) là trung điểm của \\(BC\\). Độ dài của \\(\\overrightarrow{AM}\\) là",
   "opts": [
    "\\dfrac{a\\sqrt3}{2}",
    "a\\sqrt3",
    "\\dfrac a2",
    "\\dfrac{a\\sqrt3}{3}"
   ],
   "ans": 0,
   "sol": "\\(AM\\) là đường cao của tam giác đều."
  },
  {
   "lv": "VD",
   "q": "Cho 5 điểm phân biệt. Số vectơ khác \\(\\vec 0\\) có điểm đầu và điểm cuối là hai trong 5 điểm đó là",
   "opts": [
    "20",
    "10",
    "25",
    "5"
   ],
   "ans": 0,
   "sol": "\\(5 \\cdot 4 = 20\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 3\\), \\(AD = 4\\), \\(O\\) là giao điểm hai đường chéo. Độ dài của \\(\\overrightarrow{OA}\\) là",
   "opts": [
    "\\dfrac52",
    "5",
    "\\dfrac72",
    "2"
   ],
   "ans": 0,
   "sol": "\\(AC = 5\\), \\(OA = \\tfrac{AC}{2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác đều \\(ABC\\) cạnh 2, \\(G\\) là trọng tâm. Độ dài của \\(\\overrightarrow{GA}\\) là",
   "opts": [
    "\\dfrac{2\\sqrt3}{3}",
    "\\dfrac{\\sqrt3}{3}",
    "\\sqrt3",
    "2\\sqrt3"
   ],
   "ans": 0,
   "sol": "Đường trung tuyến dài \\(\\sqrt3\\), \\(GA = \\tfrac23\\sqrt3\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho lục giác đều \\(ABCDEF\\) tâm \\(O\\). Số vectơ khác \\(\\vec 0\\), cùng phương với \\(\\overrightarrow{OC}\\), có điểm đầu và điểm cuối thuộc tập \\(\\{A, B, C, D, E, F, O\\}\\) là",
   "opts": [
    "10",
    "6",
    "8",
    "12"
   ],
   "ans": 0,
   "sol": "Giá phải song song hoặc trùng với \\(FC\\). Đường \\(FC\\) chứa \\(F, O, C\\) cho \\(3 \\cdot 2 = 6\\) vectơ; \\(AB\\) và \\(ED\\) song song với \\(FC\\), mỗi đường cho 2 vectơ. Tổng 10."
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
   "q": "Cho hình bình hành \\(ABCD\\) tâm \\(O\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} = \\overrightarrow{DC}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{OA} = \\overrightarrow{OC}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AO} = \\overrightarrow{OC}\\).",
     true
    ],
    [
     "\\(|\\overrightarrow{AC}| = |\\overrightarrow{BD}|\\) với mọi hình bình hành.",
     false
    ]
   ],
   "sol": "b) \\(\\overrightarrow{OA}\\) và \\(\\overrightarrow{OC}\\) ngược hướng. d) Chỉ đúng khi \\(ABCD\\) là hình chữ nhật."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) vuông tại \\(A\\), \\(AB = 3\\), \\(AC = 4\\), \\(M\\) là trung điểm của \\(BC\\).",
   "it": [
    [
     "\\(|\\overrightarrow{BC}| = 7\\).",
     false
    ],
    [
     "\\(|\\overrightarrow{AM}| = 2{,}5\\).",
     true
    ],
    [
     "\\(\\overrightarrow{MB}\\) và \\(\\overrightarrow{MC}\\) ngược hướng.",
     true
    ],
    [
     "\\(\\overrightarrow{MB} = -\\overrightarrow{MC}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(|\\overrightarrow{BC}| = 5\\). b) Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền. c) Hai vectơ ngược hướng, cùng độ dài."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho lục giác đều \\(ABCDEF\\) tâm \\(O\\) cạnh 1.",
   "it": [
    [
     "\\(\\overrightarrow{AB} = \\overrightarrow{OD}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{ED}\\) cùng hướng.",
     true
    ],
    [
     "\\(|\\overrightarrow{AD}| = 1\\).",
     false
    ],
    [
     "\\(|\\overrightarrow{AC}| = 2\\).",
     false
    ]
   ],
   "sol": "a) Sai: \\(ABCO\\) là hình thoi. b) \\(\\overrightarrow{ED} = \\overrightarrow{OC} = \\overrightarrow{AB}\\). c) Sai, đúng là: \\(|\\overrightarrow{AD}| = 2\\). d) Tam giác \\(ABC\\) có \\(\\hat B = 120^\\circ\\), \\(AC^2 = 1 + 1 + 1 = 3\\), \\(AC = \\sqrt3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho ba điểm phân biệt \\(A, B, C\\) thẳng hàng.",
   "it": [
    [
     "\\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\) cùng phương.",
     true
    ],
    [
     "Nếu \\(B\\) nằm giữa \\(A\\) và \\(C\\) thì \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\) cùng hướng.",
     true
    ],
    [
     "Nếu \\(A\\) nằm giữa \\(B\\) và \\(C\\) thì \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC}\\) cùng hướng.",
     false
    ],
    [
     "Nếu \\(\\overrightarrow{AB} = \\overrightarrow{BC}\\) thì \\(B\\) là trung điểm của \\(AC\\).",
     true
    ]
   ],
   "sol": "c) Khi \\(A\\) nằm giữa thì hai vectơ ngược hướng."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình vuông \\(ABCD\\) cạnh 4. Tính \\(|\\overrightarrow{AC}|\\) (làm tròn đến hàng phần mười).",
   "ans": 5.7,
   "sol": "\\(4\\sqrt2 \\approx 5{,}7\\)."
  },
  {
   "lv": "VD",
   "q": "Cho lục giác \\(ABCDEF\\). Có bao nhiêu vectơ khác \\(\\vec 0\\) có điểm đầu và điểm cuối là các đỉnh của lục giác?",
   "ans": 30.0,
   "sol": "Mỗi cặp có thứ tự gồm hai đỉnh khác nhau cho một vectơ: \\(6 \\cdot 5 = 30\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác đều \\(ABC\\) cạnh 6, \\(G\\) là trọng tâm. Tính \\(|\\overrightarrow{AG}|\\) (làm tròn đến hàng phần trăm).",
   "ans": 3.46,
   "sol": "Trung tuyến dài \\(3\\sqrt3\\), \\(AG = 2\\sqrt3 \\approx 3{,}46\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 6\\), \\(BC = 8\\). Tính \\(|\\overrightarrow{BD}|\\).",
   "ans": 10.0,
   "sol": "\\(BD = \\sqrt{36 + 64} = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Cho 6 điểm phân biệt. Có bao nhiêu vectơ khác \\(\\vec 0\\) có điểm đầu và điểm cuối là hai trong 6 điểm đó?",
   "ans": 30.0,
   "sol": "\\(6 \\cdot 5 = 30\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình thoi \\(ABCD\\) cạnh 2, \\(\\widehat{BAD} = 60^\\circ\\). Tính \\(|\\overrightarrow{AC}| + |\\overrightarrow{BD}|\\) (làm tròn đến hàng phần trăm).",
   "ans": 5.46,
   "sol": "Tam giác \\(ABD\\) đều nên \\(BD = 2\\). \\(AC = 2 \\cdot \\tfrac{2\\sqrt3}{2} = 2\\sqrt3\\). Tổng \\(2 + 2\\sqrt3 \\approx 5{,}46\\)."
  }
 ]
};
export default E;
