import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-6",
 "lid": "10-6",
 "g": 10,
 "t": "Đề luyện sau Bài 6: Hệ thức lượng trong tam giác",
 "sub": "Định lí côsin, định lí sin, công thức diện tích, giải tam giác và ứng dụng đo đạc",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Trong tam giác \\(ABC\\) với \\(BC = a\\), \\(CA = b\\), \\(AB = c\\), khẳng định nào sau đây đúng?",
   "opts": [
    "a^2 = b^2 + c^2 - 2bc\\cos A",
    "a^2 = b^2 + c^2 + 2bc\\cos A",
    "a^2 = b^2 + c^2 - bc\\cos A",
    "a^2 = b^2 + c^2 - 2bc\\sin A"
   ],
   "ans": 0,
   "sol": "Định lí côsin."
  },
  {
   "lv": "NB",
   "q": "Trong tam giác \\(ABC\\) có bán kính đường tròn ngoại tiếp \\(R\\), khẳng định nào sau đây đúng?",
   "opts": [
    "\\dfrac{a}{\\sin A} = 2R",
    "\\dfrac{a}{\\sin A} = R",
    "a\\sin A = 2R",
    "\\dfrac{a}{\\cos A} = 2R"
   ],
   "ans": 0,
   "sol": "Định lí sin."
  },
  {
   "lv": "TH",
   "q": "Tam giác \\(ABC\\) có \\(b = 3\\), \\(c = 5\\), \\(\\hat A = 60^\\circ\\). Độ dài cạnh \\(a\\) là",
   "opts": [
    "\\sqrt{19}",
    "7",
    "\\sqrt{34}",
    "4"
   ],
   "ans": 0,
   "sol": "\\(a^2 = 9 + 25 - 2 \\cdot 3 \\cdot 5 \\cdot \\tfrac12 = 19\\)."
  },
  {
   "lv": "TH",
   "q": "Tam giác \\(ABC\\) có \\(b = 4\\), \\(c = 6\\), \\(\\hat A = 30^\\circ\\). Diện tích tam giác là",
   "opts": [
    "6",
    "12",
    "6\\sqrt3",
    "3"
   ],
   "ans": 0,
   "sol": "\\(S = \\tfrac12 bc\\sin A = \\tfrac12 \\cdot 24 \\cdot \\tfrac12 = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Tam giác \\(ABC\\) có \\(a = 7\\), \\(b = 5\\), \\(c = 3\\). Số đo góc \\(A\\) là",
   "opts": [
    "120^\\circ",
    "60^\\circ",
    "150^\\circ",
    "135^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos A = \\tfrac{25 + 9 - 49}{2 \\cdot 5 \\cdot 3} = -\\tfrac12\\)."
  },
  {
   "lv": "TH",
   "q": "Tam giác \\(ABC\\) có \\(a = 6\\), \\(\\hat A = 30^\\circ\\). Bán kính đường tròn ngoại tiếp tam giác là",
   "opts": [
    "6",
    "3",
    "12",
    "3\\sqrt3"
   ],
   "ans": 0,
   "sol": "\\(R = \\tfrac{a}{2\\sin A} = \\tfrac{6}{2 \\cdot \\frac12} = 6\\)."
  },
  {
   "lv": "TH",
   "q": "Tam giác có độ dài ba cạnh là 5, 12, 13. Bán kính đường tròn nội tiếp tam giác là",
   "opts": [
    "2",
    "4",
    "6{,}5",
    "3"
   ],
   "ans": 0,
   "sol": "Tam giác vuông (\\(25 + 144 = 169\\)), \\(S = 30\\), nửa chu vi \\(p = 15\\), \\(r = \\tfrac Sp = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Tam giác có độ dài ba cạnh là 13, 14, 15. Diện tích tam giác là",
   "opts": [
    "84",
    "42",
    "168",
    "90"
   ],
   "ans": 0,
   "sol": "\\(p = 21\\), \\(S = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84\\)."
  },
  {
   "lv": "VD",
   "q": "Hai điểm \\(A, B\\) trên một bờ sông cách nhau 100 m. Từ \\(A\\) và \\(B\\) nhìn một cái cây \\(C\\) ở bờ bên kia, đo được \\(\\widehat{CAB} = 60^\\circ\\), \\(\\widehat{CBA} = 70^\\circ\\). Khoảng cách \\(AC\\) gần nhất với giá trị nào?",
   "opts": [
    "123 \\text{ m}",
    "113 \\text{ m}",
    "130 \\text{ m}",
    "94 \\text{ m}"
   ],
   "ans": 0,
   "sol": "\\(\\hat C = 50^\\circ\\). Định lí sin: \\(AC = \\tfrac{AB\\sin B}{\\sin C} = \\tfrac{100\\sin 70^\\circ}{\\sin 50^\\circ} \\approx 122{,}7\\) m."
  },
  {
   "lv": "VD",
   "q": "Tam giác \\(ABC\\) có \\(a = 8\\), \\(b = 4\\), \\(c = 6\\). Độ dài trung tuyến \\(m_a\\) kẻ từ \\(A\\) là",
   "opts": [
    "\\sqrt{10}",
    "10",
    "\\sqrt{14}",
    "2\\sqrt6"
   ],
   "ans": 0,
   "sol": "\\(m_a^2 = \\tfrac{2b^2 + 2c^2 - a^2}{4} = \\tfrac{32 + 72 - 64}{4} = 10\\)."
  },
  {
   "lv": "VDC",
   "q": "Tam giác \\(ABC\\) có \\(a = 2\\sqrt3\\), \\(b = 2\\), \\(\\hat C = 30^\\circ\\). Tam giác \\(ABC\\) là tam giác",
   "opts": [
    "\\text{cân tại $A$, có $\\hat A = 120^\\circ$}",
    "\\text{đều}",
    "\\text{vuông tại $A$}",
    "\\text{cân tại $C$}"
   ],
   "ans": 0,
   "sol": "\\(c^2 = 12 + 4 - 2 \\cdot 2\\sqrt3 \\cdot 2 \\cdot \\tfrac{\\sqrt3}{2} = 4\\), nên \\(c = 2 = b\\): cân tại \\(A\\), \\(\\hat B = \\hat C = 30^\\circ\\), \\(\\hat A = 120^\\circ\\)."
  },
  {
   "lv": "VDC",
   "q": "Hai xe cùng xuất phát từ \\(O\\) theo hai hướng tạo với nhau góc \\(60^\\circ\\), xe thứ nhất đi với vận tốc 40 km/h, xe thứ hai 30 km/h. Sau 2 giờ, hai xe cách nhau",
   "opts": [
    "20\\sqrt{13} \\text{ km}",
    "100 \\text{ km}",
    "20\\sqrt{37} \\text{ km}",
    "10\\sqrt{13} \\text{ km}"
   ],
   "ans": 0,
   "sol": "Sau 2 giờ hai xe đi được 80 km và 60 km. Khoảng cách \\(\\sqrt{80^2 + 60^2 - 2 \\cdot 80 \\cdot 60 \\cdot \\tfrac12} = \\sqrt{5200} = 20\\sqrt{13}\\) km."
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
   "q": "Cho tam giác \\(ABC\\) có \\(AB = 5\\), \\(AC = 8\\), \\(\\hat A = 60^\\circ\\).",
   "it": [
    [
     "\\(BC = 7\\).",
     true
    ],
    [
     "Diện tích tam giác bằng \\(20\\sqrt3\\).",
     false
    ],
    [
     "Bán kính đường tròn ngoại tiếp bằng \\(7\\sqrt3\\).",
     false
    ],
    [
     "Bán kính đường tròn nội tiếp bằng \\(\\sqrt3\\).",
     true
    ]
   ],
   "sol": "a) \\(BC^2 = 25 + 64 - 40 = 49\\). b) \\(S = \\tfrac12 \\cdot 5 \\cdot 8 \\cdot \\tfrac{\\sqrt3}{2} = 10\\sqrt3\\). c) Sai: \\(R = \\tfrac{7}{2\\sin 60^\\circ} = \\tfrac{7}{\\sqrt3}\\). d) \\(p = 10\\), \\(r = \\tfrac{10\\sqrt3}{10}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Để đo chiều cao \\(CH\\) của một tháp, người ta đứng ở \\(A\\) và \\(B\\) thẳng hàng với chân tháp \\(H\\), \\(AB = 40\\) m, đo được góc nâng \\(\\widehat{CAH} = 30^\\circ\\), \\(\\widehat{CBH} = 60^\\circ\\) (hình bên).",
   "it": [
    [
     "\\(\\widehat{ACB} = 60^\\circ\\).",
     false
    ],
    [
     "\\(BC = 40\\) m.",
     true
    ],
    [
     "Chiều cao của tháp \\(CH = 20\\sqrt3\\) m.",
     true
    ],
    [
     "\\(AH = 80\\) m.",
     false
    ]
   ],
   "sol": "a) Sai: Góc ngoài: \\(60^\\circ = 30^\\circ + \\widehat{ACB}\\). b) Tam giác \\(ABC\\) cân tại \\(B\\). c) \\(CH = BC\\sin 60^\\circ = 20\\sqrt3\\). d) \\(BH = BC\\cos 60^\\circ = 20\\), \\(AH = 60\\) m.",
   "fig": "b10-6-thap"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) có \\(a = 6\\), \\(b = 8\\), \\(c = 10\\).",
   "it": [
    [
     "\\(\\hat A = 90^\\circ\\).",
     false
    ],
    [
     "Bán kính đường tròn ngoại tiếp \\(R = 5\\).",
     true
    ],
    [
     "Bán kính đường tròn nội tiếp \\(r = 3\\).",
     false
    ],
    [
     "Trung tuyến kẻ từ \\(C\\) có độ dài bằng 5.",
     true
    ]
   ],
   "sol": "a) Sai: \\(36 + 64 = 100\\). b) \\(R = \\tfrac c2\\). c) \\(S = 24\\), \\(p = 12\\), \\(r = 2\\). d) Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) có \\(\\hat B = 45^\\circ\\), \\(\\hat C = 60^\\circ\\), \\(a = 10\\).",
   "it": [
    [
     "\\(\\hat A = 75^\\circ\\).",
     true
    ],
    [
     "\\(b > c\\).",
     false
    ],
    [
     "\\(\\dfrac bc = \\dfrac{\\sqrt6}{2}\\).",
     false
    ],
    [
     "Bán kính đường tròn ngoại tiếp \\(R \\approx 10{,}35\\).",
     false
    ]
   ],
   "sol": "b) Cạnh đối diện góc lớn hơn thì dài hơn: \\(\\hat B < \\hat C\\) nên \\(b < c\\). c) Sai: \\(\\tfrac bc = \\tfrac{\\sin 45^\\circ}{\\sin 60^\\circ} = \\tfrac{\\sqrt2}{\\sqrt3}\\). d) Sai: \\(R = \\tfrac{10}{2\\sin 75^\\circ} \\approx 5{,}18\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tam giác \\(ABC\\) có \\(a = 5\\), \\(b = 6\\), \\(c = 7\\). Tính \\(\\cos C\\).",
   "ans": 0.2,
   "sol": "\\(\\cos C = \\tfrac{25 + 36 - 49}{2 \\cdot 5 \\cdot 6} = \\tfrac{12}{60}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích tam giác có ba cạnh 5, 6, 7 (làm tròn đến hàng phần mười).",
   "ans": 14.7,
   "sol": "\\(p = 9\\), \\(S = \\sqrt{9 \\cdot 4 \\cdot 3 \\cdot 2} = 6\\sqrt6 \\approx 14{,}7\\)."
  },
  {
   "lv": "VD",
   "q": "Một người đứng cách chân một tòa nhà 30 m, nhìn lên đỉnh tòa nhà với góc nâng \\(50^\\circ\\). Mắt người đó cách mặt đất 1,6 m. Tòa nhà cao khoảng bao nhiêu mét (làm tròn đến hàng đơn vị)?",
   "ans": 37.0,
   "sol": "Phần trên tầm mắt: \\(30\\tan 50^\\circ \\approx 35{,}75\\) m. Chiều cao \\(\\approx 37{,}4\\) m, làm tròn 37 m."
  },
  {
   "lv": "VD",
   "q": "Hai điểm \\(A, B\\) ở hai bên một hồ nước. Từ điểm \\(C\\) đo được \\(CA = 200\\) m, \\(CB = 180\\) m, \\(\\widehat{ACB} = 100^\\circ\\). Tính khoảng cách \\(AB\\) (làm tròn đến hàng đơn vị, đơn vị mét).",
   "ans": 291.0,
   "sol": "\\(AB^2 = 200^2 + 180^2 - 2 \\cdot 200 \\cdot 180\\cos 100^\\circ \\approx 84\\,903\\), \\(AB \\approx 291\\) m."
  },
  {
   "lv": "VD",
   "q": "Tam giác \\(ABC\\) có \\(AB = 4\\), \\(AC = 6\\) và trung tuyến \\(AM = 4\\). Tính \\(BC\\) (làm tròn đến hàng phần trăm).",
   "ans": 6.32,
   "sol": "\\(AM^2 = \\tfrac{2AB^2 + 2AC^2 - BC^2}{4}\\): \\(64 = 32 + 72 - BC^2\\), \\(BC = \\sqrt{40} \\approx 6{,}32\\)."
  },
  {
   "lv": "VDC",
   "q": "Tam giác \\(ABC\\) có \\(\\hat A = 60^\\circ\\), \\(BC = 7\\) và diện tích bằng \\(10\\sqrt3\\). Tính \\(AB + AC\\).",
   "ans": 13.0,
   "sol": "\\(S = \\tfrac{\\sqrt3}{4}bc = 10\\sqrt3\\) nên \\(bc = 40\\). \\(49 = b^2 + c^2 - bc = (b + c)^2 - 3bc\\), nên \\((b + c)^2 = 169\\)."
  }
 ]
};
export default E;
