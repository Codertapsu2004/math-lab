import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-9",
 "lid": "10-9",
 "g": 10,
 "t": "Đề luyện sau Bài 9: Tích của một vectơ với một số",
 "sub": "Tích vectơ với số, điều kiện cùng phương, ba điểm thẳng hàng, biểu thị vectơ",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho \\(\\vec a \\ne \\vec 0\\). Vectơ \\(-3\\vec a\\)",
   "opts": [
    "\\text{ngược hướng với $\\vec a$ và có độ dài gấp 3 lần}",
    "\\text{cùng hướng với $\\vec a$ và có độ dài gấp 3 lần}",
    "\\text{ngược hướng với $\\vec a$ và có độ dài bằng $\\tfrac13$}",
    "\\text{cùng phương, cùng độ dài với $\\vec a$}"
   ],
   "ans": 0,
   "sol": "\\(k < 0\\) thì \\(k\\vec a\\) ngược hướng, độ dài \\(|k||\\vec a|\\)."
  },
  {
   "lv": "NB",
   "q": "Cho \\(I\\) là trung điểm \\(AB\\) và \\(M\\) là điểm bất kì. Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}",
    "\\overrightarrow{MA} + \\overrightarrow{MB} = \\overrightarrow{MI}",
    "\\overrightarrow{MA} + \\overrightarrow{MB} = \\tfrac12\\overrightarrow{MI}",
    "\\overrightarrow{MA} - \\overrightarrow{MB} = 2\\overrightarrow{MI}"
   ],
   "ans": 0,
   "sol": "Tính chất trung điểm."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\overrightarrow{AB} = -2\\overrightarrow{AC}\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{$A$ nằm giữa $B$ và $C$}",
    "\\text{$B$ nằm giữa $A$ và $C$}",
    "\\text{$C$ nằm giữa $A$ và $B$}",
    "\\text{$A, B, C$ không thẳng hàng}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB}\\), \\(\\overrightarrow{AC}\\) ngược hướng nên \\(A\\) nằm giữa \\(B\\) và \\(C\\)."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\) có trọng tâm \\(G\\), \\(M\\) là trung điểm \\(BC\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{AG} = \\tfrac23\\overrightarrow{AM}",
    "\\overrightarrow{AG} = \\tfrac13\\overrightarrow{AM}",
    "\\overrightarrow{AG} = \\tfrac32\\overrightarrow{AM}",
    "\\overrightarrow{AG} = 3\\overrightarrow{GM}"
   ],
   "ans": 0,
   "sol": "\\(G\\) nằm trên đoạn \\(AM\\) với \\(AG = \\tfrac23 AM\\), \\(GM = \\tfrac13 AM\\), nên \\(\\overrightarrow{AG} = \\tfrac23\\overrightarrow{AM} = 2\\overrightarrow{GM}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\vec a\\) và \\(\\vec b\\) không cùng phương. Vectơ nào sau đây cùng phương với \\(\\vec u = 2\\vec a - 3\\vec b\\)?",
   "opts": [
    "-4\\vec a + 6\\vec b",
    "4\\vec a + 6\\vec b",
    "2\\vec a + 3\\vec b",
    "\\vec a - 3\\vec b"
   ],
   "ans": 0,
   "sol": "\\(-4\\vec a + 6\\vec b = -2\\vec u\\)."
  },
  {
   "lv": "TH",
   "q": "Cho đoạn thẳng \\(AB\\) và điểm \\(M\\) thỏa mãn \\(\\overrightarrow{MA} = -2\\overrightarrow{MB}\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{$M$ thuộc đoạn $AB$ và $MA = 2MB$}",
    "\\text{$M$ nằm ngoài đoạn $AB$ và $MA = 2MB$}",
    "\\text{$M$ là trung điểm của $AB$}",
    "\\text{$M$ thuộc đoạn $AB$ và $MB = 2MA$}"
   ],
   "ans": 0,
   "sol": "Hai vectơ \\(\\overrightarrow{MA}, \\overrightarrow{MB}\\) ngược hướng nên \\(M\\) nằm giữa \\(A\\) và \\(B\\), độ dài \\(MA = 2MB\\)."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\), \\(M\\) là trung điểm \\(BC\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{AM} = \\tfrac12\\overrightarrow{AB} + \\tfrac12\\overrightarrow{AC}",
    "\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{AC}",
    "\\overrightarrow{AM} = \\tfrac12\\overrightarrow{AB} - \\tfrac12\\overrightarrow{AC}",
    "\\overrightarrow{AM} = 2\\overrightarrow{AB} + 2\\overrightarrow{AC}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\), điểm \\(M\\) trên cạnh \\(BC\\) với \\(BM = 2MC\\). Khi đó \\(\\overrightarrow{AM}\\) bằng",
   "opts": [
    "\\tfrac13\\overrightarrow{AB} + \\tfrac23\\overrightarrow{AC}",
    "\\tfrac23\\overrightarrow{AB} + \\tfrac13\\overrightarrow{AC}",
    "\\tfrac12\\overrightarrow{AB} + \\tfrac12\\overrightarrow{AC}",
    "\\overrightarrow{AB} + \\tfrac23\\overrightarrow{AC}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AM} = \\overrightarrow{AB} + \\tfrac23\\overrightarrow{BC} = \\overrightarrow{AB} + \\tfrac23(\\overrightarrow{AC} - \\overrightarrow{AB})\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình bình hành \\(ABCD\\), \\(M\\) là trung điểm \\(CD\\). Khi đó \\(\\overrightarrow{AM}\\) bằng",
   "opts": [
    "\\overrightarrow{AD} + \\tfrac12\\overrightarrow{AB}",
    "\\overrightarrow{AB} + \\tfrac12\\overrightarrow{AD}",
    "\\overrightarrow{AD} + \\overrightarrow{AB}",
    "\\tfrac12\\overrightarrow{AD} + \\tfrac12\\overrightarrow{AB}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AM} = \\overrightarrow{AD} + \\overrightarrow{DM} = \\overrightarrow{AD} + \\tfrac12\\overrightarrow{DC} = \\overrightarrow{AD} + \\tfrac12\\overrightarrow{AB}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\vec a, \\vec b\\) không cùng phương và \\(\\vec u = (m - 1)\\vec a + 2\\vec b\\), \\(\\vec v = 3\\vec a - \\vec b\\). Giá trị của \\(m\\) để \\(\\vec u\\) và \\(\\vec v\\) cùng phương là",
   "opts": [
    "-5",
    "5",
    "7",
    "-7"
   ],
   "ans": 0,
   "sol": "Cần \\(\\tfrac{m - 1}{3} = \\tfrac{2}{-1}\\), nên \\(m - 1 = -6\\), \\(m = -5\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác \\(ABC\\) có trọng tâm \\(G\\). Gọi \\(I\\) là điểm thỏa mãn \\(\\overrightarrow{IA} + \\overrightarrow{IB} + 2\\overrightarrow{IC} = \\vec 0\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{GI} = \\tfrac14\\overrightarrow{GC}",
    "\\overrightarrow{GI} = \\tfrac13\\overrightarrow{GC}",
    "\\overrightarrow{GI} = \\tfrac12\\overrightarrow{GC}",
    "\\overrightarrow{GI} = -\\tfrac14\\overrightarrow{GC}"
   ],
   "ans": 0,
   "sol": "Chèn \\(G\\): \\(\\overrightarrow{IA} + \\overrightarrow{IB} + 2\\overrightarrow{IC} = 4\\overrightarrow{IG} + (\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}) + \\overrightarrow{GC} = 4\\overrightarrow{IG} + \\overrightarrow{GC} = \\vec 0\\). Vậy \\(\\overrightarrow{GI} = \\tfrac14\\overrightarrow{GC}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác \\(ABC\\). Gọi \\(M\\) là điểm trên cạnh \\(AB\\) với \\(AM = 2MB\\), \\(N\\) là trung điểm \\(AC\\), \\(P\\) là điểm trên đường thẳng \\(BC\\) với \\(\\overrightarrow{PB} = k\\overrightarrow{PC}\\). Giá trị của \\(k\\) để \\(M, N, P\\) thẳng hàng là",
   "opts": [
    "\\tfrac12",
    "-\\tfrac12",
    "2",
    "-2"
   ],
   "ans": 0,
   "sol": "Dùng tọa độ: \\(A(0;\\,0)\\), \\(B(1;\\,0)\\), \\(C(0;\\,1)\\). Khi đó \\(M\\left(\\tfrac23;\\,0\\right)\\), \\(N\\left(0;\\,\\tfrac12\\right)\\), đường \\(MN\\): \\(\\tfrac32x + 2y = 1\\) cắt đường \\(BC\\): \\(x + y = 1\\) tại \\(P(2;\\,-1)\\). \\(\\overrightarrow{PB} = (-1;\\,1)\\), \\(\\overrightarrow{PC} = (-2;\\,2)\\), nên \\(\\overrightarrow{PB} = \\tfrac12\\overrightarrow{PC}\\)."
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
   "q": "Cho tam giác \\(ABC\\) có trọng tâm \\(G\\), \\(M\\) là trung điểm \\(BC\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AM}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AG} = \\tfrac13(\\overrightarrow{AB} + \\overrightarrow{AC})\\).",
     true
    ],
    [
     "\\(\\overrightarrow{GM} = \\tfrac12\\overrightarrow{AG}\\).",
     true
    ],
    [
     "Với mọi điểm \\(O\\): \\(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 2\\overrightarrow{OG}\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}\\). b) \\(\\overrightarrow{AG} = \\tfrac23\\overrightarrow{AM} = \\tfrac13(\\overrightarrow{AB} + \\overrightarrow{AC})\\). d) Tổng bằng \\(3\\overrightarrow{OG}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hai vectơ \\(\\vec a, \\vec b\\) không cùng phương, \\(\\vec u = 2\\vec a + 3\\vec b\\), \\(\\vec v = 4\\vec a + m\\vec b\\).",
   "it": [
    [
     "Khi \\(m = 6\\) thì \\(\\vec v = 2\\vec u\\).",
     true
    ],
    [
     "\\(\\vec u, \\vec v\\) cùng phương khi và chỉ khi \\(m = 3\\).",
     false
    ],
    [
     "Khi \\(m = -6\\) thì \\(\\vec u, \\vec v\\) ngược hướng.",
     false
    ],
    [
     "Vectơ \\(\\vec w = \\vec v - 2\\vec u\\) bằng \\(\\vec 0\\) khi và chỉ khi \\(m = 6\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\vec u, \\vec v\\) cùng phương khi và chỉ khi \\(m = 6\\). c) \\(m = -6\\): \\(\\vec v = 4\\vec a - 6\\vec b\\) không cùng phương với \\(\\vec u\\). d) \\(\\vec w = (m - 6)\\vec b\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình bình hành \\(ABCD\\) tâm \\(O\\), \\(M\\) là trung điểm \\(AB\\).",
   "it": [
    [
     "\\(\\overrightarrow{AC} = 2\\overrightarrow{AO}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{OM} = \\tfrac12\\overrightarrow{AD}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{DM} = \\overrightarrow{DA} + \\overrightarrow{AB}\\).",
     false
    ],
    [
     "Đường thẳng \\(DM\\) cắt \\(AC\\) tại \\(K\\) thì \\(\\overrightarrow{AK} = \\tfrac12\\overrightarrow{AC}\\).",
     false
    ]
   ],
   "sol": "b) \\(\\overrightarrow{OM} = \\tfrac12\\overrightarrow{CB} = -\\tfrac12\\overrightarrow{AD}\\). c) Sai, đúng là: \\(\\overrightarrow{DM} = \\overrightarrow{DA} + \\tfrac12\\overrightarrow{AB}\\). d) Sai: \\(K\\) là trọng tâm tam giác \\(ABD\\) (giao của hai trung tuyến \\(DM\\) và \\(AO\\)), nên \\(AK = \\tfrac23 AO = \\tfrac13 AC\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho đoạn thẳng \\(AB\\) dài 6, điểm \\(M\\) thỏa \\(\\overrightarrow{MA} + 2\\overrightarrow{MB} = \\vec 0\\).",
   "it": [
    [
     "\\(M\\) nằm ngoài đoạn \\(AB\\).",
     false
    ],
    [
     "\\(MA = 4\\).",
     true
    ],
    [
     "\\(\\overrightarrow{AM} = \\tfrac13\\overrightarrow{AB}\\).",
     false
    ],
    [
     "Với mọi điểm \\(O\\): \\(\\overrightarrow{OM} = \\tfrac13\\overrightarrow{OA} + \\tfrac23\\overrightarrow{OB}\\).",
     true
    ]
   ],
   "sol": "\\(\\overrightarrow{MA} = -2\\overrightarrow{MB}\\): \\(M\\) giữa \\(A, B\\), \\(MA = 2MB\\), nên \\(MA = 4\\), \\(\\overrightarrow{AM} = \\tfrac23\\overrightarrow{AB}\\). a) Sai, đúng là: \\(M\\) nằm trên đoạn \\(AB\\). d) \\(3\\overrightarrow{OM} = \\overrightarrow{OA} + 2\\overrightarrow{OB}\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\), \\(M\\) trên cạnh \\(BC\\) với \\(BM = 3MC\\). Biết \\(\\overrightarrow{AM} = x\\overrightarrow{AB} + y\\overrightarrow{AC}\\). Tính \\(y - x\\).",
   "ans": 0.5,
   "sol": "\\(\\overrightarrow{AM} = \\overrightarrow{AB} + \\tfrac34\\overrightarrow{BC} = \\tfrac14\\overrightarrow{AB} + \\tfrac34\\overrightarrow{AC}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\vec a, \\vec b\\) không cùng phương. Tìm \\(m\\) để hai vectơ \\(\\vec u = m\\vec a + 4\\vec b\\) và \\(\\vec v = \\vec a + m\\vec b\\) cùng hướng.",
   "ans": 2.0,
   "sol": "Cùng phương: \\(\\tfrac m1 = \\tfrac4m\\), \\(m^2 = 4\\). \\(m = 2\\): \\(\\vec u = 2\\vec v\\), cùng hướng. \\(m = -2\\): \\(\\vec u = -2\\vec v\\), ngược hướng."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\), điểm \\(N\\) thỏa \\(\\overrightarrow{NA} + \\overrightarrow{NB} + \\overrightarrow{NC} = 3\\overrightarrow{AB}\\) và \\(G\\) là trọng tâm. Biết \\(\\overrightarrow{GN} = k\\overrightarrow{BA}\\). Tìm \\(k\\).",
   "ans": 1.0,
   "sol": "\\(3\\overrightarrow{NG} = 3\\overrightarrow{AB}\\), nên \\(\\overrightarrow{GN} = -\\overrightarrow{AB} = \\overrightarrow{BA}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình bình hành \\(ABCD\\). Điểm \\(E\\) thỏa \\(\\overrightarrow{AE} = \\tfrac13\\overrightarrow{AC}\\), điểm \\(F\\) là trung điểm \\(BC\\). Biết \\(\\overrightarrow{EF} = x\\overrightarrow{AB} + y\\overrightarrow{AD}\\). Tính \\(6(x + y)\\).",
   "ans": 5.0,
   "sol": "\\(\\overrightarrow{AF} = \\overrightarrow{AB} + \\tfrac12\\overrightarrow{AD}\\), \\(\\overrightarrow{AE} = \\tfrac13(\\overrightarrow{AB} + \\overrightarrow{AD})\\). \\(\\overrightarrow{EF} = \\tfrac23\\overrightarrow{AB} + \\tfrac16\\overrightarrow{AD}\\), \\(6(x + y) = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\). Điểm \\(M\\) thỏa \\(2\\overrightarrow{MA} + 3\\overrightarrow{MB} = \\vec 0\\). Biết \\(\\overrightarrow{CM} = a\\overrightarrow{CA} + b\\overrightarrow{CB}\\). Tính \\(10a + 5b\\).",
   "ans": 7.0,
   "sol": "\\(5\\overrightarrow{CM} = 2\\overrightarrow{CA} + 3\\overrightarrow{CB}\\), \\(a = 0{,}4\\), \\(b = 0{,}6\\). Giá trị \\(4 + 3 = 7\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho tam giác \\(ABC\\). Gọi \\(M\\) là trung điểm \\(AB\\), \\(N\\) là điểm trên cạnh \\(AC\\) với \\(AN = 2NC\\). Đoạn \\(BN\\) cắt \\(CM\\) tại \\(K\\). Biết \\(\\overrightarrow{AK} = x\\overrightarrow{AB} + y\\overrightarrow{AC}\\). Tính \\(x + y\\).",
   "ans": 0.75,
   "sol": "Dùng tọa độ \\(A(0;\\,0)\\), \\(B(1;\\,0)\\), \\(C(0;\\,1)\\) (nên \\(\\overrightarrow{AK} = (x;\\,y)\\)). \\(N\\left(0;\\,\\tfrac23\\right)\\), \\(M\\left(\\tfrac12;\\,0\\right)\\). Đường \\(BN\\): \\(x + \\tfrac32y = 1\\); đường \\(CM\\): \\(2x + y = 1\\). Giải ra \\(x = \\tfrac14\\), \\(y = \\tfrac12\\), \\(x + y = 0{,}75\\)."
  }
 ]
};
export default E;
