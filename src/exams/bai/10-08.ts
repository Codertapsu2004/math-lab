import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-8",
 "lid": "10-8",
 "g": 10,
 "t": "Đề luyện sau Bài 8: Tổng và hiệu của hai vectơ",
 "sub": "Quy tắc ba điểm, quy tắc hình bình hành, hiệu hai vectơ, trung điểm, trọng tâm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Với ba điểm bất kì \\(A, B, C\\), đẳng thức nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
    "\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{BC}",
    "\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{BC}",
    "\\overrightarrow{AB} + \\overrightarrow{CB} = \\overrightarrow{AC}"
   ],
   "ans": 0,
   "sol": "Quy tắc ba điểm."
  },
  {
   "lv": "NB",
   "q": "Cho hình bình hành \\(ABCD\\) tâm \\(O\\). Đẳng thức nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{OA} + \\overrightarrow{OC} = \\vec 0",
    "\\overrightarrow{OA} + \\overrightarrow{OB} = \\vec 0",
    "\\overrightarrow{OA} = \\overrightarrow{OC}",
    "\\overrightarrow{AB} = \\overrightarrow{CD}"
   ],
   "ans": 0,
   "sol": "\\(O\\) là trung điểm của \\(AC\\) nên \\(\\overrightarrow{OA}\\) và \\(\\overrightarrow{OC}\\) là hai vectơ đối nhau."
  },
  {
   "lv": "TH",
   "q": "Với ba điểm bất kì \\(O, A, B\\), vectơ \\(\\overrightarrow{OB} - \\overrightarrow{OA}\\) bằng",
   "opts": [
    "\\overrightarrow{AB}",
    "\\overrightarrow{BA}",
    "\\overrightarrow{OA}",
    "\\vec 0"
   ],
   "ans": 0,
   "sol": "Quy tắc trừ."
  },
  {
   "lv": "TH",
   "q": "Cho \\(I\\) là trung điểm của đoạn thẳng \\(AB\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0",
    "\\overrightarrow{IA} = \\overrightarrow{IB}",
    "\\overrightarrow{AI} + \\overrightarrow{BI} = \\overrightarrow{AB}",
    "\\overrightarrow{IA} - \\overrightarrow{IB} = \\vec 0"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{IA}\\), \\(\\overrightarrow{IB}\\) đối nhau."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\) có trọng tâm \\(G\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0",
    "\\overrightarrow{AG} + \\overrightarrow{BG} + \\overrightarrow{CG} = \\overrightarrow{AB}",
    "\\overrightarrow{GA} + \\overrightarrow{GB} = \\overrightarrow{GC}",
    "\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{AB}"
   ],
   "ans": 0,
   "sol": "Tính chất trọng tâm."
  },
  {
   "lv": "TH",
   "q": "Cho hình vuông \\(ABCD\\) cạnh \\(a\\). Độ dài của \\(\\overrightarrow{AB} + \\overrightarrow{AD}\\) là",
   "opts": [
    "a\\sqrt2",
    "2a",
    "a",
    "\\dfrac{a\\sqrt2}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\), \\(AC = a\\sqrt2\\)."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác đều \\(ABC\\) cạnh \\(a\\). Độ dài của \\(\\overrightarrow{AB} - \\overrightarrow{AC}\\) là",
   "opts": [
    "a",
    "2a",
    "a\\sqrt3",
    "0"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}\\), dài \\(a\\)."
  },
  {
   "lv": "VD",
   "q": "Cho bốn điểm \\(A, B, C, D\\). Vectơ \\(\\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DA}\\) bằng",
   "opts": [
    "\\vec 0",
    "\\overrightarrow{AC}",
    "\\overrightarrow{BD}",
    "2\\overrightarrow{AB}"
   ],
   "ans": 0,
   "sol": "Sắp lại: \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} + \\overrightarrow{DA} = \\overrightarrow{AA} = \\vec 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác đều \\(ABC\\) cạnh \\(a\\). Độ dài của \\(\\overrightarrow{AB} + \\overrightarrow{AC}\\) là",
   "opts": [
    "a\\sqrt3",
    "2a",
    "\\dfrac{a\\sqrt3}{2}",
    "a"
   ],
   "ans": 0,
   "sol": "Với \\(M\\) là trung điểm \\(BC\\): \\(\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}\\), \\(AM = \\tfrac{a\\sqrt3}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Hai lực \\(\\vec F_1, \\vec F_2\\) cùng tác dụng vào một vật, có độ lớn 30 N và 40 N, phương vuông góc với nhau. Độ lớn hợp lực là",
   "opts": [
    "50 \\text{ N}",
    "70 \\text{ N}",
    "10 \\text{ N}",
    "35 \\text{ N}"
   ],
   "ans": 0,
   "sol": "Hợp lực là đường chéo hình chữ nhật cạnh 30 và 40: \\(\\sqrt{900 + 1600} = 50\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 3\\), \\(BC = 4\\). Độ dài của \\(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\) là",
   "opts": [
    "10",
    "12",
    "7",
    "5\\sqrt2"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\), nên tổng là \\(2\\overrightarrow{AC}\\), dài \\(2 \\cdot 5 = 10\\)."
  },
  {
   "lv": "VDC",
   "q": "Ba lực \\(\\vec F_1, \\vec F_2, \\vec F_3\\) cùng tác dụng vào một vật đứng yên. \\(\\vec F_1\\), \\(\\vec F_2\\) có độ lớn đều bằng 100 N và hợp với nhau góc \\(120^\\circ\\). Độ lớn của \\(\\vec F_3\\) là",
   "opts": [
    "100 \\text{ N}",
    "200 \\text{ N}",
    "100\\sqrt3 \\text{ N}",
    "50 \\text{ N}"
   ],
   "ans": 0,
   "sol": "Vật đứng yên nên \\(\\vec F_3 = -(\\vec F_1 + \\vec F_2)\\). Hình bình hành dựng trên \\(\\vec F_1, \\vec F_2\\) là hình thoi có góc \\(120^\\circ\\), đường chéo ngắn bằng cạnh: \\(|\\vec F_1 + \\vec F_2| = 100\\)."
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
     "\\(\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{OA} + \\overrightarrow{OC} = \\overrightarrow{AC}\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}\\).",
     true
    ],
    [
     "\\(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\vec 0\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\overrightarrow{OA} + \\overrightarrow{OC} = \\vec 0\\). c) \\(\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}\\). d) \\(O\\) là trung điểm của cả \\(AC\\) và \\(BD\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) vuông tại \\(A\\), \\(AB = 6\\), \\(AC = 8\\), \\(M\\) là trung điểm \\(BC\\).",
   "it": [
    [
     "\\(|\\overrightarrow{AB} + \\overrightarrow{AC}| = 14\\).",
     false
    ],
    [
     "\\(|\\overrightarrow{AB} - \\overrightarrow{AC}| = 2\\).",
     false
    ],
    [
     "\\(\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AM}\\).",
     true
    ],
    [
     "\\(|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}| = 5\\).",
     true
    ]
   ],
   "sol": "a) Sai: Tổng là vectơ đường chéo hình chữ nhật, dài 10. b) Hiệu là \\(\\overrightarrow{CB}\\), dài 10. d) \\(\\overrightarrow{MB} + \\overrightarrow{MC} = \\vec 0\\), còn \\(MA = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác đều \\(ABC\\) cạnh 2, \\(G\\) là trọng tâm.",
   "it": [
    [
     "\\(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0\\).",
     true
    ],
    [
     "\\(|\\overrightarrow{GB} + \\overrightarrow{GC}| = |\\overrightarrow{GA}|\\).",
     true
    ],
    [
     "\\(|\\overrightarrow{GA}| = \\sqrt3\\).",
     false
    ],
    [
     "\\(|\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA}| = 6\\).",
     false
    ]
   ],
   "sol": "b) \\(\\overrightarrow{GB} + \\overrightarrow{GC} = -\\overrightarrow{GA}\\). c) \\(GA = \\tfrac23 \\cdot \\sqrt3\\). d) Tổng ba vectơ là \\(\\overrightarrow{AA} = \\vec 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một chiếc thuyền muốn đi thẳng sang bờ bên kia của một con sông (vuông góc với bờ). Nước chảy với vận tốc 3 km/h, thuyền có vận tốc riêng 5 km/h.",
   "it": [
    [
     "Vận tốc thực của thuyền là tổng vectơ vận tốc riêng và vectơ vận tốc dòng nước.",
     true
    ],
    [
     "Để đi thẳng sang bờ, thuyền phải hướng mũi chếch ngược dòng.",
     true
    ],
    [
     "Khi đó độ lớn vận tốc thực của thuyền là 4 km/h.",
     true
    ],
    [
     "Nếu sông rộng 1 km thì thuyền sang bờ mất 12 phút.",
     false
    ]
   ],
   "sol": "c) Vận tốc thực vuông góc với bờ: \\(\\sqrt{5^2 - 3^2} = 4\\). d) \\(\\tfrac14\\) giờ \\(= 15\\) phút."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho hình vuông \\(ABCD\\) cạnh 3. Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AD}|\\) (làm tròn đến hàng phần trăm).",
   "ans": 4.24,
   "sol": "Bằng \\(AC = 3\\sqrt2 \\approx 4{,}24\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác đều \\(ABC\\) cạnh 4. Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AC}|\\) (làm tròn đến hàng phần trăm).",
   "ans": 6.93,
   "sol": "\\(2AM = 2 \\cdot 2\\sqrt3 = 4\\sqrt3 \\approx 6{,}93\\)."
  },
  {
   "lv": "VD",
   "q": "Hai lực có độ lớn 6 N và 8 N cùng tác dụng vào một điểm, hợp với nhau góc \\(60^\\circ\\). Tính độ lớn hợp lực (làm tròn đến hàng phần mười).",
   "ans": 12.2,
   "sol": "\\(|\\vec F|^2 = 36 + 64 + 2 \\cdot 6 \\cdot 8 \\cos 60^\\circ = 148\\), \\(|\\vec F| \\approx 12{,}2\\) N."
  },
  {
   "lv": "VD",
   "q": "Cho hình chữ nhật \\(ABCD\\) có \\(AB = 5\\), \\(AD = 12\\). Tính \\(|\\overrightarrow{AB} - \\overrightarrow{AD}|\\).",
   "ans": 13.0,
   "sol": "Hiệu là \\(\\overrightarrow{DB}\\), dài \\(\\sqrt{25 + 144} = 13\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình thoi \\(ABCD\\) cạnh 6, \\(\\widehat{BAD} = 60^\\circ\\). Tính \\(|\\overrightarrow{AB} + \\overrightarrow{AD}|\\) (làm tròn đến hàng phần mười).",
   "ans": 10.4,
   "sol": "Bằng \\(AC = 2 \\cdot 6 \\cdot \\tfrac{\\sqrt3}{2} = 6\\sqrt3 \\approx 10{,}4\\)."
  },
  {
   "lv": "VDC",
   "q": "Một vật được treo bởi hai sợi dây, mỗi dây hợp với phương thẳng đứng góc \\(30^\\circ\\). Vật nặng 100 N. Tính lực căng mỗi dây (đơn vị N, làm tròn đến hàng đơn vị).",
   "ans": 58.0,
   "sol": "Tổng hai lực căng cân bằng trọng lực: \\(2T\\cos 30^\\circ = 100\\), \\(T = \\tfrac{100}{\\sqrt3} \\approx 58\\) N."
  }
 ]
};
export default E;
