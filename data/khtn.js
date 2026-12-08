/* KHTN 7 – CUỐI HỌC KÌ I: Bài mở đầu; Năng lượng và sự biến đổi (bài 8 – 16 tiết 1); Chất (bài 1 – 4); Vật sống (bài 21 – 26) */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const MD = 'Kĩ năng học KHTN', TD = 'Tốc độ', AM = 'Âm thanh', AS = 'Ánh sáng', CH = 'Nguyên tử & bảng tuần hoàn', VS = 'Quang hợp & hô hấp';
  const P1 = 'Phần I · Nhiều lựa chọn', P2 = 'Phần II · Đúng/Sai', P3 = 'Phần III · Trả lời ngắn';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const r1 = n => Math.round(n * 10) / 10;
  const svg = (w, h, body, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const T = (x, y, s, cls, an) => `<text x="${x}" y="${y}" class="${cls || ''}" text-anchor="${an || 'middle'}" dominant-baseline="middle">${s}</text>`;

  /* Hai đồ thị dao động: cùng tần số (cùng số dao động trên cùng khung), biên độ khác nhau */
  function waves() {
    const one = (ox, amp, cls, name) => {
      let d = '', s = '';
      for (let x = 0; x <= 160; x += 2) d += (x ? 'L' : 'M') + r1(ox + x) + ' ' + r1(70 - amp * Math.sin(x / 160 * 2 * Math.PI * 1.5));
      for (let x = 0; x <= 160; x += 20) s += `<line x1="${ox + x}" y1="10" x2="${ox + x}" y2="130" class="gridl"/>`;
      for (let y = 10; y <= 130; y += 20) s += `<line x1="${ox}" y1="${y}" x2="${ox + 160}" y2="${y}" class="gridl"/>`;
      s += `<line x1="${ox}" y1="70" x2="${ox + 160}" y2="70" class="ln-thin"/>`;
      s += `<path d="${d}" class="${cls}" style="fill:none;stroke-width:2.6"/>`;
      s += T(ox + 80, 146, name, 'b');
      return s;
    };
    let s = one(10, 20, 'ln-c', 'Loa thứ nhất') + one(200, 50, 'ln-a', 'Loa thứ hai');
    // Biên độ loa 2: từ vị trí cân bằng (A) đến đỉnh  →  AB; đỉnh – đáy là CD (= 2 × biên độ)
    const px = 200 + 160 / 6;
    s += `<line x1="${px}" y1="70" x2="${px}" y2="20" class="ln-ok" style="stroke-width:2.4"/>` + T(px - 8, 76, 'A', 'ok') + T(px - 8, 18, 'B', 'ok');
    const qx = 200 + 160 / 2;
    s += `<line x1="${qx}" y1="20" x2="${qx}" y2="120" class="ln-thin" style="stroke-dasharray:4 3"/>` + T(qx + 9, 18, 'C', 'mut') + T(qx + 9, 122, 'D', 'mut');
    s += T(px + 34, 44, 'biên độ = AB', 'ok', 'start');
    return svg(370, 156, s, 'Hai đồ thị dao động âm của hai loa');
  }

  /* Bóng tối tạo bởi nguồn sáng hẹp (bóng đèn pin) và quả bóng */
  function shadow(broad) {
    let s = `<rect x="320" y="10" width="8" height="180" class="fill-card" style="stroke:var(--line)"/>` + T(324, 200, 'Màn chắn', 'mut');
    const ball = `<circle cx="190" cy="100" r="28" class="fill-card" style="stroke:var(--ink,#333);stroke-width:1.5"/>` + T(190, 145, 'Quả bóng', 'mut');
    if (!broad) {
      s += `<circle cx="40" cy="100" r="6" class="dot-a"/>` + T(40, 120, 'Đèn pin', 'mut');
      // tia tiếp tuyến từ S tới bóng, kéo dài tới màn
      const S = [40, 100], k1 = (72 - 100) / (190 - 40), k2 = (128 - 100) / (190 - 40);
      const y1 = 100 + k1 * (320 - 40), y2 = 100 + k2 * (320 - 40);
      s += `<polygon points="190,72 320,${r1(y1)} 320,${r1(y2)} 190,128" style="fill:#111;opacity:.75"/>`;
      s += `<line x1="40" y1="100" x2="320" y2="${r1(y1)}" class="ln-a flow" style="stroke-width:2"/><line x1="40" y1="100" x2="320" y2="${r1(y2)}" class="ln-a flow" style="stroke-width:2"/>`;
      s += `<line x1="40" y1="100" x2="320" y2="20" class="ln-a" style="stroke-width:1.4;opacity:.6"/><line x1="40" y1="100" x2="320" y2="180" class="ln-a" style="stroke-width:1.4;opacity:.6"/>`;
      s += T(300, 100, 'Bóng tối', 'b', 'end');
      return svg(360, 210, s + ball, 'Bóng tối của quả bóng trên màn chắn');
    }
    s += `<rect x="30" y="70" width="14" height="60" rx="6" class="dot-a"/>` + T(37, 145, 'Nguồn rộng', 'mut');
    s += `<polygon points="190,72 320,58 320,142 190,128" style="fill:#111;opacity:.8"/>`;
    s += `<polygon points="190,72 320,30 320,58" style="fill:#111;opacity:.3"/><polygon points="190,128 320,170 320,142" style="fill:#111;opacity:.3"/>`;
    s += `<line x1="44" y1="70" x2="320" y2="170" class="ln-a" style="stroke-width:1.2"/><line x1="44" y1="130" x2="320" y2="30" class="ln-a" style="stroke-width:1.2"/>`;
    s += T(300, 100, 'Vùng tối', 'b', 'end') + T(316, 22, 'Vùng nửa tối', 'a', 'end') + T(316, 182, 'Vùng nửa tối', 'a', 'end');
    return svg(360, 210, s + ball, 'Vùng tối và vùng nửa tối');
  }

  /* Đồ thị ảnh hưởng của nhiệt độ đến quang hợp (giản lược theo đề) */
  function tempGraph() {
    const X = t => 40 + t * 5, Y = v => 160 - v * 3.4;
    let s = '';
    for (let t = 10; t <= 60; t += 10) s += `<line x1="${X(t)}" y1="${Y(0)}" x2="${X(t)}" y2="${Y(40)}" class="gridl"/>` + T(X(t), 172, t, 'mut');
    for (let v = 10; v <= 40; v += 10) s += `<line x1="${X(0)}" y1="${Y(v)}" x2="${X(62)}" y2="${Y(v)}" class="gridl"/>` + T(X(0) - 6, Y(v), v, 'mut', 'end');
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(64)}" y2="${Y(0)}" class="ln"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(44)}" class="ln"/>`;
    const kt = [[5, 3], [20, 12], [30, 17], [36, 25], [38, 30], [40, 25], [45, 18], [52, 0]];
    const cc = [[5, 4], [20, 11], [30, 16], [40, 22], [43, 23], [47, 14], [52, 0]];
    const path = p => p.map((q, i) => (i ? 'L' : 'M') + X(q[0]) + ' ' + r1(Y(q[1]))).join(' ');
    s += `<path d="${path(cc)}" class="ln-c" style="fill:none;stroke-width:2.2"/><path d="${path(kt)}" class="ln-a draw" style="fill:none;stroke-width:2.6"/>`;
    s += `<path d="M${X(38)} ${Y(0)} V${r1(Y(30))}" class="ln-ok" style="stroke-dasharray:4 3;stroke-width:2"/>` + T(X(38), Y(0) + 26, '38 °C', 'ok');
    s += T(X(22), Y(30), 'Khoai tây', 'a') + T(X(55), Y(24), 'Cà chua', 'c');
    s += T(X(63), Y(0) - 10, 't (°C)', 'b', 'end') + T(X(0) + 4, Y(43), 'Cường độ quang hợp', 'b', 'start');
    return svg(380, 205, s, 'Ảnh hưởng của nhiệt độ đến quang hợp');
  }

  const ELEM = [['hydrogen', 'H', 1], ['helium', 'He', 2], ['lithium', 'Li', 3], ['beryllium', 'Be', 4], ['boron', 'B', 5], ['carbon', 'C', 6], ['nitrogen', 'N', 7], ['oxygen', 'O', 8], ['fluorine', 'F', 9], ['neon', 'Ne', 10], ['sodium (natri)', 'Na', 11], ['magnesium', 'Mg', 12], ['aluminium', 'Al', 13], ['silicon', 'Si', 14], ['phosphorus', 'P', 15], ['sulfur', 'S', 16], ['chlorine', 'Cl', 17], ['argon', 'Ar', 18], ['potassium (kali)', 'K', 19], ['calcium', 'Ca', 20]];

  QZ.subjects.khtn = {
    name: 'Khoa học tự nhiên 7', short: 'KHTN',
    tagline: 'Tốc độ, âm thanh, ánh sáng, nguyên tử – bảng tuần hoàn, quang hợp – hô hấp',
    topics: [MD, TD, AM, AS, CH, VS],
    scope: [
      { h: 'Hình thức kiểm tra', items: ['6 điểm trắc nghiệm + 4 điểm tự luận.', 'Thời gian làm bài: 60 phút.', 'Trắc nghiệm gồm 3 phần: nhiều lựa chọn, đúng/sai, trả lời ngắn.'] },
      { h: 'Nội dung ôn tập', items: ['Bài mở đầu (các kĩ năng học tập môn KHTN).', 'Năng lượng và sự biến đổi: bài 8 đến bài 16 (tiết 1) – tốc độ, đồ thị s – t, âm thanh (biên độ, tần số, phản xạ âm, ô nhiễm tiếng ồn), ánh sáng (chùm sáng, bóng tối).', 'Chất và sự biến đổi của chất: bài 1 đến bài 4 (hết phần II.2) – nguyên tử, nguyên tố, sơ lược bảng tuần hoàn.', 'Vật sống: bài 21 đến bài 26 – quang hợp, các yếu tố ảnh hưởng, hô hấp tế bào.'],
        tip: 'Âm <b>to</b> ↔ biên độ lớn; âm <b>cao (bổng)</b> ↔ tần số lớn. Tần số = số dao động : số giây (Hz).' },
      { h: 'Công thức cần nhớ', items: ['v = s : t  ·  s = v × t.', 'Đo độ sâu bằng siêu âm: h = v × t : 2 (âm đi xuống rồi phản xạ lên).', 'Tần số f = số dao động : thời gian (giây).', 'Số proton = số electron = số hiệu nguyên tử Z; số lớp electron = số thứ tự chu kì.'] }
    ],
    questions: [
      /* ---------- PHẦN I ---------- */
      { t: TD, src: P1, ic: '🚴', q: 'Câu 1. Trong các đơn vị sau đây, đơn vị nào là đơn vị đo tốc độ?', o: ['km.h', 'm/s', 'm.s', 's/m'], a: 1,
        hint: 'Tốc độ = quãng đường <b>chia</b> thời gian → đơn vị có dạng "độ dài / thời gian".', e: '<p>v = s : t nên đơn vị là <b>m/s</b> hoặc km/h. Các dạng nhân (km.h, m.s) hay "thời gian / độ dài" (s/m) đều sai.</p>' },
      { t: TD, src: P1, ic: '⏱️', q: 'Câu 2. Trong thí nghiệm đo tốc độ của ô tô đồ chơi trên mặt dốc, dụng cụ nào dùng để đo thời gian ô tô đi từ vạch xuất phát đến vạch đích?', o: ['Thước dài', 'Đồng hồ bấm giây', 'Bút dạ', 'Tấm gỗ'], a: 1,
        hint: 'Câu hỏi hỏi dụng cụ đo <b>thời gian</b>.', e: '<p>Đồng hồ bấm giây đo thời gian; thước đo quãng đường; bút dạ đánh dấu vạch; tấm gỗ làm mặt dốc.</p>' },
      { t: AM, src: P1, ic: '🔊', q: 'Câu 3. Trường hợp nào sau đây có ô nhiễm tiếng ồn?', o: ['Tiếng còi xe cứu thương', 'Tiếng thầy giáo giảng bài trong giờ học', 'Tiếng sấm dội tới tai người', 'Tiếng khoan, đục của công trường đang xây dựng'], a: 3,
        hint: 'Ô nhiễm tiếng ồn: tiếng ồn <b>to và kéo dài</b>, ảnh hưởng xấu tới sức khoẻ, sinh hoạt.', e: '<p>Tiếng khoan, đục ở công trường to và kéo dài nhiều giờ → ô nhiễm tiếng ồn. Còi xe cứu thương, tiếng sấm chỉ xảy ra trong thời gian ngắn; tiếng giảng bài là âm cần nghe.</p>' },
      { t: AS, src: P1, ic: '🔦', q: 'Câu 4. Thực hiện thí nghiệm: dùng miếng bìa có khoét lỗ nhỏ để che bớt …(1)… chiếu từ …(2)…. Bật đèn pin, điều chỉnh miếng bìa sao cho vệt sáng từ lỗ nhỏ đi là là trên mặt màn hứng. Vệt sáng trên màn hứng được coi là …(3)…',
        o: ['(1) ánh sáng; (2) đèn pin; (3) tia sáng', '(1) đèn pin; (2) nguồn; (3) miếng bìa khoét lỗ nhỏ', '(1) năng lượng; (2) màn hứng; (3) ánh sáng', '(1) lỗ nhỏ; (2) màn hứng; (3) đèn pin'], a: 0,
        hint: 'Miếng bìa che bớt cái gì? Ánh sáng phát ra từ đâu? Vệt sáng hẹp, thẳng được gọi là gì?', e: '<p>Miếng bìa che bớt <b>ánh sáng</b> chiếu từ <b>đèn pin</b>; vệt sáng hẹp đi là là trên màn được coi là <b>tia sáng</b> (đường truyền của ánh sáng).</p>' },
      { t: AM, src: P1, ic: '〰️', q: 'Câu 5. Đơn vị của tần số là gì?', o: ['Giây (s)', 'Mét (m)', 'Hertz (Hz)', 'Niutơn (N)'], a: 2,
        hint: 'Tần số = số dao động trong 1 giây.', e: '<p>Đơn vị tần số là <b>hertz (Hz)</b>; 1 Hz = 1 dao động/giây.</p>' },
      { t: AM, src: P1, ic: '🥁', q: 'Câu 6. Ta nghe tiếng trống to hơn khi gõ mạnh vào mặt trống và nhỏ hơn khi gõ nhẹ là vì', o: ['gõ mạnh làm tần số dao động của mặt trống lớn hơn', 'gõ mạnh làm biên độ dao động của mặt trống lớn hơn', 'gõ mạnh làm thành trống dao động mạnh hơn', 'gõ mạnh làm dùi trống dao động mạnh hơn'], a: 1,
        hint: 'Độ <b>to</b> của âm phụ thuộc biên độ; độ <b>cao</b> phụ thuộc tần số.', e: '<p>Gõ mạnh → mặt trống lệch nhiều khỏi vị trí cân bằng → <b>biên độ</b> lớn → âm to. Tần số quyết định âm cao hay thấp.</p>', ef: waves(), efCap: 'Hai âm cùng tần số: biên độ lớn hơn thì âm to hơn.' },
      { t: MD, src: P1, ic: '📏', q: 'Câu 7. Học sinh lựa chọn, sử dụng dụng cụ, thiết bị phù hợp để xác định giá trị kết quả trong thí nghiệm và đời sống. Đây là kĩ năng gì?', o: ['Kĩ năng dự báo', 'Kĩ năng phân loại', 'Kĩ năng liên kết', 'Kĩ năng đo'], a: 3,
        hint: '"Xác định giá trị" bằng dụng cụ → đó là đo.', e: '<p>Dùng dụng cụ để xác định giá trị (độ dài, thời gian, nhiệt độ…) là <b>kĩ năng đo</b>.</p>' },
      { t: CH, src: P1, ic: '🔤', q: 'Câu 8. Cho các kí hiệu hoá học sau: Na, ZN, CA, Al, Ba, CU. Các kí hiệu hoá học nào viết <b>sai</b>?', o: ['Na, ZN, CA', 'Al, Ba, CU', 'ZN, CA, Al', 'ZN, CA, CU'], a: 3,
        hint: 'Quy tắc: chữ cái đầu <b>viết hoa</b>, chữ cái thứ hai (nếu có) <b>viết thường</b>.', e: '<p>Viết đúng phải là Zn, Ca, Cu. Na, Al, Ba đã đúng quy tắc. Vậy các kí hiệu sai: <b>ZN, CA, CU</b>.</p>' },
      { t: VS, src: P1, ic: '🌿', q: 'Câu 9. Chọn chất thích hợp hoàn thành phương trình quang hợp: Nước + ____ —(ánh sáng, diệp lục)→ Glucose + Oxygen', o: ['Protein', 'Carbon dioxide', 'Saccharose', 'Hydrogen'], a: 1,
        hint: 'Lá lấy khí gì từ không khí để quang hợp?', e: '<p>Nước + <b>carbon dioxide</b> → glucose + oxygen (cần ánh sáng và diệp lục).</p>', ef: ['flow', ['💧 Nước + 🌫️ CO₂', '☀️ Ánh sáng + 🟢 Diệp lục', '🍬 Glucose + 🫧 O₂']] },
      { t: VS, src: P1, ic: '🌫️', q: 'Câu 10. Khi nồng độ carbon dioxide trong không khí tăng quá cao thì', o: ['cây sẽ tăng cường độ quang hợp', 'cây sẽ chết vì ngộ độc', 'cây sẽ giảm cường độ quang hợp', 'cây vẫn quang hợp bình thường'], a: 1,
        hint: 'Phân biệt: CO₂ tăng <b>trong giới hạn</b> thì quang hợp tăng; CO₂ tăng <b>quá cao</b> thì sao?',
        e: '<p>Theo SGK KHTN 7: nồng độ CO₂ tăng thì cường độ quang hợp tăng, nhưng khi nồng độ CO₂ tăng <b>quá cao</b> thì cây có thể <b>chết vì ngộ độc</b>.</p><div class="memo">Lưu ý: trên đề cương bản chụp đang khoanh C. Đáp án theo SGK là B; nếu thầy cô chữa khác, em theo đáp án của thầy cô.</div>',
        why: ['Chỉ đúng khi CO₂ tăng trong giới hạn', 'Đúng – nồng độ quá cao gây ngộ độc', 'Chưa phải kết luận của SGK cho trường hợp "quá cao"', 'Sai – CO₂ có ảnh hưởng tới quang hợp'] },

      /* ---------- PHẦN II ---------- */
      { t: AM, src: P2, ic: '🎙️', type: 'tf', q: 'Câu 1. Có hai chiếc micro được kết nối với máy hiện sóng, dao động kí đo âm thanh phát ra từ loa thứ nhất và loa thứ hai lần lượt được ghi trong hình. Chọn Đúng/Sai:',
        f: waves(), hint: G('Biên độ = khoảng cách từ <b>vị trí cân bằng</b> đến đỉnh (không phải từ đỉnh đến đáy).', 'Đếm số dao động trên cùng khung thời gian để so sánh tần số.', 'Biên độ lớn hơn → âm to hơn.'),
        s: [
          { t: 'Biên độ dao động âm của loa thứ hai là CD.', a: false, e: 'CD là khoảng từ đỉnh đến đáy, bằng 2 lần biên độ. Biên độ là <b>AB</b> (từ vị trí cân bằng tới đỉnh).' },
          { t: 'Âm do hai loa phát ra có tần số như nhau.', a: true, e: 'Trên cùng khung thời gian, hai đồ thị có số dao động bằng nhau → cùng tần số.' },
          { t: 'Biên độ dao động âm của loa thứ nhất phát ra nhỏ hơn so với loa thứ hai.', a: true, e: 'Sóng của loa thứ nhất thấp hơn → biên độ nhỏ hơn.' },
          { t: 'Âm do loa thứ nhất phát ra to hơn âm do loa thứ hai phát ra.', a: false, e: 'Loa thứ nhất có biên độ nhỏ hơn nên âm <b>nhỏ hơn</b>.' }
        ], e: '<p>Đáp án: a) Sai · b) Đúng · c) Đúng · d) Sai.</p>' },
      { t: CH, src: P2, ic: '🧪', type: 'tf', q: 'Câu 2. Năm 1869, D.I. Mendeleev (1834 – 1907), nhà bác học người Nga đã xây dựng bảng tuần hoàn các nguyên tố hoá học. Chọn Đúng/Sai:',
        hint: 'Nhớ con số: bảng tuần hoàn hiện nay có <b>7 chu kì</b>, <b>118 nguyên tố</b>, xây dựng theo <b>3 nguyên tắc</b>.',
        s: [
          { t: 'Mỗi nguyên tố hoá học được xếp vào một ô của bảng tuần hoàn, gọi là ô hoá học.', a: true, e: 'Đúng: mỗi nguyên tố chiếm một ô (ô nguyên tố).' },
          { t: 'Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng số lớp electron, được xếp theo chiều điện tích hạt nhân tăng dần khi đi từ trái sang phải.', a: true, e: 'Đúng định nghĩa chu kì.' },
          { t: 'Bảng tuần hoàn hiện nay gồm 8 chu kì, được đánh số từ 1 đến 8, mỗi chu kì là một hàng ngang.', a: false, e: 'Bảng tuần hoàn có <b>7 chu kì</b> (đánh số 1 – 7). Con số 8 là số nhóm A.' },
          { t: 'Ngày nay, bảng tuần hoàn các nguyên tố hoá học gồm 118 nguyên tố hoá học, được xây dựng theo 3 nguyên tắc.', a: true, e: 'Đúng: 118 nguyên tố; 3 nguyên tắc (điện tích hạt nhân tăng dần; cùng số lớp e → cùng hàng; cùng số e hoá trị → cùng cột).' }
        ], e: '<p>Đáp án: a) Đúng · b) Đúng · c) Sai · d) Đúng.</p>' },
      { t: VS, src: P2, ic: '🫁', type: 'tf', q: 'Câu 3. Hô hấp tế bào là quá trình phân giải chất hữu cơ, giải phóng năng lượng cho cơ thể thực hiện hoạt động sống. Chọn Đúng/Sai:',
        hint: 'Hô hấp tế bào xảy ra ở <b>mọi</b> sinh vật; ngoài oxygen còn cần nguyên liệu là chất hữu cơ (glucose).',
        s: [
          { t: 'Hô hấp tế bào diễn ra chủ yếu trong ti thể của tế bào.', a: true, e: 'Ti thể là "nhà máy năng lượng" của tế bào.' },
          { t: 'Sản phẩm của hô hấp tế bào gồm CO₂, nước và năng lượng.', a: true, e: 'Glucose + oxygen → CO₂ + nước + năng lượng (ATP, nhiệt).' },
          { t: 'Quá trình hô hấp tế bào chỉ cần sự tham gia của khí oxygen.', a: false, e: 'Cần cả <b>glucose (chất hữu cơ)</b> và oxygen.' },
          { t: 'Quá trình hô hấp tế bào chỉ diễn ra ở thực vật mà không xảy ra ở động vật.', a: false, e: 'Hô hấp tế bào diễn ra ở <b>mọi</b> tế bào sống, cả thực vật và động vật.' }
        ], e: '<p>Đáp án: a) Đúng · b) Đúng · c) Sai · d) Sai.</p>', ef: ['flow', ['🍬 Glucose + 🫧 O₂', '⚙️ Ti thể', '🌫️ CO₂ + 💧 H₂O + ⚡ Năng lượng']] },

      /* ---------- PHẦN III (chuyển thành chọn đáp số) ---------- */
      { t: TD, src: P3, ic: '🚲', q: 'Câu 1. Đồ thị quãng đường – thời gian mô tả chuyển động của một người đi xe đạp. Hỏi người xe đạp đã dừng lại trong bao nhiêu phút?', o: ['2 phút', '4 phút', '6 phút', '8 phút'], a: 1,
        f: ['stGraph', { pts: [[0, 0], [2, 300], [4, 600], [6, 900], [8, 900], [10, 1500], [12, 1500]], names: ['O', 'A', 'B', 'C', 'D', 'E', 'F'], tmax: 12, tStep: 2, smax: 1500, sStep: 300, tl: 't (phút)', sl: 's (m)' }],
        hint: G('Đoạn đồ thị <b>nằm ngang</b> (s không đổi) = xe đứng yên.', 'Tìm tất cả các đoạn nằm ngang và cộng thời gian lại.'),
        e: '<p>Có 2 đoạn nằm ngang: CD (từ phút 6 đến phút 8) = 2 phút và EF (từ phút 10 đến phút 12) = 2 phút. Tổng thời gian dừng = 2 + 2 = <b>4 phút</b>.</p><div class="memo">Mốc thời gian ở hình đọc theo bản chụp đề cương; nếu đề thật vẽ khác, em vẫn áp dụng cách: cộng độ dài các đoạn nằm ngang.</div>',
        ef: ['stGraph', { pts: [[0, 0], [2, 300], [4, 600], [6, 900], [8, 900], [10, 1500], [12, 1500]], names: ['O', 'A', 'B', 'C', 'D', 'E', 'F'], tmax: 12, tStep: 2, smax: 1500, sStep: 300, tl: 't (phút)', sl: 's (m)', hl: [[3, 'ln-a', 'dừng 2 phút'], [5, 'ln-a', 'dừng 2 phút']], car: true }] },
      { t: AM, src: P3, ic: '🧽', q: 'Câu 2. Cho các vật dụng: tấm kim loại, ghế đệm mút, cái áo len, thảm cỏ, tấm vải nhung, miếng xốp, mặt gương. Có bao nhiêu vật là vật phản xạ âm kém?', o: ['3', '4', '5', '6'], a: 2,
        hint: 'Vật <b>mềm, xốp, bề mặt gồ ghề</b> phản xạ âm kém (hấp thụ âm tốt). Vật <b>cứng, nhẵn</b> phản xạ âm tốt.',
        e: '<p>Phản xạ âm kém: ghế đệm mút, áo len, thảm cỏ, vải nhung, miếng xốp → <b>5 vật</b>. Tấm kim loại và mặt gương cứng, nhẵn nên phản xạ âm tốt.</p>' },
      { t: AM, src: P3, ic: '🐝', q: 'Câu 3. Một con ong mật khi bay đập cánh lên xuống 3300 lần trong 10 s thì tần số dao động của cánh nó là bao nhiêu Hz?', o: ['33 Hz', '330 Hz', '3300 Hz', '33 000 Hz'], a: 1,
        hint: 'f = số dao động : thời gian (s).', e: '<p>f = 3300 : 10 = <b>330 Hz</b>.</p>' },
      { t: AS, src: P3, ic: '🌗', q: 'Câu 4. Trong hình, phía sau vật cản có bao nhiêu loại vùng được phân biệt theo mức độ nhận ánh sáng từ nguồn sáng rộng?', o: ['1', '2', '3', '4'], a: 1,
        f: shadow(true), hint: 'Nguồn sáng rộng tạo ra vùng hoàn toàn không nhận được ánh sáng và vùng nhận được một phần ánh sáng.',
        e: '<p>Có <b>2</b> loại vùng: vùng tối (không nhận được ánh sáng) và vùng tối không hoàn toàn – vùng nửa tối (nhận được một phần ánh sáng).</p>' },
      { t: CH, src: P3, ic: '🧬', q: 'Câu 5. Nguyên tố nitrogen (Z = 7) nằm ở chu kì mấy trong bảng tuần hoàn?', o: ['1', '2', '3', '7'], a: 1,
        hint: 'Xếp electron: lớp 1 tối đa 2e, lớp 2 tối đa 8e. Số lớp electron = số thứ tự chu kì.', e: '<p>N có 7e xếp 2 | 5 → 2 lớp electron → <b>chu kì 2</b>.</p>', ef: ['atom', { Z: 7, counts: true, name: 'Nitrogen (Z = 7)' }] },
      { t: CH, src: P3, ic: '⚛️', q: 'Câu 6. Nguyên tố X có 1 electron ở lớp ngoài cùng và nằm ở chu kì 3. Số hiệu nguyên tử của X là bao nhiêu?', o: ['3', '9', '11', '19'], a: 2,
        hint: 'Chu kì 3 → 3 lớp e. Lớp 1: 2e, lớp 2: 8e, lớp 3: 1e.', e: '<p>Z = 2 + 8 + 1 = <b>11</b> (sodium, Na).</p>', ef: ['atom', { Z: 11, counts: true, hlOuter: true, name: 'Sodium – Na (Z = 11)' }] },
      { t: VS, src: P3, ic: '💧', q: 'Câu 7. Cho các nhận định về ảnh hưởng của nước đến quang hợp:<br>(1) Nước là nguyên liệu của quá trình quang hợp.<br>(2) Nước tham gia vào việc đóng, mở khí khổng để trao đổi khí.<br>(3) Cây thiếu nước càng nhiều thì quang hợp càng mạnh.<br>(4) Cây được cung cấp đủ nước thì khí khổng đóng lại nên hiệu quả quang hợp tăng.<br>Có bao nhiêu nhận định đúng?', o: ['1', '2', '3', '4'], a: 1,
        hint: 'Thiếu nước → khí khổng đóng → thiếu CO₂ → quang hợp giảm.', e: '<p>(1) đúng; (2) đúng; (3) sai – thiếu nước thì quang hợp giảm; (4) sai – đủ nước thì khí khổng <b>mở</b>. Có <b>2</b> nhận định đúng.</p>' },
      { t: VS, src: P3, ic: '🥔', q: 'Câu 8. Quan sát đồ thị thể hiện ảnh hưởng của nhiệt độ đến quang hợp ở cây khoai tây và cây cà chua. Nhiệt độ tối ưu cho quá trình quang hợp ở cây khoai tây là bao nhiêu °C?', o: ['30 °C', '38 °C', '45 °C', '52 °C'], a: 1,
        f: tempGraph(), hint: 'Nhiệt độ tối ưu = nhiệt độ ứng với <b>đỉnh cao nhất</b> của đường khoai tây.',
        e: '<p>Đường khoai tây đạt đỉnh tại vạch <b>38 °C</b> trên trục nhiệt độ. Từ khoảng 52 °C, quang hợp gần như ngừng.</p><div class="memo">Hình trong ứng dụng là hình vẽ lại giản lược theo đề cương.</div>' }
    ],
    essays: [
      { t: AM, src: 'Câu 1', ic: '🚢', q: 'Để đo độ sâu của mực nước biển tại một vị trí, người ta dùng máy Sonar phát và thu sóng siêu âm. Thời gian từ lúc máy Sonar ở mặt nước biển phát sóng siêu âm cho đến lúc nhận được âm phản xạ từ đáy biển là 5 giây. Biết tốc độ siêu âm trong nước là 1650 m/s. Tính độ sâu của mực nước biển tại vị trí đó.',
        hint: G('Âm đi từ tàu xuống đáy rồi phản xạ lên tàu → quãng đường = <b>2 lần độ sâu</b>.', 's = v × t; độ sâu h = s : 2.'),
        a: '<p>Quãng đường siêu âm đi và về: s = v × t = 1650 × 5 = 8250 (m).</p><p>Độ sâu của biển: h = s : 2 = 8250 : 2 = <b>4125 m</b>.</p><div class="ans">Đáp số: 4125 m.</div>' },
      { t: AM, src: 'Câu 2', ic: '🐝', q: 'Một con ong bay đi tìm mật thì đập cánh 880 lần trong 2 s, còn khi đã kiếm đủ mật bay về tổ thì đập cánh 600 lần trong 2 s.<br>a) Tính tần số vỗ cánh của con ong trong hai trường hợp trên.<br>b) Âm thanh (tiếng vo ve) do con ong phát ra có thể giúp em biết được ong đang đi tìm mật hay chở mật về tổ không? Tại sao?',
        hint: G('f = số dao động : thời gian.', 'Tần số lớn → âm cao (bổng); tần số nhỏ → âm thấp (trầm).'),
        a: '<p>a) Khi đi tìm mật: f₁ = 880 : 2 = <b>440 Hz</b>. Khi chở mật về tổ: f₂ = 600 : 2 = <b>300 Hz</b>.</p><p>b) <b>Có.</b> Vì f₁ > f₂ nên khi đi tìm mật, tiếng vo ve <b>cao (bổng) hơn</b>; khi chở mật về tổ, tiếng vo ve <b>thấp (trầm) hơn</b>. Dựa vào độ cao của âm ta biết ong đang đi tìm mật hay chở mật về.</p>' },
      { t: AM, src: 'Câu 3', ic: '🎭', q: 'a) Tại sao tường của nhà hát, phòng hoà nhạc, rạp chiếu phim thường được làm sần sùi hoặc treo, phủ rèm nhung, len, dạ…?<br>b) Tại sao khi phải nói to, kéo dài, hét… người ca sĩ, cô giáo, MC thường bị đau họng, giọng nói khàn và nhỏ đi?<br>c) Giả sử ngôi nhà gia đình em đang sinh sống ở ngay gần một khu chợ hoặc bến xe, em hãy chỉ ra những tiếng ồn gây ảnh hưởng đến sức khoẻ và đề xuất ít nhất 2 biện pháp để làm giảm sự ảnh hưởng này.',
        hint: G('a) Vật mềm, xốp, gồ ghề → hấp thụ âm tốt, phản xạ kém → giảm tiếng vang.', 'b) Âm do <b>dây thanh quản</b> dao động; dao động mạnh, lâu → dây thanh bị tổn thương.', 'c) Ba hướng giảm ồn: giảm từ nguồn, ngăn đường truyền, bảo vệ người nghe.'),
        a: `<p>a) Bề mặt sần sùi và vật liệu mềm như nhung, len, dạ <b>hấp thụ âm tốt, phản xạ âm kém</b>, giúp giảm tiếng vang, âm nghe rõ, trung thực hơn.</p>
          <p>b) Khi nói to, hét, kéo dài, dây thanh quản phải dao động với biên độ lớn và trong thời gian dài, dễ bị tổn thương, sưng, viêm → đau họng, giọng khàn và nhỏ đi.</p>
          <p>c) Tiếng ồn: tiếng rao, mời chào, loa phát thanh, tiếng còi và động cơ xe, tiếng bốc dỡ hàng hoá… Biện pháp:</p>
          <ul><li>Đóng cửa, lắp cửa kính dày/cửa cách âm; treo rèm dày, dán xốp tiêu âm.</li><li>Trồng nhiều cây xanh trước nhà để ngăn bớt tiếng ồn.</li><li>Kiến nghị ban quản lí chợ, bến xe hạn chế dùng loa, còi vào giờ nghỉ.</li></ul>` },
      { t: AS, src: 'Câu 4', ic: '⚽', q: 'a) Hãy vẽ các tia sáng phát ra từ bóng đèn pin để biểu diễn bóng tối của quả bóng trên màn chắn.<br>b) Giải thích vì sao chai nước để ngoài nắng, sau một khoảng thời gian thì nóng lên. Năng lượng ánh sáng đã chuyển hoá thành dạng năng lượng nào?',
        hint: G('Coi bóng đèn pin là <b>nguồn sáng hẹp</b> (một điểm).', 'Vẽ 2 tia từ đèn <b>sát mép trên và mép dưới</b> quả bóng, kéo dài tới màn.', 'Phần màn nằm giữa hai tia là bóng tối.'),
        a: '<p>a) Từ đèn pin vẽ hai tia sáng đi sát mép trên và mép dưới quả bóng, kéo dài tới màn chắn. Vùng trên màn nằm giữa hai tia là <b>bóng tối</b> (không nhận được ánh sáng).</p>' + shadow(false) + '<p>b) Ánh sáng Mặt Trời mang năng lượng. Chai nước hấp thụ ánh sáng nên nóng lên: năng lượng ánh sáng đã chuyển hoá thành <b>năng lượng nhiệt (nhiệt năng)</b>.</p>' },
      { t: CH, src: 'Câu 5', ic: '🦴', q: 'Quan sát ô nguyên tố calcium (số 20, kí hiệu Ca, khối lượng nguyên tử 40):<br>a) Em biết được những thông tin gì khi quan sát ô nguyên tố calcium?<br>b) Cho biết số electron, số proton, số electron lớp ngoài cùng của nguyên tố calcium.<br>c) Vẽ mô hình nguyên tử calcium.',
        hint: G('Ô nguyên tố cho biết: số hiệu nguyên tử, kí hiệu, tên, khối lượng nguyên tử.', 'Số p = số e = Z.', 'Xếp e: 2 | 8 | 8 | 2.'),
        a: '<p>a) Ô nguyên tố cho biết: số hiệu nguyên tử <b>20</b>; kí hiệu hoá học <b>Ca</b>; tên nguyên tố <b>calcium</b>; khối lượng nguyên tử <b>40 amu</b>.</p><p>b) Số proton = số electron = <b>20</b>. Electron xếp thành 4 lớp: 2, 8, 8, 2 → lớp ngoài cùng có <b>2 electron</b>.</p><p>c) Mô hình nguyên tử calcium:</p>', ef: ['atom', { Z: 20, counts: true, hlOuter: true, name: 'Calcium – Ca (Z = 20)' }] },
      { t: CH, src: 'Câu 6', ic: '📋', q: 'Em hãy hoàn thiện bảng tên nguyên tố hoá học (IUPAC) và kí hiệu hoá học của 20 nguyên tố đầu.',
        hint: 'Kí hiệu: chữ đầu viết <b>hoa</b>, chữ thứ hai viết <b>thường</b>. Một số kí hiệu lấy từ tên Latin: Na (natrium), K (kalium).',
        a: window.FIG.table({ head: ['Z', 'Tên (IUPAC)', 'Kí hiệu'], rows: ELEM.map(e => [e[2], e[0], '<b>' + e[1] + '</b>']) }) +
          '<div class="memo">Lỗi trên bản làm của học sinh cần sửa: carbon là <b>C</b> (không phải Ca); nitrogen là <b>N</b> (không phải Na); magnesium là <b>Mg</b> (không phải Ma); potassium là <b>K</b> (không phải Ka); tên đúng là <b>fluorine</b>, <b>nitrogen</b>, <b>sulfur</b>, <b>phosphorus</b>, <b>chlorine</b>, <b>calcium</b>.</div>' },
      { t: VS, src: 'Câu 7', ic: '🥬', q: 'a) Ở người và động vật, khi nồng độ khí CO₂ trong máu cao sẽ dẫn đến tình trạng nào?<br>b) Tại sao trong nhiều siêu thị, rau tươi được đóng gói trong túi nylon có đục lỗ và để trong ngăn mát, trong khi khoai tây, cà rốt lại không cần bảo quản như vậy?<br>c) Theo em, cần điều chỉnh các yếu tố môi trường như nước, nhiệt độ, nồng độ khí carbon dioxide như thế nào để bảo quản nông sản? Giải thích.',
        hint: G('Bảo quản nông sản = <b>giảm hô hấp</b> (giảm tiêu hao chất hữu cơ) nhưng không làm chết tế bào.', 'Yếu tố làm giảm hô hấp: nhiệt độ thấp, ít nước, CO₂ cao, O₂ thấp.'),
        a: `<p>a) CO₂ trong máu cao gây <b>ngộ độc</b>: khó thở, thở nhanh, mệt mỏi, đau đầu, chóng mặt; nặng có thể hôn mê.</p>
          <p>b) Rau tươi nhiều nước, hô hấp mạnh, dễ héo và hỏng. Ngăn mát (nhiệt độ thấp) làm giảm hô hấp; túi nylon giữ ẩm, lỗ nhỏ giúp trao đổi khí, tránh rau bị ngạt và úng. Khoai tây, cà rốt là củ, ít nước ở bề mặt, có vỏ bảo vệ, hô hấp yếu nên có thể bảo quản nơi khô ráo, thoáng mát.</p>
          <p>c) Điều chỉnh để <b>giảm cường độ hô hấp</b>:</p><ul><li>Nước: giảm độ ẩm (phơi khô hạt) vì nước nhiều làm hô hấp tăng.</li><li>Nhiệt độ: giữ thấp (bảo quản lạnh) vì nhiệt độ thấp làm hô hấp chậm.</li><li>CO₂: tăng nồng độ CO₂ (giảm O₂) trong kho bảo quản vì CO₂ cao ức chế hô hấp.</li></ul>` },
      { t: VS, src: 'Câu 8', ic: '☀️', q: 'a) Ánh sáng ảnh hưởng như thế nào tới quang hợp? Dựa vào nhu cầu ánh sáng, người ta chia thực vật thành mấy nhóm?<br>b) Quan sát hình (lá cây: tổng hợp chất hữu cơ và phân giải chất hữu cơ), em hãy mô tả mối quan hệ giữa tổng hợp và phân giải chất hữu cơ ở tế bào lá cây.',
        hint: G('Ánh sáng là nguồn năng lượng của quang hợp; mạnh quá hoặc yếu quá đều làm quang hợp giảm.', 'Sản phẩm của quá trình này là nguyên liệu của quá trình kia.'),
        a: `<p>a) Ánh sáng cung cấp năng lượng cho quang hợp. Trong giới hạn, cường độ ánh sáng tăng thì quang hợp tăng; ánh sáng quá mạnh hoặc quá yếu đều làm quang hợp giảm. Dựa vào nhu cầu ánh sáng, thực vật chia thành <b>2 nhóm</b>: cây ưa sáng (lúa, ngô, xoài…) và cây ưa bóng (lá lốt, vạn niên thanh, trầu không…).</p>
          <p>b) Hai quá trình <b>trái ngược nhưng phụ thuộc lẫn nhau</b>:</p>` + window.FIG.table({ head: ['', 'Tổng hợp (quang hợp)', 'Phân giải (hô hấp)'], rows: [['Nguyên liệu', 'CO₂, H₂O, năng lượng ánh sáng', 'Chất hữu cơ, O₂'], ['Sản phẩm', 'Chất hữu cơ, O₂', 'CO₂, H₂O, năng lượng']] }) + '<p>Sản phẩm của quang hợp (chất hữu cơ, O₂) là nguyên liệu của hô hấp; hô hấp giải phóng năng lượng và CO₂, H₂O phục vụ các hoạt động sống, trong đó có quang hợp.</p>' },
      { t: VS, src: 'Câu 9', ic: '🍠', q: 'Thí nghiệm (khoai lang) gồm các bước:<br>(1) Dùng băng giấy đen bịt kín một phần lá ở cả 2 mặt của 1 chiếc lá, đem chậu cây để ra chỗ nắng hoặc dưới ánh sáng đèn điện từ 4 giờ đến 6 giờ.<br>(2) Đặt chậu cây khoai lang trong bóng tối 2 ngày.<br>(3) Rửa sạch lá trong cốc nước ấm.<br>(4) Ngắt chiếc lá, bỏ băng giấy đen.<br>(5) Đun lá trong cồn 90° đến khi sôi.<br>(6) Nhúng lá vào dung dịch iodine đựng trong đĩa Petri và quan sát sự thay đổi màu sắc trên lá.<br>a) Sắp xếp trình tự các bước khi thực hiện thí nghiệm chứng minh tinh bột được tạo thành trong quang hợp.<br>b) Nêu hiện tượng, kết quả. c) Mục đích của việc bịt băng giấy đen? d) Đun lá trong cồn 90° có tác dụng gì? e) Vì sao dùng iodine làm thuốc thử?',
        hint: G('Đầu tiên phải làm lá <b>hết tinh bột cũ</b>.', 'Sau đó tạo vùng có và không có ánh sáng trên cùng một lá.', 'Tẩy màu xanh của lá rồi mới thử bằng iodine.'),
        a: `<p>a) Trình tự: <b>(2) → (1) → (4) → (5) → (3) → (6)</b>.</p>` + window.FIG.flow(['(2) Để tối 2 ngày', '(1) Bịt giấy đen, chiếu sáng 4 – 6 giờ', '(4) Ngắt lá, bỏ giấy', '(5) Đun trong cồn 90°', '(3) Rửa nước ấm', '(6) Nhúng iodine']) +
          `<p>b) Phần lá <b>không bịt</b> giấy đen chuyển màu <b>xanh tím</b>; phần lá <b>bị bịt</b> không chuyển màu xanh tím. Kết luận: lá chỉ tạo được tinh bột khi có ánh sáng.</p>
          <p>c) Bịt giấy đen để phần lá đó <b>không nhận được ánh sáng</b>, tạo đối chứng so sánh với phần lá được chiếu sáng.</p>
          <p>d) Đun cách thuỷ trong cồn để <b>tẩy diệp lục</b> (màu xanh) của lá, giúp quan sát rõ sự đổi màu khi nhúng iodine.</p>
          <p>e) Iodine làm <b>tinh bột chuyển sang màu xanh tím</b>, nên dùng để nhận biết tinh bột.</p>
          <div class="memo">Đề ghi tiêu đề "thí nghiệm chứng minh quang hợp giải phóng oxygen", nhưng các bước và câu hỏi a là thí nghiệm chứng minh <b>tinh bột</b> được tạo thành. Đáp án trên trả lời theo các bước trong đề.</div>` },
      { t: VS, src: 'Câu 10', ic: '🌱', q: 'Vào kì nghỉ hè, Lan làm giá đỗ từ hạt đậu xanh theo các bước:<br>Bước 1: Lọc bỏ những hạt lép, mọt hoặc vỡ.<br>Bước 2: Để hạt đậu trong rổ (rá) và chà xát.<br>Bước 3: Ngâm hạt đậu trong nước ấm (40 – 45 °C) khoảng 2 đến 3 giờ.<br>Bước 4: Cho hạt vào dụng cụ làm giá, để trong chỗ tối và cho hạt đậu "uống nước" mỗi ngày 2 lần.<br>Hãy giải thích ý nghĩa của các bước làm trên.',
        hint: 'Hạt nảy mầm cần: hạt chắc khoẻ, đủ nước, nhiệt độ thích hợp, đủ không khí. Bóng tối giúp giá trắng, mập.',
        a: window.FIG.table({ head: ['Bước', 'Ý nghĩa'], rows: [['1. Lọc hạt lép, mọt, vỡ', 'Hạt hỏng không nảy mầm, dễ thối làm hỏng cả mẻ giá; chỉ giữ hạt chắc, khoẻ.'], ['2. Chà xát trong rổ', 'Làm sạch bụi bẩn, làm mỏng/nứt vỏ hạt giúp nước và không khí thấm vào dễ hơn.'], ['3. Ngâm nước ấm 40 – 45 °C, 2 – 3 giờ', 'Hạt hút đủ nước, nhiệt độ ấm kích thích hạt nảy mầm nhanh và đều; nước ấm còn giúp hạn chế nấm mốc.'], ['4. Để chỗ tối, tưới 2 lần/ngày', 'Bóng tối làm thân giá dài, trắng, không mọc lá xanh; tưới đều cung cấp nước và làm mát, giá không bị khô hay úng.']] }) }
    ]
  };
})();
