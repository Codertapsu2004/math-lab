import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-1",
 "lid": "11-1",
 "g": 11,
 "t": "Đề luyện sau Bài 1: Giá trị lượng giác của góc lượng giác",
 "sub": "Đơn vị radian, độ dài cung, giá trị lượng giác và các góc có liên quan đặc biệt",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đổi \\(60^\\circ\\) sang radian ta được",
   "opts": [
    "\\dfrac{\\pi}{3}",
    "\\dfrac{\\pi}{6}",
    "\\dfrac{\\pi}{4}",
    "\\dfrac{2\\pi}{3}"
   ],
   "ans": 0,
   "sol": "\\(60 \\cdot \\dfrac{\\pi}{180} = \\dfrac{\\pi}{3}\\)."
  },
  {
   "lv": "NB",
   "q": "Góc có số đo \\(\\dfrac{3\\pi}{4}\\) rad đổi sang độ là",
   "opts": [
    "135^\\circ",
    "120^\\circ",
    "150^\\circ",
    "45^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{3\\pi}{4} \\cdot \\dfrac{180^\\circ}{\\pi} = 135^\\circ\\)."
  },
  {
   "lv": "TH",
   "q": "Trên đường tròn bán kính 5 cm, cung có số đo 2 rad có độ dài là",
   "opts": [
    "\\text{10 cm}",
    "\\text{2,5 cm}",
    "\\text{5 cm}",
    "\\text{20 cm}"
   ],
   "ans": 0,
   "sol": "\\(l = R\\alpha = 5 \\cdot 2\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\dfrac{\\pi}{2} < \\alpha < \\pi\\). Khẳng định nào sau đây đúng?",
   "opts": [
    "\\sin\\alpha > 0,\\ \\cos\\alpha < 0",
    "\\sin\\alpha < 0,\\ \\cos\\alpha > 0",
    "\\sin\\alpha > 0,\\ \\cos\\alpha > 0",
    "\\sin\\alpha < 0,\\ \\cos\\alpha < 0"
   ],
   "ans": 0,
   "sol": "Điểm biểu diễn góc \\(\\alpha\\) nằm ở góc phần tư thứ II."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\cos\\left(-\\dfrac{\\pi}{3}\\right)\\) là",
   "opts": [
    "\\dfrac{1}{2}",
    "-\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 3}{2}",
    "-\\dfrac{\\sqrt 3}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\cos(-\\alpha) = \\cos\\alpha\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\sin\\dfrac{31\\pi}{6}\\) là",
   "opts": [
    "-\\dfrac{1}{2}",
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 3}{2}",
    "-\\dfrac{\\sqrt 3}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{31\\pi}{6} = 4\\pi + \\pi + \\dfrac{\\pi}{6}\\) nên \\(\\sin\\dfrac{31\\pi}{6} = \\sin\\left(\\pi + \\dfrac{\\pi}{6}\\right) = -\\sin\\dfrac{\\pi}{6}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\cos\\alpha = \\dfrac{12}{13}\\) với \\(-\\dfrac{\\pi}{2} < \\alpha < 0\\). Giá trị của \\(\\sin\\alpha\\) là",
   "opts": [
    "-\\dfrac{5}{13}",
    "\\dfrac{5}{13}",
    "-\\dfrac{12}{5}",
    "\\dfrac{5}{12}"
   ],
   "ans": 0,
   "sol": "\\(\\sin^2\\alpha = 1 - \\dfrac{144}{169} = \\dfrac{25}{169}\\) và \\(\\sin\\alpha < 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\tan\\alpha = 2\\). Giá trị của \\(\\dfrac{\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}\\) là",
   "opts": [
    "3",
    "-3",
    "\\dfrac{1}{3}",
    "1"
   ],
   "ans": 0,
   "sol": "Chia tử và mẫu cho \\(\\cos\\alpha\\): \\(\\dfrac{\\tan\\alpha + 1}{\\tan\\alpha - 1} = \\dfrac{3}{1}\\)."
  },
  {
   "lv": "VD",
   "q": "Rút gọn \\(A = \\sin(\\pi - x) + \\cos\\left(\\dfrac{\\pi}{2} - x\\right) - \\sin(\\pi + x)\\) ta được",
   "opts": [
    "3\\sin x",
    "\\sin x",
    "-\\sin x",
    "0"
   ],
   "ans": 0,
   "sol": "\\(\\sin(\\pi - x) = \\sin x\\), \\(\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x\\), \\(\\sin(\\pi + x) = -\\sin x\\)."
  },
  {
   "lv": "VD",
   "q": "Một bánh xe bán kính 30 cm quay đều 5 vòng trong 2 giây. Trong 1 giây, một điểm trên vành bánh xe đi được quãng đường là",
   "opts": [
    "\\text{$150\\pi$ cm}",
    "\\text{$300\\pi$ cm}",
    "\\text{$75\\pi$ cm}",
    "\\text{$60\\pi$ cm}"
   ],
   "ans": 0,
   "sol": "Mỗi giây quay 2,5 vòng, mỗi vòng dài \\(2\\pi \\cdot 30 = 60\\pi\\) cm: \\(2{,}5 \\cdot 60\\pi = 150\\pi\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(\\sin\\alpha - \\cos\\alpha = \\dfrac{1}{2}\\). Giá trị của \\(\\sin\\alpha\\cos\\alpha\\) là",
   "opts": [
    "\\dfrac{3}{8}",
    "-\\dfrac{3}{8}",
    "\\dfrac{3}{4}",
    "\\dfrac{1}{4}"
   ],
   "ans": 0,
   "sol": "Bình phương: \\(1 - 2\\sin\\alpha\\cos\\alpha = \\dfrac{1}{4}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(\\cos\\alpha = -\\dfrac{1}{3}\\) với \\(\\pi < \\alpha < \\dfrac{3\\pi}{2}\\). Giá trị của \\(\\tan\\alpha\\) là",
   "opts": [
    "2\\sqrt 2",
    "-2\\sqrt 2",
    "\\dfrac{\\sqrt 2}{4}",
    "-\\dfrac{\\sqrt 2}{4}"
   ],
   "ans": 0,
   "sol": "\\(\\sin\\alpha = -\\sqrt{1 - \\dfrac{1}{9}} = -\\dfrac{2\\sqrt 2}{3}\\) (góc phần tư III), \\(\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = 2\\sqrt 2\\)."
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
   "q": "Cho góc lượng giác \\(\\alpha = \\dfrac{5\\pi}{6}\\).",
   "it": [
    [
     "\\(\\alpha = 120^\\circ\\).",
     false
    ],
    [
     "\\(\\sin\\alpha = \\dfrac{1}{2}\\).",
     true
    ],
    [
     "\\(\\cos\\alpha = -\\dfrac{\\sqrt 3}{2}\\).",
     true
    ],
    [
     "\\(\\tan\\alpha = -\\dfrac{\\sqrt 3}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\alpha = 150^\\circ\\). c) Góc phần tư II nên \\(\\cos\\alpha = -\\dfrac{\\sqrt 3}{2}\\). d) \\(\\tan\\alpha = \\dfrac{1/2}{-\\sqrt 3/2}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(\\cos\\alpha = \\dfrac{4}{5}\\) với \\(-\\dfrac{\\pi}{2} < \\alpha < 0\\).",
   "it": [
    [
     "\\(\\sin\\alpha < 0\\).",
     true
    ],
    [
     "\\(\\sin\\alpha = -\\dfrac{3}{5}\\).",
     true
    ],
    [
     "\\(\\tan\\alpha = \\dfrac{3}{4}\\).",
     false
    ],
    [
     "\\(\\cot\\alpha = -\\dfrac{4}{3}\\).",
     true
    ]
   ],
   "sol": "c) \\(\\tan\\alpha = \\dfrac{-3/5}{4/5} = -\\dfrac{3}{4}\\). d) \\(\\cot\\alpha = \\dfrac{1}{\\tan\\alpha}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét đường tròn bán kính 20 cm.",
   "it": [
    [
     "Cung có số đo 1 rad dài 20 cm.",
     true
    ],
    [
     "Cung có số đo \\(45^\\circ\\) dài \\(10\\pi\\) cm.",
     false
    ],
    [
     "Cung dài 40 cm có số đo 2 rad.",
     true
    ],
    [
     "Cung dài \\(10\\pi\\) cm có số đo \\(60^\\circ\\).",
     false
    ]
   ],
   "sol": "b) Sai: \\(\\dfrac{\\pi}{4} \\cdot 20 = 5\\pi\\). d) \\(\\alpha = \\dfrac{10\\pi}{20} = \\dfrac{\\pi}{2}\\), tức \\(90^\\circ\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Kim phút của một đồng hồ dài 10 cm.",
   "it": [
    [
     "Trong 15 phút, kim phút quét một góc có độ lớn \\(\\dfrac{\\pi}{4}\\) rad.",
     false
    ],
    [
     "Trong 15 phút, đầu kim phút đi được \\(5\\pi\\) cm.",
     true
    ],
    [
     "Trong 1 giờ, kim giờ quét một góc có độ lớn \\(\\dfrac{\\pi}{12}\\) rad.",
     false
    ],
    [
     "Trong 40 phút, đầu kim phút đi được khoảng 62,8 cm.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Trong 15 phút, kim phút quét một góc có độ lớn \\(\\dfrac{\\pi}{2}\\) rad. b) \\(\\dfrac{\\pi}{2} \\cdot 10\\). c) Sai: Kim giờ quay một vòng trong 12 giờ: \\(\\dfrac{2\\pi}{12}\\). d) \\(\\dfrac{40}{60} \\cdot 2\\pi \\cdot 10 \\approx 41{,}9\\) cm."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Đổi góc 2,5 rad sang độ (làm tròn đến hàng đơn vị).",
   "ans": 143.0,
   "sol": "\\(2{,}5 \\cdot \\dfrac{180^\\circ}{\\pi} \\approx 143{,}24^\\circ\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\tan\\alpha = 3\\). Tính \\(\\dfrac{2\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - 2\\cos\\alpha}\\).",
   "ans": 7.0,
   "sol": "Chia tử và mẫu cho \\(\\cos\\alpha\\): \\(\\dfrac{2 \\cdot 3 + 1}{3 - 2} = 7\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(A = \\sin^2 10^\\circ + \\sin^2 20^\\circ + \\sin^2 30^\\circ + \\dots + \\sin^2 80^\\circ\\).",
   "ans": 4.0,
   "sol": "Ghép \\(\\sin^2 10^\\circ + \\sin^2 80^\\circ = \\sin^2 10^\\circ + \\cos^2 10^\\circ = 1\\). Có 4 cặp như vậy nên \\(A = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\sin\\alpha = \\dfrac{2}{3}\\) với \\(0 < \\alpha < \\dfrac{\\pi}{2}\\). Tính \\(\\tan^2\\alpha\\).",
   "ans": 0.8,
   "sol": "\\(\\cos^2\\alpha = \\dfrac{5}{9}\\), \\(\\tan^2\\alpha = \\dfrac{4/9}{5/9} = 0{,}8\\)."
  },
  {
   "lv": "VD",
   "q": "Bánh xe đạp có đường kính 680 mm. Khi bánh xe quay 10 vòng thì xe đi được bao nhiêu mét (làm tròn đến hàng phần mười)?",
   "ans": 21.4,
   "sol": "Mỗi vòng xe đi được \\(\\pi \\cdot 0{,}68\\) m. 10 vòng: \\(6{,}8\\pi \\approx 21{,}4\\) m."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(\\sin\\alpha + \\cos\\alpha = 1{,}2\\). Tính \\(\\sin^4\\alpha + \\cos^4\\alpha\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.9,
   "sol": "\\(\\sin\\alpha\\cos\\alpha = \\dfrac{1{,}44 - 1}{2} = 0{,}22\\). \\(\\sin^4\\alpha + \\cos^4\\alpha = 1 - 2(\\sin\\alpha\\cos\\alpha)^2 = 1 - 2 \\cdot 0{,}0484 \\approx 0{,}90\\)."
  }
 ]
};
export default E;
