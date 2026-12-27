// Ngân hàng 90 câu hỏi Phần 1: Tế bào & Đa dạng sinh học
// Đã kiểm duyệt khoa học 100% — phủ kín 4 mục chính thức PTNK 2026–2027 & 7 hình/biểu đồ SVG.

const TOPICS = [
  {
    "id": "muc1",
    "num": "Mục 1",
    "title": "Khái niệm, Chu kì tế bào & Nguyên phân",
    "desc": "Học thuyết tế bào, tỉ lệ S/V, pha G1–S–G2–M, 4 kì nguyên phân & đồ thị DNA."
  },
  {
    "id": "muc2",
    "num": "Mục 2",
    "title": "Thành phần hóa học & Cấu tạo tế bào",
    "desc": "Nước, nguyên tố, 4 đại phân tử, Nhân sơ vs. Nhân thực, 10 bào quan, TV vs. ĐV."
  },
  {
    "id": "muc3",
    "num": "Mục 3",
    "title": "Trao đổi chất, Thẩm thấu, Enzyme & Năng lượng",
    "desc": "Vận chuyển màng, co/phản co nguyên sinh, enzyme, quang hợp, hô hấp & lên men."
  },
  {
    "id": "muc4",
    "num": "Mục 4",
    "title": "Đa dạng sinh học & 5 giới sinh vật",
    "desc": "Phân loại, Virus vs. Vi khuẩn, 5 giới sinh vật, tiến hóa TV–ĐV & bảo tồn."
  }
];

const QUESTIONS = [
  {
    "id": "q1",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Học thuyết tế bào",
    "text": "Nội dung nào sau đây KHÔNG thuộc 3 nội dung cốt lõi của Học thuyết tế bào hiện đại?",
    "options": [
      "Mọi sinh vật sống đều được cấu tạo từ một hoặc nhiều tế bào.",
      "Tế bào là đơn vị cấu tạo và đơn vị chức năng cơ bản của cơ thể sống.",
      "Các tế bào mới được sinh ra tự phát từ các chất vô cơ trong môi trường.",
      "Các tế bào mới chỉ được sinh ra từ tế bào có trước thông qua phân chia tế bào."
    ],
    "answer": 2,
    "explanation": "Học thuyết tế bào khẳng định mọi tế bào mới đều sinh ra từ tế bào có trước nhờ phân chia tế bào, không sinh ra tự phát từ chất vô cơ.",
    "tip": "Nhớ 3 trụ cột: Cấu tạo từ TB — Hoạt động sống ở TB — TB mới từ TB cũ."
  },
  {
    "id": "q2",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Đơn bào vs. Đa bào",
    "text": "Điểm khác biệt cơ bản nhất giữa sinh vật đa bào (như cây xanh, con người) và sinh vật đơn bào (như trùng giày, vi khuẩn) là gì?",
    "options": [
      "Sinh vật đa bào không cần trao đổi chất với môi trường.",
      "Sinh vật đa bào gồm nhiều tế bào có sự biệt hóa (chuyên hóa) thành mô, cơ quan, hệ cơ quan.",
      "Sinh vật đơn bào không có khả năng sinh sản.",
      "Mỗi tế bào của sinh vật đa bào đều phải tự thực hiện toàn bộ mọi chức năng sống."
    ],
    "answer": 1,
    "explanation": "Ở sinh vật đơn bào, 1 tế bào đảm nhiệm mọi chức năng sống; ở sinh vật đa bào, tế bào biệt hóa thành các mô, cơ quan chuyên trách phối hợp với nhau.",
    "tip": "Trật tự cấp tổ chức đa bào: Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể."
  },
  {
    "id": "q3",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Đơn bào & Đa bào",
    "text": "Nhóm sinh vật nào sau đây chỉ gồm toàn các sinh vật ĐƠN BÀO?",
    "options": [
      "Vi khuẩn E. coli, trùng roi xanh, nấm men, trùng giày.",
      "Trùng biến hình, nấm rơm, tảo lục đơn bào, vi khuẩn lactic.",
      "Vi khuẩn lam, cây rêu, trùng sốt rét, nấm men.",
      "Nấm hương, trùng giày, vi khuẩn lao, thủy tức."
    ],
    "answer": 0,
    "explanation": "Vi khuẩn E. coli, trùng roi xanh, nấm men và trùng giày đều là sinh vật đơn bào. Nấm rơm, nấm hương, cây rêu và thủy tức là sinh vật đa bào.",
    "tip": "Bẫy hay gặp: Nấm men là ĐƠN BÀO, còn nấm rơm/nấm hương là ĐA BÀO!"
  },
  {
    "id": "q4",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Tỉ lệ S/V",
    "text": "Tại sao tế bào không thể lớn lên mãi mà khi đạt kích thước nhất định phải phân chia?",
    "options": [
      "Vì màng sinh chất không thể tổng hợp thêm phospholipid.",
      "Vì khi kích thước tăng, thể tích (V) tăng nhanh hơn diện tích bề mặt (S), làm tỉ lệ S/V giảm khiến tế bào khó trao đổi chất hiệu quả.",
      "Vì nhân tế bào sẽ tự vỡ khi đường kính vượt 50 µm.",
      "Vì tế bào lớn không thể thực hiện quang hợp."
    ],
    "answer": 1,
    "explanation": "Khi bán kính tế bào tăng, S tăng theo bình phương còn V tăng theo lập phương → tỉ lệ S/V giảm, tốc độ trao đổi chất qua màng không đủ đáp ứng nhu cầu bên trong.",
    "tip": "Tỉ lệ S/V càng lớn → trao đổi chất càng nhanh (giải thích vì sao vi khuẩn sinh sản cực nhanh)."
  },
  {
    "id": "q5",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Tính toán tỉ lệ S/V",
    "text": "Xét hai tế bào giả định có dạng khối lập phương: Tế bào X cạnh 1 µm và Tế bào Y cạnh 3 µm. Tỉ lệ diện tích bề mặt trên thể tích (S/V) của Tế bào X so với Tế bào Y là:",
    "options": [
      "Bằng nhau.",
      "Lớn gấp 3 lần.",
      "Nhỏ hơn 3 lần.",
      "Lớn gấp 9 lần."
    ],
    "answer": 1,
    "explanation": "Khối lập phương cạnh a có S = 6a², V = a³ → S/V = 6/a. Tế bào X (a = 1) có S/V = 6; Tế bào Y (a = 3) có S/V = 2 → X có S/V lớn gấp 3 lần Y.",
    "tip": "Công thức siêu nhanh cho khối lập phương: S/V = 6/a — cạnh càng nhỏ, S/V càng lớn!"
  },
  {
    "id": "q6",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Các cấp tổ chức",
    "text": "Trong cơ thể thực vật có hoa, chiếc lá xanh và hệ chồi lần lượt thuộc cấp tổ chức nào?",
    "options": [
      "Mô và Cơ quan.",
      "Cơ quan và Hệ cơ quan.",
      "Tế bào và Mô.",
      "Hệ cơ quan và Cơ thể."
    ],
    "answer": 1,
    "explanation": "Lá gồm nhiều loại mô (biểu bì, mô giậu, mô xốp, mô dẫn) phối hợp thực hiện quang hợp → là Cơ quan. Hệ chồi gồm thân, lá, hoa, quả → là Hệ cơ quan.",
    "tip": "Cấu trúc nhiều mô khác nhau cùng làm 1 nhiệm vụ lớn = Cơ quan."
  },
  {
    "id": "q7",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Nguyên phân — Công thức",
    "text": "Từ 3 tế bào sinh dưỡng ban đầu tiến hành nguyên phân liên tiếp 4 lần bình thường, tổng số tế bào con được tạo thành là:",
    "options": [
      "12 tế bào.",
      "24 tế bào.",
      "48 tế bào.",
      "64 tế bào."
    ],
    "answer": 2,
    "explanation": "Áp dụng công thức a × 2^k = 3 × 2^4 = 3 × 16 = 48 tế bào con.",
    "tip": "Cẩn thận đọc kỹ đề: a là số tế bào ban đầu (ở đây a = 3, không phải 1!)."
  },
  {
    "id": "q8",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Nguyên phân — Hàm lượng DNA",
    "text": "Một tế bào sinh dưỡng có hàm lượng DNA ở pha G₁ là 2C, thực hiện 4 lần nguyên phân liên tiếp. Số tế bào con tạo thành và hàm lượng DNA ở pha G₁ của mỗi tế bào con là:",
    "options": [
      "8 tế bào con; mỗi tế bào có 2C.",
      "16 tế bào con; mỗi tế bào có 4C.",
      "16 tế bào con; mỗi tế bào có 2C.",
      "32 tế bào con; mỗi tế bào có 1C."
    ],
    "answer": 2,
    "explanation": "1 × 2^4 = 16 tế bào con. Nguyên phân bảo toàn bộ NST nên mỗi tế bào con đều giống hệt tế bào mẹ ban đầu (2C ở pha G₁).",
    "tip": "Số tế bào tăng theo 2^k nhưng hàm lượng DNA mỗi tế bào con sau nguyên phân KHÔNG đổi (2C)."
  },
  {
    "id": "q9",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Chu kì tế bào",
    "text": "Trình tự đúng của các pha trong một chu kì tế bào nhân thực điển hình là:",
    "options": [
      "G₁ → G₂ → S → M.",
      "G₁ → S → G₂ → M.",
      "S → G₁ → M → G₂.",
      "M → S → G₁ → G₂."
    ],
    "answer": 1,
    "explanation": "Chu kì tế bào gồm Kì trung gian (G₁ → S → G₂) rồi đến Pha phân bào M (Nguyên phân).",
    "tip": "Kì trung gian (G₁ + S + G₂) thường chiếm phần lớn thời gian của chu kì tế bào."
  },
  {
    "id": "q10",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Chu kì tế bào — Pha S",
    "text": "Sự kiện quan trọng nhất diễn ra trong pha S (Synthesis) của kì trung gian là gì?",
    "options": [
      "Hình thành thoi phân bào (thoi vô sắc).",
      "Nhân đôi DNA và nhiễm sắc thể (NST đơn → NST kép gồm 2 chromatid chị em).",
      "Phân chia tế bào chất thành 2 tế bào con.",
      "Màng nhân tiêu biến hoàn toàn."
    ],
    "answer": 1,
    "explanation": "Pha S là pha tổng hợp — thực hiện nhân đôi DNA và NST. Thoi phân bào, tiêu biến màng nhân và chia tế bào chất đều diễn ra ở pha M.",
    "tip": "Nhớ chữ S = Synthesis (tổng hợp / nhân đôi DNA)."
  },
  {
    "id": "q11",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Chuẩn PTNK 2026 (Câu IV)",
    "text": "Một loại thuốc ức chế sự lắp ráp vi ống tạo thoi phân bào (thoi vô sắc). Thuốc này tác động trực tiếp đến pha nào của chu kì tế bào?",
    "options": [
      "Pha G₁.",
      "Pha S.",
      "Pha M (nguyên phân).",
      "Cả pha G₁ và pha S."
    ],
    "answer": 2,
    "explanation": "Thoi phân bào chỉ hình thành ở kì đầu của Pha M để đính vào tâm động và tách các chromatid về 2 cực. Do đó thuốc ức chế thoi phân bào chặn tế bào ở pha M.",
    "tip": "Đề PTNK 2026 Câu IV.4.2 hỏi đúng bẫy này: thoi vô sắc thuộc pha M, KHÔNG phải pha S!"
  },
  {
    "id": "q12",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Đọc biểu đồ DNA chu kì tế bào",
    "text": "Quan sát đồ thị hàm lượng DNA trong 1 tế bào qua một chu kì tế bào. Giai đoạn II là pha nào và vì sao hàm lượng DNA giảm đột ngột từ 4C về 2C ở cuối giai đoạn IV?",
    "options": [
      "Giai đoạn II là pha G₂; giảm về 2C do DNA bị phân hủy.",
      "Giai đoạn II là pha S (nhân đôi DNA); giảm đột ngột về 2C do tế bào phân chia tế bào chất thành 2 tế bào con ở cuối pha M.",
      "Giai đoạn II là pha M; giảm về 2C do màng nhân tiêu biến.",
      "Giai đoạn II là pha G₁; giảm về 2C do các chromatid tách nhau ở kì sau."
    ],
    "answer": 1,
    "explanation": "Đoạn tăng đều 2C → 4C ở giai đoạn II là pha S (nhân đôi DNA). Cuối giai đoạn IV (cuối pha M), tế bào chia tế bào chất tách thành 2 tế bào con nên DNA mỗi tế bào giảm một nửa (4C → 2C).",
    "tip": "Mẹo đọc đồ thị bậc thang DNA: dốc lên = pha S; rơi thẳng đứng = kết thúc pha M.",
    "visual": "<svg viewBox=\"0 0 430 185\" width=\"100%\" style=\"max-width:440px; display:block; margin:0 auto;\">\n  <rect x=\"52\" y=\"18\" width=\"136\" height=\"130\" fill=\"#e8f5e9\" opacity=\"0.7\"/>\n  <rect x=\"188\" y=\"18\" width=\"95\" height=\"130\" fill=\"#e3f2fd\" opacity=\"0.7\"/>\n  <rect x=\"283\" y=\"18\" width=\"54\" height=\"130\" fill=\"#fff8e1\" opacity=\"0.7\"/>\n  <rect x=\"337\" y=\"18\" width=\"38\" height=\"130\" fill=\"#fce4ec\" opacity=\"0.7\"/>\n  <text x=\"120\" y=\"32\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1b5e20\">I</text>\n  <text x=\"235\" y=\"32\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#0d47a1\">II</text>\n  <text x=\"310\" y=\"32\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#b45309\">III</text>\n  <text x=\"356\" y=\"32\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#9d174d\">IV</text>\n  <line x1=\"52\" y1=\"44\" x2=\"395\" y2=\"44\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"52\" y1=\"96\" x2=\"395\" y2=\"96\" stroke=\"#cbd5e1\" stroke-dasharray=\"3,3\"/>\n  <text x=\"45\" y=\"48\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#334155\">4C</text>\n  <text x=\"45\" y=\"100\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"700\" fill=\"#334155\">2C</text>\n  <text x=\"45\" y=\"151\" text-anchor=\"end\" font-size=\"9.5\" fill=\"#64748b\">0</text>\n  <line x1=\"52\" y1=\"148\" x2=\"398\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <line x1=\"52\" y1=\"148\" x2=\"52\" y2=\"14\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polyline points=\"52,96 188,96 283,44 360,44 360,96 392,96\" fill=\"none\" stroke=\"#1b5e20\" stroke-width=\"2.8\"/>\n  <text x=\"225\" y=\"172\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" fill=\"#1e293b\">Thời gian (1 chu kì tế bào)</text>\n  <text x=\"15\" y=\"85\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" fill=\"#1e293b\" transform=\"rotate(-90 15 85)\">Hàm lượng DNA / 1 tế bào</text>\n</svg>"
  },
  {
    "id": "q13",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Bẫy đề Chuyên Sở (Câu 2.1)",
    "text": "Một tế bào sinh dưỡng có bộ NST 2n = 8 và hàm lượng DNA ở pha G₁ là 2C. Khi tế bào đang ở KÌ SAU của nguyên phân, số NST đơn và hàm lượng DNA trong tế bào này là:",
    "options": [
      "8 NST đơn; 2C.",
      "8 NST kép; 4C.",
      "16 NST đơn; 4C.",
      "16 NST kép; 8C."
    ],
    "answer": 2,
    "explanation": "Ở kì sau nguyên phân, 8 NST kép (16 chromatid) tách ở tâm động thành 16 NST đơn di chuyển về 2 cực, nhưng tất cả vẫn nằm trong 1 tế bào chưa tách nên tổng hàm lượng DNA vẫn là 4C!",
    "tip": "Cực kỳ chú ý: Kì sau có 4n NST đơn (16) và tổng DNA vẫn là 4C (chưa chia đôi về 2C)."
  },
  {
    "id": "q14",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Đề luyện Chuyên Sinh (Câu I.2)",
    "text": "Quan sát 4 biểu đồ tròn chu kì tế bào (A, B, C, D). Biết tế bào phôi ruồi giấm không có pha G₁ và G₂; nấm men nảy chồi không có pha G₂ (sau pha S vào thẳng pha M). Phôi ruồi giấm và nấm men nảy chồi lần lượt ứng với hình nào?",
    "options": [
      "Hình D và Hình C.",
      "Hình C và Hình D.",
      "Hình B và Hình C.",
      "Hình D và Hình B."
    ],
    "answer": 0,
    "explanation": "Hình D chỉ gồm S và M (không có G₁, G₂) → tế bào phôi ruồi giấm. Hình C gồm G₁, S, M (khuyết G₂) → nấm men nảy chồi. (Hình A: biểu bì người có S ≈ 1/3; Hình B: nấm men phân đôi có G₂ rất dài).",
    "tip": "Cách đọc biểu đồ tròn chu kì nhanh nhất: nhìn xem hình nào KHUYẾT pha nào!",
    "visual": "<svg viewBox=\"0 0 460 138\" width=\"100%\" style=\"max-width:460px; display:block; margin:0 auto;\">\n  <circle cx=\"72\" cy=\"64\" r=\"46\" fill=\"#e8f5e9\" stroke=\"#1e293b\" stroke-width=\"1.6\"/>\n  <path d=\"M72,64 L72,18 A46,46 0 0,1 112,87 Z\" fill=\"#c8e6c9\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <path d=\"M72,64 L112,87 A46,46 0 0,1 27,54 Z\" fill=\"#bbdefb\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <path d=\"M72,64 L27,54 A46,46 0 0,1 58,20 Z\" fill=\"#fff9c4\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <path d=\"M72,64 L58,20 A46,46 0 0,1 72,18 Z\" fill=\"#f8bbd0\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <text x=\"95\" y=\"55\" font-size=\"9\" font-weight=\"700\">G1</text><text x=\"64\" y=\"96\" font-size=\"9\" font-weight=\"700\">S</text>\n  <text x=\"41\" y=\"47\" font-size=\"8.5\" font-weight=\"700\">G2</text><text x=\"63\" y=\"31\" font-size=\"8\" font-weight=\"700\">M</text>\n  <text x=\"72\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">Hình A</text>\n  <circle cx=\"195\" cy=\"64\" r=\"34\" fill=\"#fff9c4\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <path d=\"M195,64 L195,30 A34,34 0 0,1 215,37 Z\" fill=\"#c8e6c9\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <path d=\"M195,64 L215,37 A34,34 0 0,1 228,60 Z\" fill=\"#bbdefb\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <path d=\"M195,64 L177,35 A34,34 0 0,1 195,30 Z\" fill=\"#f8bbd0\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <text x=\"194\" y=\"88\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\">G2</text><text x=\"200\" y=\"42\" font-size=\"7.5\" font-weight=\"700\">G1</text>\n  <text x=\"214\" y=\"55\" font-size=\"7.5\" font-weight=\"700\">S</text><text x=\"184\" y=\"44\" font-size=\"7.5\" font-weight=\"700\">M</text>\n  <text x=\"195\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">Hình B</text>\n  <circle cx=\"305\" cy=\"64\" r=\"34\" fill=\"#e8f5e9\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <path d=\"M305,64 L305,30 A34,34 0 0,1 334,81 Z\" fill=\"#c8e6c9\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <path d=\"M305,64 L334,81 A34,34 0 0,1 276,81 Z\" fill=\"#bbdefb\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <path d=\"M305,64 L276,81 A34,34 0 0,1 305,30 Z\" fill=\"#f8bbd0\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <text x=\"319\" y=\"61\" font-size=\"8.5\" font-weight=\"700\">G1</text><text x=\"302\" y=\"89\" font-size=\"8.5\" font-weight=\"700\">S</text><text x=\"282\" y=\"62\" font-size=\"8.5\" font-weight=\"700\">M</text>\n  <text x=\"305\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">Hình C</text>\n  <circle cx=\"402\" cy=\"64\" r=\"20\" fill=\"#bbdefb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <path d=\"M402,44 A20,20 0 0,0 402,84 Z\" fill=\"#f8bbd0\" stroke=\"#1e293b\" stroke-width=\"1.1\"/>\n  <text x=\"392\" y=\"67\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\">M</text><text x=\"412\" y=\"67\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\">S</text>\n  <text x=\"402\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">Hình D</text>\n</svg>"
  },
  {
    "id": "q15",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Chuẩn đề Minh họa PTNK (Câu III)",
    "text": "Để quan sát hình dạng đặc trưng và đếm chính xác số lượng NST lưỡng bội (2n) của loài, người ta thường chụp ảnh tế bào ở kì nào của nguyên phân?",
    "options": [
      "Kì đầu.",
      "Kì giữa (NST kép co xoắn cực đại, xếp 1 hàng trên mặt phẳng xích đạo).",
      "Kì sau.",
      "Kì cuối."
    ],
    "answer": 1,
    "explanation": "Ở kì giữa, NST kép đóng xoắn cực đại (ngắn, dày, rõ hình dạng nhất) và xếp thành 1 hàng ngay ngắn trên mặt phẳng xích đạo → dễ đếm chính xác 2n nhất.",
    "tip": "Nhìn hình thấy NST chữ X xếp 1 hàng ngang ở giữa tế bào = Kì giữa nguyên phân."
  },
  {
    "id": "q16",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Chia tế bào chất TV vs. ĐV",
    "text": "Ở kì cuối nguyên phân, sự phân chia tế bào chất ở tế bào Thực vật khác tế bào Động vật ở điểm nào?",
    "options": [
      "Tế bào động vật tạo eo thắt màng sinh chất từ ngoài vào trong; tế bào thực vật hình thành vách ngăn (phiến tế bào) từ trong ra ngoài do có thành cellulose cứng.",
      "Tế bào thực vật tạo eo thắt từ ngoài vào trong; tế bào động vật tạo vách ngăn.",
      "Tế bào thực vật không phân chia tế bào chất.",
      "Cả hai đều tạo vách ngăn cellulose ở giữa tế bào."
    ],
    "answer": 0,
    "explanation": "Vì tế bào thực vật có thành cellulose cứng không thể thắt eo từ ngoài vào nên các túi từ bộ máy Golgi tập hợp ở giữa tạo vách ngăn (phiến tế bào) phát triển từ trung tâm ra ngoài.",
    "tip": "Động vật = thắt eo (ngoài → trong) | Thực vật = vách ngăn (trong → ngoài)."
  },
  {
    "id": "q17",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Điều hòa chu kì tế bào",
    "text": "Điều gì xảy ra nếu cơ chế kiểm soát chu kì tế bào (các điểm kiểm soát và protein điều hòa như cyclin–Cdk, pRB) bị hỏng do đột biến?",
    "options": [
      "Tế bào lập tức biến thành tế bào nhân sơ.",
      "Tế bào phân chia liên tục mất kiểm soát, có thể hình thành khối u / ung thư.",
      "Tế bào ngừng trao đổi chất nhưng vẫn lớn lên vô hạn.",
      "Tế bào tự động chuyển hóa thành tế bào thực vật."
    ],
    "answer": 1,
    "explanation": "Chu kì tế bào được kiểm soát chặt chẽ bởi các protein điều hòa; khi đột biến làm hỏng cơ chế phanh hãm (như gene RB1 ở đề PTNK 2026), tế bào phân chia mất kiểm soát tạo khối u / ung thư.",
    "tip": "Liên hệ thẳng với Câu IV đề PTNK 2026: hỏng protein ức chế pRB → tốc độ phân chia tế bào TĂNG!"
  },
  {
    "id": "q18",
    "topic": "muc1",
    "level": "Vận dụng PTNK",
    "source": "Xử lý chất ức chế thoi phân bào",
    "text": "Nếu xử lí một tế bào lưỡng bội (2n) đang ở pha G₁ bằng hóa chất colchicine (ức chế hình thành thoi phân bào) rồi để nó trải qua 1 chu kì tế bào (DNA vẫn nhân đôi ở pha S nhưng không chia nhân/tế bào chất), tế bào thu được sẽ có bộ NST là:",
    "options": [
      "n (đơn bội).",
      "2n (lưỡng bội bình thường).",
      "4n (tứ bội).",
      "8n (bát bội)."
    ],
    "answer": 2,
    "explanation": "DNA và NST vẫn nhân đôi ở pha S (từ 2n → 4n chromatid), nhưng do không có thoi phân bào nên NST không phân li về 2 tế bào con → tạo thành 1 tế bào duy nhất mang bộ NST 4n (tứ bội).",
    "tip": "Đây là nguyên lí tạo giống cây trồng đa bội không hạt (dưa hấu, nho) rất hay hỏi!"
  },
  {
    "id": "q19",
    "topic": "muc1",
    "level": "Cơ bản",
    "source": "Ý nghĩa của Nguyên phân",
    "text": "Khi da tay bị trầy xước nhẹ, sau vài ngày vết thương tự lành lại nhờ quá trình nào của tế bào biểu bì xung quanh?",
    "options": [
      "Quá trình lên men rượu.",
      "Quá trình nguyên phân tạo ra các tế bào mới giống hệt tế bào cũ để thay thế.",
      "Quá trình co nguyên sinh.",
      "Quá trình quang hợp."
    ],
    "answer": 1,
    "explanation": "Nguyên phân giúp cơ thể đa bào lớn lên và tái sinh mô, thay thế các tế bào già hoặc bị tổn thương bằng các tế bào mới có bộ gen giống hệt nhau.",
    "tip": "Hai ý nghĩa lớn của nguyên phân: Lớn lên & Tái sinh/thay thế mô tổn thương."
  },
  {
    "id": "q20",
    "topic": "muc1",
    "level": "Thông hiểu",
    "source": "Kiểm chứng Chu kì tế bào",
    "text": "Trong tế bào biểu bì của người đang phân chia bình thường, các tế bào mới sinh ra có hệ gen giống nhau hay khác nhau? Vì sao?",
    "options": [
      "Khác nhau vì mỗi lần phân chia mất đi một nửa DNA.",
      "Giống hệt nhau (nếu không có đột biến), vì DNA được nhân đôi chính xác ở pha S và phân chia đều về 2 tế bào con ở pha M.",
      "Chỉ giống nhau ở các gen quy định màu da.",
      "Giống nhau ở pha G₁ nhưng khác nhau hoàn toàn ở pha G₂."
    ],
    "answer": 1,
    "explanation": "Cơ chế nhân đôi DNA chính xác ở pha S kết hợp phân li đồng đều các chromatid chị em về 2 cực ở pha M đảm bảo các tế bào sinh dưỡng trong cùng cơ thể có hệ gen giống hệt nhau.",
    "tip": "Nguyên tắc này cũng giúp giải nhanh Câu 1.3 đề Sở (phôi và người trưởng thành có cùng hệ gen!)."
  },
  {
    "id": "q21",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Vai trò của Nước",
    "text": "Nhờ đặc tính nào mà nước giúp điều hòa nhiệt độ cơ thể sinh vật và hạn chế biến động nhiệt độ đột ngột của môi trường sống?",
    "options": [
      "Nước không hòa tan được các muối khoáng.",
      "Nước có nhiệt dung riêng cao và nhiệt bay hơi lớn (nhờ mạng lưới liên kết hydro giữa các phân tử nước).",
      "Nước có khối lượng phân tử lớn nhất trong tế bào.",
      "Nước là nguồn cung cấp ATP trực tiếp cho tế bào."
    ],
    "answer": 1,
    "explanation": "Các liên kết hydro giữa các phân tử nước khiến nước hấp thu hoặc tỏa ra lượng nhiệt lớn mà nhiệt độ chỉ thay đổi ít (nhiệt dung riêng cao) → giúp ổn định thân nhiệt.",
    "tip": "Nước chiếm ~70–80% khối lượng tế bào: dung môi, môi trường phản ứng, tham gia phản ứng & điều hòa nhiệt."
  },
  {
    "id": "q22",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Tính chất đặc biệt của Nước đá",
    "text": "Vào mùa đông ở vùng ôn đới, lớp băng đóng trên mặt hồ nổi lên trên chứ không chìm xuống đáy, giúp cá và sinh vật thủy sinh vẫn sống được dưới đáy hồ. Nguyên nhân là do:",
    "options": [
      "Nước đá có mật độ phân tử thấp hơn (nhẹ hơn) nước lỏng vì các liên kết hydro tạo mạng lưới tinh thể rỗng.",
      "Nước đá chứa nhiều muối khoáng hơn nước lỏng.",
      "Cá dưới đáy hồ tỏa nhiệt làm tan toàn bộ băng.",
      "Nước đá có khối lượng riêng lớn hơn nước lỏng."
    ],
    "answer": 0,
    "explanation": "Khi đóng băng, các liên kết hydro cố định phân tử nước thành mạng tinh thể lục giác có khoảng trống nên nước đá nhẹ hơn nước lỏng và nổi lên trên, tạo lớp cách nhiệt bảo vệ sinh vật bên dưới.",
    "tip": "Câu hỏi thực tiễn rất hay gặp về vai trò sinh học của nước!"
  },
  {
    "id": "q23",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Nguyên tố đa lượng & vi lượng",
    "text": "Phát biểu nào sau đây về các nguyên tố hóa học trong tế bào là CHÍNH XÁC?",
    "options": [
      "Sắt (Fe) và Iodine (I) là nguyên tố đa lượng vì cực kỳ quan trọng với cơ thể người.",
      "Nguyên tố vi lượng chiếm dưới 0,01% khối lượng cơ thể nhưng không thể thiếu (vd: Fe trong hemoglobin, I trong thyroxine).",
      "C, H, O là các nguyên tố khoáng vi lượng.",
      "Magnesium (Mg) là thành phần cấu tạo của hemoglobin vận chuyển O₂ ở người."
    ],
    "answer": 1,
    "explanation": "Phân biệt đa lượng / vi lượng dựa vào tỉ lệ khối lượng (vi lượng < 0,01%). Fe (trong hemoglobin) và I (trong thyroxine) là vi lượng; C, H, O, N, Mg, Ca, P là đa lượng.",
    "tip": "Cẩn thận: 'rất quan trọng' KHÔNG có nghĩa là 'đa lượng'!"
  },
  {
    "id": "q24",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Thiếu nguyên tố khoáng",
    "text": "Nếu một cây xanh bị thiếu nguyên tố Magnesium (Mg) trong đất, triệu chứng dễ nhận thấy nhất ở lá là gì? Vì sao?",
    "options": [
      "Lá chuyển màu xanh đậm hơn do tăng tổng hợp diệp lục.",
      "Lá bị vàng úa (giảm quang hợp) vì Mg là nguyên tố cấu tạo nên phân tử diệp lục.",
      "Rễ cây lập tức biến thành nấm.",
      "Thành tế bào cellulose dày gấp đôi."
    ],
    "answer": 1,
    "explanation": "Mg nằm ở trung tâm vòng cấu trúc của phân tử diệp lục (chlorophyll). Thiếu Mg làm cây không tổng hợp đủ diệp lục → lá bị vàng úa và giảm mạnh hiệu suất quang hợp.",
    "tip": "Nhớ nhanh bộ 3: Thiếu Mg → vàng lá (diệp lục); Thiếu Fe → thiếu máu (hemoglobin); Thiếu I → bướu cổ (thyroxine)."
  },
  {
    "id": "q25",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Carbohydrate",
    "text": "Cặp chất nào sau đây đều là polysaccharide có chức năng CẤU TRÚC (không phải chức năng dự trữ năng lượng)?",
    "options": [
      "Tinh bột và Glycogen.",
      "Cellulose (thành tế bào thực vật) và Chitin (thành tế bào nấm, vỏ ngoài chân khớp).",
      "Glucose và Fructose.",
      "Tinh bột và Cellulose."
    ],
    "answer": 1,
    "explanation": "Tinh bột (thực vật) và Glycogen (động vật, nấm) là polysaccharide dự trữ năng lượng; còn Cellulose và Chitin là polysaccharide cấu trúc.",
    "tip": "Phân đôi rõ Carbohydrate đa phân: Dự trữ (Tinh bột, Glycogen) vs. Cấu trúc (Cellulose, Chitin)."
  },
  {
    "id": "q26",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Lipid",
    "text": "Nhóm đại phân tử hữu cơ nào KHÔNG cấu tạo theo nguyên tắc đa phân, dự trữ năng lượng gấp ~2 lần đường bột và cấu tạo lớp kép màng sinh chất?",
    "options": [
      "Carbohydrate.",
      "Protein.",
      "Lipid.",
      "Nucleic acid."
    ],
    "answer": 2,
    "explanation": "Lipid không cấu tạo từ các đơn phân lặp lại giống nhau (gồm mỡ/dầu, phospholipid tạo màng sinh chất, steroid như cholesterol và hormone steroid).",
    "tip": "Trong 4 đại phân tử, chỉ có duy nhất Lipid KHÔNG theo nguyên tắc đa phân!"
  },
  {
    "id": "q27",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Chức năng Protein",
    "text": "Trong 4 nhóm đại phân tử hữu cơ, nhóm nào đảm nhiệm nhiều chức năng sinh học đa dạng nhất (xúc tác enzyme, kháng thể bảo vệ, hemoglobin vận chuyển, hormone điều hòa, cấu trúc cơ)?",
    "options": [
      "Carbohydrate.",
      "Lipid.",
      "Protein.",
      "Nucleic acid."
    ],
    "answer": 2,
    "explanation": "Protein được cấu tạo từ 20 loại amino acid với cấu trúc không gian 3 chiều vô cùng đa dạng, đảm nhận hầu hết các chức năng sống then chốt của tế bào.",
    "tip": "Đơn phân của Protein = Amino acid; chức năng phụ thuộc trực tiếp vào cấu trúc không gian 3 chiều."
  },
  {
    "id": "q28",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Biến tính Protein",
    "text": "Khi luộc trứng gà, lòng trắng trứng (chủ yếu là protein albumin) từ trạng thái lỏng trong suốt chuyển thành khối rắn màu trắng đục. Hiện tượng này gọi là gì?",
    "options": [
      "Sự thẩm thấu.",
      "Sự biến tính protein (nhiệt độ cao phá vỡ cấu trúc không gian 3 chiều của protein).",
      "Sự nhân đôi DNA.",
      "Sự lên men lactic."
    ],
    "answer": 1,
    "explanation": "Nhiệt độ cao làm đứt các liên kết yếu giữ cấu trúc bậc 2, 3, 4 của protein → protein bị biến tính, mất cấu trúc không gian và đông tụ lại.",
    "tip": "Cùng cơ chế này giải thích vì sao sốt quá cao (>41°C) kéo dài cực kỳ nguy hiểm cho não và tim!"
  },
  {
    "id": "q29",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Nucleic acid — DNA vs. RNA",
    "text": "Đơn phân cấu tạo nên DNA và RNA được gọi là gì? Điểm khác biệt cơ bản về cấu trúc mạch của DNA so với đa số phân tử RNA là:",
    "options": [
      "Amino acid; DNA mạch đơn, RNA mạch kép.",
      "Nucleotide; DNA thường gồm 2 mạch xoắn kép (chứa A, T, G, C), còn RNA thường gồm 1 mạch đơn (chứa A, U, G, C).",
      "Đường đơn; cả hai đều có 3 mạch.",
      "Axit béo; DNA không có liên kết hydro."
    ],
    "answer": 1,
    "explanation": "Nucleic acid gồm DNA (2 mạch xoắn kép, 4 loại base A, T, G, C) lưu giữ thông tin di truyền và RNA (1 mạch đơn, 4 loại base A, U, G, C) tham gia truyền đạt thông tin và tổng hợp protein.",
    "tip": "Nhớ cặp thay thế: DNA có T (Thymine) — RNA có U (Uracil)."
  },
  {
    "id": "q30",
    "topic": "muc2",
    "level": "Vận dụng PTNK",
    "source": "Bẫy 5 cấu trúc chứa Nucleic acid",
    "text": "Tập hợp nào sau đây liệt kê ĐẦY ĐỦ các cấu trúc có chứa nucleic acid (DNA hoặc RNA) trong tế bào sinh vật?",
    "options": [
      "Nhân tế bào, ti thể, lục lạp, bộ máy Golgi.",
      "Nhân tế bào, lưới nội chất hạt, lục lạp, ti thể, plasmid.",
      "Nhân tế bào, lưới nội chất trơn, ti thể, không bào.",
      "Nhân tế bào, màng sinh chất, lục lạp, peroxisome."
    ],
    "answer": 1,
    "explanation": "5 cấu trúc chứa nucleic acid: Nhân (DNA, RNA), Lưới nội chất hạt (đính ribosome chứa rRNA), Lục lạp & Ti thể (có DNA vòng và ribosome riêng), Plasmid (DNA vòng nhỏ ở vi khuẩn).",
    "tip": "2 cái bẫy học sinh hay sót nhất: Lưới nội chất hạt (có ribosome = rRNA) và Plasmid!"
  },
  {
    "id": "q31",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "3 thành phần cốt lõi mọi tế bào",
    "text": "Ba thành phần cơ bản mà MỌI tế bào (cả tế bào nhân sơ lẫn tế bào nhân thực) đều có là:",
    "options": [
      "Thành tế bào, lục lạp, ty thể.",
      "Màng sinh chất, tế bào chất và vật chất di truyền (vùng nhân hoặc nhân).",
      "Màng nhân, bộ máy Golgi, lysosome.",
      "Không bào trung tâm, trung thể, roi."
    ],
    "answer": 1,
    "explanation": "Mọi tế bào sống đều có ít nhất 3 thành phần cốt lõi: Màng sinh chất, Tế bào chất và Vật chất di truyền (cùng ribosome để tổng hợp protein).",
    "tip": "Tế bào nhân sơ chưa có màng nhân nhưng vẫn có vùng nhân chứa DNA!"
  },
  {
    "id": "q32",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Tế bào Nhân sơ",
    "text": "Đặc điểm nào sau đây chỉ có ở tế bào Nhân sơ (vi khuẩn) mà KHÔNG có ở tế bào Động vật?",
    "options": [
      "Có màng sinh chất và ribosome.",
      "Có vật chất di truyền là DNA.",
      "Chưa có màng nhân, không có bào quan có màng, thường có thành tế bào bằng peptidoglycan.",
      "Có ty thể thực hiện hô hấp hiếu khí."
    ],
    "answer": 2,
    "explanation": "Tế bào nhân sơ kích thước nhỏ (1–5 µm), chưa có màng nhân, không có bào quan có màng (không ty thể, lục lạp, ER, Golgi), chỉ có ribosome 70S và thành peptidoglycan.",
    "tip": "Nhắc lại: Ribosome KHÔNG có màng nên có mặt ở cả nhân sơ (70S) và nhân thực (80S)."
  },
  {
    "id": "q33",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Plasmid ở vi khuẩn",
    "text": "Trong tế bào vi khuẩn, ngoài phân tử DNA lớn ở vùng nhân còn có thể có các phân tử DNA vòng nhỏ nằm độc lập trong tế bào chất (thường mang gen kháng kháng sinh). Cấu trúc này gọi là gì?",
    "options": [
      "Ribosome.",
      "Plasmid.",
      "Lysosome.",
      "Thylakoid."
    ],
    "answer": 1,
    "explanation": "Plasmid là phân tử DNA dạng vòng nhỏ nằm ngoài vùng nhân ở vi khuẩn, có khả năng nhân đôi độc lập và được dùng rộng rãi làm vector chuyển gen trong công nghệ sinh học.",
    "tip": "Plasmid xuất hiện trực tiếp trong Đề minh họa PTNK (Câu VI) và Đề Sở (Câu 4.2)!"
  },
  {
    "id": "q34",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Màng sinh chất — Mô hình khảm lỏng",
    "text": "Màng sinh chất được cấu tạo theo mô hình 'khảm lỏng' gồm thành phần chính nào và có đặc tính chức năng quan trọng nhất là gì?",
    "options": [
      "Lớp đơn cellulose + tinh bột; cho mọi chất đi qua tự do.",
      "Lớp kép phospholipid khảm các phân tử protein (và cholesterol ở ĐV); có tính thấm chọn lọc kiểm soát sự ra vào của các chất.",
      "Lớp kép DNA + RNA; chỉ ngăn nước không cho đi qua.",
      "Lớp vỏ chitin cứng; chỉ có chức năng nâng đỡ."
    ],
    "answer": 1,
    "explanation": "Lớp kép phospholipid tạo bộ khung linh động ('lỏng') còn các phân tử protein nằm xen kẽ ('khảm') làm kênh vận chuyển, thụ thể tín hiệu → tạo nên tính thấm chọn lọc.",
    "tip": "Khi đun nóng quá cao làm biến tính protein màng & vỡ lớp kép, màng mất tính thấm chọn lọc!"
  },
  {
    "id": "q35",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Bào quan — Tế bào cơ tim & gan",
    "text": "Tế bào cơ tim (co bóp liên tục suốt đời) và tế bào gan (giải độc rượu, thuốc) lần lượt phát triển nổi bật bào quan nào?",
    "options": [
      "Cơ tim: nhiều không bào; Gan: nhiều lục lạp.",
      "Cơ tim: nhiều ty thể; Gan: nhiều lưới nội chất trơn (và ty thể).",
      "Cơ tim: nhiều lysosome; Gan: nhiều thành tế bào.",
      "Cơ tim: nhiều trung thể; Gan: nhiều không bào co bóp."
    ],
    "answer": 1,
    "explanation": "Tế bào cơ tim cần nguồn ATP khổng lồ liên tục → rất nhiều ty thể. Tế bào gan có chức năng khử độc và chuyển hóa đường/lipid → rất giàu lưới nội chất trơn (ER trơn).",
    "tip": "Cấu tạo luôn gắn với chức năng — công thức suy luận số 1 của sinh học tế bào!"
  },
  {
    "id": "q36",
    "topic": "muc2",
    "level": "Vận dụng PTNK",
    "source": "Dây chuyền ER hạt → Golgi → Xuất bào",
    "text": "Insulin là hormone bản chất protein do tế bào tụy tổng hợp và tiết vào máu. Trình tự đúng các cấu trúc tham gia sản xuất và đưa insulin ra ngoài tế bào là:",
    "options": [
      "Lưới nội chất trơn → Lysosome → Màng sinh chất.",
      "Ribosome trên lưới nội chất hạt → Bộ máy Golgi → Túi tiết → Xuất bào qua màng sinh chất.",
      "Ty thể → Không bào trung tâm → Khuếch tán đơn giản.",
      "Nhân con → Peroxisome → Kênh protein màng."
    ],
    "answer": 1,
    "explanation": "Protein tiết được tổng hợp tại ribosome gắn trên ER hạt → chuyển vào bộ máy Golgi để hoàn thiện, đóng gói thành túi tiết → hòa màng và xuất bào ra ngoài.",
    "tip": "Dây chuyền vàng của protein tiết: ER hạt → Golgi → Túi tiết → Xuất bào."
  },
  {
    "id": "q37",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Lysosome & Bạch cầu",
    "text": "Tế bào bạch cầu có khả năng 'nuốt' (thực bào) và tiêu hủy vi khuẩn xâm nhập nhờ chứa rất nhiều bào quan nào sau đây?",
    "options": [
      "Lục lạp.",
      "Lysosome (chứa enzyme thủy phân hoạt động ở pH axit).",
      "Không bào trung tâm.",
      "Thành cellulose."
    ],
    "answer": 1,
    "explanation": "Lysosome là túi màng đơn chứa nhiều enzyme thủy phân (hoạt động tối ưu ở pH axit ~5), giúp phân hủy vi khuẩn bị thực bào, bào quan hỏng hoặc tế bào già.",
    "tip": "Lysosome còn giúp tiêu biến đuôi nòng nọc trong quá trình biến thái thành ếch!"
  },
  {
    "id": "q38",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Peroxisome",
    "text": "Trong tế bào gan có nhiều bào quan chứa enzyme catalase giúp phân giải nhanh chất độc hydrogen peroxide (H₂O₂) thành nước và O₂. Bào quan đó là:",
    "options": [
      "Ribosome.",
      "Peroxisome.",
      "Trung thể.",
      "Bộ máy Golgi."
    ],
    "answer": 1,
    "explanation": "Peroxisome là bào quan màng đơn chứa các enzyme oxy hóa và catalase giúp phân giải H₂O₂ (sản phẩm phụ gây độc cho tế bào) thành H₂O và O₂ vô hại.",
    "tip": "Nhớ tên: Peroxisome → xử lí hydrogen PEROXIDE (H₂O₂)!"
  },
  {
    "id": "q39",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Không bào co bóp ở nguyên sinh vật",
    "text": "Trùng giày sống trong nước ngọt (môi trường nhược trương) nhưng không bị vỡ dù không có thành tế bào. Bào quan nào giúp trùng giày liên tục bơm nước dư thừa ra ngoài?",
    "options": [
      "Lục lạp.",
      "Không bào co bóp.",
      "Bộ máy Golgi.",
      "Nhân con."
    ],
    "answer": 1,
    "explanation": "Ở các động vật nguyên sinh sống trong nước ngọt (trùng giày, trùng biến hình), nước liên tục thẩm thấu vào tế bào; không bào co bóp co rút nhịp nhàng để đẩy nước thừa ra ngoài, giữ cân bằng áp suất thẩm thấu.",
    "tip": "Thực vật chống vỡ nhờ thành cellulose; trùng giày nước ngọt chống vỡ nhờ không bào co bóp!"
  },
  {
    "id": "q40",
    "topic": "muc2",
    "level": "Vận dụng PTNK",
    "source": "So sánh Ty thể & Lục lạp",
    "text": "Điểm giống nhau quan trọng nhất về mặt cấu tạo giữa Ty thể và Lục lạp là gì?",
    "options": [
      "Cả hai đều chỉ có 1 lớp màng đơn và chỉ có ở tế bào động vật.",
      "Cả hai đều có màng kép, có DNA vòng riêng và ribosome riêng (70S), tham gia chuyển hóa năng lượng.",
      "Cả hai đều chứa sắc tố diệp lục để hấp thu ánh sáng.",
      "Cả hai đều có mặt trong tế bào vi khuẩn nhân sơ."
    ],
    "answer": 1,
    "explanation": "Ty thể và lục lạp đều là bào quan có màng kép, chứa DNA vòng trần và ribosome 70S riêng (bằng chứng thuyết nội cộng sinh), đều thực hiện chuyển hóa năng lượng tạo ATP.",
    "tip": "Nhớ điểm khác: Ty thể có ở CẢ động vật và thực vật; Lục lạp chỉ có ở thực vật & tảo!"
  },
  {
    "id": "q41",
    "topic": "muc2",
    "level": "Vận dụng PTNK",
    "source": "Bẫy So sánh TV vs. ĐV",
    "text": "Nhận định nào sau đây là ĐÚNG khi so sánh tế bào Thực vật bậc cao và tế bào Động vật?",
    "options": [
      "Tế bào thực vật bậc cao không có trung tử nên không tạo được thoi phân bào.",
      "Tế bào thực vật không có ty thể vì đã có lục lạp tạo năng lượng.",
      "Tế bào thực vật có thành cellulose, không bào trung tâm lớn, lục lạp (ở mô quang hợp) và dự trữ tinh bột; tế bào động vật không có thành tế bào, dự trữ glycogen.",
      "Cả hai đều dự trữ năng lượng chủ yếu bằng glycogen."
    ],
    "answer": 2,
    "explanation": "Tế bào thực vật VẪN có ty thể để hô hấp tế bào; thực vật bậc cao không có trung tử nhưng VẪN hình thành thoi phân bào; thực vật dự trữ tinh bột còn động vật dự trữ glycogen.",
    "tip": "Hai bẫy kinh điển nhất khi so sánh TV–ĐV: 'Cây không có ty thể' (SAI) và 'Cây không tạo thoi phân bào' (SAI)."
  },
  {
    "id": "q42",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "Đề Minh họa PTNK (Câu I.2–3)",
    "text": "Ở tế bào lông hút của rễ cây, cấu trúc nào chiếm phần lớn thể tích giúp tạo áp suất thẩm thấu cao để hút nước từ đất?",
    "options": [
      "Lục lạp.",
      "Không bào trung tâm lớn.",
      "Lysosome.",
      "Trung thể."
    ],
    "answer": 1,
    "explanation": "Tế bào lông hút có 1 không bào trung tâm rất lớn chứa dịch tế bào đậm đặc, kết hợp thành mỏng không thấm cutin và kéo dài dạng lông tăng diện tích tiếp xúc.",
    "tip": "Nhớ: Tế bào lông hút nằm trong đất tối nên KHÔNG có lục lạp!"
  },
  {
    "id": "q43",
    "topic": "muc2",
    "level": "Cơ bản",
    "source": "Nhân tế bào",
    "text": "Trong tế bào nhân thực, nhân tế bào giữ vai trò trung tâm điều khiển mọi hoạt động sống vì:",
    "options": [
      "Nhân là nơi trực tiếp diễn ra quang hợp tạo đường.",
      "Nhân chứa vật chất di truyền (DNA) mang thông tin mã hóa các phân tử RNA và protein quyết định mọi tính trạng, hoạt động của tế bào.",
      "Nhân là bào quan duy nhất có màng đơn.",
      "Nhân tạo ra 100% lượng ATP của tế bào."
    ],
    "answer": 1,
    "explanation": "Nhân tế bào có màng kép (có lỗ nhân) bảo vệ bộ gen DNA — nơi điều khiển tổng hợp RNA và gián tiếp điều khiển tổng hợp mọi protein/enzyme trong tế bào.",
    "tip": "Lỗ nhân cho phép mRNA từ nhân đi ra tế bào chất đến ribosome để dịch mã."
  },
  {
    "id": "q44",
    "topic": "muc2",
    "level": "Thông hiểu",
    "source": "ER trơn & Hormone steroid",
    "text": "Tế bào kẽ ở tinh hoàn (sản xuất hormone testosterone — bản chất lipid steroid) sẽ có bào quan nào phát triển mạnh nhất?",
    "options": [
      "Lục lạp.",
      "Lưới nội chất trơn (ER trơn).",
      "Không bào trung tâm.",
      "Thành tế bào."
    ],
    "answer": 1,
    "explanation": "Lưới nội chất trơn (không đính ribosome) có chức năng tổng hợp lipid (phospholipid, hormone steroid), chuyển hóa carbohydrate và giải độc.",
    "tip": "Phân biệt nhanh: Tổng hợp protein tiết → ER hạt; Tổng hợp lipid/steroid & giải độc → ER trơn."
  },
  {
    "id": "q45",
    "topic": "muc2",
    "level": "Vận dụng PTNK",
    "source": "Nhận diện tế bào P, Q, R",
    "text": "Một tế bào nhân thực không có thành tế bào, không có lục lạp, có nhiều ty thể và trung thể. Tế bào này nhiều khả năng là:",
    "options": [
      "Tế bào vi khuẩn E. coli.",
      "Tế bào mô giậu ở lá cây xanh.",
      "Tế bào cơ tim người.",
      "Tế bào nấm men."
    ],
    "answer": 2,
    "explanation": "Không có thành tế bào & lục lạp, có trung thể → tế bào động vật; giàu ty thể → tế bào cơ tim (nhu cầu ATP cao). (Vi khuẩn nhân sơ, lá cây & nấm men đều có thành tế bào).",
    "tip": "Mẹo loại trừ siêu nhanh: 'Không thành tế bào' = loại ngay Vi khuẩn, Nấm và Thực vật!"
  },
  {
    "id": "q46",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Vận chuyển thụ động",
    "text": "Các phân tử khí O₂ và CO₂ đi qua màng sinh chất chủ yếu bằng phương thức nào?",
    "options": [
      "Khuếch tán đơn giản trực tiếp qua lớp kép phospholipid (xuôi chiều gradient, không tốn ATP).",
      "Vận chuyển chủ động tiêu tốn nhiều ATP.",
      "Thực bào nhờ biến dạng màng sinh chất.",
      "Xuất bào qua túi tiết từ bộ máy Golgi."
    ],
    "answer": 0,
    "explanation": "O₂, CO₂ là các phân tử nhỏ, không phân cực nên dễ dàng khuếch tán đơn giản trực tiếp qua lớp kép phospholipid từ nơi nồng độ cao đến nơi nồng độ thấp mà không tốn ATP.",
    "tip": "Khuếch tán đơn giản: nhỏ, không phân cực / tan trong lipid (O₂, CO₂, hormone steroid)."
  },
  {
    "id": "q47",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Đọc đồ thị — Chuẩn PTNK 2026 (Câu III)",
    "text": "Đồ thị biểu diễn tốc độ vận chuyển xuôi chiều gradient nồng độ (không tốn ATP) của hai chất qua màng sinh chất. Vì sao Đường B tăng nhanh ban đầu rồi đi ngang (bão hòa) khi nồng độ chất tan tiếp tục tăng?",
    "options": [
      "Vì tế bào đã cạn kiệt ATP.",
      "Vì Đường B là khuếch tán tăng cường qua protein màng, mà số lượng protein vận chuyển trên màng hữu hạn nên đạt giới hạn tối đa (Vmax).",
      "Vì Đường B là khuếch tán đơn giản qua lớp kép phospholipid bị tắc.",
      "Vì chất tan không còn tan được trong nước."
    ],
    "answer": 1,
    "explanation": "Đường A tuyến tính = khuếch tán đơn giản. Đường B xuôi gradient không tốn ATP nhưng đạt Vmax đi ngang = khuếch tán tăng cường qua kênh/protein mang có số lượng hữu hạn.",
    "tip": "Thấy đồ thị vận chuyển 'tăng rồi đi ngang' = vận chuyển qua PROTEIN MÀNG bị bão hòa!",
    "visual": "<svg viewBox=\"0 0 410 190\" width=\"100%\" style=\"max-width:410px; display:block; margin:0 auto;\">\n  <line x1=\"50\" y1=\"54\" x2=\"380\" y2=\"54\" stroke=\"#94a3b8\" stroke-dasharray=\"4,3\"/>\n  <text x=\"58\" y=\"48\" font-size=\"8.8\" fill=\"#64748b\" font-style=\"italic\">Ngưỡng bão hòa (Vmax)</text>\n  <line x1=\"50\" y1=\"152\" x2=\"385\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <line x1=\"50\" y1=\"152\" x2=\"50\" y2=\"16\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polyline points=\"50,152 375,26\" fill=\"none\" stroke=\"#1565c0\" stroke-width=\"2.4\"/>\n  <path d=\"M50,152 Q95,70 190,62 T375,58\" fill=\"none\" stroke=\"#2e7d32\" stroke-width=\"2.6\"/>\n  <text x=\"320\" y=\"30\" font-size=\"9.5\" font-weight=\"700\" fill=\"#1565c0\">Đường A</text>\n  <text x=\"320\" y=\"74\" font-size=\"9.5\" font-weight=\"700\" fill=\"#2e7d32\">Đường B</text>\n  <text x=\"218\" y=\"176\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\">Nồng độ chất tan bên ngoài màng</text>\n  <text x=\"15\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\" transform=\"rotate(-90 15 88)\">Tốc độ vận chuyển</text>\n</svg>"
  },
  {
    "id": "q48",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Vận chuyển chủ động",
    "text": "Rễ cây vẫn hút được ion khoáng K⁺ từ đất vào tế bào lông hút dù nồng độ K⁺ trong rễ cao hơn ngoài đất. Đây là phương thức vận chuyển nào?",
    "options": [
      "Khuếch tán đơn giản.",
      "Thẩm thấu thụ động.",
      "Vận chuyển chủ động (ngược chiều gradient nồng độ, cần protein bơm và tiêu tốn ATP).",
      "Ẩm bào."
    ],
    "answer": 2,
    "explanation": "Đi từ nơi nồng độ thấp (đất) → nơi nồng độ cao (rễ) là ngược chiều gradient, bắt buộc cần vận chuyển chủ động có protein bơm đặc hiệu và tiêu tốn ATP.",
    "tip": "Xuôi chiều = Thụ động (0 ATP); Ngược chiều = Chủ động (tốn ATP)."
  },
  {
    "id": "q49",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Nhập bào & Xuất bào",
    "text": "Tế bào bạch cầu 'nuốt' vi khuẩn và tế bào tụy tiết insulin vào máu lần lượt là hai hình thức vận chuyển nào?",
    "options": [
      "Khuếch tán đơn giản và Thẩm thấu.",
      "Thực bào (nhập bào) và Xuất bào — cả hai đều biến dạng màng và tiêu tốn ATP.",
      "Ẩm bào và Khuếch tán tăng cường.",
      "Vận chuyển thụ động không tiêu tốn ATP."
    ],
    "answer": 1,
    "explanation": "Vận chuyển các vật thể lớn (vi khuẩn) hoặc đại phân tử (protein insulin) không đi qua kênh protein được mà phải biến dạng màng tạo túi màng (thực bào / xuất bào) và tiêu tốn ATP.",
    "tip": "Nhớ: Nhập bào (Thực bào = vật rắn; Ẩm bào = giọt dịch) và Xuất bào ĐỀU TỐN ATP."
  },
  {
    "id": "q50",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Kính hiển vi — Co nguyên sinh lá thài lài tía",
    "text": "Đặt tế bào biểu bì lá thài lài tía trong nước cất (giai đoạn 1), sau đó nhỏ NaCl 10% thay thế nước cất (giai đoạn 2). Quan sát Hình a và Hình b dưới kính hiển vi, nhận định nào ĐÚNG?",
    "options": [
      "Hình a là giai đoạn 1 (trương nước); Hình b là giai đoạn 2 (co nguyên sinh).",
      "Hình b là giai đoạn 1 (trong nước cất — nhược trương, tế bào trương nước); Hình a là giai đoạn 2 (trong NaCl 10% — ưu trương, tế bào mất nước co nguyên sinh).",
      "Cả hai hình đều ở môi trường đẳng trương.",
      "Hình a là tế bào bị vỡ thành cellulose do hút quá nhiều nước."
    ],
    "answer": 1,
    "explanation": "Trong nước cất (nhược trương), nước vào tế bào làm khối chất nguyên sinh căng áp sát thành (Hình b). Trong NaCl 10% (ưu trương), nước thoát ra làm khối chất nguyên sinh co tách khỏi thành để lộ khoảng trắng (co nguyên sinh — Hình a).",
    "tip": "Thấy khối màu đậm co nhỏ lại, tách rời khỏi khung thành bên ngoài = CO NGUYÊN SINH!",
    "visual": "<svg viewBox=\"0 0 430 148\" width=\"100%\" style=\"max-width:430px; display:block; margin:0 auto;\">\n  <rect x=\"16\" y=\"12\" width=\"182\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n  <rect x=\"40\" y=\"24\" width=\"134\" height=\"82\" rx=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.8\"/>\n  <path d=\"M68,42 Q107,32 146,42 Q154,65 144,88 Q107,97 70,88 Q60,65 68,42 Z\" fill=\"#6b21a8\" opacity=\"0.78\" stroke=\"#3b0764\" stroke-width=\"1.4\"/>\n  <circle cx=\"88\" cy=\"60\" r=\"4.5\" fill=\"#1f2937\"/>\n  <text x=\"107\" y=\"136\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1e293b\">Hình a</text>\n  <rect x=\"232\" y=\"12\" width=\"182\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n  <rect x=\"256\" y=\"24\" width=\"134\" height=\"82\" rx=\"12\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.8\"/>\n  <rect x=\"260\" y=\"28\" width=\"126\" height=\"74\" rx=\"9\" fill=\"#6b21a8\" opacity=\"0.78\" stroke=\"#3b0764\" stroke-width=\"1.2\"/>\n  <circle cx=\"278\" cy=\"46\" r=\"4.5\" fill=\"#1f2937\"/>\n  <text x=\"323\" y=\"136\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1e293b\">Hình b</text>\n</svg>"
  },
  {
    "id": "q51",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Đọc đồ thị Thẩm thấu khoai tây",
    "text": "Quan sát biểu đồ % thay đổi khối lượng các lát khoai tây sau 2 giờ ngâm trong dung dịch sucrose từ 0,0 M đến 0,6 M. Nồng độ đẳng trương với dịch tế bào khoai tây là bao nhiêu và trạng thái khoai tây ở 0,5 M là gì?",
    "options": [
      "Đẳng trương = 0,0 M; ở 0,5 M khoai tây trương nước.",
      "Đẳng trương = 0,3 M (khối lượng thay đổi 0%); ở 0,5 M dung dịch là ưu trương nên khoai tây mất nước, co nguyên sinh.",
      "Đẳng trương = 0,6 M; ở 0,5 M dung dịch là nhược trương.",
      "Đẳng trương = 0,2 M; ở 0,5 M khoai tây không đổi khối lượng."
    ],
    "answer": 1,
    "explanation": "Tại điểm M (0,3 M), đường biểu diễn cắt trục 0% (lượng nước vào ≈ ra) → nồng độ đẳng trương = 0,3 M. Ở 0,5 M (> 0,3 M), môi trường ưu trương làm khoai tây mất nước (giảm khối lượng) và co nguyên sinh.",
    "tip": "Mẹo đọc đồ thị thẩm thấu: Giao điểm cắt trục 0% chính là nồng độ ĐẲNG TRƯƠNG!",
    "visual": "<svg viewBox=\"0 0 410 190\" width=\"100%\" style=\"max-width:410px; display:block; margin:0 auto;\">\n  <line x1=\"52\" y1=\"88\" x2=\"385\" y2=\"88\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n  <text x=\"45\" y=\"92\" text-anchor=\"end\" font-size=\"8.8\" font-weight=\"700\">0%</text>\n  <text x=\"45\" y=\"42\" text-anchor=\"end\" font-size=\"8.5\" fill=\"#475569\">+18%</text>\n  <text x=\"45\" y=\"138\" text-anchor=\"end\" font-size=\"8.5\" fill=\"#475569\">-18%</text>\n  <line x1=\"52\" y1=\"154\" x2=\"385\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"1.4\"/>\n  <line x1=\"52\" y1=\"154\" x2=\"52\" y2=\"16\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <polyline points=\"52,40 105,56 158,72 211,88 264,106 317,124 370,136\" fill=\"none\" stroke=\"#2e7d32\" stroke-width=\"2.4\"/>\n  <line x1=\"211\" y1=\"88\" x2=\"211\" y2=\"154\" stroke=\"#dc2626\" stroke-dasharray=\"3,3\"/>\n  <circle cx=\"211\" cy=\"88\" r=\"4.5\" fill=\"#dc2626\"/>\n  <text x=\"218\" y=\"80\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">Điểm M (0,3 M)</text>\n  <text x=\"52\" y=\"166\" text-anchor=\"middle\" font-size=\"8.5\">0,0</text>\n  <text x=\"158\" y=\"166\" text-anchor=\"middle\" font-size=\"8.5\">0,2</text>\n  <text x=\"211\" y=\"166\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"700\" fill=\"#dc2626\">0,3</text>\n  <text x=\"317\" y=\"166\" text-anchor=\"middle\" font-size=\"8.5\">0,5</text>\n  <text x=\"370\" y=\"166\" text-anchor=\"middle\" font-size=\"8.5\">0,6</text>\n  <text x=\"218\" y=\"182\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\">Nồng độ dung dịch sucrose (M)</text>\n  <text x=\"14\" y=\"88\" text-anchor=\"middle\" font-size=\"8.8\" font-weight=\"600\" transform=\"rotate(-90 14 88)\">Thay đổi khối lượng (%)</text>\n</svg>"
  },
  {
    "id": "q52",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Phản co nguyên sinh & Tế bào chết",
    "text": "Nếu luộc chín lát biểu bì lá thài lài tía ở 100°C rồi mới ngâm vào dung dịch muối NaCl 10%, hiện tượng co nguyên sinh có xảy ra không? Vì sao?",
    "options": [
      "Có, và xảy ra nhanh hơn tế bào sống.",
      "Không xảy ra, vì ở 100°C tế bào đã chết, màng sinh chất bị phá hủy mất tính thấm chọn lọc nên không còn xảy ra thẩm thấu bình thường.",
      "Có, vì thành cellulose vẫn còn nguyên vẹn.",
      "Không xảy ra vì NaCl 10% trở thành môi trường nhược trương."
    ],
    "answer": 1,
    "explanation": "Co nguyên sinh và phản co nguyên sinh chỉ xảy ra ở TẾ BÀO SỐNG có màng sinh chất còn nguyên vẹn tính thấm chọn lọc. Khi đun sôi làm chết tế bào, màng bị phá hủy nên hiện tượng này không còn xảy ra.",
    "tip": "Ứng dụng thực tế: Thí nghiệm co/phản co nguyên sinh được dùng để kiểm tra tế bào còn sống hay đã chết!"
  },
  {
    "id": "q53",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Thẩm thấu — Hồng cầu vs. Thực vật",
    "text": "Ngâm riêng rẽ tế bào hồng cầu người và tế bào biểu bì hành vào nước cất (nhược trương). Kết quả lần lượt là:",
    "options": [
      "Cả hai đều vỡ tung.",
      "Hồng cầu teo lại; tế bào hành vỡ tung.",
      "Hồng cầu phồng to và có thể bị vỡ (tan bào); tế bào hành trương nước nhưng không vỡ nhờ thành cellulose bảo vệ.",
      "Cả hai đều co nguyên sinh."
    ],
    "answer": 2,
    "explanation": "Cả 2 đều hút nước theo thẩm thấu. Hồng cầu không có thành tế bào nên vỡ (tan bào); tế bào hành có thành cellulose cứng bảo vệ nên chỉ trương nước tạo sức trương.",
    "tip": "Thành cellulose giúp tế bào thực vật không bao giờ bị vỡ trong môi trường nhược trương."
  },
  {
    "id": "q54",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Ứng dụng Thẩm thấu trong Y học",
    "text": "Trong y học, khi cần truyền dịch trực tiếp vào tĩnh mạch người bệnh, dung dịch nước muối sinh lí có nồng độ chuẩn là NaCl 0,9% chứ KHÔNG dùng nước cất hay nước muối 10%. Nguyên nhân là vì:",
    "options": [
      "NaCl 0,9% là môi trường đẳng trương với huyết tương, giúp tế bào hồng cầu giữ nguyên hình dạng bình thường (không bị vỡ hay teo).",
      "NaCl 0,9% cung cấp nhiều năng lượng ATP nhất.",
      "Nước cất không thể chảy qua kim tiêm.",
      "NaCl 0,9% giúp tiêu diệt toàn bộ virus trong máu."
    ],
    "answer": 0,
    "explanation": "NaCl 0,9% đẳng trương với dịch trong hồng cầu. Nếu truyền nước cất (nhược trương) hồng cầu sẽ vỡ hàng loạt; nếu truyền muối đặc (ưu trương) hồng cầu sẽ teo nhăn nheo rất nguy hiểm.",
    "tip": "Liên hệ đời sống cực hay gặp trong đề chuyên Sinh!"
  },
  {
    "id": "q55",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Ứng dụng Thẩm thấu bảo quản thực phẩm",
    "text": "Vì sao làm mứt quả (ngâm nhiều đường) hoặc ướp cá với lượng muối cao giúp bảo quản thực phẩm được lâu mà ít bị vi khuẩn làm hỏng?",
    "options": [
      "Đường và muối là hai loại thuốc kháng sinh mạnh.",
      "Nồng độ đường/muối rất cao tạo môi trường ưu trương làm tế bào vi khuẩn mất nước (co nguyên sinh), không thể sinh trưởng và phân chia.",
      "Đường và muối biến vi khuẩn thành nấm men có lợi.",
      "Đường và muối làm giảm nhiệt độ thực phẩm xuống dưới 0°C."
    ],
    "answer": 1,
    "explanation": "Môi trường quá đặc đường hoặc muối là môi trường ưu trương mạnh → rút nước ra khỏi tế bào vi khuẩn/nấm mốc, ức chế hoạt động sống và sinh sản của chúng.",
    "tip": "Cùng nguyên lí ưu trương: muối dưa (rau xẹp), bón phân quá đặc (cây héo), ướp muối/đường (chống hỏng)."
  },
  {
    "id": "q56",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Đồng hóa, Dị hóa & ATP",
    "text": "Phát biểu nào sau đây về Đồng hóa, Dị hóa và ATP là ĐÚNG?",
    "options": [
      "Đồng hóa phân giải chất hữu cơ và giải phóng năng lượng; Dị hóa tổng hợp chất hữu cơ.",
      "Đồng hóa tổng hợp chất hữu cơ phức tạp và tích lũy năng lượng (vd: quang hợp); Dị hóa phân giải chất hữu cơ và giải phóng năng lượng (vd: hô hấp tế bào).",
      "ATP là một loại enzyme xúc tác phản ứng ở dạ dày.",
      "Tế bào dự trữ toàn bộ năng lượng suốt nhiều tháng dưới dạng ATP."
    ],
    "answer": 1,
    "explanation": "Đồng hóa = tổng hợp, tích lũy năng lượng; Dị hóa = phân giải, giải phóng năng lượng. ATP là 'đồng tiền năng lượng' sử dụng trực tiếp và được tái tạo liên tục (dự trữ lâu dài là tinh bột, glycogen, mỡ).",
    "tip": "Đừng nhầm: ATP dùng trực tiếp tức thì, KHÔNG phải chất dự trữ lâu dài!"
  },
  {
    "id": "q57",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Bản chất & Cơ chế Enzyme",
    "text": "Enzyme làm tăng tốc độ các phản ứng sinh hóa trong tế bào bằng cơ chế nào?",
    "options": [
      "Cung cấp thêm nhiệt độ cao cho phản ứng.",
      "Làm giảm năng lượng hoạt hóa của phản ứng và không bị tiêu hao/biến đổi sau phản ứng.",
      "Biến đổi thành sản phẩm cuối cùng của phản ứng.",
      "Phá hủy hoàn toàn cơ chất bằng pH axit."
    ],
    "answer": 1,
    "explanation": "Enzyme là chất xúc tác sinh học (bản chất chủ yếu là protein) giúp giảm năng lượng hoạt hóa để phản ứng xảy ra nhanh ở nhiệt độ cơ thể, và giữ nguyên vẹn sau phản ứng.",
    "tip": "Mỗi enzyme có trung tâm hoạt động khớp đặc hiệu với cơ chất nhất định."
  },
  {
    "id": "q58",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Enzyme & Nhiệt độ",
    "text": "Đun sôi dung dịch enzyme amylase ở 100°C trong 10 phút rồi làm nguội về nhiệt độ tối ưu 37°C và cho tinh bột vào. Kết quả là:",
    "options": [
      "Tinh bột bị phân giải bình thường vì đã đưa về 37°C.",
      "Tinh bột không bị phân giải vì ở 100°C protein enzyme đã bị biến tính không thuận nghịch.",
      "Tốc độ phân giải tinh bột tăng gấp đôi.",
      "Amylase chuyển hóa thành enzyme pepsin."
    ],
    "answer": 1,
    "explanation": "Nhiệt độ 100°C phá vỡ cấu trúc không gian của protein enzyme vĩnh viễn (biến tính không thuận nghịch) nên làm nguội về 37°C vẫn không hồi phục hoạt tính.",
    "tip": "Phân biệt: Nhiệt độ QUÁ THẤP (tủ lạnh) → chỉ giảm tạm thời; QUÁ CAO (đun sôi) → hỏng vĩnh viễn!"
  },
  {
    "id": "q59",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Enzyme & pH",
    "text": "Tại sao enzyme pepsin hoạt động rất mạnh trong dạ dày (pH ≈ 2) nhưng khi xuống ruột non (pH ≈ 8) lại ngừng hoạt động?",
    "options": [
      "Vì ở ruột non không có protein.",
      "Vì mỗi enzyme có pH tối ưu riêng; môi trường kiềm nhẹ ở ruột non làm biến đổi cấu hình trung tâm hoạt động của pepsin.",
      "Vì ruột non không có nước.",
      "Vì pepsin chỉ hoạt động ở nhiệt độ 10°C."
    ],
    "answer": 1,
    "explanation": "Pepsin thích nghi với môi trường axit mạnh của dạ dày (pH ~2). Sang pH ~8 của ruột non, cấu hình trung tâm hoạt động bị biến đổi làm pepsin mất hoạt tính (thay vào đó là trypsin hoạt động ở pH ~8).",
    "tip": "Nhớ 3 mốc pH: Pepsin (pH ~2) — Amylase nước bọt (pH ~7) — Trypsin ruột non (pH ~8)."
  },
  {
    "id": "q60",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Đọc đồ thị Enzyme & Chất ức chế",
    "text": "Quan sát Hình vẽ tốc độ phản ứng của enzyme E theo nồng độ cơ chất X khi không có chất K (Đường 1) và khi có thêm chất K (Đường 2). Nhận định nào sau đây là ĐÚNG?",
    "options": [
      "Chất K là chất hoạt hóa làm tăng tốc độ phản ứng.",
      "Chất K là chất ức chế enzyme E; tại X = 6 mM tốc độ ở Đường (1) cao gấp đôi Đường (2) và dù tăng X lên cao Đường (2) vẫn bão hòa thấp hơn Đường (1).",
      "Ở nồng độ cơ chất X thật cao, Đường (2) sẽ vượt lên trên Đường (1).",
      "Đường (1) không bị bão hòa dù tăng X đến vô cùng."
    ],
    "answer": 1,
    "explanation": "Đường (2) luôn nằm dưới Đường (1) ở mọi nồng độ → chất K là chất ức chế. Tại X = 6 mM, tốc độ là 80 so với 40 (gấp đôi), và cả hai đường đều tiến tới ngưỡng bão hòa riêng (Đường 2 luôn thấp hơn).",
    "tip": "Đọc đồ thị enzyme: Đường có chất K nằm dưới = Ức chế; nằm trên = Hoạt hóa.",
    "visual": "<svg viewBox=\"0 0 410 190\" width=\"100%\" style=\"max-width:410px; display:block; margin:0 auto;\">\n  <line x1=\"52\" y1=\"152\" x2=\"385\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <line x1=\"52\" y1=\"152\" x2=\"52\" y2=\"18\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <line x1=\"215\" y1=\"44\" x2=\"215\" y2=\"152\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"52\" y1=\"44\" x2=\"215\" y2=\"44\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"52\" y1=\"98\" x2=\"215\" y2=\"98\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/>\n  <text x=\"45\" y=\"48\" text-anchor=\"end\" font-size=\"8.5\">80</text>\n  <text x=\"45\" y=\"102\" text-anchor=\"end\" font-size=\"8.5\">40</text>\n  <text x=\"215\" y=\"164\" text-anchor=\"middle\" font-size=\"8.5\">6 mM</text>\n  <path d=\"M52,152 Q95,55 215,44 T375,34\" fill=\"none\" stroke=\"#1b5e20\" stroke-width=\"2.5\"/>\n  <path d=\"M52,152 Q95,103 215,98 T375,93\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/>\n  <circle cx=\"215\" cy=\"44\" r=\"3.6\" fill=\"#1b5e20\"/><circle cx=\"215\" cy=\"98\" r=\"3.6\" fill=\"#d97706\"/>\n  <text x=\"242\" y=\"34\" font-size=\"8.8\" font-weight=\"700\" fill=\"#1b5e20\">Đường (1): Không chất K</text>\n  <text x=\"242\" y=\"88\" font-size=\"8.8\" font-weight=\"700\" fill=\"#b45309\">Đường (2): Có chất K</text>\n  <text x=\"218\" y=\"180\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\">Nồng độ cơ chất X (mM)</text>\n  <text x=\"15\" y=\"88\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"600\" transform=\"rotate(-90 15 88)\">Tốc độ phản ứng</text>\n</svg>"
  },
  {
    "id": "q61",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Quang hợp — Nguồn gốc O₂",
    "text": "Trong quang hợp ở thực vật, toàn bộ khí O₂ giải phóng ra có nguồn gốc từ chất nào và được tạo ra ở đâu?",
    "options": [
      "Từ CO₂, ở chất nền stroma (pha tối).",
      "Từ H₂O (quang phân li nước), ở màng thylakoid (pha sáng).",
      "Từ cả CO₂ và H₂O, ở màng ngoài lục lạp.",
      "Từ glucose, ở ty thể."
    ],
    "answer": 1,
    "explanation": "Ở pha sáng (tại màng thylakoid), diệp lục hấp thu quang năng thực hiện quang phân li nước giải phóng 100% lượng O₂ của quang hợp, đồng thời tạo ATP và NADPH cho pha tối.",
    "tip": "Câu bẫy kinh điển: 100% O₂ quang hợp đến từ H₂O, KHÔNG phải từ CO₂!"
  },
  {
    "id": "q62",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Mối liên hệ Pha sáng & Pha tối",
    "text": "Nếu đưa một cây xanh đang quang hợp bình thường vào phòng tối hoàn toàn (tắt ánh sáng đột ngột), pha tối (chu trình Calvin) sẽ diễn ra như thế nào?",
    "options": [
      "Tiếp tục diễn ra mạnh mẽ suốt nhiều ngày vì pha tối không cần ánh sáng.",
      "Chỉ diễn ra thêm một thời gian rất ngắn rồi ngừng lại vì cạn kiệt nguồn ATP và NADPH do pha sáng cung cấp.",
      "Tăng tốc độ gấp đôi vì không bị ánh sáng cản trở.",
      "Chuyển hóa ngược lại thành quá trình lên men lactic."
    ],
    "answer": 1,
    "explanation": "Tuy pha tối không cần ánh sáng trực tiếp nhưng lại tiêu thụ trực tiếp ATP và NADPH từ pha sáng để cố định CO₂ → khi tắt sáng, pha sáng dừng → hết ATP, NADPH → pha tối cũng sớm dừng lại!",
    "tip": "Hai pha quang hợp gắn chặt: Pha sáng cấp ATP, NADPH cho pha tối; pha tối trả lại ADP, NADP⁺ cho pha sáng."
  },
  {
    "id": "q63",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Đọc đồ thị Cán cân CO₂ — Chuẩn PTNK 2026",
    "text": "Quan sát đồ thị tốc độ đồng hóa CO₂ thực của lá cây theo cường độ ánh sáng. Phát biểu nào sau đây là SAI?",
    "options": [
      "Tại điểm P (ánh sáng = 0), giá trị âm (-3) phản ánh cường độ hô hấp tế bào của lá.",
      "Tại điểm Q (tốc độ đồng hóa CO₂ = 0), cường độ quang hợp bằng cường độ hô hấp.",
      "Tại vùng R, tốc độ đồng hóa CO₂ đi ngang do bị giới hạn bởi các nhân tố khác ngoài ánh sáng (như CO₂, nhiệt độ).",
      "Tại điểm Q, cả quá trình quang hợp lẫn hô hấp tế bào đều ngừng hẳn."
    ],
    "answer": 3,
    "explanation": "Tại điểm Q (điểm bù ánh sáng), Tốc độ đồng hóa CO₂ thực = QH − HH = 0 nghĩa là Quang hợp = Hô hấp (cả hai quá trình vẫn diễn ra bình thường, bù trừ nhau).",
    "tip": "Công thức đọc đồ thị PTNK 2026: Tốc độ đồng hóa CO₂ thực = Quang hợp − Hô hấp.",
    "visual": "<svg viewBox=\"0 0 410 190\" width=\"100%\" style=\"max-width:410px; display:block; margin:0 auto;\">\n  <line x1=\"52\" y1=\"126\" x2=\"385\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n  <text x=\"44\" y=\"130\" text-anchor=\"end\" font-size=\"9\" font-weight=\"700\">0</text>\n  <text x=\"44\" y=\"152\" text-anchor=\"end\" font-size=\"9\" fill=\"#dc2626\">-3</text>\n  <line x1=\"52\" y1=\"158\" x2=\"385\" y2=\"158\" stroke=\"#1e293b\" stroke-width=\"1.4\"/>\n  <line x1=\"52\" y1=\"158\" x2=\"52\" y2=\"16\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <path d=\"M52,148 Q95,55 210,42 T375,36\" fill=\"none\" stroke=\"#2e7d32\" stroke-width=\"2.6\"/>\n  <circle cx=\"52\" cy=\"148\" r=\"4\" fill=\"#dc2626\"/>\n  <text x=\"61\" y=\"151\" font-size=\"9\" font-weight=\"700\" fill=\"#dc2626\">Điểm P</text>\n  <circle cx=\"67\" cy=\"126\" r=\"4\" fill=\"#1565c0\"/>\n  <text x=\"76\" y=\"122\" font-size=\"9\" font-weight=\"700\" fill=\"#1565c0\">Điểm Q</text>\n  <circle cx=\"315\" cy=\"37\" r=\"4\" fill=\"#d97706\"/>\n  <text x=\"315\" y=\"28\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"#b45309\">Vùng R</text>\n  <text x=\"218\" y=\"178\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"600\">Cường độ ánh sáng</text>\n  <text x=\"15\" y=\"90\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"600\" transform=\"rotate(-90 15 90)\">Tốc độ đồng hóa CO₂ thực</text>\n</svg>"
  },
  {
    "id": "q64",
    "topic": "muc3",
    "level": "Cơ bản",
    "source": "Hô hấp hiếu khí — 3 giai đoạn",
    "text": "Trong hô hấp hiếu khí ở tế bào nhân thực, giai đoạn nào diễn ra ở tế bào chất và giai đoạn nào tạo ra lượng ATP lớn nhất?",
    "options": [
      "Chu trình Krebs ở tế bào chất; Đường phân tạo nhiều ATP nhất.",
      "Đường phân diễn ra ở tế bào chất; Chuỗi truyền electron hô hấp (ở màng trong ty thể) tạo lượng ATP lớn nhất (~26–28 ATP).",
      "Chuỗi truyền electron ở tế bào chất; Chu trình Krebs tạo nhiều ATP nhất.",
      "Cả 3 giai đoạn đều diễn ra trong lục lạp."
    ],
    "answer": 1,
    "explanation": "Đường phân diễn ra ở tế bào chất (2 ATP); Oxy hóa pyruvate & Chu trình Krebs ở chất nền ty thể (2 ATP); Chuỗi truyền electron ở màng trong ty thể tạo nhiều ATP nhất (~26–28 ATP, tổng ~30–32 ATP).",
    "tip": "Đường phân diễn ra ở tế bào chất (không cần O₂) — có mặt ở cả hô hấp hiếu khí và lên men!"
  },
  {
    "id": "q65",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Vai trò O₂ trong Hô hấp hiếu khí",
    "text": "Trong chuỗi truyền electron hô hấp ở màng trong ty thể, khí O₂ đóng vai trò trực tiếp gì?",
    "options": [
      "Là chất nhận electron cuối cùng để kết hợp với H⁺ tạo thành H₂O.",
      "Là chất xúc tác enzyme cho quá trình đường phân.",
      "Kết hợp trực tiếp với CO₂ để tạo thành glucose.",
      "Phân giải lớp kép phospholipid của màng ty thể."
    ],
    "answer": 0,
    "explanation": "O₂ là chất nhận electron cuối cùng của chuỗi truyền electron hô hấp (tạo H₂O). Thiếu O₂, chuỗi truyền electron bị tắc nghẽn → tế bào không tạo được lượng ATP lớn từ ty thể.",
    "tip": "Nhớ đối xứng cực đẹp: Quang hợp lấy e⁻ từ H₂O thải O₂; Hô hấp truyền e⁻ tới O₂ tạo H₂O!"
  },
  {
    "id": "q66",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Hô hấp hiếu khí vs. Lên men",
    "text": "Tại sao cùng phân giải 1 phân tử glucose, hô hấp hiếu khí tạo ra ~30–32 ATP (gấp ~15–16 lần lên men chỉ tạo 2 ATP)?",
    "options": [
      "Vì hô hấp hiếu khí phân giải hoàn toàn glucose thành CO₂ và H₂O; còn lên men chỉ phân giải dở dang nên phần lớn năng lượng vẫn nằm trong axit lactic hoặc ethanol.",
      "Vì lên men diễn ra trong nhân tế bào còn hô hấp diễn ra ở lục lạp.",
      "Vì lên men sử dụng phân tử glucose nhỏ hơn.",
      "Vì hô hấp hiếu khí không cần đến enzyme."
    ],
    "answer": 0,
    "explanation": "Trong lên men, glucose chỉ được phân giải không hoàn toàn thành hợp chất hữu cơ trung gian (axit lactic hoặc rượu ethanol) còn chứa nhiều năng lượng hóa học chưa giải phóng.",
    "tip": "Hiệu suất năng lượng: Hô hấp hiếu khí (~30–32 ATP) >> Lên men (2 ATP)."
  },
  {
    "id": "q67",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Lên men lactic ở cơ người",
    "text": "Khi vận động viên chạy nước rút 400m với cường độ tối đa, tế bào cơ bắp thường xảy ra hiện tượng gì khiến cơ nhanh chóng bị đau mỏi?",
    "options": [
      "Cơ chuyển sang quang hợp tạo nhiều tinh bột.",
      "Do nhu cầu ATP tăng đột biến mà O₂ cung cấp không kịp, tế bào cơ chuyển sang lên men lactic (tạo 2 ATP/glucose) và tích tụ axit lactic làm giảm pH nội bào.",
      "Cơ chuyển sang lên men rượu tích tụ ethanol.",
      "Các tế bào cơ bị co nguyên sinh do uống quá nhiều nước."
    ],
    "answer": 1,
    "explanation": "Tế bào cơ động vật khi thiếu O₂ thực hiện lên men lactic (KHÔNG lên men rượu!), tạo ít ATP và tích tụ axit lactic góp phần gây mỏi cơ.",
    "tip": "Nhớ phân biệt: Cơ động vật / vi khuẩn sữa chua → Lên men LACTIC; Nấm men / rễ cây ngập úng → Lên men RƯỢU!"
  },
  {
    "id": "q68",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Lên men rượu ở rễ cây & làm bánh mì",
    "text": "Vì sao khi làm bánh mì người ta trộn nấm men (Saccharomyces cerevisiae) vào bột mì rồi ủ ấm, bột lại nở xốp lên?",
    "options": [
      "Nấm men quang hợp tạo ra khí O₂ làm bột nở.",
      "Nấm men thực hiện hô hấp và lên men rượu giải phóng khí CO₂ bị giữ lại trong khối bột làm bột nở xốp.",
      "Nấm men tiết ra axit lactic làm nở bột.",
      "Nấm men hấp thụ nước làm bột biến thành tinh bột."
    ],
    "answer": 1,
    "explanation": "Nấm men phân giải đường trong bột giải phóng khí CO₂ tạo các bọt khí làm bánh mì nở xốp (rượu ethanol sinh ra trong quá trình ủ sẽ bay hơi khi nướng bánh).",
    "tip": "Sản phẩm lên men rượu = Ethanol + CO₂ + 2 ATP (lên men lactic KHÔNG tạo CO₂!)."
  },
  {
    "id": "q69",
    "topic": "muc3",
    "level": "Thông hiểu",
    "source": "Rễ cây ngập úng",
    "text": "Cây trồng trên cạn bị ngập úng lâu ngày thường bị thối rễ và chết. Nguyên nhân ở cấp độ tế bào là:",
    "options": [
      "Tế bào rễ hút quá nhiều nước nên vỡ hết thành cellulose.",
      "Đất ngập úng thiếu O₂ → rễ chuyển sang lên men rượu chỉ tạo 2 ATP (không đủ năng lượng hút khoáng chủ động) và tích tụ ethanol gây độc cho tế bào rễ.",
      "Nước ngập làm rễ cây không thể quang hợp.",
      "Rễ cây bị đông cứng vì nhiệt độ nước thấp."
    ],
    "answer": 1,
    "explanation": "Nước chiếm hết khe khí trong đất làm rễ thiếu O₂ → lên men rượu tạo rất ít ATP và tích tụ ethanol gây độc → tế bào rễ chết, thối rễ.",
    "tip": "Đây là lí do nông dân phải xới đất tơi xốp và tiêu úng kịp thời sau mưa lớn!"
  },
  {
    "id": "q70",
    "topic": "muc3",
    "level": "Vận dụng PTNK",
    "source": "Hiệu ứng Pasteur ở Nấm men",
    "text": "Nuôi nấm men trong 2 bình đường: Lô A sục khí O₂ liên tục (hô hấp hiếu khí, ~32 ATP/glucose) và Lô B đậy kín không có O₂ (lên men rượu, 2 ATP/glucose). Để tạo ra cùng 1g sinh khối nấm men, nhận định nào ĐÚNG?",
    "options": [
      "Lô A tiêu thụ nhiều glucose hơn Lô B khoảng 15 lần.",
      "Lô B tiêu thụ nhiều glucose hơn Lô A rất nhiều (khoảng 10–16 lần) vì mỗi phân tử glucose ở Lô B chỉ tạo được 2 ATP.",
      "Cả hai lô tiêu thụ lượng glucose bằng nhau.",
      "Lô B không thể sinh trưởng được chút nào vì thiếu O₂."
    ],
    "answer": 1,
    "explanation": "Vì lên men chỉ tạo 2 ATP/glucose (kém ~16 lần so với hô hấp hiếu khí), để gom đủ ATP tổng hợp cùng 1g sinh khối, nấm men ở Lô B buộc phải tiêu thụ lượng glucose lớn hơn rất nhiều.",
    "tip": "Cũng chính là nội dung Bài 6 trong Tập Biểu đồ Phần 1!"
  },
  {
    "id": "q71",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "7 bậc phân loại",
    "text": "Thứ tự đúng của 7 bậc phân loại sinh vật từ NHỎ đến LỚN là:",
    "options": [
      "Loài → Họ → Chi → Bộ → Lớp → Ngành → Giới.",
      "Loài → Chi (Giống) → Họ → Bộ → Lớp → Ngành → Giới.",
      "Chi → Loài → Bộ → Họ → Lớp → Ngành → Giới.",
      "Giới → Ngành → Lớp → Bộ → Họ → Chi → Loài."
    ],
    "answer": 1,
    "explanation": "Từ nhỏ đến lớn: Loài → Chi (Giống) → Họ → Bộ → Lớp → Ngành → Giới. Loài là đơn vị phân loại cơ bản nhất.",
    "tip": "Mẹo đọc kỹ đề: xem đề hỏi 'từ NHỎ đến LỚN' hay 'từ LỚN đến NHỎ'!"
  },
  {
    "id": "q72",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Danh pháp hai phần",
    "text": "Theo quy tắc danh pháp hai phần của Carl Linnaeus, cách viết tên khoa học nào sau đây là ĐÚNG QUY CHUẨN?",
    "options": [
      "homo Sapiens",
      "Homo Sapiens",
      "Homo sapiens (viết in nghiêng)",
      "HOMO SAPIENS"
    ],
    "answer": 2,
    "explanation": "Danh pháp hai phần gồm: Tên Chi (viết hoa chữ cái đầu) + tính ngữ định danh loài (viết thường hoàn toàn), toàn bộ viết in nghiêng (hoặc gạch chân khi viết tay).",
    "tip": "Ví dụ chuẩn: Homo sapiens (Người), Oryza sativa (Lúa), Panthera tigris (Hổ)."
  },
  {
    "id": "q73",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Suy luận quan hệ họ hàng từ danh pháp",
    "text": "Xét 3 loài mèo lớn: Hổ (Panthera tigris), Sư tử (Panthera leo) và Mèo nhà (Felis catus) — cả ba đều thuộc họ Mèo (Felidae). Hai loài nào có quan hệ họ hàng gần nhau nhất?",
    "options": [
      "Hổ và Mèo nhà.",
      "Hổ và Sư tử (vì cùng chung bậc Chi Panthera, thấp hơn bậc Họ).",
      "Sư tử và Mèo nhà.",
      "Cả ba có quan hệ họ hàng hoàn toàn ngang nhau."
    ],
    "answer": 1,
    "explanation": "Hổ (Panthera tigris) và Sư tử (Panthera leo) có cùng tên Chi (Panthera), còn Mèo nhà thuộc Chi khác (Felis). Bậc phân loại chung càng nhỏ thì quan hệ họ hàng càng gần.",
    "tip": "Chỉ cần nhìn từ đầu tiên (Tên Chi) giống nhau = cùng Chi → họ hàng rất gần!"
  },
  {
    "id": "q74",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Cấu tạo Virus",
    "text": "Thành phần cấu tạo BẮT BUỘC có ở mọi loại virus là gì?",
    "options": [
      "Màng sinh chất, tế bào chất và nhân hoàn chỉnh.",
      "Lõi nucleic acid (DNA hoặc RNA) và vỏ protein (capsid).",
      "Thành tế bào peptidoglycan và ribosome 70S.",
      "Lục lạp, ty thể và vỏ ngoài lipid."
    ],
    "answer": 1,
    "explanation": "Virus chưa có cấu tạo tế bào; mọi virus đều gồm 2 thành phần bắt buộc: lõi vật chất di truyền (DNA HOẶC RNA) và vỏ protein capsid (một số loài có thêm vỏ ngoài lipid + gai glycoprotein).",
    "tip": "Lưu ý: Mỗi virus chỉ chứa DNA HOẶC RNA, không chứa đồng thời cả hai như tế bào!"
  },
  {
    "id": "q75",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Đặc điểm sống của Virus",
    "text": "Vì sao virus KHÔNG được xếp vào bất kì giới nào trong 5 giới sinh vật?",
    "options": [
      "Vì virus có kích thước quá lớn.",
      "Vì virus chưa có cấu tạo tế bào và phải ký sinh nội bào bắt buộc (bên ngoài tế bào chủ không tự trao đổi chất hay nhân lên được).",
      "Vì virus chỉ gây bệnh cho thực vật.",
      "Vì virus không chứa protein hay nucleic acid."
    ],
    "answer": 1,
    "explanation": "5 giới sinh vật đều có cấu tạo tế bào (nhân sơ hoặc nhân thực). Virus chưa phải là tế bào, không có ribosome hay bộ máy chuyển hóa riêng nên phải ký sinh nội bào bắt buộc.",
    "tip": "Nhớ 2 cụm từ khóa về virus: 'Chưa có cấu tạo tế bào' và 'Ký sinh nội bào bắt buộc'."
  },
  {
    "id": "q76",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Virus & Kháng sinh",
    "text": "Tại sao thuốc kháng sinh (như penicillin, amoxicillin) tiêu diệt được vi khuẩn nhưng KHÔNG có tác dụng trị bệnh cảm cúm do virus?",
    "options": [
      "Vì virus lớn hơn vi khuẩn nên kháng sinh không vào được.",
      "Vì kháng sinh tấn công thành tế bào peptidoglycan hoặc ribosome 70S của vi khuẩn, trong khi virus không có cấu tạo tế bào nên không có đích tác động này.",
      "Vì virus có thành cellulose bảo vệ.",
      "Vì virus sống ở ngoài không khí nên thuốc không gặp được."
    ],
    "answer": 1,
    "explanation": "Virus không có thành peptidoglycan hay ribosome riêng nên kháng sinh hoàn toàn vô tác dụng. Phòng chống virus chủ yếu nhờ vaccine, vệ sinh phòng dịch và thuốc kháng virus đặc hiệu.",
    "tip": "Lạm dụng kháng sinh còn gây diệt vi khuẩn có lợi và chọn lọc chủng vi khuẩn kháng thuốc!"
  },
  {
    "id": "q77",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Phân biệt tác nhân gây bệnh",
    "text": "Nhóm bệnh nào sau đây đều do VIRUS gây ra?",
    "options": [
      "Lao phổi, uốn ván, bệnh tả.",
      "Cúm, sốt xuất huyết, HIV/AIDS, bệnh dại.",
      "Sốt rét, kiết lị amip, bệnh nấm da.",
      "Thương hàn, sốt rét, bệnh khảm thuốc lá."
    ],
    "answer": 1,
    "explanation": "Cúm, sốt xuất huyết, HIV/AIDS, dại, sởi đều do Virus. (Lao, uốn ván, tả, thương hàn do Vi khuẩn; Sốt rét do trùng sốt rét Plasmodium thuộc Nguyên sinh vật; nấm da do Nấm).",
    "tip": "Cực kỳ dễ nhầm: Sốt xuất huyết do VIRUS (muỗi vằn truyền), còn Sốt rét do NGUYÊN SINH VẬT (muỗi Anopheles truyền)!"
  },
  {
    "id": "q78",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Ứng dụng có ích của Virus",
    "text": "Ngoài việc gây bệnh, virus còn có vai trò hữu ích nào trong đời sống và công nghệ sinh học?",
    "options": [
      "Làm vector chuyển gen, sản xuất vaccine và chế tạo thuốc trừ sâu sinh học.",
      "Quang hợp cung cấp khí O₂ cho khí quyển.",
      "Cố định đạm trực tiếp trong nốt sần rễ cây họ Đậu.",
      "Lên men làm sữa chua và muối dưa cải."
    ],
    "answer": 0,
    "explanation": "Trong công nghệ sinh học, virus đã làm yếu/biến đổi được dùng để sản xuất vaccine, làm vector đưa gen vào tế bào, hoặc dùng virus đặc hiệu côn trùng làm thuốc trừ sâu sinh học an toàn.",
    "tip": "Không phải mọi virus hay vi khuẩn đều có hại — đề chuyên rất thích hỏi cả mặt LỢI và HẠI!"
  },
  {
    "id": "q79",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Thành tế bào 3 nhóm sinh vật",
    "text": "Thành phần cấu tạo chính của thành tế bào ở Vi khuẩn, Nấm và Thực vật lần lượt là:",
    "options": [
      "Cellulose — Peptidoglycan — Chitin.",
      "Peptidoglycan — Chitin — Cellulose.",
      "Chitin — Cellulose — Peptidoglycan.",
      "Tinh bột — Glycogen — Protein."
    ],
    "answer": 1,
    "explanation": "Vi khuẩn: peptidoglycan; Nấm: chitin; Thực vật: cellulose; Động vật: không có thành tế bào.",
    "tip": "Bộ ba bắt buộc thuộc lòng: Vi khuẩn = Peptidoglycan | Nấm = Chitin | Thực vật = Cellulose."
  },
  {
    "id": "q80",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Giới Khởi sinh — Vi khuẩn có ích",
    "text": "Vi khuẩn Rhizobium sống cộng sinh trong nốt sần rễ cây họ Đậu mang lại lợi ích trực tiếp gì cho cây và cho đất?",
    "options": [
      "Quang hợp thay cho lá cây họ Đậu.",
      "Cố định nitrogen (N₂) trong không khí thành dạng đạm (NH₄⁺) mà cây hấp thụ được, giúp làm giàu đạm cho đất.",
      "Phân giải hoàn toàn thành cellulose của rễ cây.",
      "Tiết kháng sinh tiêu diệt mọi loài côn trùng thụ phấn."
    ],
    "answer": 1,
    "explanation": "Thực vật không thể tự sử dụng khí N₂ tự do trong không khí; vi khuẩn cố định đạm (Rhizobium) chuyển hóa N₂ thành dạng đạm dễ tiêu giúp cây sinh trưởng tốt và cải tạo đất.",
    "tip": "Cơ sở khoa học của biện pháp trồng xen canh / luân canh cây họ Đậu trong nông nghiệp!"
  },
  {
    "id": "q81",
    "topic": "muc4",
    "level": "Vận dụng PTNK",
    "source": "Chuẩn đề PTNK 2025 (Câu I.4)",
    "text": "Một nông dân bón phân vi sinh chứa vi khuẩn cố định đạm vào đất trồng ngô, ngay sau đó lại phun thuốc diệt vi sinh vật phổ rộng lên đất để phòng bệnh rễ. Điều gì có khả năng xảy ra nhất?",
    "options": [
      "Cây ngô phát triển vượt trội vì đất sạch hoàn toàn mầm bệnh.",
      "Thuốc diệt vi sinh phổ rộng tiêu diệt cả vi khuẩn cố định đạm có lợi vừa bón, làm cây ngô không tăng trưởng tốt như kỳ vọng.",
      "Vi khuẩn cố định đạm biến thành nấm rễ cộng sinh.",
      "Thuốc diệt vi sinh tự biến thành phân đạm cho ngô."
    ],
    "answer": 1,
    "explanation": "Thuốc diệt vi sinh phổ rộng tiêu diệt không chọn lọc cả vi sinh vật gây hại lẫn vi khuẩn cố định đạm có lợi vừa bón, làm mất hiệu quả phân bón vi sinh.",
    "tip": "Ý d trong Câu I đề chính thức PTNK 2025!"
  },
  {
    "id": "q82",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Giới Nguyên sinh",
    "text": "Phát biểu nào sau đây về Giới Nguyên sinh (Protista) là ĐÚNG?",
    "options": [
      "Tất cả nguyên sinh vật đều là sinh vật nhân sơ chưa có màng nhân.",
      "Nguyên sinh vật là sinh vật nhân thực (đa số đơn bào); bao gồm các nhóm như tảo (tự dưỡng quang hợp tạo nhiều O₂ dưới nước) và động vật nguyên sinh (trùng giày, trùng sốt rét...).",
      "Tất cả nguyên sinh vật đều có thành tế bào bằng peptidoglycan.",
      "Nguyên sinh vật không có vai trò gì trong chuỗi thức ăn dưới nước."
    ],
    "answer": 1,
    "explanation": "Giới Nguyên sinh thuộc sinh vật NHÂN THỰC (có màng nhân và bào quan có màng), đa số đơn bào; tảo cung cấp lượng lớn O₂ và làm thức ăn cơ sở dưới nước, một số loài gây bệnh (sốt rét, kiết lị).",
    "tip": "Đừng nhầm Nguyên sinh (NHÂN THỰC) với Khởi sinh/Vi khuẩn (NHÂN SƠ)!"
  },
  {
    "id": "q83",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Giới Nấm vs. Giới Thực vật",
    "text": "Vì sao Nấm rơm mọc cố định trên đất/rơm và có thành tế bào nhưng KHÔNG được xếp vào Giới Thực vật?",
    "options": [
      "Vì nấm rơm là sinh vật nhân sơ.",
      "Vì nấm rơm không có diệp lục, sống dị dưỡng (hấp thụ chất hữu cơ) và có thành tế bào bằng chitin.",
      "Vì nấm rơm không có khả năng sinh sản.",
      "Vì nấm rơm chỉ sống dưới nước."
    ],
    "answer": 1,
    "explanation": "Nấm là sinh vật nhân thực dị dưỡng (không có diệp lục để quang hợp), có thành tế bào bằng chitin — khác hẳn thực vật (tự dưỡng quang hợp, thành cellulose).",
    "tip": "Mặt lợi của nấm: phân giải xác sinh vật, cộng sinh (địa y, nấm rễ), thực phẩm, men, sản xuất kháng sinh penicillin!"
  },
  {
    "id": "q84",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Tiến hóa 4 nhóm Thực vật",
    "text": "Trục tiến hóa từ thấp đến cao của 4 nhóm Thực vật chính (thích nghi dần với đời sống trên cạn) là:",
    "options": [
      "Dương xỉ → Rêu → Hạt trần → Hạt kín.",
      "Rêu → Dương xỉ → Hạt trần → Hạt kín.",
      "Rêu → Hạt trần → Dương xỉ → Hạt kín.",
      "Tảo → Rêu → Hạt kín → Hạt trần."
    ],
    "answer": 1,
    "explanation": "Rêu (chưa có mạch dẫn, rễ giả, phụ thuộc nước) → Dương xỉ (có mạch dẫn, rễ thật, bào tử) → Hạt trần (có hạt lộ trên lá noãn hở) → Hạt kín (có hoa, quả bảo vệ hạt — đa dạng nhất).",
    "tip": "Điểm nhảy vọt của Dương xỉ so với Rêu: đã có MẠCH DẪN và rễ thật!"
  },
  {
    "id": "q85",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Đặc điểm Thực vật Hạt kín",
    "text": "Nguyên nhân chính giúp Thực vật Hạt kín trở thành nhóm thực vật đa dạng và chiếm ưu thế nhất trên Trái Đất hiện nay là gì?",
    "options": [
      "Vì chúng có kích thước nhỏ nhất.",
      "Vì có cơ quan sinh sản là hoa, hạt được bảo vệ an toàn bên trong quả và có nhiều hình thức thụ phấn, phát tán hạt hiệu quả.",
      "Vì chúng không cần nước và ánh sáng để quang hợp.",
      "Vì chúng sinh sản hoàn toàn bằng bào tử."
    ],
    "answer": 1,
    "explanation": "Hoa (thu hút côn trùng/thụ phấn hiệu quả) và quả (bảo vệ hạt & nhờ động vật/gió/nước phát tán đi xa) giúp Thực vật Hạt kín thích nghi rộng rãi ở hầu hết các hệ sinh thái.",
    "tip": "Hạt trần (thông, tuế) có hạt nhưng CHƯA có hoa và quả thật sự!"
  },
  {
    "id": "q86",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Giới Động vật — Không xương sống",
    "text": "Trong Giới Động vật, ngành động vật nào có số lượng loài đông đảo nhất trên Trái Đất (chiếm hơn 70% tổng số loài động vật, tiêu biểu là lớp Côn trùng)?",
    "options": [
      "Ngành Ruột khoang.",
      "Ngành Thân mềm.",
      "Ngành Chân khớp.",
      "Ngành Giun đốt."
    ],
    "answer": 2,
    "explanation": "Ngành Chân khớp (tôm, cua, nhện, đặc biệt là lớp Côn trùng) có bộ xương ngoài bằng chitin, chân phân đốt, khả năng bay (ở côn trùng) và thích nghi cực mạnh nên có số loài đông nhất.",
    "tip": "Chú ý: Vỏ ngoài của Chân khớp cũng cấu tạo từ CHITIN (giống thành tế bào Nấm)!"
  },
  {
    "id": "q87",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "Giới Động vật — Có xương sống",
    "text": "Trục tiến hóa của 5 lớp Động vật có xương sống từ môi trường nước lên cạn là:",
    "options": [
      "Cá → Bò sát → Lưỡng cư → Chim → Thú.",
      "Cá → Lưỡng cư → Bò sát → Chim → Thú.",
      "Lưỡng cư → Cá → Bò sát → Thú → Chim.",
      "Cá → Lưỡng cư → Chim → Bò sát → Thú."
    ],
    "answer": 1,
    "explanation": "Cá (sống hoàn toàn dưới nước) → Lưỡng cư (vừa nước vừa cạn, da ẩm) → Bò sát (thích nghi hoàn toàn trên cạn, vảy sừng) → Chim & Thú (động vật hằng nhiệt, tim 4 ngăn hoàn chỉnh).",
    "tip": "Kiến thức này cũng là nền để đọc hiểu Câu VI đề PTNK 2025 (tim thằn lằn, rùa, chim, thú)!"
  },
  {
    "id": "q88",
    "topic": "muc4",
    "level": "Cơ bản",
    "source": "3 cấp độ Đa dạng sinh học",
    "text": "Đa dạng sinh học được đánh giá ở 3 cấp độ chính nào?",
    "options": [
      "Đa dạng tế bào — Đa dạng mô — Đa dạng cơ quan.",
      "Đa dạng di truyền (gen) — Đa dạng loài — Đa dạng hệ sinh thái.",
      "Đa dạng thực vật — Đa dạng động vật — Đa dạng nấm.",
      "Đa dạng nhiệt độ — Đa dạng ánh sáng — Đa dạng độ ẩm."
    ],
    "answer": 1,
    "explanation": "Ba cấp độ của đa dạng sinh học gồm: Đa dạng di truyền (sự phong phú về nguồn gen trong loài), Đa dạng loài và Đa dạng hệ sinh thái.",
    "tip": "Nhớ bộ 3 chuẩn quốc tế: Di truyền — Loài — Hệ sinh thái."
  },
  {
    "id": "q89",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Sinh vật ngoại lai xâm hại",
    "text": "Việc du nhập ốc bươu vàng hoặc cây mai dương vào Việt Nam đã gây thiệt hại nghiêm trọng cho nông nghiệp và hệ sinh thái bản địa. Đây là ví dụ cho nguyên nhân suy giảm đa dạng sinh học nào?",
    "options": [
      "Biến đổi khí hậu toàn cầu.",
      "Sự xâm nhập của sinh vật ngoại lai xâm hại (cạnh tranh mạnh, thiếu thiên địch tự nhiên ở môi trường mới).",
      "Hoạt động núi lửa phun trào.",
      "Sự thiếu hụt khí CO₂ trong khí quyển."
    ],
    "answer": 1,
    "explanation": "Sinh vật ngoại lai xâm hại khi vào môi trường mới thường không có thiên địch kiểm soát, sinh sản cực nhanh, chèn ép và làm suy giảm các loài bản địa.",
    "tip": "5 nguyên nhân suy giảm chính: Mất sinh cảnh, Khai thác quá mức, Ô nhiễm, Biến đổi khí hậu, Ngoại lai xâm hại."
  },
  {
    "id": "q90",
    "topic": "muc4",
    "level": "Thông hiểu",
    "source": "Bảo tồn tại chỗ vs. chuyển chỗ",
    "text": "Thành lập Vườn quốc gia Cát Tiên và lưu giữ hạt giống quý hiếm trong Ngân hàng gen lần lượt thuộc hai hình thức bảo tồn đa dạng sinh học nào?",
    "options": [
      "Đều là bảo tồn chuyển chỗ.",
      "Bảo tồn tại chỗ (in-situ) và Bảo tồn chuyển chỗ (ex-situ).",
      "Bảo tồn chuyển chỗ và Bảo tồn tại chỗ.",
      "Đều là bảo tồn nhân tạo ngoài tự nhiên."
    ],
    "answer": 1,
    "explanation": "Bảo tồn tại chỗ (in-situ) là bảo vệ loài ngay trong môi trường sống tự nhiên (vườn quốc gia, khu bảo tồn). Bảo tồn chuyển chỗ (ex-situ) là đưa loài/nguồn gen ra ngoài tự nhiên để chăm sóc, lưu giữ (ngân hàng gen, vườn thú, vườn thực vật).",
    "tip": "Mẹo nhớ: Vườn quốc gia = TẠI CHỖ; Ngân hàng gen / Vườn thú = CHUYỂN CHỖ."
  }
];
