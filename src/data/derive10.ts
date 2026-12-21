import type { DeriveSet } from './derive';
/** Tạo từ bản soạn, không sửa tay. */
export const DERIVE10: Record<string, DeriveSet> = {
 "10-1": {
  "hint": "Một câu là mệnh đề khi ta trả lời được dứt khoát \"đúng\" hoặc \"sai\". Với mỗi câu, thử hỏi: câu này có khẳng định điều gì không, và có kiểm tra được đúng sai không?",
  "intro": "Các phép toán trên mệnh đề không phải tự đặt ra cho vui: mỗi phép là cách nói chính xác của một từ trong tiếng Việt (\"không\", \"nếu thì\", \"khi và chỉ khi\"). Ta đi từ ý nghĩa của từng từ tới bảng đúng sai.",
  "cards": [
   {
    "name": "Phủ định",
    "tex": "\\overline{P}\\ \\text{đúng} \\Leftrightarrow P\\ \\text{sai}",
    "kind": "def",
    "essence": "Phủ định là nói điều ngược lại. Một mệnh đề chỉ có hai khả năng đúng hoặc sai, nên nói ngược thì giá trị đổi.",
    "steps": [
     {
      "x": "\\(P\\): \"\\(5\\) là số chẵn\" (sai)."
     },
     {
      "x": "\\(\\overline P\\): \"\\(5\\) không là số chẵn\" (đúng)."
     },
     {
      "x": "Phủ định hai lần trở về mệnh đề ban đầu: \\(\\overline{\\overline P} = P\\)."
     }
    ]
   },
   {
    "name": "Mệnh đề kéo theo",
    "tex": "P \\Rightarrow Q\\ \\text{chỉ sai khi } P \\text{ đúng, } Q \\text{ sai}",
    "kind": "def",
    "essence": "\"Nếu \\(P\\) thì \\(Q\\)\" là một lời hứa: hễ có \\(P\\) thì phải có \\(Q\\). Lời hứa chỉ bị phá khi \\(P\\) xảy ra mà \\(Q\\) không xảy ra.",
    "from": "Từ cách hiểu lời hứa trong đời sống.",
    "steps": [
     {
      "x": "Lời hứa: \"Nếu trời mưa thì em mang ô\"."
     },
     {
      "x": "Trời mưa, em mang ô: giữ lời, mệnh đề đúng."
     },
     {
      "x": "Trời mưa, em không mang ô: thất hứa, mệnh đề sai."
     },
     {
      "x": "Trời không mưa: lời hứa không được thử thách, em mang ô hay không đều không sai lời. Vì vậy khi \\(P\\) sai, \\(P \\Rightarrow Q\\) luôn đúng."
     }
    ],
    "when": "Mọi định lí toán học đều có dạng \\(P \\Rightarrow Q\\) đúng."
   },
   {
    "name": "Mệnh đề tương đương",
    "tex": "P \\Leftrightarrow Q = (P \\Rightarrow Q) \\wedge (Q \\Rightarrow P)",
    "kind": "derived",
    "essence": "\"Khi và chỉ khi\" là hai chiều kéo theo cùng đúng, nên \\(P\\) và \\(Q\\) luôn cùng đúng hoặc cùng sai.",
    "steps": [
     {
      "x": "\\(P \\Rightarrow Q\\) đúng: không có trường hợp \\(P\\) đúng mà \\(Q\\) sai."
     },
     {
      "x": "\\(Q \\Rightarrow P\\) đúng: không có trường hợp \\(Q\\) đúng mà \\(P\\) sai."
     },
     {
      "x": "Chỉ còn hai trường hợp: cả hai cùng đúng hoặc cả hai cùng sai."
     }
    ]
   },
   {
    "name": "Phủ định của mệnh đề có lượng từ",
    "tex": "\\overline{\\forall x, P(x)} \\Leftrightarrow \\exists x, \\overline{P(x)}",
    "kind": "derived",
    "essence": "\"Mọi \\(x\\) đều có tính chất \\(P\\)\" sai đúng khi tìm được ít nhất một \\(x\\) không có tính chất đó, tức là một phản ví dụ.",
    "steps": [
     {
      "x": "\"\\(\\forall x, P(x)\\)\" sai nghĩa là không phải mọi \\(x\\) đều thỏa \\(P\\)."
     },
     {
      "x": "Vậy có ít nhất một \\(x\\) không thỏa \\(P\\): \\(\\exists x, \\overline{P(x)}\\)."
     },
     {
      "x": "Tương tự, \"\\(\\exists x, P(x)\\)\" sai nghĩa là không có \\(x\\) nào thỏa, tức \\(\\forall x, \\overline{P(x)}\\)."
     },
     {
      "x": "Phần tính chất cũng phủ định: \\(>\\) thành \\(\\le\\), không phải thành \\(<\\), vì \"không lớn hơn\" gồm cả \"bằng\"."
     }
    ]
   },
   {
    "name": "Điều kiện cần, điều kiện đủ",
    "tex": "P \\Rightarrow Q:\\ P \\text{ đủ cho } Q,\\ Q \\text{ cần cho } P",
    "kind": "derived",
    "essence": "Có \\(P\\) là đủ để chắc chắn có \\(Q\\). Còn \\(Q\\) là cần cho \\(P\\): thiếu \\(Q\\) thì không thể có \\(P\\).",
    "steps": [
     {
      "x": "Định lí: \"Tam giác đều thì có ba góc bằng nhau\" (\\(P \\Rightarrow Q\\))."
     },
     {
      "x": "Biết tam giác đều là đủ để kết luận ba góc bằng nhau."
     },
     {
      "x": "Nếu ba góc không bằng nhau thì chắc chắn không đều: ba góc bằng nhau là điều cần."
     },
     {
      "x": "Đảo cũng đúng nên đây là điều kiện cần và đủ."
     }
    ]
   }
  ]
 },
 "10-2": {
  "hint": "Khi cộng số bạn thích bóng đá với số bạn thích cầu lông, những bạn thích cả hai môn đã được đếm mấy lần?",
  "intro": "Các phép toán tập hợp đều định nghĩa bằng chữ \"và\", \"hoặc\", \"không\". Từ định nghĩa đó, công thức đếm phần tử của hợp hai tập tự nhiên xuất hiện.",
  "cards": [
   {
    "name": "Giao, hợp, hiệu",
    "tex": "A \\cap B,\\ A \\cup B,\\ A \\setminus B",
    "kind": "def",
    "essence": "Giao ứng với \"và\", hợp ứng với \"hoặc\", hiệu ứng với \"thuộc cái này mà không thuộc cái kia\".",
    "steps": [
     {
      "x": "\\(A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}\\): phần chung trên biểu đồ Ven."
     },
     {
      "x": "\\(A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}\\): gộp cả hai, phần chung chỉ lấy một lần."
     },
     {
      "x": "\\(A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}\\): bỏ khỏi \\(A\\) phần chung với \\(B\\)."
     }
    ]
   },
   {
    "name": "Hai tập bằng nhau",
    "tex": "A = B \\Leftrightarrow A \\subset B \\text{ và } B \\subset A",
    "kind": "derived",
    "essence": "Hai tập bằng nhau khi có cùng các phần tử, tức là mỗi tập chứa trong tập kia.",
    "when": "Chứng minh hai tập bằng nhau: lấy \\(x\\) bất kì thuộc tập này, chứng minh nó thuộc tập kia, rồi làm chiều ngược lại."
   },
   {
    "name": "Số phần tử của hợp",
    "tex": "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
    "kind": "thm",
    "essence": "Cộng \\(n(A)\\) và \\(n(B)\\) thì phần chung bị đếm hai lần, nên phải bớt đi một lần.",
    "steps": [
     {
      "x": "Chia \\(A \\cup B\\) thành ba phần rời nhau: chỉ thuộc \\(A\\), chỉ thuộc \\(B\\), thuộc cả hai."
     },
     {
      "t": "n(A) = n(A \\setminus B) + n(A \\cap B),\\quad n(B) = n(B \\setminus A) + n(A \\cap B)",
      "x": "Mỗi tập gồm phần riêng và phần chung."
     },
     {
      "t": "n(A) + n(B) = n(A \\setminus B) + n(B \\setminus A) + 2n(A \\cap B)",
      "x": "Cộng lại: phần chung xuất hiện hai lần."
     },
     {
      "t": "n(A \\cup B) = n(A \\setminus B) + n(B \\setminus A) + n(A \\cap B)",
      "x": "Trong hợp, phần chung chỉ có một lần."
     },
     {
      "x": "Trừ hai đẳng thức được công thức cần chứng minh."
     }
    ],
    "when": "Bài đếm có hai nhóm chồng lên nhau. Ví dụ lớp 10A: \\(25 + 20 - 8 = 37\\) bạn."
   }
  ]
 },
 "10-3": {
  "hint": "Thử kéo điểm tới chỗ vừa hết đúng 200 nghìn: các điểm đó xếp thành hình gì? Điểm đủ tiền nằm về phía nào của các điểm ấy?",
  "intro": "Định lí trung tâm của bài nói một đường thẳng chia mặt phẳng làm hai nửa, mỗi nửa ứng với một dấu. Ta chứng minh nó, rồi suy ra cách chỉ cần thử một điểm.",
  "cards": [
   {
    "name": "Đường thẳng chia đôi mặt phẳng",
    "tex": "d: ax + by = c",
    "kind": "thm",
    "essence": "Các điểm thỏa đúng dấu bằng tạo thành đường thẳng \\(d\\). Đi lệch khỏi \\(d\\) về một phía thì \\(ax + by\\) lớn hơn \\(c\\), về phía kia thì nhỏ hơn.",
    "steps": [
     {
      "x": "Xét \\(b > 0\\). Điểm \\(M_0(x_0;\\,y_0)\\) và điểm \\(M(x_0;\\,y_m)\\) trên \\(d\\) cùng hoành độ: \\(ax_0 + by_m = c\\)."
     },
     {
      "t": "ax_0 + by_0 - c = b(y_0 - y_m)",
      "x": "Trừ hai biểu thức."
     },
     {
      "x": "\\(M_0\\) nằm phía trên \\(d\\) (\\(y_0 > y_m\\)) thì \\(ax_0 + by_0 > c\\); phía dưới thì \\(ax_0 + by_0 < c\\)."
     },
     {
      "x": "Vậy cả nửa mặt phẳng phía trên cho cùng một dấu, nửa phía dưới cho dấu ngược lại. Trường hợp \\(b < 0\\) hay \\(b = 0\\) lập luận tương tự."
     }
    ]
   },
   {
    "name": "Cách xác định miền nghiệm",
    "tex": "\\text{thử } M_0 \\notin d",
    "kind": "derived",
    "essence": "Vì cả nửa mặt phẳng cùng dấu, chỉ cần thử một điểm đại diện là biết dấu của cả nửa đó.",
    "from": "Hệ quả trực tiếp của định lí trên.",
    "steps": [
     {
      "x": "Vẽ \\(d\\). Nét liền nếu có dấu bằng (điểm trên bờ là nghiệm), nét đứt nếu dấu ngặt."
     },
     {
      "x": "Lấy \\(M_0\\) không thuộc \\(d\\), thường là \\(O\\). Thay vào bất phương trình."
     },
     {
      "x": "Đúng thì nửa chứa \\(M_0\\) là miền nghiệm, sai thì lấy nửa kia."
     }
    ],
    "when": "Mọi bài biểu diễn miền nghiệm. Nếu \\(d\\) đi qua \\(O\\) thì đổi điểm thử sang \\((1;\\,0)\\) hoặc \\((0;\\,1)\\)."
   }
  ]
 },
 "10-4": {
  "hint": "Mỗi điều kiện là một bất phương trình, nên có một nửa mặt phẳng. Kế hoạch làm được phải nằm trong tất cả các nửa ấy cùng lúc. Phần chung đó trông như thế nào?",
  "intro": "Miền nghiệm của hệ là phần chung của các nửa mặt phẳng. Điều quan trọng nhất của bài là vì sao giá trị lớn nhất, nhỏ nhất luôn đạt ở một đỉnh: ta chứng minh điều đó.",
  "cards": [
   {
    "name": "Miền nghiệm của hệ",
    "tex": "S = S_1 \\cap S_2 \\cap \\dots \\cap S_k",
    "kind": "def",
    "essence": "Nghiệm của hệ phải thỏa mọi bất phương trình, tức là thuộc mọi miền nghiệm thành phần.",
    "steps": [
     {
      "x": "Vẽ từng bờ và tô phần bị loại của từng bất phương trình."
     },
     {
      "x": "Phần không bị tô lần nào là giao các miền: miền nghiệm của hệ, thường là một đa giác."
     }
    ]
   },
   {
    "name": "Cực trị đạt tại đỉnh",
    "tex": "F = ax + by \\text{ lớn nhất, nhỏ nhất tại một đỉnh}",
    "kind": "thm",
    "essence": "Các điểm có cùng giá trị \\(F\\) nằm trên một đường thẳng. Tịnh tiến đường đó, giá trị \\(F\\) thay đổi đều; lần chạm cuối cùng vào đa giác luôn ở một đỉnh.",
    "steps": [
     {
      "x": "Với mỗi số \\(m\\), các điểm có \\(F = m\\) nằm trên đường \\(ax + by = m\\). Các đường này song song với nhau."
     },
     {
      "x": "Tăng \\(m\\) thì đường trượt song song về một phía."
     },
     {
      "x": "\\(F\\) lớn nhất trên miền khi đường trượt xa nhất mà vẫn còn chạm miền."
     },
     {
      "x": "Một đường thẳng chạm một đa giác lồi ở mép ngoài cùng thì chạm tại một đỉnh (hoặc cả một cạnh, khi đó hai đầu cạnh cũng là đỉnh)."
     }
    ],
    "when": "Bài toán tìm lợi nhuận lớn nhất, chi phí nhỏ nhất: chỉ cần tính \\(F\\) tại các đỉnh rồi so sánh."
   }
  ]
 },
 "10-5": {
  "hint": "Khi góc tù, không còn tam giác vuông chứa góc đó. Nhưng đầu cần cẩu vẫn có một độ cao và một khoảng cách ngang. Hai con số đó có thể dùng thay cho sin, cos được không?",
  "intro": "Định nghĩa mới bằng nửa đường tròn đơn vị mở rộng định nghĩa cũ trong tam giác vuông. Từ định nghĩa ta suy ra mọi tính chất của bài.",
  "cards": [
   {
    "name": "Giá trị lượng giác trên nửa đường tròn đơn vị",
    "tex": "\\sin\\alpha = y_0,\\ \\cos\\alpha = x_0",
    "kind": "def",
    "essence": "Với góc nhọn, định nghĩa này cho đúng kết quả cũ. Với góc tù, nó vẫn dùng được, nên ta lấy nó làm định nghĩa chung.",
    "steps": [
     {
      "x": "Lấy \\(M(x_0;\\,y_0)\\) trên nửa đường tròn tâm \\(O\\) bán kính 1, \\(\\widehat{xOM} = \\alpha\\)."
     },
     {
      "x": "Góc nhọn: hạ \\(MH \\perp Ox\\), tam giác \\(OHM\\) vuông tại \\(H\\), cạnh huyền \\(OM = 1\\)."
     },
     {
      "t": "\\sin\\alpha = \\frac{MH}{OM} = y_0,\\quad \\cos\\alpha = \\frac{OH}{OM} = x_0",
      "x": "Trùng với định nghĩa ở lớp 9."
     },
     {
      "x": "Góc tù: \\(M\\) nằm bên trái trục tung nên \\(x_0 < 0\\), còn \\(y_0 > 0\\). Vì vậy \\(\\cos\\alpha < 0\\), \\(\\sin\\alpha > 0\\)."
     }
    ]
   },
   {
    "name": "Hệ thức cơ bản",
    "tex": "\\sin^2\\alpha + \\cos^2\\alpha = 1",
    "kind": "thm",
    "essence": "Đây chính là định lí Pythagore cho điểm \\(M\\) nằm trên đường tròn bán kính 1.",
    "steps": [
     {
      "t": "OM^2 = x_0^2 + y_0^2",
      "x": "Khoảng cách từ \\(O\\) tới \\(M(x_0;\\,y_0)\\)."
     },
     {
      "x": "\\(OM = 1\\) nên \\(x_0^2 + y_0^2 = 1\\), tức \\(\\cos^2\\alpha + \\sin^2\\alpha = 1\\)."
     },
     {
      "t": "1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}",
      "x": "Chia hai vế cho \\(\\cos^2\\alpha \\ne 0\\)."
     }
    ]
   },
   {
    "name": "Hai góc bù nhau",
    "tex": "\\sin(180^\\circ - \\alpha) = \\sin\\alpha,\\ \\cos(180^\\circ - \\alpha) = -\\cos\\alpha",
    "kind": "thm",
    "essence": "Hai góc bù nhau cho hai điểm đối xứng nhau qua trục tung: cùng độ cao, hoành độ trái dấu.",
    "steps": [
     {
      "x": "Góc \\(\\alpha\\) cho điểm \\(M(x_0;\\,y_0)\\)."
     },
     {
      "x": "Góc \\(180^\\circ - \\alpha\\) cho điểm \\(M'\\) đối xứng với \\(M\\) qua \\(Oy\\): \\(M'(-x_0;\\,y_0)\\)."
     },
     {
      "x": "Vậy \\(\\sin\\) giữ nguyên, \\(\\cos\\) đổi dấu, nên \\(\\tan, \\cot\\) cũng đổi dấu."
     }
    ],
    "when": "Tính giá trị lượng giác của góc tù bằng góc nhọn: \\(\\cos 150^\\circ = -\\cos 30^\\circ\\)."
   }
  ]
 },
 "10-6": {
  "hint": "Biết hai cạnh và góc xen giữa thì tam giác đã được xác định, nên cạnh thứ ba phải tính được. Thử hạ một đường cao để có tam giác vuông.",
  "intro": "Ba công cụ của bài (định lí côsin, định lí sin, các công thức diện tích) đều chứng minh được bằng vectơ hoặc đường cao. Ta đi qua từng chứng minh.",
  "cards": [
   {
    "name": "Định lí côsin",
    "tex": "a^2 = b^2 + c^2 - 2bc\\cos A",
    "kind": "thm",
    "essence": "Đây là định lí Pythagore có thêm số hạng sửa: góc \\(A\\) càng lệch khỏi \\(90^\\circ\\) thì \\(a^2\\) càng lệch khỏi \\(b^2 + c^2\\).",
    "from": "Bình phương vô hướng của vectơ \\(\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}\\).",
    "steps": [
     {
      "t": "a^2 = \\overrightarrow{BC}^2 = \\left(\\overrightarrow{AC} - \\overrightarrow{AB}\\right)^2",
      "x": "Độ dài bình phương bằng bình phương vô hướng."
     },
     {
      "t": "= AC^2 + AB^2 - 2\\,\\overrightarrow{AC}\\cdot\\overrightarrow{AB}",
      "x": "Khai triển như hằng đẳng thức."
     },
     {
      "t": "\\overrightarrow{AC}\\cdot\\overrightarrow{AB} = bc\\cos A",
      "x": "Định nghĩa tích vô hướng."
     },
     {
      "x": "Vậy \\(a^2 = b^2 + c^2 - 2bc\\cos A\\). Khi \\(A = 90^\\circ\\) được lại định lí Pythagore."
     }
    ],
    "when": "Biết hai cạnh và góc xen giữa (tìm cạnh thứ ba), hoặc biết ba cạnh (tìm góc)."
   },
   {
    "name": "Định lí sin",
    "tex": "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R",
    "kind": "thm",
    "essence": "Cạnh càng lớn thì góc đối diện càng lớn, và tỉ lệ giữa cạnh với sin góc đối diện chính là đường kính đường tròn ngoại tiếp.",
    "steps": [
     {
      "x": "Vẽ đường kính \\(BA'\\) của đường tròn ngoại tiếp, \\(BA' = 2R\\)."
     },
     {
      "x": "Góc \\(\\widehat{BCA'} = 90^\\circ\\) (góc nội tiếp chắn nửa đường tròn)."
     },
     {
      "x": "\\(\\widehat{BA'C} = A\\) (cùng chắn cung \\(BC\\)) khi \\(A\\) nhọn; khi \\(A\\) tù thì hai góc bù nhau, sin vẫn bằng nhau."
     },
     {
      "t": "a = BC = BA'\\sin\\widehat{BA'C} = 2R\\sin A",
      "x": "Trong tam giác vuông \\(BCA'\\)."
     },
     {
      "x": "Làm tương tự cho \\(b\\) và \\(c\\)."
     }
    ],
    "when": "Biết một cạnh và hai góc, hoặc cần tìm bán kính đường tròn ngoại tiếp."
   },
   {
    "name": "Diện tích tam giác",
    "tex": "S = \\tfrac12 bc\\sin A",
    "kind": "derived",
    "essence": "Vẫn là \"nửa đáy nhân cao\", chỉ là chiều cao được viết qua sin.",
    "steps": [
     {
      "x": "Hạ đường cao \\(CH\\) từ \\(C\\) xuống \\(AB\\): \\(CH = AC\\sin A = b\\sin A\\) (đúng cả khi \\(A\\) tù vì \\(\\sin(180^\\circ - A) = \\sin A\\))."
     },
     {
      "t": "S = \\tfrac12 AB\\cdot CH = \\tfrac12 cb\\sin A",
      "x": ""
     },
     {
      "t": "S = \\frac{abc}{4R}",
      "x": "Thay \\(\\sin A = \\frac{a}{2R}\\) từ định lí sin."
     },
     {
      "x": "Công thức Heron \\(S = \\sqrt{p(p-a)(p-b)(p-c)}\\) có được khi thay \\(\\cos A\\) từ định lí côsin vào \\(\\sin A = \\sqrt{1 - \\cos^2 A}\\) rồi rút gọn."
     }
    ]
   }
  ]
 },
 "10-7": {
  "hint": "Để biết thuyền trôi về đâu, chỉ biết gió mạnh bao nhiêu thì chưa đủ. Cần thêm thông tin gì về gió?",
  "intro": "Vectơ được đặt ra để mô tả những đại lượng có cả độ lớn và hướng. Các khái niệm của bài đều đi ra từ hai thông tin đó.",
  "cards": [
   {
    "name": "Vectơ",
    "tex": "\\overrightarrow{AB}:\\ \\text{hướng từ } A \\text{ đến } B,\\ |\\overrightarrow{AB}| = AB",
    "kind": "def",
    "essence": "Một mũi tên mang hai thông tin: dài bao nhiêu (độ lớn) và chỉ về đâu (hướng). Lực, vận tốc, độ dời đều cần cả hai.",
    "steps": [
     {
      "x": "Đoạn thẳng \\(AB\\) chỉ cho độ dài."
     },
     {
      "x": "Thêm thứ tự điểm đầu, điểm cuối thì có thêm hướng."
     },
     {
      "x": "Hướng gồm phương (giá song song hay trùng) và chiều trên phương đó."
     }
    ]
   },
   {
    "name": "Hai vectơ bằng nhau",
    "tex": "\\vec a = \\vec b \\Leftrightarrow \\text{cùng hướng},\\ |\\vec a| = |\\vec b|",
    "kind": "def",
    "essence": "Hai mũi tên bằng nhau khi mang cùng thông tin, dù đặt ở hai chỗ khác nhau.",
    "when": "Vì vậy có thể dời một vectơ tới điểm đầu bất kì mà không đổi nó."
   },
   {
    "name": "Vectơ bằng nhau và hình bình hành",
    "tex": "ABCD \\text{ là hình bình hành} \\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC}",
    "kind": "thm",
    "essence": "Hình bình hành có hai cạnh đối song song, bằng nhau và cùng chiều đi, đó đúng là điều kiện bằng nhau của hai vectơ.",
    "steps": [
     {
      "x": "\\(ABCD\\) là hình bình hành: \\(AB \\parallel DC\\) và \\(AB = DC\\)."
     },
     {
      "x": "Đi từ \\(A\\) sang \\(B\\) và từ \\(D\\) sang \\(C\\) theo cùng chiều, nên hai vectơ cùng hướng và cùng độ dài."
     },
     {
      "x": "Ngược lại, \\(\\overrightarrow{AB} = \\overrightarrow{DC}\\) cho \\(AB \\parallel DC\\), \\(AB = DC\\): tứ giác có hai cạnh đối song song và bằng nhau là hình bình hành."
     }
    ]
   }
  ]
 },
 "10-8": {
  "hint": "Đi từ A đến B rồi từ B đến C, cuối cùng em đã dời chỗ từ đâu đến đâu?",
  "intro": "Phép cộng vectơ được định nghĩa bằng \"đi nối tiếp\". Hai quy tắc và các đẳng thức trung điểm, trọng tâm đều suy ra từ đó.",
  "cards": [
   {
    "name": "Quy tắc ba điểm",
    "tex": "\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
    "kind": "def",
    "essence": "Cộng hai độ dời là đi nối tiếp: kết quả chỉ phụ thuộc điểm xuất phát và điểm cuối cùng.",
    "when": "Chèn điểm để tách hoặc gộp vectơ: \\(\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB}\\) với \\(M\\) bất kì."
   },
   {
    "name": "Quy tắc hình bình hành",
    "tex": "\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}",
    "kind": "derived",
    "essence": "Hai lực cùng đặt vào một điểm cho hợp lực là đường chéo hình bình hành.",
    "steps": [
     {
      "x": "\\(ABCD\\) là hình bình hành nên \\(\\overrightarrow{AD} = \\overrightarrow{BC}\\)."
     },
     {
      "t": "\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
      "x": "Quy tắc ba điểm."
     }
    ]
   },
   {
    "name": "Hiệu hai vectơ",
    "tex": "\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}",
    "kind": "derived",
    "essence": "Trừ là cộng với vectơ đối.",
    "steps": [
     {
      "t": "\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{OB} + \\overrightarrow{AO} = \\overrightarrow{AO} + \\overrightarrow{OB} = \\overrightarrow{AB}",
      "x": ""
     }
    ]
   },
   {
    "name": "Trung điểm, trọng tâm",
    "tex": "\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0,\\quad \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec 0",
    "kind": "thm",
    "essence": "Trung điểm và trọng tâm là \"điểm cân bằng\": các vectơ từ đó tới các đỉnh triệt tiêu nhau.",
    "steps": [
     {
      "x": "\\(I\\) là trung điểm \\(AB\\): \\(\\overrightarrow{IA}\\) và \\(\\overrightarrow{IB}\\) cùng độ dài, ngược hướng, nên tổng bằng \\(\\vec 0\\)."
     },
     {
      "x": "\\(G\\) là trọng tâm, \\(M\\) là trung điểm \\(BC\\): \\(\\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}\\) với \\(GBDC\\) là hình bình hành, \\(D\\) đối xứng \\(G\\) qua \\(M\\)."
     },
     {
      "x": "\\(GD = 2GM = GA\\) và \\(\\overrightarrow{GD}\\) ngược hướng \\(\\overrightarrow{GA}\\)."
     },
     {
      "x": "Vậy \\(\\overrightarrow{GA} + \\overrightarrow{GD} = \\vec 0\\)."
     }
    ]
   }
  ]
 },
 "10-9": {
  "hint": "Kéo dài một mũi tên ra gấp đôi, hay quay ngược nó lại: em vừa làm phép gì với vectơ đó?",
  "intro": "Nhân vectơ với một số là co giãn và có thể đảo chiều. Từ đó có điều kiện cùng phương và các công thức trung điểm, trọng tâm với điểm bất kì.",
  "cards": [
   {
    "name": "Tích vectơ với một số",
    "tex": "k\\vec a:\\ |k\\vec a| = |k|\\,|\\vec a|",
    "kind": "def",
    "essence": "Số \\(k\\) cho biết giãn bao nhiêu lần (\\(|k|\\)) và có đảo chiều không (dấu của \\(k\\))."
   },
   {
    "name": "Điều kiện cùng phương",
    "tex": "\\vec b \\parallel \\vec a \\ne \\vec 0 \\Leftrightarrow \\vec b = k\\vec a",
    "kind": "thm",
    "essence": "Hai vectơ cùng phương thì vectơ này chỉ là vectơ kia được co giãn hoặc đảo chiều.",
    "steps": [
     {
      "x": "Nếu \\(\\vec b = k\\vec a\\) thì theo định nghĩa \\(\\vec b\\) cùng phương \\(\\vec a\\)."
     },
     {
      "x": "Ngược lại, \\(\\vec b\\) cùng phương \\(\\vec a\\): đặt \\(k = \\frac{|\\vec b|}{|\\vec a|}\\) nếu cùng hướng, \\(k = -\\frac{|\\vec b|}{|\\vec a|}\\) nếu ngược hướng."
     },
     {
      "x": "Khi đó \\(k\\vec a\\) và \\(\\vec b\\) cùng hướng, cùng độ dài, nên bằng nhau."
     }
    ],
    "when": "Chứng minh ba điểm thẳng hàng: chỉ ra \\(\\overrightarrow{AB} = k\\overrightarrow{AC}\\)."
   },
   {
    "name": "Trung điểm với điểm bất kì",
    "tex": "\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}",
    "kind": "derived",
    "essence": "Chèn điểm \\(I\\) rồi dùng \\(\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec 0\\).",
    "steps": [
     {
      "t": "\\overrightarrow{MA} + \\overrightarrow{MB} = (\\overrightarrow{MI} + \\overrightarrow{IA}) + (\\overrightarrow{MI} + \\overrightarrow{IB})",
      "x": ""
     },
     {
      "t": "= 2\\overrightarrow{MI} + (\\overrightarrow{IA} + \\overrightarrow{IB}) = 2\\overrightarrow{MI}",
      "x": ""
     },
     {
      "x": "Với trọng tâm làm tương tự: \\(\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}\\)."
     }
    ]
   },
   {
    "name": "Phân tích theo hai vectơ",
    "tex": "\\vec x = h\\vec a + k\\vec b",
    "kind": "thm",
    "essence": "Hai hướng không cùng phương đủ để đi tới mọi điểm của mặt phẳng, như hai trục tọa độ.",
    "steps": [
     {
      "x": "Vẽ \\(\\overrightarrow{OA} = \\vec a\\), \\(\\overrightarrow{OB} = \\vec b\\), \\(\\overrightarrow{OX} = \\vec x\\)."
     },
     {
      "x": "Từ \\(X\\) kẻ đường song song với \\(OB\\) cắt đường \\(OA\\) tại \\(A'\\), song song với \\(OA\\) cắt \\(OB\\) tại \\(B'\\)."
     },
     {
      "x": "\\(\\overrightarrow{OX} = \\overrightarrow{OA'} + \\overrightarrow{OB'}\\) (hình bình hành), mà \\(\\overrightarrow{OA'} = h\\vec a\\), \\(\\overrightarrow{OB'} = k\\vec b\\)."
     },
     {
      "x": "Duy nhất: nếu có hai cách viết thì \\((h - h')\\vec a = (k' - k)\\vec b\\), hai vectơ không cùng phương nên hai hệ số phải bằng 0."
     }
    ]
   }
  ]
 },
 "10-10": {
  "hint": "Muốn đi từ gốc O tới một điểm trên lưới, em đi sang ngang bao nhiêu ô và lên bao nhiêu ô? Hai con số đó có đủ để mô tả mũi tên không?",
  "intro": "Tọa độ biến mọi phép toán vectơ thành phép toán trên số. Tất cả công thức của bài đều chứng minh bằng cách viết vectơ theo \\(\\vec i, \\vec j\\).",
  "cards": [
   {
    "name": "Tọa độ của vectơ",
    "tex": "\\vec u = x\\vec i + y\\vec j \\Leftrightarrow \\vec u = (x;\\,y)",
    "kind": "def",
    "essence": "Hai vectơ đơn vị \\(\\vec i, \\vec j\\) không cùng phương, nên mọi vectơ phân tích được duy nhất theo chúng (Bài 9). Hai hệ số đó là tọa độ."
   },
   {
    "name": "Vectơ nối hai điểm",
    "tex": "\\overrightarrow{AB} = (x_B - x_A;\\,y_B - y_A)",
    "kind": "derived",
    "essence": "Lấy tọa độ điểm cuối trừ tọa độ điểm đầu.",
    "steps": [
     {
      "t": "\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}",
      "x": "Quy tắc hiệu (Bài 8)."
     },
     {
      "t": "= (x_B\\vec i + y_B\\vec j) - (x_A\\vec i + y_A\\vec j) = (x_B - x_A)\\vec i + (y_B - y_A)\\vec j",
      "x": ""
     }
    ]
   },
   {
    "name": "Phép toán theo tọa độ",
    "tex": "\\vec u + \\vec v = (x + x';\\,y + y'),\\ k\\vec u = (kx;\\,ky)",
    "kind": "derived",
    "essence": "Vì phép cộng và nhân số có tính chất phân phối, ta cộng và nhân riêng từng tọa độ.",
    "steps": [
     {
      "t": "\\vec u + \\vec v = (x\\vec i + y\\vec j) + (x'\\vec i + y'\\vec j) = (x + x')\\vec i + (y + y')\\vec j",
      "x": ""
     },
     {
      "t": "k\\vec u = k(x\\vec i + y\\vec j) = (kx)\\vec i + (ky)\\vec j",
      "x": ""
     }
    ]
   },
   {
    "name": "Độ dài và khoảng cách",
    "tex": "AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}",
    "kind": "derived",
    "essence": "Định lí Pythagore trong tam giác vuông có hai cạnh góc vuông song song hai trục.",
    "steps": [
     {
      "x": "Hai cạnh góc vuông dài \\(|x_B - x_A|\\) và \\(|y_B - y_A|\\)."
     },
     {
      "x": "Cạnh huyền là \\(AB\\), áp dụng Pythagore."
     }
    ]
   },
   {
    "name": "Trung điểm, trọng tâm",
    "tex": "x_I = \\frac{x_A + x_B}{2},\\quad x_G = \\frac{x_A + x_B + x_C}{3}",
    "kind": "derived",
    "essence": "Viết các đẳng thức vectơ của trung điểm, trọng tâm theo tọa độ.",
    "steps": [
     {
      "t": "\\overrightarrow{OI} = \\tfrac12\\left(\\overrightarrow{OA} + \\overrightarrow{OB}\\right)",
      "x": "Công thức trung điểm với điểm \\(M = O\\) (Bài 9)."
     },
     {
      "x": "Lấy tọa độ hai vế được công thức trung điểm."
     },
     {
      "t": "\\overrightarrow{OG} = \\tfrac13\\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}\\right)",
      "x": "Tương tự cho trọng tâm."
     }
    ]
   },
   {
    "name": "Điều kiện cùng phương",
    "tex": "(x;\\,y) \\parallel (x';\\,y') \\Leftrightarrow xy' - x'y = 0",
    "kind": "derived",
    "essence": "Cùng phương là có \\(k\\) để vectơ này bằng \\(k\\) lần vectơ kia, tức hai tọa độ tỉ lệ.",
    "steps": [
     {
      "x": "\\(\\vec v = k\\vec u\\): \\(x' = kx\\), \\(y' = ky\\)."
     },
     {
      "t": "xy' - x'y = x\\cdot ky - kx\\cdot y = 0",
      "x": ""
     },
     {
      "x": "Ngược lại, nếu \\(xy' - x'y = 0\\) và \\(\\vec u \\ne \\vec 0\\) thì chọn được \\(k\\) như trên."
     }
    ]
   }
  ]
 },
 "10-11": {
  "hint": "Kéo một vật bằng sợi dây xiên: phần lực nào thật sự làm vật đi tới? Góc giữa dây và đường đi ảnh hưởng thế nào?",
  "intro": "Tích vô hướng ra đời từ công của lực trong vật lí. Từ định nghĩa, ta chứng minh được biểu thức tọa độ, nhờ đó tính góc và khoảng cách bằng số.",
  "cards": [
   {
    "name": "Tích vô hướng",
    "tex": "\\vec a\\cdot\\vec b = |\\vec a|\\,|\\vec b|\\cos(\\vec a, \\vec b)",
    "kind": "def",
    "essence": "Lấy độ dài của \\(\\vec a\\) nhân với \"phần của \\(\\vec b\\) nằm dọc theo \\(\\vec a\\)\", tức hình chiếu \\(|\\vec b|\\cos\\varphi\\). Công của lực \\(\\vec F\\) khi dời vật \\(\\vec s\\) là \\(\\vec F\\cdot\\vec s\\).",
    "steps": [
     {
      "x": "Góc nhọn: tích dương, hai vectơ \"cùng chiều phần nào\"."
     },
     {
      "x": "Góc vuông: \\(\\cos 90^\\circ = 0\\), tích bằng 0."
     },
     {
      "x": "Góc tù: tích âm."
     },
     {
      "t": "\\vec a\\cdot\\vec a = |\\vec a|^2",
      "x": "Góc giữa \\(\\vec a\\) với chính nó bằng \\(0^\\circ\\)."
     }
    ]
   },
   {
    "name": "Biểu thức tọa độ",
    "tex": "\\vec a\\cdot\\vec b = xx' + yy'",
    "kind": "thm",
    "essence": "Các vectơ đơn vị vuông góc nhau và có độ dài 1, nên khi khai triển chỉ còn các tích cùng trục.",
    "steps": [
     {
      "t": "\\vec i\\cdot\\vec i = \\vec j\\cdot\\vec j = 1,\\quad \\vec i\\cdot\\vec j = 0",
      "x": ""
     },
     {
      "t": "\\vec a\\cdot\\vec b = (x\\vec i + y\\vec j)\\cdot(x'\\vec i + y'\\vec j)",
      "x": "Viết theo \\(\\vec i, \\vec j\\)."
     },
     {
      "t": "= xx'\\,\\vec i^2 + (xy' + x'y)\\,\\vec i\\cdot\\vec j + yy'\\,\\vec j^2 = xx' + yy'",
      "x": "Khai triển (tích vô hướng có tính phân phối)."
     }
    ]
   },
   {
    "name": "Góc giữa hai vectơ",
    "tex": "\\cos(\\vec a, \\vec b) = \\frac{xx' + yy'}{\\sqrt{x^2 + y^2}\\,\\sqrt{x'^2 + y'^2}}",
    "kind": "derived",
    "essence": "Viết định nghĩa theo chiều ngược lại: biết tích và hai độ dài thì tìm được cos của góc.",
    "steps": [
     {
      "t": "\\cos(\\vec a, \\vec b) = \\frac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}",
      "x": "Chia hai vế của định nghĩa cho \\(|\\vec a||\\vec b|\\)."
     },
     {
      "x": "Thay biểu thức tọa độ của tích và độ dài."
     },
     {
      "t": "\\vec a \\perp \\vec b \\Leftrightarrow xx' + yy' = 0",
      "x": ""
     }
    ]
   },
   {
    "name": "Bình phương độ dài tổng",
    "tex": "|\\vec a + \\vec b|^2 = |\\vec a|^2 + 2\\vec a\\cdot\\vec b + |\\vec b|^2",
    "kind": "derived",
    "essence": "Giống hằng đẳng thức \\((a + b)^2\\), vì tích vô hướng có tính giao hoán và phân phối.",
    "when": "Tính độ dài của một tổng vectơ khi biết độ dài từng vectơ và góc giữa chúng."
   }
  ]
 },
 "10-12": {
  "hint": "Thước chia đến mm thì em đọc được tới mm, nhưng độ dài thật nằm đâu đó giữa hai vạch. Em có thể sai nhiều nhất bao nhiêu?",
  "intro": "Ta không biết số đúng, nên không tính được sai số. Ý tưởng của bài là chặn sai số bằng một con số \\(d\\) mà ta chắc chắn.",
  "cards": [
   {
    "name": "Sai số tuyệt đối và độ chính xác",
    "tex": "\\Delta_a = |\\bar a - a| \\le d",
    "kind": "def",
    "essence": "Sai số tuyệt đối thường không biết, vì không biết số đúng. Nhưng ta biết chắc nó không vượt quá \\(d\\): đó là độ chính xác.",
    "steps": [
     {
      "x": "Đọc thước được \\(a = 11{,}1\\) cm, vạch chia 0,1 cm."
     },
     {
      "x": "Số đúng nằm trong \\([11{,}05;\\,11{,}15]\\), nên \\(|\\bar a - a| \\le 0{,}05\\)."
     },
     {
      "x": "Viết gọn \\(\\bar a = 11{,}1 \\pm 0{,}05\\)."
     }
    ]
   },
   {
    "name": "Số gần đúng từ một đoạn",
    "tex": "a = \\frac{\\alpha + \\beta}{2},\\ d = \\frac{\\beta - \\alpha}{2}",
    "kind": "derived",
    "essence": "Lấy điểm giữa đoạn thì khoảng cách lớn nhất tới mọi điểm trong đoạn là nhỏ nhất, bằng nửa độ dài đoạn.",
    "steps": [
     {
      "x": "Số đúng \\(\\bar a \\in [\\alpha;\\,\\beta]\\)."
     },
     {
      "x": "Điểm giữa \\(a\\) cách hai đầu đoạn đúng \\(\\frac{\\beta - \\alpha}{2}\\), nên \\(|\\bar a - a| \\le \\frac{\\beta - \\alpha}{2}\\)."
     }
    ]
   },
   {
    "name": "Sai số tương đối",
    "tex": "\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}",
    "kind": "def",
    "essence": "Sai 1 cm khi đo cây bút là nhiều, khi đo sân bóng là rất ít. Chia cho độ lớn để so được hai phép đo khác cỡ.",
    "when": "So sánh độ chính xác của hai phép đo: tỉ số \\(\\frac{d}{|a|}\\) nhỏ hơn thì tốt hơn."
   },
   {
    "name": "Quy tròn theo độ chính xác",
    "tex": "\\text{quy tròn đến hàng thấp nhất có đơn vị} > d",
    "kind": "rule",
    "essence": "Giữ lại chữ số ở những hàng mà sai số chưa \"chạm tới\", vì các chữ số phía sau không còn tin được.",
    "steps": [
     {
      "x": "\\(a = 1{,}7320508\\), \\(d = 0{,}002\\)."
     },
     {
      "x": "Hàng phần trăm có đơn vị \\(0{,}01 > d\\), hàng phần nghìn có đơn vị \\(0{,}001 < d\\)."
     },
     {
      "x": "Quy tròn đến hàng phần trăm: \\(1{,}73\\)."
     }
    ]
   }
  ]
 },
 "10-13": {
  "hint": "Một bạn được 2 điểm còn các bạn khác đều 8 hay 9 điểm. Điểm trung bình có còn đại diện tốt cho cả nhóm không? Có số nào ít bị ảnh hưởng hơn?",
  "intro": "Mỗi số đặc trưng trả lời một câu hỏi khác nhau về \"giá trị ở giữa\". Ta xem mỗi công thức đến từ đâu và vì sao có số chịu ảnh hưởng của giá trị bất thường, có số thì không.",
  "cards": [
   {
    "name": "Số trung bình",
    "tex": "\\bar x = \\frac{x_1 + x_2 + \\cdots + x_n}{n}",
    "kind": "def",
    "essence": "San đều tổng cho mọi người: nếu ai cũng nhận \\(\\bar x\\) thì tổng không đổi.",
    "steps": [
     {
      "x": "Tổng \\(x_1 + \\cdots + x_n\\) chia đều cho \\(n\\) người."
     },
     {
      "x": "Bảng tần số: giá trị \\(x_i\\) lặp \\(n_i\\) lần đóng góp \\(n_ix_i\\) vào tổng, nên \\(\\bar x = \\frac{\\sum n_ix_i}{n}\\)."
     },
     {
      "x": "Một giá trị rất lớn hay rất nhỏ làm thay đổi tổng nhiều, nên kéo lệch \\(\\bar x\\)."
     }
    ]
   },
   {
    "name": "Trung vị",
    "tex": "M_e:\\ \\text{số đứng giữa dãy đã sắp xếp}",
    "kind": "def",
    "essence": "Một nửa số liệu không lớn hơn \\(M_e\\), nửa kia không nhỏ hơn. Giá trị bất thường ở hai đầu không đổi vị trí ở giữa, nên ít ảnh hưởng.",
    "steps": [
     {
      "x": "\\(n\\) lẻ: số thứ \\(\\frac{n + 1}{2}\\)."
     },
     {
      "x": "\\(n\\) chẵn: trung bình cộng số thứ \\(\\frac n2\\) và \\(\\frac n2 + 1\\)."
     }
    ]
   },
   {
    "name": "Tứ phân vị",
    "tex": "Q_1,\\ Q_2 = M_e,\\ Q_3",
    "kind": "def",
    "essence": "Chia đôi rồi chia đôi tiếp: ba điểm cắt mẫu thành bốn phần, mỗi phần chừng 25% số liệu."
   },
   {
    "name": "Mốt",
    "tex": "M_o:\\ \\text{giá trị có tần số lớn nhất}",
    "kind": "def",
    "essence": "Giá trị gặp nhiều nhất. Đây là số đặc trưng duy nhất dùng được cho số liệu không phải số (cỡ áo, màu sắc)."
   }
  ]
 },
 "10-14": {
  "hint": "Hai lớp có cùng điểm trung bình 7. Lớp nào học đều hơn? Chỉ một con số trung bình có trả lời được không?",
  "intro": "Các số đo độ phân tán trả lời câu hỏi \"số liệu tản ra xa trung tâm bao nhiêu\". Công thức rút gọn của phương sai là điều cần chứng minh trong bài.",
  "cards": [
   {
    "name": "Khoảng biến thiên, khoảng tứ phân vị",
    "tex": "R = x_{\\max} - x_{\\min},\\quad \\Delta_Q = Q_3 - Q_1",
    "kind": "def",
    "essence": "\\(R\\) đo toàn bộ độ trải, nhưng chỉ dựa vào hai giá trị đầu mút nên nhạy với giá trị bất thường. \\(\\Delta_Q\\) đo độ trải của 50% số liệu ở giữa nên ổn định hơn."
   },
   {
    "name": "Phương sai",
    "tex": "s^2 = \\frac{1}{n}\\sum (x_i - \\bar x)^2",
    "kind": "def",
    "essence": "Đo xem mỗi giá trị cách trung bình bao xa, bình phương để bỏ dấu (độ lệch âm và dương không triệt tiêu nhau), rồi lấy trung bình.",
    "steps": [
     {
      "x": "Độ lệch \\(x_i - \\bar x\\) có tổng luôn bằng 0, nên không lấy trung bình trực tiếp được."
     },
     {
      "x": "Bình phương các độ lệch rồi lấy trung bình: phương sai."
     },
     {
      "x": "Lấy căn \\(s = \\sqrt{s^2}\\) để trở về đơn vị của số liệu."
     }
    ]
   },
   {
    "name": "Công thức tính nhanh",
    "tex": "s^2 = \\overline{x^2} - \\bar x^2",
    "kind": "thm",
    "essence": "Trung bình của bình phương trừ bình phương của trung bình.",
    "steps": [
     {
      "t": "(x_i - \\bar x)^2 = x_i^2 - 2\\bar x\\,x_i + \\bar x^2",
      "x": "Khai triển."
     },
     {
      "t": "s^2 = \\frac1n\\sum x_i^2 - 2\\bar x\\cdot\\frac1n\\sum x_i + \\bar x^2",
      "x": "Lấy trung bình từng hạng tử."
     },
     {
      "t": "= \\overline{x^2} - 2\\bar x\\cdot\\bar x + \\bar x^2 = \\overline{x^2} - \\bar x^2",
      "x": "Vì \\(\\frac1n\\sum x_i = \\bar x\\)."
     }
    ]
   },
   {
    "name": "Giá trị ngoại lệ",
    "tex": "x > Q_3 + 1{,}5\\Delta_Q \\ \\text{hoặc}\\ x < Q_1 - 1{,}5\\Delta_Q",
    "kind": "rule",
    "essence": "Quy ước: giá trị nằm quá xa phần giữa (hơn 1,5 lần độ trải của phần giữa) bị coi là bất thường."
   }
  ]
 },
 "10-15": {
  "hint": "Với mỗi giờ trong ngày, nhiệt độ chỉ có một giá trị. Điều đó có đúng với mọi bảng số liệu không? Thử nghĩ trường hợp một giờ có hai nhiệt độ khác nhau.",
  "intro": "Hàm số là cách mô tả một đại lượng phụ thuộc vào đại lượng khác. Ta làm rõ định nghĩa, tập xác định và cách nhận ra đồng biến, nghịch biến bằng tỉ số.",
  "cards": [
   {
    "name": "Hàm số",
    "tex": "x \\in D \\mapsto y = f(x)\\ \\text{duy nhất}",
    "kind": "def",
    "essence": "Điều cốt lõi là \"mỗi \\(x\\) cho đúng một \\(y\\)\". Một \\(x\\) mà cho hai \\(y\\) thì không phải hàm số.",
    "steps": [
     {
      "x": "Trên đồ thị: mọi đường thẳng đứng cắt đồ thị nhiều nhất tại một điểm."
     },
     {
      "x": "Tập xác định \\(D\\): các \\(x\\) làm biểu thức có nghĩa (mẫu khác 0, biểu thức dưới căn không âm)."
     }
    ]
   },
   {
    "name": "Đồng biến, nghịch biến",
    "tex": "x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)",
    "kind": "def",
    "essence": "Đồng biến là \\(x\\) tăng thì \\(y\\) tăng, đồ thị đi lên từ trái sang phải."
   },
   {
    "name": "Xét bằng tỉ số",
    "tex": "\\frac{f(x_2) - f(x_1)}{x_2 - x_1} > 0 \\Rightarrow \\text{đồng biến}",
    "kind": "derived",
    "essence": "Tử và mẫu cùng dấu nghĩa là \\(x\\) và \\(y\\) thay đổi cùng chiều.",
    "steps": [
     {
      "x": "Lấy \\(x_1 \\ne x_2\\) bất kì trong khoảng."
     },
     {
      "x": "Tỉ số dương với mọi cặp: \\(x_1 < x_2\\) thì \\(f(x_1) < f(x_2)\\), hàm đồng biến."
     },
     {
      "x": "Tỉ số âm với mọi cặp: hàm nghịch biến."
     },
     {
      "x": "Ví dụ \\(f(x) = 2x + 1\\): tỉ số bằng \\(2 > 0\\), đồng biến trên \\(\\mathbb R\\)."
     }
    ]
   }
  ]
 },
 "10-16": {
  "hint": "Quỹ đạo quả bóng lên cao nhất rồi rơi xuống. Điểm cao nhất có tính được từ công thức độ cao không, mà không cần vẽ?",
  "intro": "Mọi tính chất của parabol (đỉnh, trục đối xứng, khoảng đồng biến) đều suy ra từ một phép biến đổi: thêm bớt để có bình phương đúng.",
  "cards": [
   {
    "name": "Dạng chính tắc",
    "tex": "y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}",
    "kind": "thm",
    "essence": "Viết lại để \\(x\\) chỉ xuất hiện trong một bình phương. Khi đó đọc ngay được đỉnh.",
    "steps": [
     {
      "t": "y = a\\left(x^2 + \\frac ba x\\right) + c",
      "x": "Đặt \\(a\\) ra ngoài."
     },
     {
      "t": "x^2 + \\frac ba x = \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2}",
      "x": "Thêm bớt để có bình phương đúng."
     },
     {
      "t": "y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a}",
      "x": "Rút gọn, với \\(\\Delta = b^2 - 4ac\\)."
     }
    ]
   },
   {
    "name": "Đỉnh và giá trị lớn nhất, nhỏ nhất",
    "tex": "I\\left(-\\frac{b}{2a};\\,-\\frac{\\Delta}{4a}\\right)",
    "kind": "derived",
    "essence": "Bình phương luôn không âm và bằng 0 tại một điểm duy nhất.",
    "steps": [
     {
      "x": "\\(\\left(x + \\frac{b}{2a}\\right)^2 \\ge 0\\), bằng 0 khi \\(x = -\\frac{b}{2a}\\)."
     },
     {
      "x": "\\(a > 0\\): \\(y \\ge -\\frac{\\Delta}{4a}\\), nhỏ nhất tại đỉnh. Parabol quay lên."
     },
     {
      "x": "\\(a < 0\\): \\(y \\le -\\frac{\\Delta}{4a}\\), lớn nhất tại đỉnh. Parabol quay xuống."
     }
    ]
   },
   {
    "name": "Trục đối xứng",
    "tex": "x = -\\frac{b}{2a}",
    "kind": "derived",
    "essence": "Hai điểm cách đều trục cho cùng một giá trị \\(y\\).",
    "steps": [
     {
      "x": "Thay \\(x = -\\frac{b}{2a} + t\\) và \\(x = -\\frac{b}{2a} - t\\) vào dạng chính tắc: cả hai cho \\(at^2 - \\frac{\\Delta}{4a}\\)."
     }
    ]
   },
   {
    "name": "Khoảng đồng biến, nghịch biến",
    "tex": "a > 0:\\ \\searrow \\text{ trên } \\left(-\\infty;\\,-\\tfrac{b}{2a}\\right),\\ \\nearrow \\text{ trên } \\left(-\\tfrac{b}{2a};\\,+\\infty\\right)",
    "kind": "derived",
    "essence": "Đi về phía đỉnh thì bình phương nhỏ dần, rời xa đỉnh thì lớn dần."
   }
  ]
 },
 "10-17": {
  "hint": "Lợi nhuận âm hay dương tùy giá bán. Thử vài giá: lợi nhuận đổi dấu ở đâu? Giữa hai chỗ đổi dấu thì sao?",
  "intro": "Định lí về dấu của tam thức bậc hai không phải để học thuộc: nó đọc thẳng ra từ dạng phân tích nhân tử, hoặc từ dạng chính tắc.",
  "cards": [
   {
    "name": "Trường hợp \\(\\Delta > 0\\)",
    "tex": "f(x) = a(x - x_1)(x - x_2)",
    "kind": "thm",
    "essence": "Ngoài khoảng hai nghiệm, hai thừa số cùng dấu nên \\(f\\) cùng dấu \\(a\\). Trong khoảng, hai thừa số trái dấu nên \\(f\\) trái dấu \\(a\\).",
    "steps": [
     {
      "x": "Có hai nghiệm \\(x_1 < x_2\\) nên \\(f(x) = a(x - x_1)(x - x_2)\\)."
     },
     {
      "x": "\\(x < x_1\\): cả hai thừa số âm, tích dương, \\(f\\) cùng dấu \\(a\\)."
     },
     {
      "x": "\\(x_1 < x < x_2\\): thừa số đầu dương, thừa số sau âm, \\(f\\) trái dấu \\(a\\)."
     },
     {
      "x": "\\(x > x_2\\): cả hai dương, \\(f\\) cùng dấu \\(a\\). Ghi nhớ: trong trái, ngoài cùng."
     }
    ]
   },
   {
    "name": "Trường hợp \\(\\Delta \\le 0\\)",
    "tex": "f(x) = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right]",
    "kind": "thm",
    "essence": "Trong ngoặc là tổng của hai số không âm, nên \\(f\\) luôn cùng dấu \\(a\\).",
    "steps": [
     {
      "x": "Viết dạng chính tắc như Bài 16."
     },
     {
      "x": "\\(\\Delta < 0\\): \\(-\\frac{\\Delta}{4a^2} > 0\\), ngoặc luôn dương, \\(f\\) cùng dấu \\(a\\) với mọi \\(x\\)."
     },
     {
      "x": "\\(\\Delta = 0\\): ngoặc bằng \\(\\left(x + \\frac{b}{2a}\\right)^2\\), chỉ bằng 0 tại \\(x = -\\frac{b}{2a}\\)."
     }
    ]
   },
   {
    "name": "Luôn dương với mọi x",
    "tex": "f(x) > 0\\ \\forall x \\Leftrightarrow a > 0,\\ \\Delta < 0",
    "kind": "derived",
    "essence": "Muốn không bao giờ đổi dấu thì không được có hai nghiệm, và dấu chung phải là dấu dương.",
    "when": "Bài tìm tham số để bất phương trình nghiệm đúng với mọi \\(x\\)."
   }
  ]
 },
 "10-18": {
  "hint": "Trong \\(\\sqrt{f(x)} = g(x)\\), vế trái không bao giờ âm. Vậy vế phải phải thỏa điều gì? Bình phương hai vế có làm mất điều kiện đó không?",
  "intro": "Cách giải của bài là bình phương để mất căn. Ta chứng minh vì sao làm vậy đúng, và vì sao bắt buộc phải thử lại hoặc đặt điều kiện.",
  "cards": [
   {
    "name": "Phép bình phương",
    "tex": "\\sqrt{f(x)} = g(x) \\Leftrightarrow \\begin{cases} g(x) \\ge 0 \\\\ f(x) = g^2(x) \\end{cases}",
    "kind": "thm",
    "essence": "Bình phương hai vế chỉ an toàn khi hai vế cùng không âm. Vế trái là căn nên luôn không âm; vế phải phải được đòi hỏi không âm.",
    "steps": [
     {
      "x": "Nếu \\(\\sqrt{f} = g\\) thì \\(g \\ge 0\\) và \\(f = g^2\\) (bình phương hai vế bằng nhau)."
     },
     {
      "x": "Ngược lại, \\(g \\ge 0\\) và \\(f = g^2\\) thì \\(f \\ge 0\\) và \\(\\sqrt f = \\sqrt{g^2} = |g| = g\\)."
     },
     {
      "x": "Nếu bỏ điều kiện \\(g \\ge 0\\), phương trình \\(f = g^2\\) còn chứa nghiệm của \\(\\sqrt f = -g\\): đó là nghiệm ngoại lai."
     }
    ]
   },
   {
    "name": "Hai căn bằng nhau",
    "tex": "\\sqrt{f(x)} = \\sqrt{g(x)} \\Leftrightarrow \\begin{cases} g(x) \\ge 0 \\\\ f(x) = g(x) \\end{cases}",
    "kind": "derived",
    "essence": "Hai căn bằng nhau khi hai biểu thức dưới căn bằng nhau và không âm. Chỉ cần kiểm một biểu thức vì chúng bằng nhau."
   }
  ]
 },
 "10-19": {
  "hint": "Một đường thẳng được xác định khi biết một điểm nó đi qua và thêm một thông tin về hướng. Thông tin về hướng có thể cho theo những cách nào?",
  "intro": "Hai cách viết phương trình đường thẳng đến từ hai cách mô tả hướng: một vectơ dọc theo đường (chỉ phương) hoặc một vectơ vuông góc với đường (pháp tuyến).",
  "cards": [
   {
    "name": "Phương trình tham số",
    "tex": "\\begin{cases} x = x_0 + u_1t \\\\ y = y_0 + u_2t \\end{cases}",
    "kind": "derived",
    "essence": "Đứng ở \\(M_0\\), đi dọc theo \\(\\vec u\\) một đoạn \\(t\\) lần thì tới được mọi điểm của đường thẳng.",
    "steps": [
     {
      "x": "\\(M\\) thuộc đường thẳng \\(\\Leftrightarrow \\overrightarrow{M_0M}\\) cùng phương \\(\\vec u\\)."
     },
     {
      "t": "\\Leftrightarrow \\overrightarrow{M_0M} = t\\vec u",
      "x": "Điều kiện cùng phương (Bài 9)."
     },
     {
      "x": "Viết theo tọa độ: \\(x - x_0 = tu_1\\), \\(y - y_0 = tu_2\\)."
     }
    ]
   },
   {
    "name": "Phương trình tổng quát",
    "tex": "a(x - x_0) + b(y - y_0) = 0",
    "kind": "derived",
    "essence": "Mọi điểm \\(M\\) của đường thẳng tạo với \\(M_0\\) một vectơ vuông góc với pháp tuyến.",
    "steps": [
     {
      "x": "\\(M\\) thuộc đường thẳng \\(\\Leftrightarrow \\overrightarrow{M_0M} \\perp \\vec n\\)."
     },
     {
      "t": "\\Leftrightarrow \\vec n\\cdot\\overrightarrow{M_0M} = 0 \\Leftrightarrow a(x - x_0) + b(y - y_0) = 0",
      "x": "Biểu thức tọa độ của tích vô hướng (Bài 11)."
     },
     {
      "x": "Đặt \\(c = -ax_0 - by_0\\) được dạng \\(ax + by + c = 0\\)."
     }
    ]
   },
   {
    "name": "Từ pháp tuyến sang chỉ phương",
    "tex": "\\vec n = (a;\\,b) \\Rightarrow \\vec u = (-b;\\,a)",
    "kind": "derived",
    "essence": "Vectơ chỉ phương phải vuông góc với pháp tuyến.",
    "steps": [
     {
      "t": "(a;\\,b)\\cdot(-b;\\,a) = -ab + ba = 0",
      "x": ""
     }
    ]
   },
   {
    "name": "Hệ số góc",
    "tex": "k = \\frac{u_2}{u_1} = -\\frac{a}{b}",
    "kind": "derived",
    "essence": "Hệ số góc là \"đi ngang 1 đơn vị thì lên bao nhiêu\", chính là tỉ số hai tọa độ của vectơ chỉ phương.",
    "steps": [
     {
      "x": "Từ \\(ax + by + c = 0\\) với \\(b \\ne 0\\): \\(y = -\\frac ab x - \\frac cb\\)."
     }
    ]
   }
  ]
 },
 "10-20": {
  "hint": "Hai đường thẳng trên mặt phẳng cắt nhau ở bao nhiêu điểm thì có thể có? Số giao điểm liên quan gì đến hệ hai phương trình của chúng?",
  "intro": "Vị trí tương đối, góc và khoảng cách đều được tính từ vectơ pháp tuyến. Công thức khoảng cách là kết quả quan trọng nhất cần chứng minh.",
  "cards": [
   {
    "name": "Vị trí tương đối",
    "tex": "a_1b_2 - a_2b_1 \\ne 0 \\Leftrightarrow \\text{cắt nhau}",
    "kind": "thm",
    "essence": "Giao điểm là nghiệm chung của hai phương trình. Hai pháp tuyến không cùng phương thì hệ có đúng một nghiệm.",
    "steps": [
     {
      "x": "Số giao điểm bằng số nghiệm của hệ hai phương trình."
     },
     {
      "x": "Hệ có nghiệm duy nhất khi \\(a_1b_2 - a_2b_1 \\ne 0\\), tức hai pháp tuyến không cùng phương (Bài 10)."
     },
     {
      "x": "Pháp tuyến cùng phương: hai đường song song hoặc trùng; thử một điểm của đường này trên đường kia để phân biệt."
     }
    ]
   },
   {
    "name": "Góc giữa hai đường thẳng",
    "tex": "\\cos\\varphi = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}",
    "kind": "derived",
    "essence": "Góc giữa hai đường bằng hoặc bù với góc giữa hai pháp tuyến. Lấy trị tuyệt đối để luôn được góc không tù.",
    "steps": [
     {
      "x": "Quay đường thẳng \\(90^\\circ\\) thì pháp tuyến cũng quay \\(90^\\circ\\), nên góc giữa hai pháp tuyến bằng góc giữa hai đường hoặc bù với nó."
     },
     {
      "x": "Góc giữa hai đường từ \\(0^\\circ\\) đến \\(90^\\circ\\) nên cos không âm: lấy trị tuyệt đối."
     }
    ]
   },
   {
    "name": "Khoảng cách từ điểm đến đường thẳng",
    "tex": "d(M_0, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}",
    "kind": "thm",
    "essence": "Khoảng cách là độ dài hình chiếu của một vectơ nối \\(M_0\\) với đường thẳng lên phương pháp tuyến.",
    "steps": [
     {
      "x": "Lấy \\(M\\) bất kì trên \\(\\Delta\\): \\(ax_M + by_M + c = 0\\)."
     },
     {
      "x": "Khoảng cách bằng độ dài hình chiếu của \\(\\overrightarrow{MM_0}\\) lên phương \\(\\vec n\\): \\(d = \\frac{|\\vec n\\cdot\\overrightarrow{MM_0}|}{|\\vec n|}\\)."
     },
     {
      "t": "\\vec n\\cdot\\overrightarrow{MM_0} = a(x_0 - x_M) + b(y_0 - y_M) = ax_0 + by_0 + c",
      "x": "Vì \\(-ax_M - by_M = c\\)."
     },
     {
      "x": "Chia cho \\(|\\vec n| = \\sqrt{a^2 + b^2}\\)."
     }
    ]
   }
  ]
 },
 "10-21": {
  "hint": "Đường tròn là tập các điểm cách tâm một khoảng không đổi. Nếu viết khoảng cách đó bằng tọa độ thì được hệ thức gì?",
  "intro": "Phương trình đường tròn chỉ là công thức khoảng cách viết cho mọi điểm cách tâm đúng \\(R\\). Từ đó suy ra dạng khai triển và phương trình tiếp tuyến.",
  "cards": [
   {
    "name": "Phương trình chính tắc",
    "tex": "(x - a)^2 + (y - b)^2 = R^2",
    "kind": "derived",
    "essence": "Mỗi điểm \\(M\\) của đường tròn cách tâm \\(I\\) đúng \\(R\\).",
    "steps": [
     {
      "t": "M \\in (C) \\Leftrightarrow IM = R \\Leftrightarrow IM^2 = R^2",
      "x": "Hai vế không âm nên bình phương tương đương."
     },
     {
      "t": "IM^2 = (x - a)^2 + (y - b)^2",
      "x": "Công thức khoảng cách (Bài 10)."
     }
    ]
   },
   {
    "name": "Dạng khai triển",
    "tex": "x^2 + y^2 - 2ax - 2by + c = 0",
    "kind": "thm",
    "essence": "Không phải phương trình nào có dạng này cũng là đường tròn: vế phải sau khi gom bình phương phải dương.",
    "steps": [
     {
      "t": "(x - a)^2 + (y - b)^2 = a^2 + b^2 - c",
      "x": "Gom lại thành bình phương."
     },
     {
      "x": "Là đường tròn khi \\(a^2 + b^2 - c > 0\\), khi đó \\(R = \\sqrt{a^2 + b^2 - c}\\)."
     },
     {
      "x": "Bằng 0: chỉ một điểm \\(I\\). Âm: không có điểm nào."
     }
    ]
   },
   {
    "name": "Tiếp tuyến tại một điểm",
    "tex": "(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0",
    "kind": "derived",
    "essence": "Tiếp tuyến vuông góc với bán kính tại tiếp điểm, nên \\(\\overrightarrow{IM_0}\\) là pháp tuyến.",
    "steps": [
     {
      "x": "Pháp tuyến \\(\\overrightarrow{IM_0} = (x_0 - a;\\,y_0 - b)\\), đi qua \\(M_0\\)."
     },
     {
      "x": "Thay vào dạng \\(a(x - x_0) + b(y - y_0) = 0\\) của Bài 19."
     }
    ],
    "when": "Đường thẳng tiếp xúc đường tròn khi và chỉ khi khoảng cách từ tâm tới nó bằng \\(R\\)."
   }
  ]
 },
 "10-22": {
  "hint": "Buộc hai đầu sợi dây vào hai cái đinh rồi căng dây bằng bút chì, kéo bút một vòng: em vẽ được đường gì? Tổng hai khoảng cách từ bút tới hai đinh có thay đổi không?",
  "intro": "Mỗi đường conic được định nghĩa bằng một tính chất khoảng cách. Phương trình chính tắc có được khi viết tính chất đó bằng tọa độ rồi rút gọn.",
  "cards": [
   {
    "name": "Elip",
    "tex": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\ b^2 = a^2 - c^2",
    "kind": "thm",
    "essence": "Tổng hai khoảng cách tới hai tiêu điểm không đổi bằng \\(2a\\).",
    "steps": [
     {
      "x": "Đặt \\(F_1(-c;\\,0)\\), \\(F_2(c;\\,0)\\). Điều kiện: \\(MF_1 + MF_2 = 2a\\)."
     },
     {
      "t": "MF_1^2 - MF_2^2 = (x + c)^2 - (x - c)^2 = 4cx",
      "x": "Hiệu hai bình phương."
     },
     {
      "t": "MF_1 - MF_2 = \\frac{4cx}{2a} = \\frac{2cx}{a}",
      "x": "Chia cho \\(MF_1 + MF_2 = 2a\\)."
     },
     {
      "t": "MF_1 = a + \\frac{cx}{a}",
      "x": "Cộng với \\(MF_1 + MF_2 = 2a\\) rồi chia đôi."
     },
     {
      "x": "Bình phương \\(MF_1^2 = (x + c)^2 + y^2 = \\left(a + \\frac{cx}{a}\\right)^2\\), rút gọn được \\(\\frac{x^2}{a^2} + \\frac{y^2}{a^2 - c^2} = 1\\)."
     }
    ]
   },
   {
    "name": "Hypebol",
    "tex": "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1,\\ b^2 = c^2 - a^2",
    "kind": "thm",
    "essence": "Hiệu (lấy trị tuyệt đối) hai khoảng cách tới hai tiêu điểm không đổi bằng \\(2a\\).",
    "steps": [
     {
      "x": "Điều kiện \\(|MF_1 - MF_2| = 2a\\), với \\(a < c\\)."
     },
     {
      "x": "Làm như elip: \\(MF_1^2 - MF_2^2 = 4cx\\), lần này chia cho hiệu được tổng."
     },
     {
      "x": "Rút gọn được \\(\\frac{x^2}{a^2} - \\frac{y^2}{c^2 - a^2} = 1\\). Vì \\(a < c\\) nên \\(c^2 - a^2 > 0\\)."
     }
    ]
   },
   {
    "name": "Parabol",
    "tex": "y^2 = 2px",
    "kind": "thm",
    "essence": "Cách đều một điểm (tiêu điểm) và một đường thẳng (đường chuẩn).",
    "steps": [
     {
      "x": "\\(F\\left(\\frac p2;\\,0\\right)\\), đường chuẩn \\(x = -\\frac p2\\). Điều kiện \\(MF = d(M, \\Delta)\\)."
     },
     {
      "t": "\\left(x - \\frac p2\\right)^2 + y^2 = \\left(x + \\frac p2\\right)^2",
      "x": "Bình phương hai vế."
     },
     {
      "t": "y^2 = 2px",
      "x": "Khai triển, các số hạng \\(x^2\\) và \\(\\frac{p^2}{4}\\) triệt tiêu."
     }
    ]
   }
  ]
 },
 "10-23": {
  "hint": "Đi từ nhà tới trường có hai cách: đi bộ hoặc đi xe. Còn nếu phải qua hai chặng, mỗi chặng có vài cách, thì cách đếm có giống nhau không?",
  "intro": "Hai quy tắc đếm đều xuất phát từ việc liệt kê có tổ chức. Ta xem vì sao một trường hợp thì cộng, còn nối tiếp nhau thì nhân.",
  "cards": [
   {
    "name": "Quy tắc cộng",
    "tex": "m + n",
    "kind": "thm",
    "essence": "Các cách của hai phương án không trùng nhau, nên tổng số cách là gộp hai danh sách rời nhau.",
    "steps": [
     {
      "x": "Danh sách cách của phương án 1 có \\(m\\) mục, phương án 2 có \\(n\\) mục."
     },
     {
      "x": "Không mục nào trùng nhau, nên gộp lại có \\(m + n\\) mục."
     },
     {
      "x": "Nếu có mục trùng thì phải trừ đi, như công thức \\(n(A \\cup B)\\) ở Bài 2."
     }
    ]
   },
   {
    "name": "Quy tắc nhân",
    "tex": "m \\cdot n",
    "kind": "thm",
    "essence": "Mỗi cách làm công đoạn 1 mở ra \\(n\\) cách làm công đoạn 2. Có \\(m\\) lần như vậy.",
    "steps": [
     {
      "x": "Vẽ sơ đồ cây: gốc tỏa ra \\(m\\) nhánh cho công đoạn 1."
     },
     {
      "x": "Mỗi nhánh tỏa tiếp \\(n\\) nhánh cho công đoạn 2."
     },
     {
      "x": "Số lá: \\(n + n + \\cdots + n\\) (\\(m\\) lần) \\(= m\\cdot n\\)."
     }
    ]
   },
   {
    "name": "Thứ tự xử lí",
    "tex": "\\text{bước có điều kiện làm trước}",
    "kind": "rule",
    "essence": "Nếu làm bước tự do trước, số cách của bước có điều kiện sẽ thay đổi tùy lựa chọn trước đó, không nhân được nữa.",
    "when": "Đếm số có các chữ số khác nhau, chẵn, chia hết...: chọn chữ số cuối (hay chữ số đầu khác 0) trước."
   }
  ]
 },
 "10-24": {
  "hint": "Chọn 3 bạn đi thi, và chọn 3 bạn làm lớp trưởng, lớp phó, thủ quỹ: hai việc này có cùng số cách không? Điều gì khác nhau?",
  "intro": "Cả ba công thức hoán vị, chỉnh hợp, tổ hợp đều suy ra từ quy tắc nhân. Điểm khác nhau duy nhất là thứ tự có quan trọng hay không.",
  "cards": [
   {
    "name": "Hoán vị",
    "tex": "P_n = n!",
    "kind": "thm",
    "essence": "Xếp \\(n\\) người vào \\(n\\) chỗ: chỗ đầu có \\(n\\) lựa chọn, chỗ sau ít đi một.",
    "steps": [
     {
      "x": "Chỗ 1: \\(n\\) cách. Chỗ 2: \\(n - 1\\) cách (bỏ người đã xếp). ... Chỗ cuối: 1 cách."
     },
     {
      "x": "Quy tắc nhân: \\(n(n - 1)\\cdots 1 = n!\\)."
     }
    ]
   },
   {
    "name": "Chỉnh hợp",
    "tex": "A_n^k = \\frac{n!}{(n - k)!}",
    "kind": "thm",
    "essence": "Chọn có thứ tự \\(k\\) người: chỉ xếp \\(k\\) chỗ đầu.",
    "steps": [
     {
      "t": "A_n^k = n(n - 1)\\cdots(n - k + 1)",
      "x": "Quy tắc nhân cho \\(k\\) chỗ."
     },
     {
      "x": "Nhân và chia cho \\((n - k)!\\) để viết gọn thành \\(\\frac{n!}{(n - k)!}\\)."
     }
    ]
   },
   {
    "name": "Tổ hợp",
    "tex": "C_n^k = \\frac{n!}{k!\\,(n - k)!}",
    "kind": "thm",
    "essence": "Mỗi nhóm \\(k\\) người (không thứ tự) xếp được \\(k!\\) cách thành chỉnh hợp. Chia cho \\(k!\\) để bỏ phần thứ tự.",
    "steps": [
     {
      "x": "Lập một chỉnh hợp = chọn nhóm \\(k\\) người, rồi xếp thứ tự nhóm đó."
     },
     {
      "t": "A_n^k = C_n^k\\cdot k!",
      "x": "Quy tắc nhân."
     },
     {
      "t": "C_n^k = \\frac{A_n^k}{k!} = \\frac{n!}{k!\\,(n - k)!}",
      "x": ""
     }
    ]
   },
   {
    "name": "Tính chất đối xứng",
    "tex": "C_n^k = C_n^{n-k}",
    "kind": "derived",
    "essence": "Chọn \\(k\\) người đi cũng là chọn \\(n - k\\) người ở lại.",
    "steps": [
     {
      "x": "Mỗi cách chọn nhóm đi ứng đúng một cách chọn nhóm ở lại."
     },
     {
      "x": "Hoặc thay \\(k\\) bởi \\(n - k\\) trong công thức: mẫu số không đổi."
     }
    ]
   }
  ]
 },
 "10-25": {
  "hint": "Khai triển \\((a + b)^2\\), \\((a + b)^3\\) em đã biết. Các hệ số 1, 2, 1 và 1, 3, 3, 1 có liên quan gì đến số cách chọn không?",
  "intro": "Công thức nhị thức Newton là quy tắc đếm áp dụng vào phép nhân đa thức: hệ số chính là số cách chọn.",
  "cards": [
   {
    "name": "Nhị thức Newton",
    "tex": "(a + b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k}b^k",
    "kind": "thm",
    "essence": "Nhân \\(n\\) ngoặc \\((a + b)\\), mỗi số hạng có được bằng cách lấy từ mỗi ngoặc \\(a\\) hoặc \\(b\\).",
    "steps": [
     {
      "t": "(a + b)^n = (a + b)(a + b)\\cdots(a + b)",
      "x": "\\(n\\) ngoặc."
     },
     {
      "x": "Khai triển: mỗi số hạng là tích \\(n\\) chữ, mỗi ngoặc góp một chữ \\(a\\) hoặc \\(b\\)."
     },
     {
      "x": "Số hạng \\(a^{n-k}b^k\\) xuất hiện khi chọn \\(b\\) ở đúng \\(k\\) ngoặc: có \\(C_n^k\\) cách chọn."
     },
     {
      "x": "Vậy hệ số của \\(a^{n-k}b^k\\) là \\(C_n^k\\)."
     }
    ]
   },
   {
    "name": "Số hạng tổng quát",
    "tex": "T_{k+1} = C_n^k a^{n-k}b^k",
    "kind": "derived",
    "essence": "Số hạng thứ \\(k + 1\\) ứng với việc chọn \\(b\\) ở \\(k\\) ngoặc (đếm từ \\(k = 0\\)).",
    "when": "Tìm hệ số của một lũy thừa: viết \\(T_{k+1}\\), gom số mũ của \\(x\\), cho bằng số mũ cần tìm."
   },
   {
    "name": "Tổng các hệ số",
    "tex": "C_n^0 + C_n^1 + \\cdots + C_n^n = 2^n",
    "kind": "derived",
    "essence": "Thay \\(a = b = 1\\) vào công thức.",
    "steps": [
     {
      "t": "(1 + 1)^n = \\sum C_n^k",
      "x": "Mỗi số hạng thành đúng hệ số của nó."
     }
    ]
   }
  ]
 },
 "10-26": {
  "hint": "Gieo một con xúc xắc cân đối, mặt 6 và mặt 1 có khả năng xuất hiện như nhau không? Nếu như nhau thì khả năng ra số chẵn nên là bao nhiêu?",
  "intro": "Định nghĩa cổ điển dựa trên một giả thiết: các kết quả đồng khả năng. Từ đó ta chứng minh các tính chất của xác suất.",
  "cards": [
   {
    "name": "Định nghĩa cổ điển",
    "tex": "P(A) = \\frac{n(A)}{n(\\Omega)}",
    "kind": "def",
    "essence": "Khi mọi kết quả có khả năng như nhau, mỗi kết quả chiếm phần \\(\\frac{1}{n(\\Omega)}\\), và \\(A\\) gồm \\(n(A)\\) phần như vậy.",
    "steps": [
     {
      "x": "Không gian mẫu có \\(n(\\Omega)\\) kết quả đồng khả năng."
     },
     {
      "x": "Mỗi kết quả có xác suất \\(\\frac{1}{n(\\Omega)}\\)."
     },
     {
      "x": "Biến cố \\(A\\) gồm \\(n(A)\\) kết quả nên \\(P(A) = \\frac{n(A)}{n(\\Omega)}\\)."
     }
    ]
   },
   {
    "name": "Tính chất",
    "tex": "0 \\le P(A) \\le 1,\\ P(\\Omega) = 1,\\ P(\\varnothing) = 0",
    "kind": "derived",
    "essence": "\\(A\\) là tập con của \\(\\Omega\\) nên \\(0 \\le n(A) \\le n(\\Omega)\\)."
   },
   {
    "name": "Biến cố đối",
    "tex": "P(\\overline A) = 1 - P(A)",
    "kind": "thm",
    "essence": "\\(A\\) và \\(\\overline A\\) chia không gian mẫu thành hai phần không chung nhau.",
    "steps": [
     {
      "t": "n(A) + n(\\overline A) = n(\\Omega)",
      "x": "\\(\\overline A = \\Omega \\setminus A\\)."
     },
     {
      "x": "Chia hai vế cho \\(n(\\Omega)\\): \\(P(A) + P(\\overline A) = 1\\)."
     }
    ],
    "when": "Biến cố \"ít nhất một\" thường dễ tính qua biến cố đối \"không có cái nào\"."
   }
  ]
 },
 "10-27": {
  "hint": "Rút hai lá bài cùng lúc, hay rút lần lượt rồi trả lại: không gian mẫu có cùng số phần tử không? Cách lấy ảnh hưởng gì đến cách đếm?",
  "intro": "Bài này không có công thức mới mà là cách chọn đúng công cụ đếm. Ta giải thích vì sao mỗi cách lấy ứng với một công thức.",
  "cards": [
   {
    "name": "Chọn công cụ đếm",
    "tex": "C_n^k,\\ A_n^k,\\ n^k",
    "kind": "rule",
    "essence": "Cách lấy quyết định thứ tự có quan trọng không và phần tử có được lặp lại không.",
    "steps": [
     {
      "x": "Lấy đồng thời: không có thứ tự, không lặp: \\(C_n^k\\)."
     },
     {
      "x": "Lấy lần lượt, không hoàn lại: có thứ tự, không lặp: \\(A_n^k\\)."
     },
     {
      "x": "Lấy lần lượt, có hoàn lại: mỗi lần đều có \\(n\\) khả năng, quy tắc nhân cho \\(n^k\\)."
     }
    ]
   },
   {
    "name": "Tử và mẫu đếm cùng cách",
    "tex": "P(A) = \\frac{n(A)}{n(\\Omega)}",
    "kind": "rule",
    "essence": "Nếu mẫu đếm có thứ tự mà tử không, tỉ số sai. Phải đếm tử trong đúng không gian mẫu đã chọn."
   },
   {
    "name": "Biến cố đối cho \"ít nhất một\"",
    "tex": "P(A) = 1 - P(\\overline A)",
    "kind": "derived",
    "essence": "\"Ít nhất một\" gồm nhiều trường hợp, còn biến cố đối \"không có cái nào\" chỉ có một trường hợp."
   }
  ]
 }
};
