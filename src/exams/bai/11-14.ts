import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-14",
 "lid": "11-14",
 "g": 11,
 "t": "Đề luyện sau Bài 14: Phép chiếu song song",
 "sub": "Tính chất của phép chiếu song song và hình biểu diễn của hình không gian",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Phép chiếu song song biến một đường thẳng thành",
   "opts": [
    "\\text{Một đường thẳng hoặc một điểm}",
    "\\text{Luôn là một đường thẳng}",
    "\\text{Một đoạn thẳng}",
    "\\text{Một mặt phẳng}"
   ],
   "ans": 0,
   "sol": "Khi đường thẳng cùng phương với phương chiếu, hình chiếu là một điểm."
  },
  {
   "lv": "NB",
   "q": "Phép chiếu song song bảo toàn",
   "opts": [
    "\\text{Tỉ số độ dài của hai đoạn thẳng nằm trên cùng một đường thẳng}",
    "\\text{Độ dài đoạn thẳng}",
    "\\text{Độ lớn của góc}",
    "\\text{Diện tích tam giác}"
   ],
   "ans": 0,
   "sol": "Tính chất của phép chiếu song song."
  },
  {
   "lv": "TH",
   "q": "Hình biểu diễn của một hình vuông có thể là",
   "opts": [
    "\\text{Một hình bình hành}",
    "\\text{Một hình thang không là hình bình hành}",
    "\\text{Một tam giác}",
    "\\text{Một ngũ giác}"
   ],
   "ans": 0,
   "sol": "Hình biểu diễn của hình bình hành (kể cả hình vuông) là hình bình hành."
  },
  {
   "lv": "TH",
   "q": "Hình biểu diễn của một tam giác đều có thể là",
   "opts": [
    "\\text{Một tam giác bất kì}",
    "\\text{Chỉ là tam giác đều}",
    "\\text{Chỉ là tam giác cân}",
    "\\text{Chỉ là tam giác vuông}"
   ],
   "ans": 0,
   "sol": "Hình biểu diễn của tam giác là một tam giác bất kì."
  },
  {
   "lv": "TH",
   "q": "Hình biểu diễn thường dùng của một đường tròn là",
   "opts": [
    "\\text{Một đường elip}",
    "\\text{Một hình vuông}",
    "\\text{Một tam giác}",
    "\\text{Một đoạn thẳng}"
   ],
   "ans": 0,
   "sol": "Quy ước vẽ hình biểu diễn."
  },
  {
   "lv": "TH",
   "q": "Phép chiếu song song không bảo toàn yếu tố nào sau đây?",
   "opts": [
    "\\text{Độ lớn của góc}",
    "\\text{Tính thẳng hàng của ba điểm}",
    "\\text{Tính song song của hai đường thẳng (không cùng phương chiếu)}",
    "\\text{Tỉ số độ dài hai đoạn thẳng cùng phương}"
   ],
   "ans": 0,
   "sol": "Góc vuông có thể chiếu thành góc nhọn hoặc tù."
  },
  {
   "lv": "TH",
   "q": "Hình chiếu song song của trung điểm một đoạn thẳng (không cùng phương với phương chiếu) là",
   "opts": [
    "\\text{Trung điểm của hình chiếu đoạn thẳng đó}",
    "\\text{Một đầu mút của hình chiếu}",
    "\\text{Một điểm bất kì của hình chiếu}",
    "\\text{Một điểm nằm ngoài hình chiếu}"
   ],
   "ans": 0,
   "sol": "Phép chiếu bảo toàn tỉ số đoạn thẳng trên cùng một đường thẳng."
  },
  {
   "lv": "VD",
   "q": "Hình chiếu song song của hai đường thẳng song song (không cùng phương với phương chiếu) là",
   "opts": [
    "\\text{Hai đường thẳng song song hoặc trùng nhau}",
    "\\text{Luôn là hai đường thẳng cắt nhau}",
    "\\text{Luôn là hai đường thẳng chéo nhau}",
    "\\text{Hai điểm}"
   ],
   "ans": 0,
   "sol": "Tính chất của phép chiếu song song."
  },
  {
   "lv": "VD",
   "q": "Hình thang \\(ABCD\\) có \\(AB \\parallel CD\\) và \\(AB = 2CD\\). Hình biểu diễn của nó là",
   "opts": [
    "\\text{Hình thang $A'B'C'D'$ với $A'B' = 2C'D'$}",
    "\\text{Hình bình hành $A'B'C'D'$}",
    "\\text{Hình thang $A'B'C'D'$ với $A'B' = C'D'$}",
    "\\text{Hình thang cân $A'B'C'D'$ bất kì}"
   ],
   "ans": 0,
   "sol": "Bảo toàn song song và tỉ số hai đoạn thẳng song song."
  },
  {
   "lv": "VD",
   "q": "Hình chiếu song song của trọng tâm một tam giác (mặt phẳng tam giác không song song với phương chiếu) là",
   "opts": [
    "\\text{Trọng tâm của tam giác hình chiếu}",
    "\\text{Trực tâm của tam giác hình chiếu}",
    "\\text{Tâm đường tròn ngoại tiếp tam giác hình chiếu}",
    "\\text{Một đỉnh của tam giác hình chiếu}"
   ],
   "ans": 0,
   "sol": "Trung tuyến chiếu thành trung tuyến, tỉ số \\(\\dfrac{2}{3}\\) được bảo toàn."
  },
  {
   "lv": "VDC",
   "q": "Hình biểu diễn của một lục giác đều là",
   "opts": [
    "\\text{Một lục giác có các cặp cạnh đối song song và bằng nhau}",
    "\\text{Luôn là một lục giác đều}",
    "\\text{Một lục giác bất kì}",
    "\\text{Một ngũ giác}"
   ],
   "ans": 0,
   "sol": "Lục giác đều có các cặp cạnh đối song song và bằng nhau; tính chất này được bảo toàn."
  },
  {
   "lv": "VDC",
   "q": "Hình chiếu song song của một tam giác \\(ABC\\) là một đoạn thẳng khi",
   "opts": [
    "\\text{Phương chiếu song song với mặt phẳng $(ABC)$}",
    "\\text{Mặt phẳng chiếu song song với $(ABC)$}",
    "\\text{Tam giác $ABC$ đều}",
    "\\text{Phương chiếu vuông góc với $(ABC)$}"
   ],
   "ans": 0,
   "sol": "Khi đó mọi điểm của tam giác chiếu lên giao tuyến của \\((ABC)\\) với mặt phẳng chiếu."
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
   "q": "Xét phép chiếu song song lên một mặt phẳng.",
   "it": [
    [
     "Phép chiếu biến hai đường thẳng song song (không cùng phương chiếu) thành hai đường thẳng song song hoặc trùng nhau.",
     true
    ],
    [
     "Phép chiếu không bảo toàn tỉ số độ dài hai đoạn thẳng cùng phương.",
     false
    ],
    [
     "Phép chiếu song song nói chung không bảo toàn độ dài đoạn thẳng.",
     true
    ],
    [
     "Phép chiếu có thể biến một đường thẳng thành một điểm.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Phép chiếu bảo toàn tỉ số độ dài hai đoạn thẳng cùng phương. c) Độ dài có thể thay đổi."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét hình biểu diễn của các hình phẳng.",
   "it": [
    [
     "Hình biểu diễn của hình chữ nhật là hình bình hành.",
     true
    ],
    [
     "Hình biểu diễn của hình thoi là hình bình hành.",
     true
    ],
    [
     "Hình biểu diễn của hình thang cân luôn là hình thang cân.",
     false
    ],
    [
     "Hình biểu diễn của hình vuông luôn là hình vuông.",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: Hình biểu diễn của hình thang cân là hình thang. d) Hình vuông thường được biểu diễn bằng hình bình hành."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho đoạn thẳng \\(AB\\), \\(M\\) thuộc \\(AB\\) với \\(AM = 2MB\\). Qua phép chiếu song song (phương chiếu không cùng phương với \\(AB\\)), \\(A, B, M\\) có hình chiếu \\(A', B', M'\\).",
   "it": [
    [
     "\\(M'\\) nằm ngoài đoạn \\(A'B'\\).",
     false
    ],
    [
     "\\(M'B' = 2A'M'\\).",
     false
    ],
    [
     "\\(\\dfrac{A'M'}{A'B'} = \\dfrac{2}{3}\\).",
     true
    ],
    [
     "\\(\\dfrac{M'B'}{A'B'} = \\dfrac{1}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(M'\\) thuộc đoạn \\(A'B'\\). b) Sai, đúng là: \\(A'M' = 2M'B'\\). d) Phép chiếu song song bảo toàn tỉ số độ dài trên một đường thẳng: \\(\\dfrac{M'B'}{A'B'} = \\dfrac{MB}{AB} = \\dfrac{1}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Ánh nắng mặt trời chiếu bóng một khung cửa sổ hình chữ nhật xuống mặt sân phẳng (coi các tia nắng song song, mặt khung không song song với tia nắng).",
   "it": [
    [
     "Bóng của khung là một hình bình hành.",
     true
    ],
    [
     "Hai cạnh đối của bóng bằng nhau.",
     true
    ],
    [
     "Bóng của trung điểm một cạnh khung là trung điểm cạnh tương ứng của bóng.",
     true
    ],
    [
     "Bóng của khung luôn là hình chữ nhật.",
     false
    ]
   ],
   "sol": "d) Góc vuông không được bảo toàn."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Đoạn thẳng \\(AB\\) có \\(M\\) thuộc \\(AB\\) với \\(AM = 2MB\\). Hình chiếu song song của \\(A, B, M\\) là \\(A', B', M'\\) với \\(A'B' = 9\\). Tính \\(A'M'\\).",
   "ans": 6.0,
   "sol": "\\(A'M' = \\dfrac{2}{3}A'B'\\)."
  },
  {
   "lv": "VD",
   "q": "Hình thang \\(ABCD\\) có \\(AB \\parallel CD\\), \\(AB = 3CD\\). Hình biểu diễn \\(A'B'C'D'\\) có \\(A'B' = 12\\). Tính \\(C'D'\\).",
   "ans": 4.0,
   "sol": "Tỉ số hai đoạn thẳng song song được bảo toàn."
  },
  {
   "lv": "VD",
   "q": "Tam giác \\(ABC\\) có trọng tâm \\(G\\), \\(M\\) là trung điểm \\(BC\\). Hình chiếu song song của chúng là \\(A', G', M'\\) với \\(A'M' = 6\\). Tính \\(A'G'\\).",
   "ans": 4.0,
   "sol": "\\(A'G' = \\dfrac{2}{3}A'M'\\)."
  },
  {
   "lv": "VD",
   "q": "Trong các yếu tố: độ dài đoạn thẳng, độ lớn của góc, tính song song của hai đường thẳng (không cùng phương chiếu), tỉ số độ dài hai đoạn thẳng cùng phương, tính thẳng hàng của ba điểm; có bao nhiêu yếu tố được phép chiếu song song bảo toàn?",
   "ans": 3.0,
   "sol": "Tính song song, tỉ số hai đoạn thẳng cùng phương và tính thẳng hàng."
  },
  {
   "lv": "VD",
   "q": "Tam giác \\(ABC\\) có \\(M\\) thuộc cạnh \\(BC\\) với \\(BM = 3MC\\). Hình chiếu song song có \\(B'C' = 8\\). Tính \\(B'M'\\).",
   "ans": 6.0,
   "sol": "\\(B'M' = \\dfrac{3}{4}B'C'\\)."
  },
  {
   "lv": "VDC",
   "q": "Lục giác đều \\(ABCDEF\\) có hình biểu diễn \\(A'B'C'D'E'F'\\) với \\(A'D' = 12\\). Tính \\(B'C'\\).",
   "ans": 6.0,
   "sol": "Trong lục giác đều, \\(BC \\parallel AD\\) và \\(BC = \\dfrac{1}{2}AD\\). Tỉ số hai đoạn thẳng song song được bảo toàn."
  }
 ]
};
export default E;
