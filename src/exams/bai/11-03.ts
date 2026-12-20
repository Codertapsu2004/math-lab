import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-3",
 "lid": "11-3",
 "g": 11,
 "t": "Đề luyện sau Bài 3: Hàm số lượng giác",
 "sub": "Tập xác định, tính chẵn lẻ, tuần hoàn, sự biến thiên và tập giá trị",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Chu kì của hàm số \\(y = \\sin x\\) là",
   "opts": [
    "2\\pi",
    "\\pi",
    "\\dfrac{\\pi}{2}",
    "4\\pi"
   ],
   "ans": 0,
   "sol": "Hàm \\(\\sin\\) tuần hoàn với chu kì \\(2\\pi\\)."
  },
  {
   "lv": "NB",
   "q": "Hàm số nào sau đây là hàm số chẵn?",
   "opts": [
    "y = \\cos x",
    "y = \\sin x",
    "y = \\tan x",
    "y = \\cot x"
   ],
   "ans": 0,
   "sol": "\\(\\cos(-x) = \\cos x\\)."
  },
  {
   "lv": "TH",
   "q": "Tập xác định của hàm số \\(y = \\tan x\\) là",
   "opts": [
    "\\mathbb R \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb Z\\right\\}",
    "\\mathbb R \\setminus \\{k\\pi \\mid k \\in \\mathbb Z\\}",
    "\\mathbb R \\setminus \\{k2\\pi \\mid k \\in \\mathbb Z\\}",
    "\\mathbb R \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb Z\\right\\}"
   ],
   "ans": 0,
   "sol": "Cần \\(\\cos x \\ne 0\\)."
  },
  {
   "lv": "TH",
   "q": "Tập giá trị của hàm số \\(y = 2\\sin x + 1\\) là",
   "opts": [
    "[-1; 3]",
    "[-2; 2]",
    "[-1; 1]",
    "[1; 3]"
   ],
   "ans": 0,
   "sol": "\\(-1 \\le \\sin x \\le 1\\) nên \\(-1 \\le 2\\sin x + 1 \\le 3\\)."
  },
  {
   "lv": "TH",
   "q": "Chu kì của hàm số \\(y = \\cos 3x\\) là",
   "opts": [
    "\\dfrac{2\\pi}{3}",
    "3\\pi",
    "\\dfrac{\\pi}{3}",
    "6\\pi"
   ],
   "ans": 0,
   "sol": "\\(T = \\dfrac{2\\pi}{3}\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị lớn nhất của hàm số \\(y = 3 - 2\\cos x\\) là",
   "opts": [
    "5",
    "3",
    "1",
    "2"
   ],
   "ans": 0,
   "sol": "Đạt khi \\(\\cos x = -1\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số nào sau đây là hàm số lẻ?",
   "opts": [
    "y = \\sin x\\cos 2x",
    "y = \\cos x + \\sin^2 x",
    "y = |\\sin x|",
    "y = 1 + \\sin x"
   ],
   "ans": 0,
   "sol": "\\(\\sin(-x)\\cos(-2x) = -\\sin x\\cos 2x\\). Hai hàm thứ hai và thứ ba là hàm chẵn, hàm cuối không chẵn không lẻ."
  },
  {
   "lv": "VD",
   "q": "Tập xác định của hàm số \\(y = \\dfrac{1}{\\sin x - 1}\\) là",
   "opts": [
    "\\mathbb R \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb Z\\right\\}",
    "\\mathbb R \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb Z\\right\\}",
    "\\mathbb R \\setminus \\{k\\pi \\mid k \\in \\mathbb Z\\}",
    "\\mathbb R \\setminus \\{k2\\pi \\mid k \\in \\mathbb Z\\}"
   ],
   "ans": 0,
   "sol": "Cần \\(\\sin x \\ne 1\\)."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = \\sin x\\) đồng biến trên khoảng nào sau đây?",
   "opts": [
    "\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)",
    "\\left(\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right)",
    "(0; \\pi)",
    "(-\\pi; 0)"
   ],
   "ans": 0,
   "sol": "Trên mỗi chu kì, \\(\\sin\\) tăng từ \\(-1\\) đến \\(1\\) trên \\(\\left[-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right]\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = \\sin^2 x - 4\\sin x + 3\\) là",
   "opts": [
    "0",
    "-1",
    "8",
    "3"
   ],
   "ans": 0,
   "sol": "Đặt \\(t = \\sin x \\in [-1; 1]\\), \\(f(t) = t^2 - 4t + 3\\) nghịch biến trên \\([-1; 1]\\), nhỏ nhất tại \\(t = 1\\): \\(f(1) = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Chu kì của hàm số \\(y = \\sin 2x + \\cos 3x\\) là",
   "opts": [
    "2\\pi",
    "\\pi",
    "6\\pi",
    "\\dfrac{2\\pi}{3}"
   ],
   "ans": 0,
   "sol": "Hai hàm thành phần có chu kì \\(\\pi\\) và \\(\\dfrac{2\\pi}{3}\\). Số dương nhỏ nhất là bội của cả hai là \\(2\\pi\\)."
  },
  {
   "lv": "VDC",
   "q": "Mực nước (m) ở một cảng sau \\(t\\) giờ kể từ nửa đêm là \\(h(t) = 2\\sin\\dfrac{\\pi t}{12} + 10\\) với \\(0 \\le t < 24\\). Mực nước cao nhất vào lúc",
   "opts": [
    "\\text{6 giờ}",
    "\\text{12 giờ}",
    "\\text{18 giờ}",
    "\\text{3 giờ}"
   ],
   "ans": 0,
   "sol": "\\(\\sin\\dfrac{\\pi t}{12} = 1\\) khi \\(\\dfrac{\\pi t}{12} = \\dfrac{\\pi}{2}\\), tức \\(t = 6\\)."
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
   "q": "Cho hàm số \\(f(x) = 2\\cos\\left(2x - \\dfrac{\\pi}{3}\\right)\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R \\setminus \\left\\{\\dfrac{\\pi}{6} + k\\pi,\\ k \\in \\mathbb Z\\right\\}\\).",
     false
    ],
    [
     "Hàm số tuần hoàn với chu kì \\(\\pi\\).",
     true
    ],
    [
     "Tập giá trị là \\([-2; 2]\\).",
     true
    ],
    [
     "\\(f\\left(\\dfrac{\\pi}{6}\\right) = 0\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Tập xác định là \\(\\mathbb R\\). d) \\(f\\left(\\dfrac{\\pi}{6}\\right) = 2\\cos 0 = 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét tính chẵn, lẻ của các hàm số sau.",
   "it": [
    [
     "\\(y = x^2\\cos x\\) là hàm số chẵn.",
     true
    ],
    [
     "\\(y = \\sin x + \\cos x\\) là hàm số lẻ.",
     false
    ],
    [
     "\\(y = \\tan x\\sin x\\) là hàm số lẻ.",
     false
    ],
    [
     "\\(y = \\sin^3 x\\) là hàm số lẻ.",
     true
    ]
   ],
   "sol": "b) Tại \\(x = \\dfrac{\\pi}{4}\\) và \\(x = -\\dfrac{\\pi}{4}\\) hàm nhận giá trị \\(\\sqrt 2\\) và 0, không đối nhau nên hàm không lẻ. c) Sai: \\(\\tan(-x)\\sin(-x) = \\tan x\\sin x\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét đồ thị hàm số \\(y = \\sin x\\) trên đoạn \\([0; 2\\pi]\\).",
   "it": [
    [
     "Đồ thị cắt trục hoành tại 2 điểm.",
     false
    ],
    [
     "Hàm số đạt giá trị lớn nhất tại \\(x = \\dfrac{\\pi}{2}\\).",
     true
    ],
    [
     "Hàm số đồng biến trên \\(\\left(\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right)\\).",
     false
    ],
    [
     "\\(y < 0\\) với mọi \\(x \\in (\\pi; 2\\pi)\\).",
     true
    ]
   ],
   "sol": "a) Sai: Tại \\(0, \\pi, 2\\pi\\). c) Sai, đúng là: Hàm số nghịch biến trên \\(\\left(\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right)\\). d) Trên \\((\\pi; 2\\pi)\\) thì \\(\\sin x < 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Số giờ có ánh sáng mặt trời của một thành phố vào ngày thứ \\(t\\) trong năm (\\(1 \\le t \\le 365\\)) được mô hình hóa bởi \\(d(t) = 3\\sin\\left[\\dfrac{2\\pi}{365}(t - 80)\\right] + 12\\).",
   "it": [
    [
     "Ngày có nhiều ánh sáng nhất có 15 giờ ánh sáng.",
     true
    ],
    [
     "Ngày có ít ánh sáng nhất có 12 giờ ánh sáng.",
     false
    ],
    [
     "Ngày thứ 80 có 15 giờ ánh sáng.",
     false
    ],
    [
     "Ngày có ít ánh sáng nhất là ngày thứ 300.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Ngày có ít ánh sáng nhất có 9 giờ ánh sáng. c) Sai, đúng là: Ngày thứ 80 có 12 giờ ánh sáng. d) Ít nhất khi \\(\\dfrac{2\\pi}{365}(t - 80) = \\dfrac{3\\pi}{2}\\), tức \\(t = 80 + 273{,}75 \\approx 354\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm giá trị lớn nhất của hàm số \\(y = 4\\sin x - 1\\).",
   "ans": 3.0,
   "sol": "Đạt khi \\(\\sin x = 1\\)."
  },
  {
   "lv": "VD",
   "q": "Hàm số \\(y = \\tan\\dfrac{x}{2}\\) tuần hoàn với chu kì \\(T\\pi\\). Tìm \\(T\\).",
   "ans": 2.0,
   "sol": "Chu kì là \\(\\dfrac{\\pi}{1/2} = 2\\pi\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số \\(y = 3 - 2|\\sin x|\\).",
   "ans": 4.0,
   "sol": "\\(0 \\le |\\sin x| \\le 1\\) nên \\(1 \\le y \\le 3\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m\\) để đường thẳng \\(y = m\\) cắt đồ thị hàm số \\(y = 2\\cos x + 1\\)?",
   "ans": 5.0,
   "sol": "Tập giá trị của hàm số là \\([-1; 3]\\), có 5 số nguyên."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị nhỏ nhất của hàm số \\(y = \\cos 2x + 4\\sin x\\).",
   "ans": -5.0,
   "sol": "\\(y = -2\\sin^2 x + 4\\sin x + 1\\). Với \\(t = \\sin x \\in [-1; 1]\\), hàm \\(-2t^2 + 4t + 1\\) đồng biến (đỉnh tại \\(t = 1\\)), nhỏ nhất tại \\(t = -1\\): \\(-5\\)."
  },
  {
   "lv": "VDC",
   "q": "Độ cao (m) của một cabin đu quay sau \\(t\\) phút là \\(h(t) = 22 - 20\\cos\\dfrac{\\pi t}{10}\\). Trong một vòng quay 20 phút, cabin ở độ cao từ 32 m trở lên trong bao nhiêu phút (làm tròn đến hàng phần trăm)?",
   "ans": 6.67,
   "sol": "\\(h \\ge 32 \\Leftrightarrow \\cos\\dfrac{\\pi t}{10} \\le -\\dfrac{1}{2} \\Leftrightarrow \\dfrac{2\\pi}{3} \\le \\dfrac{\\pi t}{10} \\le \\dfrac{4\\pi}{3}\\), tức \\(\\dfrac{20}{3} \\le t \\le \\dfrac{40}{3}\\). Thời gian là \\(\\dfrac{20}{3} \\approx 6{,}67\\) phút."
  }
 ]
};
export default E;
