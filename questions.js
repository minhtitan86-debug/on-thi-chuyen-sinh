// Ngân hàng 30 câu hỏi Phần 1: Tế bào & Đa dạng sinh học (Đã kiểm duyệt khoa học 100%)
// Bao gồm hình ảnh/đồ thị vector SVG trực quan cho các câu đọc biểu đồ & kính hiển vi.

const TOPICS = [
  {
    id: "muc1",
    num: "Mục 1",
    title: "Khái niệm, Chu kì tế bào & Nguyên phân",
    desc: "Học thuyết tế bào, tỉ lệ S/V, pha G1–S–G2–M, 4 kì nguyên phân & đồ thị DNA."
  },
  {
    id: "muc2",
    num: "Mục 2",
    title: "Cấu tạo tế bào & Bào quan",
    desc: "4 đại phân tử, Nhân sơ vs. Nhân thực, 10 bào quan, Thực vật vs. Động vật."
  },
  {
    id: "muc3",
    num: "Mục 3",
    title: "Trao đổi chất, Thẩm thấu, Enzyme & Năng lượng",
    desc: "Vận chuyển màng, co nguyên sinh, hoạt tính enzyme, quang hợp & hô hấp/lên men."
  },
  {
    id: "muc4",
    num: "Mục 4",
    title: "Đa dạng sinh học & 5 giới sinh vật",
    desc: "Virus vs. Vi khuẩn, thành tế bào, tiến hóa Thực vật, vai trò & bảo tồn."
  }
];

// --- CÁC HÌNH MINH HỌA VECTOR SVG NHÚNG TRỰC TIẾP ---
const SVG_DNA_CYCLE = `<svg viewBox="0 0 430 185" width="100%" style="max-width:440px; display:block; margin:0 auto;">
  <rect x="52" y="18" width="136" height="130" fill="#e8f5e9" opacity="0.7"/>
  <rect x="188" y="18" width="95" height="130" fill="#e3f2fd" opacity="0.7"/>
  <rect x="283" y="18" width="54" height="130" fill="#fff8e1" opacity="0.7"/>
  <rect x="337" y="18" width="38" height="130" fill="#fce4ec" opacity="0.7"/>
  <text x="120" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1b5e20">I</text>
  <text x="235" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0d47a1">II</text>
  <text x="310" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">III</text>
  <text x="356" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9d174d">IV</text>
  <line x1="52" y1="44" x2="395" y2="44" stroke="#cbd5e1" stroke-dasharray="3,3"/>
  <line x1="52" y1="96" x2="395" y2="96" stroke="#cbd5e1" stroke-dasharray="3,3"/>
  <text x="45" y="48" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">4C</text>
  <text x="45" y="100" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155">2C</text>
  <text x="45" y="151" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
  <line x1="52" y1="148" x2="398" y2="148" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="52" y1="148" x2="52" y2="14" stroke="#1e293b" stroke-width="1.5"/>
  <polyline points="52,96 188,96 283,44 360,44 360,96 392,96" fill="none" stroke="#1b5e20" stroke-width="2.8"/>
  <text x="225" y="172" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">Thời gian (1 chu kì tế bào)</text>
  <text x="15" y="85" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b" transform="rotate(-90 15 85)">Hàm lượng DNA / 1 tế bào</text>
</svg>`;

const SVG_PIE_CYCLES = `<svg viewBox="0 0 460 138" width="100%" style="max-width:460px; display:block; margin:0 auto;">
  <!-- A: Full G1, S(1/3), G2, M -->
  <circle cx="72" cy="64" r="46" fill="#e8f5e9" stroke="#1e293b" stroke-width="1.6"/>
  <path d="M72,64 L72,18 A46,46 0 0,1 112,87 Z" fill="#c8e6c9" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M72,64 L112,87 A46,46 0 0,1 27,54 Z" fill="#bbdefb" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M72,64 L27,54 A46,46 0 0,1 58,20 Z" fill="#fff9c4" stroke="#1e293b" stroke-width="1.2"/>
  <path d="M72,64 L58,20 A46,46 0 0,1 72,18 Z" fill="#f8bbd0" stroke="#1e293b" stroke-width="1.2"/>
  <text x="95" y="55" font-size="9" font-weight="700">G1</text>
  <text x="64" y="96" font-size="9" font-weight="700">S</text>
  <text x="41" y="47" font-size="8.5" font-weight="700">G2</text>
  <text x="63" y="31" font-size="8" font-weight="700">M</text>
  <text x="72" y="128" text-anchor="middle" font-size="10" font-weight="700">Hình A</text>

  <!-- B: Huge G2 -->
  <circle cx="195" cy="64" r="34" fill="#fff9c4" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M195,64 L195,30 A34,34 0 0,1 215,37 Z" fill="#c8e6c9" stroke="#1e293b" stroke-width="1.1"/>
  <path d="M195,64 L215,37 A34,34 0 0,1 228,60 Z" fill="#bbdefb" stroke="#1e293b" stroke-width="1.1"/>
  <path d="M195,64 L177,35 A34,34 0 0,1 195,30 Z" fill="#f8bbd0" stroke="#1e293b" stroke-width="1.1"/>
  <text x="194" y="88" text-anchor="middle" font-size="9" font-weight="700">G2</text>
  <text x="200" y="42" font-size="7.5" font-weight="700">G1</text>
  <text x="214" y="55" font-size="7.5" font-weight="700">S</text>
  <text x="184" y="44" font-size="7.5" font-weight="700">M</text>
  <text x="195" y="128" text-anchor="middle" font-size="10" font-weight="700">Hình B</text>

  <!-- C: No G2 (G1, S, M) -->
  <circle cx="305" cy="64" r="34" fill="#e8f5e9" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M305,64 L305,30 A34,34 0 0,1 334,81 Z" fill="#c8e6c9" stroke="#1e293b" stroke-width="1.1"/>
  <path d="M305,64 L334,81 A34,34 0 0,1 276,81 Z" fill="#bbdefb" stroke="#1e293b" stroke-width="1.1"/>
  <path d="M305,64 L276,81 A34,34 0 0,1 305,30 Z" fill="#f8bbd0" stroke="#1e293b" stroke-width="1.1"/>
  <text x="319" y="61" font-size="8.5" font-weight="700">G1</text>
  <text x="302" y="89" font-size="8.5" font-weight="700">S</text>
  <text x="282" y="62" font-size="8.5" font-weight="700">M</text>
  <text x="305" y="128" text-anchor="middle" font-size="10" font-weight="700">Hình C</text>

  <!-- D: Only S and M -->
  <circle cx="402" cy="64" r="20" fill="#bbdefb" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M402,44 A20,20 0 0,0 402,84 Z" fill="#f8bbd0" stroke="#1e293b" stroke-width="1.1"/>
  <text x="392" y="67" text-anchor="middle" font-size="8.5" font-weight="700">M</text>
  <text x="412" y="67" text-anchor="middle" font-size="8.5" font-weight="700">S</text>
  <text x="402" y="128" text-anchor="middle" font-size="10" font-weight="700">Hình D</text>
</svg>`;

const SVG_PLASMOLYSIS = `<svg viewBox="0 0 430 148" width="100%" style="max-width:430px; display:block; margin:0 auto;">
  <!-- Hình a: Co nguyên sinh -->
  <rect x="16" y="12" width="182" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="40" y="24" width="134" height="82" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.8"/>
  <path d="M68,42 Q107,32 146,42 Q154,65 144,88 Q107,97 70,88 Q60,65 68,42 Z" fill="#6b21a8" opacity="0.78" stroke="#3b0764" stroke-width="1.4"/>
  <circle cx="88" cy="60" r="4.5" fill="#1f2937"/>
  <text x="107" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hình a</text>

  <!-- Hình b: Trương nước -->
  <rect x="232" y="12" width="182" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <rect x="256" y="24" width="134" height="82" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.8"/>
  <rect x="260" y="28" width="126" height="74" rx="9" fill="#6b21a8" opacity="0.78" stroke="#3b0764" stroke-width="1.2"/>
  <circle cx="278" cy="46" r="4.5" fill="#1f2937"/>
  <text x="323" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">Hình b</text>
</svg>`;

const SVG_TRANSPORT_SAT = `<svg viewBox="0 0 410 190" width="100%" style="max-width:410px; display:block; margin:0 auto;">
  <line x1="50" y1="54" x2="380" y2="54" stroke="#94a3b8" stroke-dasharray="4,3"/>
  <text x="58" y="48" font-size="8.8" fill="#64748b" font-style="italic">Ngưỡng bão hòa (Vmax)</text>
  <line x1="50" y1="152" x2="385" y2="152" stroke="#1e293b" stroke-width="1.5"/>
  <line x1="50" y1="152" x2="50" y2="16" stroke="#1e293b" stroke-width="1.5"/>
  <polyline points="50,152 375,26" fill="none" stroke="#1565c0" stroke-width="2.4"/>
  <path d="M50,152 Q95,70 190,62 T375,58" fill="none" stroke="#2e7d32" stroke-width="2.6"/>
  <text x="320" y="30" font-size="9.5" font-weight="700" fill="#1565c0">Đường A</text>
  <text x="320" y="74" font-size="9.5" font-weight="700" fill="#2e7d32">Đường B</text>
  <text x="218" y="176" text-anchor="middle" font-size="9.5" font-weight="600">Nồng độ chất tan bên ngoài màng</text>
  <text x="15" y="88" text-anchor="middle" font-size="9.5" font-weight="600" transform="rotate(-90 15 88)">Tốc độ vận chuyển</text>
</svg>`;

const SVG_CO2_LIGHT = `<svg viewBox="0 0 410 190" width="100%" style="max-width:410px; display:block; margin:0 auto;">
  <line x1="52" y1="126" x2="385" y2="126" stroke="#334155" stroke-width="1.3"/>
  <text x="44" y="130" text-anchor="end" font-size="9" font-weight="700">0</text>
  <text x="44" y="152" text-anchor="end" font-size="9" fill="#dc2626">-3</text>
  <line x1="52" y1="158" x2="385" y2="158" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="52" y1="158" x2="52" y2="16" stroke="#1e293b" stroke-width="1.5"/>
  <path d="M52,148 Q95,55 210,42 T375,36" fill="none" stroke="#2e7d32" stroke-width="2.6"/>
  <circle cx="52" cy="148" r="4" fill="#dc2626"/>
  <text x="61" y="151" font-size="9" font-weight="700" fill="#dc2626">Điểm P</text>
  <circle cx="67" cy="126" r="4" fill="#1565c0"/>
  <text x="76" y="122" font-size="9" font-weight="700" fill="#1565c0">Điểm Q</text>
  <circle cx="315" cy="37" r="4" fill="#d97706"/>
  <text x="315" y="28" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Vùng R</text>
  <text x="218" y="178" text-anchor="middle" font-size="9.5" font-weight="600">Cường độ ánh sáng</text>
  <text x="15" y="90" text-anchor="middle" font-size="9.2" font-weight="600" transform="rotate(-90 15 90)">Tốc độ đồng hóa CO₂ thực</text>
</svg>`;

const QUESTIONS = [
  // ==================== MỤC 1 (7 câu) ====================
  {
    id: "q1",
    topic: "muc1",
    source: "Nền tảng Mục 1.3",
    text: "Tại sao tế bào không thể lớn lên mãi mà khi đạt một kích thước nhất định phải tiến hành phân chia?",
    options: [
      "Vì màng sinh chất không thể tổng hợp thêm phospholipid.",
      "Vì khi kích thước tăng, thể tích (V) tăng nhanh hơn diện tích bề mặt (S), làm tỉ lệ S/V giảm khiến tế bào khó trao đổi chất hiệu quả.",
      "Vì nhân tế bào sẽ bị vỡ nếu kích thước tế bào vượt quá 100 µm.",
      "Vì tế bào lớn sẽ không còn đủ không gian cho quá trình hô hấp kị khí."
    ],
    answer: 1,
    explanation: "Khi bán kính tế bào tăng, diện tích bề mặt (S) tăng theo bình phương còn thể tích (V) tăng theo lập phương → tỉ lệ S/V giảm mạnh, tốc độ trao đổi chất qua màng không đủ đáp ứng nhu cầu bên trong tế bào.",
    tip: "Tỉ lệ S/V lớn = trao đổi chất nhanh (đây cũng là lý do vi khuẩn sinh sản cực nhanh!)."
  },
  {
    id: "q2",
    topic: "muc1",
    source: "Nền tảng Mục 1.3–1.4",
    text: "Một tế bào sinh dưỡng bình thường có hàm lượng DNA ở pha G₁ là 2C, thực hiện 4 lần nguyên phân liên tiếp. Số tế bào con tạo thành và hàm lượng DNA ở pha G₁ của mỗi tế bào con lần lượt là:",
    options: [
      "8 tế bào con; mỗi tế bào có 2C.",
      "16 tế bào con; mỗi tế bào có 4C.",
      "16 tế bào con; mỗi tế bào có 2C.",
      "32 tế bào con; mỗi tế bào có 1C."
    ],
    answer: 2,
    explanation: "Áp dụng công thức a × 2^k = 1 × 2^4 = 16 tế bào con. Nguyên phân tạo ra các tế bào con giống hệt tế bào mẹ nên hàm lượng DNA ở pha G₁ của mỗi tế bào con vẫn giữ nguyên là 2C.",
    tip: "Nhớ phân biệt: số tế bào tăng theo lũy thừa 2^k, nhưng hàm lượng DNA mỗi tế bào con vẫn là 2C."
  },
  {
    id: "q3",
    topic: "muc1",
    source: "Chuẩn đề PTNK 2026 (Câu IV)",
    text: "Một loại thuốc có tác dụng ức chế quá trình lắp ráp các vi ống tạo thoi phân bào (thoi vô sắc). Thuốc này tác động trực tiếp đến pha nào của chu kì tế bào?",
    options: [
      "Pha G₁ (tăng trưởng tế bào).",
      "Pha S (nhân đôi DNA và nhiễm sắc thể).",
      "Pha M (nguyên phân).",
      "Cả pha G₁ và pha S."
    ],
    answer: 2,
    explanation: "Thoi phân bào (thoi vô sắc) được hình thành ở kì đầu của Pha M (nguyên phân) để đính vào tâm động và kéo các chromatid về 2 cực. Pha S chỉ làm nhiệm vụ nhân đôi DNA và NST.",
    tip: "Bẫy kinh điển của đề PTNK 2026: Đừng nhầm thoi vô sắc với pha S!"
  },
  {
    id: "q4",
    topic: "muc1",
    source: "Đọc biểu đồ DNA — Mục 1.4",
    text: "Quan sát đồ thị biến đổi hàm lượng DNA trong 1 tế bào qua một chu kì tế bào. Giai đoạn II là pha nào và vì sao hàm lượng DNA giảm đột ngột từ 4C về 2C ở cuối giai đoạn IV?",
    visual: SVG_DNA_CYCLE,
    options: [
      "Giai đoạn II là pha G₂; giảm về 2C do DNA bị phân hủy bớt.",
      "Giai đoạn II là pha S (nhân đôi DNA); giảm đột ngột về 2C do tế bào phân chia tế bào chất thành 2 tế bào con ở cuối pha M.",
      "Giai đoạn II là pha M; giảm về 2C do màng nhân tiêu biến.",
      "Giai đoạn II là pha G₁; giảm về 2C do các chromatid tách nhau ở kì sau."
    ],
    answer: 1,
    explanation: "Hàm lượng DNA tăng dần từ 2C → 4C ở giai đoạn II chính là pha S (nhân đôi DNA). Ở cuối giai đoạn IV (cuối pha M), tế bào mẹ tách thành 2 tế bào con, chia đều DNA nên mỗi tế bào con trở về 2C.",
    tip: "Lưu ý cực quan trọng: Ở kì sau, chromatid đã tách nhau nhưng vẫn nằm chung 1 tế bào nên DNA vẫn là 4C!"
  },
  {
    id: "q5",
    topic: "muc1",
    source: "Bẫy đề Chuyên Sở (Câu 2.1)",
    text: "Một tế bào sinh dưỡng có hàm lượng DNA ở pha G₁ là 2C đang ở KÌ SAU của quá trình nguyên phân. Tổng hàm lượng DNA trong tế bào đó tại thời điểm này là bao nhiêu?",
    options: [
      "1C",
      "2C",
      "4C",
      "8C"
    ],
    answer: 2,
    explanation: "Sau pha S, hàm lượng DNA là 4C và duy trì mức 4C suốt pha G₂, kì đầu, kì giữa và KÌ SAU. Chỉ khi hoàn tất phân chia tế bào chất ở cuối kì cuối (tách thành 2 tế bào con), mỗi tế bào con mới có 2C.",
    tip: "Mẹo chốt: Kì đầu = 4C, Kì giữa = 4C, Kì sau = 4C → tách 2 TB con mới về 2C."
  },
  {
    id: "q6",
    topic: "muc1",
    source: "Đề luyện Chuyên Sinh (Câu I.2)",
    text: "Quan sát 4 biểu đồ tròn chu kì tế bào (A, B, C, D). Biết tế bào phôi ruồi giấm không diễn ra pha G₁ và G₂; tế bào nấm men nảy chồi sau pha S tiến hành ngay nguyên phân (không có G₂). Tế bào phôi ruồi giấm và nấm men nảy chồi lần lượt ứng với hình nào?",
    visual: SVG_PIE_CYCLES,
    options: [
      "Hình D và Hình C.",
      "Hình C và Hình D.",
      "Hình B và Hình C.",
      "Hình D và Hình B."
    ],
    answer: 0,
    explanation: "Hình D chỉ có 2 pha S và M (không có G₁, G₂) → tế bào phôi ruồi giấm. Hình C có G₁, S, M (không có G₂, sau S vào thẳng M) → nấm men nảy chồi. (Hình A: biểu bì người có S ≈ 1/3; Hình B: nấm men phân đôi có G₂ rất dài).",
    tip: "Với biểu đồ tròn chu kì tế bào, hãy đếm xem hình đó KHUYẾT pha nào trước tiên!"
  },
  {
    id: "q7",
    topic: "muc1",
    source: "Chuẩn đề Minh họa PTNK (Câu III)",
    text: "Để quan sát hình dạng đặc trưng và đếm chính xác số lượng nhiễm sắc thể lưỡng bội (2n) của một loài sinh vật, người ta thường quan sát tế bào ở kì nào của nguyên phân?",
    options: [
      "Kì đầu, vì màng nhân bắt đầu tiêu biến.",
      "Kì giữa, vì các NST kép co xoắn cực đại và xếp thành 1 hàng trên mặt phẳng xích đạo.",
      "Kì sau, vì các chromatid đang di chuyển nhanh về hai cực.",
      "Kì cuối, vì các NST đã giãn xoắn hoàn toàn."
    ],
    answer: 1,
    explanation: "Ở kì giữa nguyên phân, NST kép đóng xoắn cực đại nên có hình dạng, kích thước rõ nhất và xếp ngay ngắn thành 1 hàng trên mặt phẳng xích đạo, rất thuận lợi để đếm bộ NST 2n.",
    tip: "Nhìn hình thấy NST chữ X xếp 1 hàng ngang chính giữa = Kì giữa nguyên phân."
  },

  // ==================== MỤC 2 (8 câu) ====================
  {
    id: "q8",
    topic: "muc2",
    source: "Bẫy hay gặp — Đề Chuyên Sinh",
    text: "Tập hợp nào sau đây gồm ĐẦY ĐỦ các cấu trúc có chứa nucleic acid (DNA hoặc RNA) trong tế bào sinh vật?",
    options: [
      "Nhân tế bào, ti thể, lục lạp, bộ máy Golgi.",
      "Nhân tế bào, lưới nội chất hạt, lục lạp, ti thể, plasmid.",
      "Nhân tế bào, lưới nội chất trơn, ti thể, không bào.",
      "Nhân tế bào, màng sinh chất, lục lạp, lysosome."
    ],
    answer: 1,
    explanation: "5 cấu trúc chứa nucleic acid: Nhân (DNA, RNA), Lưới nội chất hạt (đính ribosome có rRNA), Lục lạp & Ti thể (có DNA vòng và ribosome riêng), Plasmid (chính là phân tử DNA vòng nhỏ ở vi khuẩn).",
    tip: "2 cái bẫy học sinh hay quên nhất: Lưới nội chất hạt (có ribosome = rRNA) và Plasmid (DNA vòng)!"
  },
  {
    id: "q9",
    topic: "muc2",
    source: "Nền tảng Mục 2.1",
    text: "Phát biểu nào sau đây về các nguyên tố hóa học trong tế bào là CHÍNH XÁC?",
    options: [
      "Sắt (Fe) và Iodine (I) là nguyên tố đa lượng vì rất quan trọng đối với cơ thể người.",
      "Nguyên tố vi lượng chiếm dưới 0,01% khối lượng cơ thể nhưng không thể thiếu (vd: Fe trong hemoglobin, I trong thyroxine).",
      "C, H, O là các nguyên tố khoáng vi lượng cấu tạo nên nước.",
      "Magnesium (Mg) là thành phần cấu tạo trực tiếp của hemoglobin ở người."
    ],
    answer: 1,
    explanation: "Vi lượng (Fe, I, Zn, Cu...) chiếm < 0,01% nhưng thiết yếu (Fe trong hemoglobin vận chuyển O₂, I trong hormone tuyến giáp). Mg là nguyên tố đa lượng có trong diệp lục của thực vật.",
    tip: "Đừng nhầm: 'rất quan trọng' không đồng nghĩa với 'đa lượng' — phân biệt theo tỉ lệ khối lượng (< 0,01% là vi lượng)."
  },
  {
    id: "q10",
    topic: "muc2",
    source: "Nền tảng Mục 2.1",
    text: "Nhóm đại phân tử hữu cơ nào KHÔNG cấu tạo theo nguyên tắc đa phân, có vai trò dự trữ năng lượng lâu dài (gấp ~2 lần đường bột) và cấu tạo lớp kép màng sinh chất?",
    options: [
      "Carbohydrate.",
      "Protein.",
      "Lipid.",
      "Nucleic acid."
    ],
    answer: 2,
    explanation: "Lipid không có cấu trúc đa phân thật sự (gồm mỡ/dầu, phospholipid tạo lớp kép màng sinh chất, steroid như cholesterol và hormone steroid) và dự trữ năng lượng cao gấp ~2 lần carbohydrate.",
    tip: "4 đại phân tử: 3 nhóm là đa phân (Carbohydrate, Protein, Nucleic acid), chỉ riêng Lipid KHÔNG phải đa phân."
  },
  {
    id: "q11",
    topic: "muc2",
    source: "Nền tảng Mục 2.2A",
    text: "Đặc điểm nào sau đây chỉ có ở tế bào Nhân sơ (vi khuẩn) mà KHÔNG có ở tế bào Động vật?",
    options: [
      "Có màng sinh chất và ribosome.",
      "Có vật chất di truyền là DNA.",
      "Chưa có màng nhân, không có các bào quan có màng, có thành tế bào bằng peptidoglycan.",
      "Có ty thể để thực hiện hô hấp tế bào."
    ],
    answer: 2,
    explanation: "Tế bào nhân sơ chưa có màng nhân (DNA vòng trần nằm ở vùng nhân), không có bào quan có màng (không ty thể, lục lạp, ER, Golgi), chỉ có ribosome 70S và thành peptidoglycan.",
    tip: "Ribosome là bào quan KHÔNG màng duy nhất có mặt ở CẢ nhân sơ và nhân thực!"
  },
  {
    id: "q12",
    topic: "muc2",
    source: "Suy luận Cấu tạo – Chức năng",
    text: "Tế bào cơ tim (co bóp liên tục suốt đời) và tế bào gan (giải độc rượu, thuốc) lần lượt có sự phát triển nổi bật của bào quan nào sau đây?",
    options: [
      "Cơ tim: nhiều không bào; Gan: nhiều lục lạp.",
      "Cơ tim: nhiều ty thể; Gan: nhiều lưới nội chất trơn (và ty thể).",
      "Cơ tim: nhiều lysosome; Gan: nhiều thành tế bào.",
      "Cơ tim: nhiều bộ máy Golgi; Gan: nhiều trung thể."
    ],
    answer: 1,
    explanation: "Tế bào cơ tim tiêu thụ lượng ATP cực lớn liên tục nên có mật độ ty thể rất dày đặc. Tế bào gan đảm nhiệm chức năng khử độc nên có hệ thống lưới nội chất trơn (ER trơn) phát triển mạnh.",
    tip: "Quy tắc suy luận PTNK: Nhu cầu ATP cao → nhiều Ty thể; Tiết protein → nhiều ER hạt & Golgi; Tiêu diệt vi khuẩn (bạch cầu) → nhiều Lysosome."
  },
  {
    id: "q13",
    topic: "muc2",
    source: "Suy luận Mục 2.2B",
    text: "Insulin là một loại hormone có bản chất là protein do tế bào tụy tổng hợp và tiết vào máu. Trình tự các cấu trúc tham gia tổng hợp, đóng gói và đưa insulin ra khỏi tế bào là:",
    options: [
      "Lưới nội chất trơn → Lysosome → Màng sinh chất.",
      "Ribosome trên lưới nội chất hạt → Bộ máy Golgi → Túi tiết → Xuất bào qua màng sinh chất.",
      "Ty thể → Không bào trung tâm → Khuếch tán đơn giản qua màng.",
      "Nhân con → Peroxisome → Kênh protein màng."
    ],
    answer: 1,
    explanation: "Protein tiết (như insulin, enzyme tiêu hóa) được tổng hợp tại ribosome đính trên ER hạt → chuyển tới bộ máy Golgi để biến đổi, đóng gói vào túi tiết → hòa màng và giải phóng ra ngoài bằng xuất bào.",
    tip: "Nhớ chuỗi dây chuyền vàng: ER hạt (sản xuất) → Golgi (đóng gói) → Xuất bào (giao hàng)."
  },
  {
    id: "q14",
    topic: "muc2",
    source: "Bẫy So sánh TV – ĐV",
    text: "Nhận định nào sau đây là ĐÚNG khi so sánh tế bào Thực vật bậc cao và tế bào Động vật?",
    options: [
      "Tế bào thực vật bậc cao không có trung tử nên không thể hình thành thoi phân bào khi nguyên phân.",
      "Cả tế bào thực vật và tế bào động vật đều dự trữ năng lượng chủ yếu dưới dạng glycogen.",
      "Tế bào thực vật có thành cellulose, lục lạp (ở mô quang hợp), không bào trung tâm lớn; tế bào động vật không có các đặc điểm này.",
      "Tế bào thực vật không có ty thể vì đã có lục lạp tạo năng lượng."
    ],
    answer: 2,
    explanation: "Thực vật bậc cao không có trung tử nhưng VẪN tạo được thoi phân bào; thực vật dự trữ tinh bột (động vật dự trữ glycogen); và tế bào thực vật VẪN CÓ ty thể để hô hấp tế bào!",
    tip: "Đừng mắc 2 bẫy kinh điển: (1) Cây vẫn có ty thể; (2) Cây bậc cao không có trung tử nhưng vẫn tạo thoi phân bào."
  },
  {
    id: "q15",
    topic: "muc2",
    source: "Đề Minh họa PTNK (Câu I.2–3)",
    text: "Ở tế bào lông hút của rễ cây, thành phần nào chiếm phần lớn thể tích tế bào, chứa dịch tế bào có áp suất thẩm thấu cao giúp tạo động lực hút nước từ đất?",
    options: [
      "Bộ máy Golgi.",
      "Không bào trung tâm lớn.",
      "Lục lạp.",
      "Lysosome."
    ],
    answer: 1,
    explanation: "Tế bào lông hút có 1 không bào trung tâm rất lớn chứa dịch tế bào đậm đặc (áp suất thẩm thấu cao), kết hợp thành mỏng không thấm cutin và hình dạng kéo dài tăng diện tích tiếp xúc giúp hút nước hiệu quả.",
    tip: "Lưu ý: Tế bào lông hút nằm dưới đất tối nên KHÔNG có lục lạp!"
  },

  // ==================== MỤC 3 (9 câu) ====================
  {
    id: "q16",
    topic: "muc3",
    source: "Thí nghiệm Kính hiển vi — Lá thài lài tía",
    text: "Tách tế bào biểu bì lá thài lài tía đặt trong nước cất (giai đoạn 1), sau đó nhỏ dung dịch muối NaCl 10% thay thế nước cất (giai đoạn 2). Quan sát Hình a và Hình b dưới kính hiển vi, nhận định nào ĐÚNG?",
    visual: SVG_PLASMOLYSIS,
    options: [
      "Hình a là giai đoạn 1 (trương nước); Hình b là giai đoạn 2 (co nguyên sinh).",
      "Hình b là giai đoạn 1 (trong nước cất — nhược trương, tế bào trương nước); Hình a là giai đoạn 2 (trong NaCl 10% — ưu trương, tế bào mất nước co nguyên sinh).",
      "Cả hai hình đều ở môi trường đẳng trương, chỉ khác nhau độ phóng đại.",
      "Hình a là tế bào bị vỡ thành cellulose do hút quá nhiều nước."
    ],
    answer: 1,
    explanation: "Trong nước cất (nhược trương), nước đi vào tế bào làm khối chất nguyên sinh căng áp sát thành tế bào (Hình b). Khi nhỏ NaCl 10% (ưu trương), nước thoát ra ngoài làm khối chất nguyên sinh co rúm tách rời khỏi thành tế bào để lộ khoảng trắng (co nguyên sinh — Hình a).",
    tip: "Nhìn ảnh kính hiển vi thấy khối màu đậm co nhỏ lại, chừa khoảng trắng bên trong khung thành = CO NGUYÊN SINH."
  },
  {
    id: "q17",
    topic: "muc3",
    source: "Suy luận Thẩm thấu — Mục 3.1",
    text: "Khi ngâm riêng rẽ tế bào hồng cầu người và tế bào biểu bì củ hành vào nước cất (môi trường nhược trương), hiện tượng xảy ra lần lượt là:",
    options: [
      "Cả hai tế bào đều phồng to và vỡ tung.",
      "Hồng cầu teo lại; tế bào hành trương nước.",
      "Hồng cầu phồng to và có thể bị vỡ (tan bào); tế bào hành trương nước nhưng không vỡ nhờ thành cellulose cứng bảo vệ.",
      "Cả hai tế bào đều co nguyên sinh."
    ],
    answer: 2,
    explanation: "Trong môi trường nhược trương (nước cất), nước thẩm thấu đi vào cả 2 tế bào. Hồng cầu không có thành tế bào nên dễ bị vỡ (tan bào); tế bào thực vật có thành cellulose cứng bao ngoài nên chỉ trương căng mà không vỡ.",
    tip: "Thành cellulose là 'áo giáp' giúp tế bào thực vật không bao giờ bị vỡ trong nước cất."
  },
  {
    id: "q18",
    topic: "muc3",
    source: "Đọc biểu đồ — Chuẩn PTNK 2026 (Câu III)",
    text: "Đồ thị biểu diễn tốc độ vận chuyển xuôi chiều gradient nồng độ (không tốn ATP) của hai chất qua màng sinh chất. Vì sao tốc độ của Đường B tăng nhanh ban đầu rồi đi ngang (bão hòa) khi nồng độ bên ngoài tiếp tục tăng cao?",
    visual: SVG_TRANSPORT_SAT,
    options: [
      "Vì tế bào đã tiêu thụ hết năng lượng ATP.",
      "Vì Đường B là khuếch tán tăng cường qua protein màng, mà số lượng protein vận chuyển trên màng là hữu hạn nên đạt giới hạn tối đa (Vmax).",
      "Vì Đường B là khuếch tán đơn giản qua lớp kép phospholipid bị tắc nghẽn.",
      "Vì ở nồng độ cao, chất tan không thể hòa tan trong nước nữa."
    ],
    answer: 1,
    explanation: "Đường A tăng tuyến tính là khuếch tán đơn giản. Đường B đi xuôi gradient không tốn ATP nhưng bị bão hòa (Vmax) là khuếch tán tăng cường qua kênh/protein mang có số lượng hữu hạn trên màng.",
    tip: "Cứ thấy đồ thị vận chuyển 'tăng rồi đi ngang' = có sự tham gia của PROTEIN MÀNG bị bão hòa!"
  },
  {
    id: "q19",
    topic: "muc3",
    source: "Nền tảng Mục 3.1",
    text: "Tế bào lông hút ở rễ cây vẫn có thể hấp thụ ion khoáng K⁺ từ đất vào trong rễ dù nồng độ K⁺ bên trong tế bào rễ cao hơn ngoài đất. Quá trình này diễn ra theo phương thức nào?",
    options: [
      "Khuếch tán đơn giản qua lớp kép phospholipid.",
      "Thẩm thấu thụ động không tiêu tốn ATP.",
      "Vận chuyển chủ động (ngược chiều gradient nồng độ, cần protein bơm và tiêu tốn ATP).",
      "Ẩm bào."
    ],
    answer: 2,
    explanation: "Vận chuyển chất từ nơi nồng độ thấp (ngoài đất) → nơi nồng độ cao (trong rễ) là ngược chiều gradient nồng độ, bắt buộc phải thực hiện bằng vận chuyển chủ động (cần protein đặc hiệu và ATP).",
    tip: "Xuôi chiều (cao → thấp) = Thụ động (0 ATP); Ngược chiều (thấp → cao) = Chủ động (tốn ATP)."
  },
  {
    id: "q20",
    topic: "muc3",
    source: "Suy luận Enzyme — Mục 3.2",
    text: "Một dung dịch chứa enzyme amylase (nhiệt độ tối ưu 37°C) bị đun sôi ở 100°C trong 10 phút, sau đó làm nguội trở về đúng 37°C rồi trộn với tinh bột. Kết quả nào sau đây đúng?",
    options: [
      "Tinh bột được phân giải nhanh như bình thường vì nhiệt độ đã về 37°C.",
      "Tinh bột không bị phân giải vì ở 100°C protein enzyme đã bị biến tính không thuận nghịch, mất hoạt tính vĩnh viễn.",
      "Tinh bột bị phân giải chậm hơn một nửa so với ban đầu.",
      "Enzyme chuyển hóa tinh bột trực tiếp thành protein."
    ],
    answer: 1,
    explanation: "Enzyme có bản chất là protein. Khi nhiệt độ tăng quá cao (100°C), cấu trúc không gian 3 chiều của protein bị phá vỡ (biến tính không thuận nghịch), nên dù hạ về 37°C enzyme cũng không thể hoạt động lại.",
    tip: "Phân biệt: Nhiệt độ QUÁ THẤP (0–4°C) chỉ ức chế tạm thời (ấm lại chạy tiếp); nhiệt độ QUÁ CAO làm biến tính vĩnh viễn!"
  },
  {
    id: "q21",
    topic: "muc3",
    source: "Suy luận Enzyme — Mục 3.2",
    text: "Enzyme pepsin ở dạ dày (pH ≈ 2) khi theo thức ăn xuống ruột non (pH ≈ 8) sẽ ngừng hoạt động. Nguyên nhân chính là do:",
    options: [
      "Ở ruột non không còn cơ chất protein để pepsin phân giải.",
      "Nhiệt độ ở ruột non cao hơn nhiều so với dạ dày.",
      "Mỗi enzyme có pH tối ưu riêng; môi trường kiềm nhẹ ở ruột non làm biến đổi cấu hình trung tâm hoạt động của pepsin.",
      "Pepsin bị đào thải ngay lập tức qua màng ruột non."
    ],
    answer: 2,
    explanation: "Pepsin có pH tối ưu ~2. Khi chuyển sang môi trường pH ~8 của ruột non, điện tích các nhóm chức tại trung tâm hoạt động thay đổi làm biến dạng cấu hình → pepsin mất hoạt tính.",
    tip: "Nhớ 3 mốc pH tiêu hóa kinh điển: Pepsin dạ dày (pH ~2) — Amylase nước bọt (pH ~7) — Trypsin ruột non (pH ~8)."
  },
  {
    id: "q22",
    topic: "muc3",
    source: "Bẫy Quang hợp — Mục 3.3A",
    text: "Trong quá trình quang hợp ở thực vật, toàn bộ khí O₂ giải phóng ra môi trường có nguồn gốc từ chất nào và được tạo ra ở pha nào?",
    options: [
      "Từ CO₂, ở pha tối (chất nền stroma).",
      "Từ H₂O (nhờ quang phân li nước), ở pha sáng (màng thylakoid).",
      "Từ cả CO₂ và H₂O, ở pha sáng.",
      "Từ sự phân giải glucose ở chất nền stroma."
    ],
    answer: 1,
    explanation: "Ở pha sáng (tại màng thylakoid), năng lượng ánh sáng thực hiện quang phân li nước (H₂O) giải phóng O₂ và tạo ATP, NADPH cung cấp cho pha tối (chu trình Calvin tại stroma).",
    tip: "Tuyệt đối nhớ chắc: 100% O₂ quang hợp đến từ H₂O, KHÔNG phải từ CO₂!"
  },
  {
    id: "q23",
    topic: "muc3",
    source: "Đọc biểu đồ — Chuẩn PTNK 2026 (Câu I)",
    text: "Quan sát đồ thị tốc độ đồng hóa CO₂ thực của lá cây theo cường độ ánh sáng. Nhận định nào sau đây là SAI?",
    visual: SVG_CO2_LIGHT,
    options: [
      "Tại điểm P (ánh sáng = 0), giá trị âm (-3) phản ánh cường độ hô hấp tế bào của lá.",
      "Tại điểm Q (tốc độ đồng hóa CO₂ = 0), cường độ quang hợp bằng cường độ hô hấp.",
      "Tại vùng R, tốc độ đồng hóa CO₂ đi ngang do quang hợp bị giới hạn bởi các nhân tố khác ngoài ánh sáng.",
      "Tại điểm Q, cây ngừng hoàn toàn cả quá trình quang hợp lẫn quá trình hô hấp."
    ],
    answer: 3,
    explanation: "Tại điểm Q (điểm bù ánh sáng), tốc độ đồng hóa CO₂ thực = QH − HH = 0 nghĩa là cây VẪN ĐANG quang hợp và hô hấp bình thường, nhưng lượng CO₂ quang hợp hấp thu vừa bằng lượng CO₂ hô hấp thải ra.",
    tip: "Công thức vàng đọc đồ thị PTNK 2026: Tốc độ đồng hóa CO₂ thực = Quang hợp − Hô hấp."
  },
  {
    id: "q24",
    topic: "muc3",
    source: "Suy luận Hô hấp – Lên men — Mục 3.3B",
    text: "Vì sao cây trồng trên cạn nếu bị ngập úng lâu ngày thường bị thối rễ và chết?",
    options: [
      "Vì tế bào rễ hút quá nhiều nước nên bị vỡ tung hết thành cellulose.",
      "Vì đất ngập úng thiếu O₂, rễ chuyển sang lên men rượu chỉ tạo 2 ATP/glucose (không đủ năng lượng) và tích tụ ethanol gây độc cho tế bào rễ.",
      "Vì nước ngập làm ngừng quá trình quang hợp ở rễ cây.",
      "Vì rễ chuyển sang hô hấp hiếu khí tạo quá nhiều nhiệt làm chín tế bào."
    ],
    answer: 1,
    explanation: "Khi ngập úng, nước chiếm hết khe không khí trong đất → rễ thiếu O₂, phải lên men rượu (chỉ tạo 2 ATP so với ~30–32 ATP của hô hấp hiếu khí) đồng thời tích tụ ethanol gây độc → rễ bị thối chết.",
    tip: "Liên hệ song song: Cơ người thiếu O₂ → lên men LACTIC (mỏi cơ); Rễ cây ngập úng thiếu O₂ → lên men RƯỢU (thối rễ)."
  },

  // ==================== MỤC 4 (6 câu) ====================
  {
    id: "q25",
    topic: "muc4",
    source: "Ứng dụng Y học — Mục 4.2",
    text: "Tại sao thuốc kháng sinh (như penicillin) tiêu diệt được nhiều loại vi khuẩn nhưng lại KHÔNG có tác dụng điều trị bệnh cảm cúm do virus?",
    options: [
      "Vì virus có kích thước lớn hơn vi khuẩn nên thuốc không thấm vào được.",
      "Vì kháng sinh tác động lên thành tế bào peptidoglycan hoặc ribosome 70S của vi khuẩn, trong khi virus chưa có cấu tạo tế bào nên không có các đích tác động này.",
      "Vì virus có thành cellulose rất cứng bao bọc bên ngoài.",
      "Vì virus chỉ sống bên ngoài tế bào chủ nên kháng sinh không tiếp cận được."
    ],
    answer: 1,
    explanation: "Virus chưa phải là tế bào (chỉ gồm lõi DNA/RNA + vỏ protein capsid ± vỏ ngoài lipid), không có thành peptidoglycan hay ribosome riêng → kháng sinh hoàn toàn vô tác dụng với virus.",
    tip: "Còn nhớ thêm tác hại của lạm dụng kháng sinh: diệt vi khuẩn có lợi và chọn lọc chủng vi khuẩn kháng thuốc!"
  },
  {
    id: "q26",
    topic: "muc4",
    source: "Phân loại sinh giới — Mục 4.1",
    text: "Theo quy tắc danh pháp hai phần của Carl Linnaeus, cách viết tên khoa học nào sau đây là ĐÚNG QUY CHUẨN?",
    options: [
      "homo Sapiens",
      "Homo Sapiens",
      "Homo sapiens (viết in nghiêng)",
      "HOMO SAPIENS"
    ],
    answer: 2,
    explanation: "Danh pháp hai phần gồm: Tên Chi (viết hoa chữ cái đầu) + tính ngữ định danh loài (viết thường hoàn toàn), và cả cụm được viết in nghiêng (hoặc gạch chân khi viết tay). Ví dụ: Homo sapiens, Oryza sativa.",
    tip: "Mẹo nhớ 7 bậc phân loại từ nhỏ → lớn: Loài → Chi → Họ → Bộ → Lớp → Ngành → Giới."
  },
  {
    id: "q27",
    topic: "muc4",
    source: "So sánh 5 giới — Mục 4.3",
    text: "Thành phần cấu tạo chính của thành tế bào ở Vi khuẩn, Nấm và Thực vật lần lượt là:",
    options: [
      "Cellulose — Peptidoglycan — Chitin.",
      "Peptidoglycan — Chitin — Cellulose.",
      "Chitin — Cellulose — Peptidoglycan.",
      "Protein — Lipid — Tinh bột."
    ],
    answer: 1,
    explanation: "Vi khuẩn (Giới Khởi sinh): thành peptidoglycan; Nấm (Giới Nấm): thành chitin; Thực vật (Giới Thực vật): thành cellulose; Động vật: không có thành tế bào.",
    tip: "Bộ ba bắt buộc thuộc lòng: Vi khuẩn = Peptidoglycan | Nấm = Chitin | Thực vật = Cellulose."
  },
  {
    id: "q28",
    topic: "muc4",
    source: "Phân biệt Giới Nấm vs. Thực vật",
    text: "Nấm rơm mọc cố định trên rơm rạ và có thành tế bào, nhưng KHÔNG được xếp vào Giới Thực vật vì lý do cốt lõi nào?",
    options: [
      "Vì nấm rơm là sinh vật nhân sơ.",
      "Vì nấm rơm không có diệp lục, sống dị dưỡng (hấp thụ chất hữu cơ) và có thành tế bào bằng chitin.",
      "Vì nấm rơm không có khả năng sinh sản.",
      "Vì nấm rơm chỉ sống đơn bào."
    ],
    answer: 1,
    explanation: "Thực vật là sinh vật nhân thực, tự dưỡng quang hợp (có lục lạp/diệp lục), thành cellulose. Nấm là sinh vật nhân thực nhưng KHÔNG có diệp lục, sống dị dưỡng và có thành bằng chitin.",
    tip: "Nhiều bạn nhầm nấm là thực vật vì nấm đứng yên một chỗ — hãy nhớ nấm KHÔNG quang hợp được!"
  },
  {
    id: "q29",
    topic: "muc4",
    source: "Chuẩn đề PTNK 2025 (Câu I.4)",
    text: "Một nông dân bón phân vi sinh chứa vi khuẩn cố định đạm vào đất trồng ngô, ngay sau đó lại phun thuốc diệt vi sinh vật phổ rộng lên đất để phòng bệnh rễ. Điều gì có khả năng xảy ra nhất?",
    options: [
      "Cây ngô tăng trưởng vượt trội vì đất sạch hoàn toàn mầm bệnh.",
      "Thuốc diệt vi sinh phổ rộng tiêu diệt luôn cả vi khuẩn cố định đạm có lợi vừa bón, khiến cây ngô không tăng trưởng tốt như kỳ vọng.",
      "Vi khuẩn cố định đạm sẽ biến thành virus giúp bảo vệ rễ ngô.",
      "Thuốc diệt vi sinh chuyển hóa thành phân đạm cung cấp thêm nitrogen cho cây."
    ],
    answer: 1,
    explanation: "Thuốc diệt vi sinh phổ rộng không phân biệt vi sinh vật có hại hay có lợi → tiêu diệt cả vi khuẩn cố định đạm vừa bón vào đất, làm mất tác dụng của phân bón vi sinh.",
    tip: "Đây chính là ý d trong Câu I đề chính thức PTNK 2025!"
  },
  {
    id: "q30",
    topic: "muc4",
    source: "Tiến hóa Thực vật & Bảo tồn — Mục 4.3–4.4",
    text: "Nhóm thực vật nào tiến hóa nhất, đa dạng nhất hiện nay nhờ có hoa và quả bảo vệ hạt? Và việc xây dựng Vườn quốc gia Cúc Phương thuộc hình thức bảo tồn nào?",
    options: [
      "Thực vật Hạt trần; bảo tồn chuyển chỗ.",
      "Thực vật Hạt kín; bảo tồn tại chỗ.",
      "Dương xỉ; bảo tồn tại chỗ.",
      "Thực vật Hạt kín; bảo tồn chuyển chỗ."
    ],
    answer: 1,
    explanation: "Trục tiến hóa Thực vật: Rêu → Dương xỉ → Hạt trần → Hạt kín (có hoa, quả bảo vệ hạt — đa dạng nhất). Bảo vệ sinh vật ngay trong môi trường sống tự nhiên (vườn quốc gia, khu bảo tồn) là bảo tồn TẠI CHỖ (ngân hàng gen, vườn thú là bảo tồn chuyển chỗ).",
    tip: "3 cấp độ đa dạng sinh học: Di truyền (gen) — Loài — Hệ sinh thái."
  }
];
