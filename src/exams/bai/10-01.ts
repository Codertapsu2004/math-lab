import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-1",
 "lid": "10-1",
 "g": 10,
 "t": "Đề luyện sau Bài 1: Mệnh đề",
 "sub": "Mệnh đề, phủ định, kéo theo, tương đương, với mọi và tồn tại",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Câu nào sau đây là một mệnh đề?",
   "opts": [
    "\\text{Số 15 chia hết cho 4.}",
    "\\text{Hôm nay trời đẹp quá!}",
    "\\text{Bạn có đi học không?}",
    "x + 2 > 5"
   ],
   "ans": 0,
   "sol": "Câu \"Số 15 chia hết cho 4\" khẳng định một điều sai, nên là mệnh đề (mệnh đề sai). Câu cảm thán, câu hỏi không phải mệnh đề; \\(x + 2 > 5\\) là mệnh đề chứa biến."
  },
  {
   "lv": "NB",
   "q": "Mệnh đề phủ định của mệnh đề \"\\(\\sqrt 2\\) là số hữu tỉ\" là",
   "opts": [
    "\\text{$\\sqrt2$ không phải là số hữu tỉ}",
    "\\text{$\\sqrt2$ là số nguyên}",
    "\\text{$-\\sqrt2$ là số hữu tỉ}",
    "\\text{$\\sqrt2$ là số thực}"
   ],
   "ans": 0,
   "sol": "Phủ định của \"P\" là \"không phải P\"."
  },
  {
   "lv": "TH",
   "q": "Mệnh đề nào sau đây đúng?",
   "opts": [
    "\\exists x \\in \\mathbb R,\\ x^2 = 2",
    "\\forall x \\in \\mathbb R,\\ x^2 > 0",
    "\\exists n \\in \\mathbb N,\\ n^2 = 3",
    "\\forall x \\in \\mathbb R,\\ x > -x"
   ],
   "ans": 0,
   "sol": "Có \\(x = \\sqrt2\\) thỏa \\(x^2 = 2\\). Các mệnh đề còn lại sai: \\(x = 0\\) cho \\(x^2 = 0\\); không số tự nhiên nào bình phương bằng 3; \\(x = -1\\) cho \\(-1 > 1\\) sai."
  },
  {
   "lv": "TH",
   "q": "Mệnh đề phủ định của mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ x^2 + x + 1 > 0\\)\" là",
   "opts": [
    "\\exists x \\in \\mathbb R,\\ x^2 + x + 1 \\le 0",
    "\\exists x \\in \\mathbb R,\\ x^2 + x + 1 < 0",
    "\\forall x \\in \\mathbb R,\\ x^2 + x + 1 \\le 0",
    "\\forall x \\in \\mathbb R,\\ x^2 + x + 1 < 0"
   ],
   "ans": 0,
   "sol": "Phủ định của \"với mọi \\(x\\), \\(P(x)\\)\" là \"tồn tại \\(x\\), không \\(P(x)\\)\"; phủ định của \"\\(> 0\\)\" là \"\\(\\le 0\\)\"."
  },
  {
   "lv": "TH",
   "q": "Cho mệnh đề chứa biến \\(P(n)\\): \"\\(n^2 + 1\\) chia hết cho 5\", với \\(n\\) là số tự nhiên. Mệnh đề nào sau đây đúng?",
   "opts": [
    "P(2)",
    "P(1)",
    "P(4)",
    "P(5)"
   ],
   "ans": 0,
   "sol": "\\(2^2 + 1 = 5\\) chia hết cho 5. Còn \\(1^2 + 1 = 2\\), \\(4^2 + 1 = 17\\), \\(5^2 + 1 = 26\\) không chia hết cho 5."
  },
  {
   "lv": "TH",
   "q": "Cho hai mệnh đề \\(P\\): \"Tam giác \\(ABC\\) có hai góc bằng \\(60^\\circ\\)\" và \\(Q\\): \"Tam giác \\(ABC\\) đều\". Khẳng định nào sau đây đúng?",
   "opts": [
    "\\text{$P \\Leftrightarrow Q$ là mệnh đề đúng}",
    "\\text{$P \\Rightarrow Q$ đúng nhưng $Q \\Rightarrow P$ sai}",
    "\\text{$Q \\Rightarrow P$ đúng nhưng $P \\Rightarrow Q$ sai}",
    "\\text{$P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều sai}"
   ],
   "ans": 0,
   "sol": "Tam giác có hai góc \\(60^\\circ\\) thì góc còn lại cũng \\(60^\\circ\\), nên đều; ngược lại tam giác đều có các góc đều bằng \\(60^\\circ\\). Hai chiều đều đúng."
  },
  {
   "lv": "TH",
   "q": "Mệnh đề đảo của mệnh đề \"Nếu một số tự nhiên chia hết cho 6 thì nó chia hết cho 3\" là",
   "opts": [
    "\\text{Nếu một số tự nhiên chia hết cho 3 thì nó chia hết cho 6}",
    "\\text{Nếu một số tự nhiên không chia hết cho 6 thì nó không chia hết cho 3}",
    "\\text{Nếu một số tự nhiên không chia hết cho 3 thì nó không chia hết cho 6}",
    "\\text{Một số tự nhiên chia hết cho 6 khi và chỉ khi nó chia hết cho 3}"
   ],
   "ans": 0,
   "sol": "Mệnh đề đảo của \\(P \\Rightarrow Q\\) là \\(Q \\Rightarrow P\\). (Mệnh đề đảo này sai: 9 chia hết cho 3 nhưng không chia hết cho 6.)"
  },
  {
   "lv": "VD",
   "q": "Với \\(x\\) là số thực, mệnh đề nào sau đây đúng?",
   "opts": [
    "x^2 > 4 \\Leftarrow x > 2",
    "x^2 > 4 \\Rightarrow x > 2",
    "x > -2 \\Rightarrow x^2 > 4",
    "x^2 > 4 \\Leftrightarrow x > 2"
   ],
   "ans": 0,
   "sol": "Nếu \\(x > 2\\) thì \\(x^2 > 4\\): đúng. Chiều ngược lại sai với \\(x = -3\\). Mệnh đề \\(x > -2 \\Rightarrow x^2 > 4\\) sai với \\(x = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho mệnh đề \"\\(\\exists x \\in \\mathbb Z,\\ x^2 - 3x + 2 = 0\\)\". Số giá trị nguyên \\(x\\) làm cho \\(x^2 - 3x + 2 = 0\\) đúng là",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(x^2 - 3x + 2 = (x - 1)(x - 2) = 0 \\Leftrightarrow x = 1\\) hoặc \\(x = 2\\). Có 2 giá trị, nên mệnh đề đúng."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-5;\\,5]\\) để mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ x^2 - 2x + m > 0\\)\" là mệnh đề đúng?",
   "opts": [
    "4",
    "5",
    "6",
    "3"
   ],
   "ans": 0,
   "sol": "\\(x^2 - 2x + m > 0\\) với mọi \\(x\\) khi và chỉ khi \\(\\Delta' = 1 - m < 0 \\Leftrightarrow m > 1\\). Các số nguyên \\(m \\in \\{2; 3; 4; 5\\}\\): có 4 số."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(P\\): \"\\(n\\) là số tự nhiên lẻ\" và \\(Q\\): \"\\(n^2\\) là số tự nhiên lẻ\". Trong các phát biểu sau, phát biểu nào đúng?",
   "opts": [
    "\\text{$P$ là điều kiện cần và đủ để có $Q$}",
    "\\text{$P$ là điều kiện cần nhưng không đủ để có $Q$}",
    "\\text{$P$ là điều kiện đủ nhưng không cần để có $Q$}",
    "\\text{$P$ không là điều kiện cần, cũng không là điều kiện đủ để có $Q$}"
   ],
   "ans": 0,
   "sol": "\\(n\\) lẻ thì \\(n^2\\) lẻ. Ngược lại nếu \\(n\\) chẵn thì \\(n^2\\) chẵn, nên \\(n^2\\) lẻ kéo theo \\(n\\) lẻ. Vậy \\(P \\Leftrightarrow Q\\)."
  },
  {
   "lv": "VDC",
   "q": "Xét mệnh đề \"\\(\\exists x \\in \\mathbb R,\\ x^2 - (m + 1)x + m < 0\\)\". Tập hợp các giá trị của tham số \\(m\\) để mệnh đề này sai là",
   "opts": [
    "\\{1\\}",
    "\\varnothing",
    "(-\\infty;\\,1]",
    "\\mathbb R"
   ],
   "ans": 0,
   "sol": "Mệnh đề sai khi \\(x^2 - (m + 1)x + m \\ge 0\\) với mọi \\(x\\), tức \\(\\Delta = (m + 1)^2 - 4m = (m - 1)^2 \\le 0 \\Leftrightarrow m = 1\\)."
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
   "q": "Cho các mệnh đề với \\(x\\) là số thực: \\(P\\): \"\\(x^2 = 1\\)\", \\(Q\\): \"\\(x = 1\\)\".",
   "it": [
    [
     "Với \\(x = -1\\), mệnh đề \\(P\\) sai và \\(Q\\) sai.",
     false
    ],
    [
     "Mệnh đề \\(Q \\Rightarrow P\\) đúng với mọi \\(x\\).",
     true
    ],
    [
     "\\(P\\) là điều kiện cần để có \\(Q\\).",
     true
    ],
    [
     "Mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ P \\Rightarrow Q\\)\" có phủ định là \"\\(\\exists x \\in \\mathbb R,\\ x^2 = 1\\) và \\(x \\ne 1\\)\", và phủ định này đúng.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Với \\(x = -1\\), mệnh đề \\(P\\) đúng và \\(Q\\) sai. c) \\(Q \\Rightarrow P\\) đúng nên \\(P\\) là điều kiện cần để có \\(Q\\); \\(P\\) không là điều kiện đủ vì \\(x = -1\\) cho \\(P\\) đúng mà \\(Q\\) sai. d) Phủ định của \\(P \\Rightarrow Q\\) là \"\\(P\\) và không \\(Q\\)\"; \\(x = -1\\) làm phủ định đúng."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các mệnh đề về số tự nhiên \\(n\\).",
   "it": [
    [
     "\"\\(\\exists n \\in \\mathbb N,\\ n^2 = n\\)\" là mệnh đề đúng.",
     true
    ],
    [
     "\"\\(\\forall n \\in \\mathbb N,\\ n^2 + n\\) là số chẵn\" là mệnh đề đúng.",
     true
    ],
    [
     "\"\\(\\forall n \\in \\mathbb N,\\ n^2 + n + 41\\) là số nguyên tố\" là mệnh đề đúng.",
     false
    ],
    [
     "Mệnh đề \"Nếu \\(n^2\\) chia hết cho 3 thì \\(n\\) chia hết cho 3\" có mệnh đề đảo cũng đúng.",
     true
    ]
   ],
   "sol": "a) \\(n = 0\\) hoặc \\(n = 1\\). b) \\(n^2 + n = n(n + 1)\\) là tích hai số liên tiếp. c) Với \\(n = 40\\): \\(1600 + 40 + 41 = 1681 = 41^2\\) không nguyên tố. d) Đảo: \\(n\\) chia hết cho 3 thì \\(n^2\\) chia hết cho 3, đúng."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\). Xét mệnh đề \\(P\\): \"Tam giác \\(ABC\\) vuông tại \\(A\\)\" và \\(Q\\): \"\\(BC^2 = AB^2 + AC^2\\)\".",
   "it": [
    [
     "\\(P \\Rightarrow Q\\) là mệnh đề đúng.",
     true
    ],
    [
     "\\(Q \\Rightarrow P\\) là mệnh đề sai.",
     false
    ],
    [
     "Mệnh đề phủ định của \\(Q\\) là \"\\(BC^2 \\ne AB^2 + AC^2\\)\".",
     true
    ],
    [
     "Nếu \\(AB = 3\\), \\(AC = 4\\), \\(BC = 6\\) thì mệnh đề \"\\(P\\) hoặc \\(Q\\)\" đúng.",
     false
    ]
   ],
   "sol": "a) Định lí Pythagore. b) Định lí đảo cũng đúng, nên \\(Q \\Rightarrow P\\) đúng. d) \\(9 + 16 = 25 \\ne 36\\), nên \\(Q\\) sai và \\(P\\) sai; \"\\(P\\) hoặc \\(Q\\)\" sai."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho mệnh đề chứa biến \\(P(x)\\): \"\\(x^2 - 4x + m \\ge 0\\)\", với \\(m\\) là tham số thực.",
   "it": [
    [
     "Khi \\(m = 3\\), mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ P(x)\\)\" đúng.",
     false
    ],
    [
     "Khi \\(m = 4\\), \\(P(2)\\) là mệnh đề đúng.",
     true
    ],
    [
     "Mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ P(x)\\)\" đúng khi và chỉ khi \\(m > 4\\).",
     false
    ],
    [
     "Có đúng 3 giá trị nguyên \\(m \\in [0;\\,6]\\) để \"\\(\\exists x \\in \\mathbb R,\\ x^2 - 4x + m < 0\\)\" là mệnh đề đúng.",
     false
    ]
   ],
   "sol": "a) Sai: Với \\(m = 3\\), \\(x = 2\\) cho \\(4 - 8 + 3 = -1 < 0\\). b) \\(4 - 8 + 4 = 0 \\ge 0\\). c) Sai: \\(\\Delta' = 4 - m \\le 0 \\Leftrightarrow m \\ge 4\\), kể cả \\(m = 4\\). d) Mệnh đề tồn tại đúng khi \\(m < 4\\): \\(m \\in \\{0; 1; 2; 3\\}\\), có 4 giá trị."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(P(n)\\): \"\\(n\\) là số tự nhiên nhỏ hơn 20 và \\(n^2 + 2\\) chia hết cho 3\". Có bao nhiêu số \\(n\\) làm \\(P(n)\\) đúng?",
   "ans": 13.0,
   "sol": "\\(n^2 + 2\\) chia hết cho 3 khi \\(n\\) không chia hết cho 3 (khi đó \\(n^2\\) chia 3 dư 1). Từ 0 đến 19 có 7 số chia hết cho 3, nên có \\(20 - 7 = 13\\) số."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu số nguyên \\(m\\) thuộc đoạn \\([-10;\\,10]\\) để mệnh đề \"\\(\\forall x \\in \\mathbb R,\\ x^2 + 2mx + 9 > 0\\)\" đúng?",
   "ans": 5.0,
   "sol": "Cần \\(\\Delta' = m^2 - 9 < 0 \\Leftrightarrow -3 < m < 3\\): các số \\(-2; -1; 0; 1; 2\\)."
  },
  {
   "lv": "VD",
   "q": "Mệnh đề \"\\(\\exists x \\in \\mathbb R,\\ (m - 1)x^2 - 2x + 1 = 0\\)\" sai khi và chỉ khi \\(m > a\\). Tìm \\(a\\).",
   "ans": 2.0,
   "sol": "Khi \\(m = 1\\), phương trình \\(-2x + 1 = 0\\) có nghiệm. Khi \\(m \\ne 1\\): vô nghiệm khi \\(\\Delta' = 1 - (m - 1) = 2 - m < 0 \\Leftrightarrow m > 2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tập \\(X = \\{1; 2; 3; \\ldots; 30\\}\\). Có bao nhiêu số \\(n \\in X\\) làm mệnh đề \"Nếu \\(n\\) chia hết cho 4 thì \\(n\\) chia hết cho 6\" sai?",
   "ans": 5.0,
   "sol": "Kéo theo sai khi giả thiết đúng, kết luận sai: \\(n\\) chia hết cho 4 nhưng không chia hết cho 6. Bội của 4 trong \\(X\\): 4, 8, 12, 16, 20, 24, 28; bỏ 12 và 24 (chia hết cho 6). Còn 5 số."
  },
  {
   "lv": "VD",
   "q": "Cho mệnh đề \\(P(x)\\): \"\\(x^2 - 5x + 4 \\le 0\\)\" và \\(Q(x)\\): \"\\(|x - 3| \\le m\\)\", với \\(m > 0\\). Tìm giá trị nhỏ nhất của \\(m\\) để \\(P(x) \\Rightarrow Q(x)\\) đúng với mọi số thực \\(x\\).",
   "ans": 2.0,
   "sol": "\\(P(x) \\Leftrightarrow 1 \\le x \\le 4\\). \\(Q(x) \\Leftrightarrow 3 - m \\le x \\le 3 + m\\). Cần \\([1;\\,4] \\subset [3 - m;\\,3 + m]\\): \\(3 - m \\le 1\\) và \\(3 + m \\ge 4\\), tức \\(m \\ge 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên dương \\(n \\le 100\\) sao cho mệnh đề \"\\(n^2 + n + 1\\) chia hết cho 7\" đúng?",
   "ans": 29.0,
   "sol": "Xét số dư của \\(n\\) khi chia cho 7: \\(n^2 + n + 1\\) chia hết cho 7 khi \\(n\\) chia 7 dư 2 hoặc dư 4 (\\(4 + 2 + 1 = 7\\), \\(16 + 4 + 1 = 21\\)). Từ 1 đến 100: dư 2 có 15 số (2 đến 100), dư 4 có 14 số (4 đến 95). Tổng 29."
  }
 ]
};
export default E;
