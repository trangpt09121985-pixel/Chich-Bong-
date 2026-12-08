/* TOÁN 7 – CUỐI HỌC KÌ I: Đại số bài 1–7 · Hình học bài 8–16 · Xác suất thống kê bài 17–19 */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const SH = 'Số hữu tỉ', ST = 'Số thực & căn bậc hai', TK = 'Thống kê & biểu đồ', GO = 'Góc & song song', TG = 'Tam giác bằng nhau', TT = 'Toán thực tế';
  const PA = 'Phần I.A · Nhiều lựa chọn', PB = 'Phần I.B · Đúng/Sai', PC = 'Phần I.C · Trả lời ngắn', DE = 'Đề ôn tập';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const r1 = n => Math.round(n * 10) / 10;
  const T = (x, y, s, cls, an) => `<text x="${r1(x)}" y="${r1(y)}" class="${cls || ''}" text-anchor="${an || 'middle'}" dominant-baseline="middle">${s}</text>`;
  const svg = (w, h, b, l) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${b}</svg>`;
  const F = window.FIG;

  /* Hình học: o = {pts:{A:[x,y]}, segs:[['A','B','cls']], ticks:[['A','B',n]], right:[['B','A','C']], lab:{A:'tl'}} */
  function geo(o) {
    let s = '';
    (o.fill || []).forEach(([ps, cls]) => { s += `<polygon points="${ps.map(p => o.pts[p].join(',')).join(' ')}" class="${cls}" style="opacity:.35"/>`; });
    (o.segs || []).forEach(([a, b, cls]) => { const A = o.pts[a], B = o.pts[b]; s += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="${cls || 'ln'}" style="stroke-width:${cls ? 2.6 : 1.8}"/>`; });
    (o.ticks || []).forEach(([a, b, n, cls]) => {
      const A = o.pts[a], B = o.pts[b], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * 6, ny = ux * 6;
      for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 5; s += `<line x1="${r1(mx + ux * off - nx)}" y1="${r1(my + uy * off - ny)}" x2="${r1(mx + ux * off + nx)}" y2="${r1(my + uy * off + ny)}" class="${cls || 'ln-a'}" style="stroke-width:2"/>`; }
    });
    (o.right || []).forEach(([v, a, b]) => {
      const V = o.pts[v], A = o.pts[a], B = o.pts[b], u = (P) => { const dx = P[0] - V[0], dy = P[1] - V[1], L = Math.hypot(dx, dy); return [dx / L * 11, dy / L * 11]; };
      const p = u(A), q = u(B); s += `<path d="M${r1(V[0] + p[0])} ${r1(V[1] + p[1])} L${r1(V[0] + p[0] + q[0])} ${r1(V[1] + p[1] + q[1])} L${r1(V[0] + q[0])} ${r1(V[1] + q[1])}" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>`;
    });
    Object.entries(o.pts).forEach(([k, [x, y]]) => {
      const d = (o.lab && o.lab[k]) || 'tl', dx = d.includes('l') ? -9 : d.includes('r') ? 9 : 0, dy = d.includes('t') ? -10 : d.includes('b') ? 12 : 0;
      s += `<circle cx="${x}" cy="${y}" r="2.6" class="dot"/>` + T(x + dx, y + dy, k, 'b');
    });
    (o.text || []).forEach(([x, y, t, c]) => { s += T(x, y, t, c || 'a'); });
    return svg(o.w || 360, o.h || 220, s, 'Hình vẽ hình học');
  }

  /* Biểu đồ hình quạt: data=[[nhãn, %, màu]] */
  function pie(data, title) {
    const cx = 100, cy = 100, r = 80; let a = -90, s = '';
    data.forEach(([n, v, col], i) => {
      const a2 = a + v * 3.6, p = (d, rr) => [cx + rr * Math.cos(d * Math.PI / 180), cy + rr * Math.sin(d * Math.PI / 180)];
      const [x1, y1] = p(a, r), [x2, y2] = p(a2, r), [tx, ty] = p((a + a2) / 2, r * 0.62);
      s += `<path d="M${cx} ${cy} L${r1(x1)} ${r1(y1)} A${r} ${r} 0 ${v > 50 ? 1 : 0} 1 ${r1(x2)} ${r1(y2)} Z" style="fill:${col};stroke:#fff;stroke-width:1.5" class="pop"/>`;
      if (v >= 4) s += `<text x="${r1(tx)}" y="${r1(ty)}" text-anchor="middle" dominant-baseline="middle" style="fill:#fff;font-weight:700;font-size:11px">${v}%</text>`;
      s += `<rect x="200" y="${18 + i * 18}" width="11" height="11" rx="2" style="fill:${col}"/>` + T(216, 24 + i * 18, `${n}: ${v}%`, '', 'start');
      a = a2;
    });
    if (title) s += T(100, 196, title, 'b');
    return svg(370, 206, s, title || 'Biểu đồ hình quạt');
  }
  const PAL = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#65a30d', '#64748b'];

  /* Biểu đồ đoạn thẳng: xs, series=[[tên, [giá trị], lớp]] */
  function line(xs, series, o) {
    const W = 380, H = 220, x0 = 40, x1 = 360, y0 = 180, y1 = 20, min = o.min, max = o.max;
    const X = i => x0 + i * (x1 - x0) / (xs.length - 1), Y = v => y0 - (v - min) / (max - min) * (y0 - y1);
    let s = '';
    for (let v = min; v <= max + 1e-9; v += o.step) s += `<line x1="${x0}" y1="${r1(Y(v))}" x2="${x1}" y2="${r1(Y(v))}" class="gridl"/>` + T(x0 - 6, Y(v), String(r1(v)).replace('.', ','), 'mut', 'end');
    xs.forEach((x, i) => { s += T(X(i), y0 + 14, x, 'mut'); });
    series.forEach(([nm, vals, cls], k) => {
      s += `<path d="${vals.map((v, i) => (i ? 'L' : 'M') + r1(X(i)) + ' ' + r1(Y(v))).join(' ')}" class="${cls} draw" style="fill:none;stroke-width:2.4"/>`;
      vals.forEach((v, i) => { s += `<circle cx="${r1(X(i))}" cy="${r1(Y(v))}" r="3" class="dot"/>` + T(X(i), Y(v) + (k ? 11 : -10), String(v).replace('.', ','), cls === 'ln-a' ? 'a' : 'c'); });
      s += `<line x1="${60 + k * 150}" y1="207" x2="${80 + k * 150}" y2="207" class="${cls}" style="stroke-width:3"/>` + T(86 + k * 150, 207, nm, 'b', 'start');
    });
    (o.hl || []).forEach(([i, v, t]) => { s += `<circle cx="${r1(X(i))}" cy="${r1(Y(v))}" r="8" class="ln-ok pulse" style="fill:none;stroke-width:2.5"/>` + (t ? T(X(i), Y(v) - 20, t, 'ok') : ''); });
    return svg(W, H, s, o.label || 'Biểu đồ đoạn thẳng');
  }
  const YEARS = ['1912', '1930', '1960', '1991', '2005', '2009'], REC = [10.6, 10.3, 10, 9.86, 9.77, 9.58];
  const GY = ['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019'];
  const GDP = [6.24, 5.25, 5.42, 5.98, 6.68, 6.21, 6.81, 7.08, 6.8], LP = [18.6, 6.8, 6.04, 6, 0.6, 4.7, 3.5, 3.54, 4];
  const SALES = [52, 54, 56, 68, 50, 64, 60, 70, 62, 52, 70, 85];

  QZ.subjects.toan = {
    name: 'Toán 7', short: 'Toán',
    tagline: 'Số hữu tỉ, số thực · Góc, song song, tam giác bằng nhau · Thống kê',
    topics: [SH, ST, TK, GO, TG, TT],
    scope: [
      { h: 'Phạm vi kiến thức', items: ['Đại số: từ bài 1 đến bài 7 (số hữu tỉ, các phép tính, luỹ thừa, số thực, căn bậc hai số học, giá trị tuyệt đối, làm tròn).', 'Hình học: từ bài 8 đến bài 16 (góc, hai đường thẳng song song, tổng ba góc tam giác, các trường hợp bằng nhau của tam giác, tam giác cân, đường trung trực).', 'Xác suất thống kê: từ bài 17 đến bài 19 (thu thập, phân loại dữ liệu; biểu đồ hình quạt tròn; biểu đồ đoạn thẳng).'] },
      { h: 'Cấu trúc đề ôn tập', items: ['Trắc nghiệm 3,0 điểm: nhiều lựa chọn, đúng/sai, trả lời ngắn.', 'Tự luận 7,0 điểm: thực hiện phép tính, tìm x, biểu đồ, hình học (3,0 điểm), nâng cao (0,5 điểm).', 'Thời gian làm bài: 90 phút.'],
        tip: 'Ba trường hợp bằng nhau: <b>c-c-c</b>; <b>c-g-c</b> (góc <i>xen giữa</i> hai cạnh); <b>g-c-g</b> (cạnh <i>xen giữa</i> hai góc). Viết tên tam giác bằng nhau phải đúng <b>thứ tự đỉnh tương ứng</b>.' },
      { h: 'Công thức cần nhớ', items: ['a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup>; a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup>; (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>.', '√{a<sup>2</sup>} = |a|; căn bậc hai số học của a ≥ 0 là số <b>không âm</b>.', 'Tổng ba góc tam giác = 180°; góc ngoài = tổng hai góc trong không kề.', 'Tam giác cân: hai góc đáy bằng nhau; góc đáy = (180° − góc đỉnh) : 2.', 'Điểm thuộc đường trung trực của đoạn AB thì cách đều A và B.'] }
    ],
    questions: [
      /* ---------- PHẦN I.A ---------- */
      { t: SH, src: PA, ic: '↔️', q: 'Câu 1. Số đối của số hữu tỉ {{−1|2}} là', o: ['−2', '2', '{{1|2}}', '{{1|−2}}'], a: 2,
        hint: 'Số đối của a là −a: chỉ đổi dấu, không lật ngược phân số.', e: '<p>Số đối của {{−1|2}} là {{1|2}} vì {{−1|2}} + {{1|2}} = 0. Phương án D: {{1|−2}} = {{−1|2}} (chính nó).</p>', ef: ['numberLine', { min: -1, max: 1, div: 2, seg: [-0.5, 0.5], segTxt: 'cách 0 bằng nhau', pts: [{ v: -0.5, n: '−½' }, { v: 0.5, n: '½', cls: 'dot-a' }] }] },
      { t: SH, src: PA, ic: '🔽', q: 'Câu 2. Số nhỏ nhất trong các số 1; {{−3|2}}; {{1|−2}}; 0 là', o: ['1', '{{−3|2}}', '0', '{{1|−2}}'], a: 1,
        hint: 'Số âm nhỏ hơn 0; trong các số âm, số nào xa 0 hơn thì nhỏ hơn.', e: '<p>{{−3|2}} = −1,5 và {{1|−2}} = −0,5. Ta có −1,5 &lt; −0,5 &lt; 0 &lt; 1 → nhỏ nhất là {{−3|2}}.</p>' },
      { t: ST, src: PA, ic: '√', q: 'Câu 3. Trong các kết quả sau, kết quả nào đúng?', o: ['√{0,1} = 0,01', '√{25} = −5', '√{−0,09} = 0,3', '√{0,04} = 0,2'], a: 3,
        hint: 'Kiểm tra bằng cách bình phương kết quả. Căn bậc hai số học luôn không âm và chỉ có với số không âm.', e: '<p>0,2<sup>2</sup> = 0,04 ✔. A sai (0,01<sup>2</sup> = 0,0001); B sai (căn số học không âm); C sai (không có căn bậc hai của số âm).</p>' },
      { t: ST, src: PA, ic: '4️⃣', q: 'Câu 4. Căn bậc hai số học của 4 là', o: ['±2', '−2', '2', '√{16}'], a: 2,
        hint: '"Số học" = chỉ lấy giá trị <b>không âm</b>.', e: '<p>Số 4 có hai căn bậc hai là 2 và −2, nhưng <b>căn bậc hai số học</b> chỉ là <b>2</b>. √{16} = 4 nên D sai.</p><div class="memo">Bản làm của học sinh đang khoanh A (±2) – chưa đúng.</div>',
        why: ['±2 là "các căn bậc hai", không phải căn bậc hai số học', 'Số âm, không phải căn số học', 'Đúng', '√16 = 4'] },
      { t: SH, src: PA, ic: '⚡', q: 'Câu 5. Số n mà {{1|9}} · 27<sup>n</sup> = 9<sup>n</sup> là', o: ['0', '1', '2', '3'], a: 2,
        hint: 'Đưa về cùng cơ số 3: {{1|9}} = 3<sup>−2</sup>, 27 = 3<sup>3</sup>, 9 = 3<sup>2</sup>.', e: '<p>3<sup>−2</sup> · 3<sup>3n</sup> = 3<sup>2n</sup> ⇒ 3n − 2 = 2n ⇒ <b>n = 2</b>. Thử lại: {{1|9}} · 729 = 81 = 9<sup>2</sup> ✔.</p>' },
      { t: SH, src: PA, ic: '🧮', q: 'Câu 6. Giá trị của biểu thức |(−9)<sup>3</sup> : (−9)<sup>2</sup> · (−81)<sup>5</sup>| là', o: ['(−9)<sup>11</sup>', '9<sup>11</sup>', '(−9)<sup>6</sup>', '9<sup>6</sup>'], a: 1,
        hint: '(−81)<sup>5</sup> = −(9<sup>2</sup>)<sup>5</sup> = −9<sup>10</sup>. Giá trị tuyệt đối luôn không âm.', e: '<p>(−9)<sup>3</sup> : (−9)<sup>2</sup> = −9; (−81)<sup>5</sup> = −9<sup>10</sup>. Tích = (−9) · (−9<sup>10</sup>) = 9<sup>11</sup>. Giá trị tuyệt đối: <b>9<sup>11</sup></b>.</p>' },
      { t: ST, src: PA, ic: '♾️', q: 'Câu 7. Trong các số sau đây, số nào là số vô tỉ?', o: ['√{144}', '0,(123)', '0,0123456…', '0,00(1234)'], a: 2,
        hint: 'Số vô tỉ = số thập phân vô hạn <b>không tuần hoàn</b>.', e: '<p>√{144} = 12 (số nguyên); 0,(123) và 0,00(1234) là thập phân vô hạn tuần hoàn (số hữu tỉ). 0,0123456… viết tiếp không theo chu kì → <b>số vô tỉ</b>.</p>' },
      { t: ST, src: PA, ic: '🗂️', q: 'Câu 8. Chọn đáp án đúng.', o: ['{{−3|4}} ∉ ℝ', '−1 ∈ 𝕀', '−2,5 ∈ ℚ', '√{2} ∈ ℤ'], a: 2,
        hint: 'ℤ ⊂ ℚ ⊂ ℝ; 𝕀 là tập số vô tỉ.', e: '<p>−2,5 = {{−5|2}} là số hữu tỉ ✔. A sai ({{−3|4}} ∈ ℝ); B sai (−1 là số nguyên, không vô tỉ); D sai (√2 vô tỉ).</p>' },
      { t: TK, src: PA, ic: '🏃', q: 'Câu 9. Bạn An ghi lại kết quả một cuộc phỏng vấn trong lớp. Dãy dữ liệu nào sau đây là dãy dữ liệu số?', o: ['Môn học yêu thích: Văn, Toán, Nhạc, Thể dục, Sử', 'Thể loại phim hay xem: hoạt hình, khoa học viễn tưởng, tình cảm, hành động', 'Thời gian chạy 100 m: 12 giây, 15 giây, 14 giây, 17 giây', 'Số xe tuyến của bạn: 16, 20, 24, 3, 5, 7, 11'], a: 2,
        hint: 'Dữ liệu số là số đo, số đếm – có thể cộng, tính trung bình. Số xe tuyến chỉ là "tên gọi".', e: '<p>Thời gian chạy là số đo → dữ liệu số. Số hiệu tuyến xe chỉ dùng để gọi tên (cộng các số tuyến không có ý nghĩa) → dữ liệu không là số.</p>' },
      { t: TK, src: PA, ic: '🏅', q: 'Câu 10. Dữ liệu nào sau đây là dữ liệu không là số, có thể sắp thứ tự?', o: ['Chiều cao: 150 cm, 158 cm, 165 cm, 170 cm', 'Kết quả rèn luyện: Tốt, Khá, Đạt, Chưa đạt', 'Loại kem thích nhất: đậu xanh, cốm, sữa dừa, sô cô la', 'Số xe tuyến: 16, 20, 24, 3, 5, 7, 11'], a: 1,
        hint: 'Tìm dữ liệu bằng chữ mà có "mức độ" cao – thấp.', e: '<p>Tốt &gt; Khá &gt; Đạt &gt; Chưa đạt → không là số, <b>sắp được thứ tự</b>. Loại kem: không là số, không sắp thứ tự.</p>' },
      { t: TK, src: PA, ic: '🥧', q: 'Câu 11. Tỉ lệ học sinh đăng ký mua tăm ủng hộ của bốn khối 6, 7, 8, 9 được cho bởi biểu đồ hình quạt tròn (15%, 27%, 12%, 46%). Số học sinh khối nào chiếm 46%?', o: ['Khối 6', 'Khối 7', 'Khối 8', 'Khối 9'], a: 2,
        hint: 'Tìm hình quạt lớn nhất (gần nửa hình tròn) rồi đối chiếu kí hiệu ở chú giải.', e: '<p>Hình quạt 46% có kí hiệu trùng với <b>Khối 8</b> ở chú giải.</p><div class="memo">Bản chụp mờ nên hình dưới chỉ vẽ lại hình quạt 46%; tên các khối còn lại em đối chiếu kí hiệu trên đề in.</div>',
        ef: pie([['Khối …', 15, PAL[8]], ['Khối …', 27, PAL[7]], ['Khối …', 12, PAL[5]], ['Khối 8', 46, PAL[3]]], 'Hình quạt 46% – Khối 8') },
      { t: TK, src: PA, ic: '📉', q: 'Câu 12. Biểu đồ cho biết kỷ lục thế giới về chạy 100 m. Năm 1912 và 2005 có kỷ lục lần lượt là', o: ['10,6 giây và 10,3 giây', '10,3 giây và 9,77 giây', '9,86 giây và 9,77 giây', '10,6 giây và 9,77 giây'], a: 3,
        f: line(YEARS, [['Kỷ lục (giây)', REC, 'ln-c']], { min: 9, max: 10.8, step: 0.2, label: 'Kỷ lục 100 m' }),
        hint: 'Dóng từ năm trên trục ngang lên điểm của đường biểu diễn.', e: '<p>1912: <b>10,6 giây</b>; 2005: <b>9,77 giây</b>.</p>', ef: line(YEARS, [['Kỷ lục (giây)', REC, 'ln-c']], { min: 9, max: 10.8, step: 0.2, hl: [[0, 10.6, '1912'], [4, 9.77, '2005']] }) },
      { t: TG, src: PA, ic: '📐', q: 'Câu 13. Tam giác ABC vuông tại B có góc C bằng 30°, số đo góc A là', o: ['30°', '60°', '90°', '150°'], a: 1,
        hint: 'Trong tam giác vuông, hai góc nhọn phụ nhau (tổng 90°).', e: '<p>Â = 90° − 30° = <b>60°</b>.</p>' },
      { t: TG, src: PA, ic: '📐', q: 'Câu 14. Cho ΔABC có Â = 60°, B̂ = 55°. Số đo góc ngoài tại đỉnh C là', o: ['65°', '130°', '125°', '115°'], a: 3,
        hint: 'Góc ngoài tại C = tổng hai góc trong không kề với nó.', e: '<p>Góc ngoài tại C = Â + B̂ = 60° + 55° = <b>115°</b>. (Góc trong Ĉ = 65°; góc ngoài = 180° − 65° = 115°.)</p>' },
      { t: TG, src: PA, ic: '🔁', q: 'Câu 15. Chọn đáp án <b>sai</b>. Cho ΔMNP = ΔDEF. Biết MN = 6 cm, M̂ = 50°, N̂ = 30°. Khi đó:', o: ['D̂ = 50°', 'DE = 6 cm', 'Ê = 50°', 'F̂ = 100°'], a: 2,
        hint: 'Đỉnh tương ứng theo thứ tự: M ↔ D, N ↔ E, P ↔ F.', e: '<p>Ê = N̂ = 30° (không phải 50°) → C sai. D̂ = M̂ = 50°; DE = MN = 6 cm; F̂ = P̂ = 180° − 50° − 30° = 100°.</p>' },
      { t: TG, src: PA, ic: '▱', q: 'Câu 16. Cho hình vẽ, biết AB = CD, BC = AD. Khẳng định đúng là', o: ['ΔABC = ΔADC', 'ΔABC = ΔCDA', 'ΔABC = ΔDCA', 'ΔABC = ΔDAC'], a: 1,
        f: geo({ pts: { B: [90, 40], C: [290, 40], A: [50, 180], D: [250, 180] }, lab: { B: 'tl', C: 'tr', A: 'bl', D: 'br' }, segs: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C']], ticks: [['A', 'B', 1], ['C', 'D', 1], ['B', 'C', 2, 'ln-c'], ['A', 'D', 2, 'ln-c']] }),
        hint: 'AB = CD nên A ↔ C, B ↔ D (theo cặp cạnh); AC là cạnh chung.', e: '<p>ΔABC và ΔCDA có AB = CD, BC = DA, AC chung → bằng nhau (c-c-c) với A ↔ C, B ↔ D, C ↔ A: <b>ΔABC = ΔCDA</b>.</p>' },
      { t: TG, src: PA, ic: '🔺', q: 'Câu 17. Cho ΔABC và ΔNPM có BC = PM; P̂ = B̂. Cần thêm điều kiện gì để ΔABC = ΔNPM theo trường hợp góc – cạnh – góc?', o: ['M̂ = Â', 'P̂ = Â', 'M̂ = Ĉ', 'N̂ = Â'], a: 2,
        hint: 'g-c-g: cần hai góc <b>kề</b> với cạnh BC (góc B và góc C), tương ứng góc P và góc M.', e: '<p>Cạnh BC kề với B̂ và Ĉ; cạnh PM kề với P̂ và M̂. Đã có B̂ = P̂, cần thêm <b>Ĉ = M̂</b>.</p><div class="memo">Bản làm khoanh D (N̂ = Â) – góc A không kề cạnh BC nên không dùng được cho g-c-g.</div>' },
      { t: TG, src: PA, ic: '🔺', q: 'Câu 18. Cho ΔABC và ΔNPM có BC = PM; P̂ = B̂. Cần thêm điều kiện gì để ΔABC = ΔNPM theo trường hợp cạnh – góc – cạnh?', o: ['AC = NM', 'AB = NP', 'M̂ = Ĉ', 'N̂ = Â'], a: 1,
        hint: 'c-g-c: góc B phải <b>xen giữa</b> hai cạnh → cạnh còn lại kề góc B là BA (tương ứng PN).', e: '<p>Góc B xen giữa BA và BC; góc P xen giữa PN và PM. Cần thêm <b>AB = NP</b>.</p>' },
      { t: TG, src: PA, ic: '⧖', q: 'Câu 19. Cho hình vẽ, AB // CD, AC cắt BD tại O (và AB = CD như hình đánh dấu). Khẳng định đúng là', o: ['OA = OC', 'ΔBAO = ΔDOC', 'OA = OD', 'ΔAOB = ΔDOC'], a: 0,
        f: geo({ pts: { A: [60, 40], B: [260, 40], O: [175, 110], D: [90, 180], C: [290, 180] }, lab: { A: 'tl', B: 'tr', O: 'r', D: 'bl', C: 'br' }, segs: [['A', 'B'], ['D', 'C'], ['A', 'C'], ['B', 'D']], ticks: [['A', 'B', 1], ['D', 'C', 1]] }),
        hint: 'Dùng hai cặp góc so le trong (do AB // CD) và cạnh AB = CD → g-c-g. Chú ý thứ tự đỉnh: A ↔ C, B ↔ D.',
        e: '<p>ΔAOB và ΔCOD: ∠OAB = ∠OCD, ∠OBA = ∠ODC (so le trong), AB = CD ⇒ ΔAOB = ΔCOD (g-c-g) ⇒ <b>OA = OC</b>, OB = OD.</p><p>B, D sai vì viết sai thứ tự đỉnh tương ứng (phải là ΔAOB = Δ<b>COD</b>).</p><div class="memo">Đề in không ghi rõ AB = CD; nếu thiếu điều kiện này thì không khẳng định được. Em hỏi lại thầy cô.</div>' },
      { t: TG, src: PA, ic: '🔻', q: 'Câu 20. Cho ΔDEF có DE = DF. Tia phân giác của góc D cắt EF tại I. Khẳng định nào sau đây là đúng?', o: ['ΔDIE = ΔDFI', 'ΔDIE = ΔFDI', 'IE = IF', 'ΔDEI = ΔDIF'], a: 2,
        f: geo({ pts: { D: [180, 30], E: [70, 180], F: [290, 180], I: [180, 180] }, lab: { D: 't', E: 'bl', F: 'br', I: 'b' }, segs: [['D', 'E'], ['D', 'F'], ['E', 'F'], ['D', 'I', 'ln-a']], ticks: [['D', 'E', 1], ['D', 'F', 1]] }),
        hint: 'ΔDIE = ΔDIF (c-g-c). Ba phương án viết tam giác đều sai thứ tự đỉnh.', e: '<p>ΔDEI = ΔDFI (c-g-c: DE = DF, ∠EDI = ∠FDI, DI chung) ⇒ <b>IE = IF</b>.</p>' },

      /* ---------- PHẦN I.B ĐÚNG/SAI ---------- */
      { t: SH, src: PB, ic: '✅', type: 'tf', q: 'Câu 21 – 24. Chọn Đúng hoặc Sai cho mỗi câu.', hint: 'Tính ra giấy nháp rồi so sánh.',
        s: [
          { t: 'Câu 21. Giá trị của biểu thức ({{−2|3}})<sup>2</sup> bằng {{4|9}}.', a: true, e: '(−2)<sup>2</sup> : 3<sup>2</sup> = 4/9.' },
          { t: 'Câu 22. {{3|5}} − {{7|10}} = {{−1|10}}.', a: true, e: '6/10 − 7/10 = −1/10.' },
          { t: 'Câu 23. Với a ≠ 0, ta có a<sup>3</sup> · a<sup>4</sup> = a<sup>12</sup>.', a: false, e: 'Nhân cùng cơ số thì <b>cộng</b> số mũ: a<sup>3+4</sup> = a<sup>7</sup>.' },
          { t: 'Câu 24. Số thập phân 0,25 viết dưới dạng phân số tối giản là {{1|4}}.', a: true, e: '0,25 = 25/100 = 1/4.' }
        ], e: '<p>Đáp án: 21 Đ · 22 Đ · 23 S · 24 Đ.</p>' },
      { t: GO, src: PB, ic: '✅', type: 'tf', q: 'Câu 25 – 28. Chọn Đúng hoặc Sai cho mỗi câu.', hint: 'Nhớ lại định nghĩa và tính chất trong SGK.',
        s: [
          { t: 'Câu 25. Nếu hai góc kề bù thì tổng số đo của chúng bằng 180°.', a: true, e: 'Đúng tính chất hai góc kề bù.' },
          { t: 'Câu 26. Nếu một đường thẳng cắt hai đường thẳng song song thì hai góc đồng vị bằng nhau.', a: true, e: 'Đúng tính chất hai đường thẳng song song.' },
          { t: 'Câu 27. Tổng số đo ba góc trong một tam giác bằng 180°.', a: true, e: 'Định lí tổng ba góc.' },
          { t: 'Câu 28. Trong một tam giác cân, hai góc ở đáy bằng nhau.', a: true, e: 'Tính chất tam giác cân.' }
        ], e: '<p>Đáp án: 25 Đ · 26 Đ · 27 Đ · 28 Đ.</p>' },
      { t: TG, src: PB, ic: '✅', type: 'tf', q: 'Câu 29 – 30. Chọn Đúng hoặc Sai cho mỗi câu.', hint: 'Câu 30: thử với tam giác cân có góc đỉnh 40°.',
        s: [
          { t: 'Câu 29. Mọi điểm nằm trên đường trung trực của một đoạn thẳng đều cách đều hai đầu mút của đoạn thẳng đó.', a: true, e: 'Tính chất đường trung trực.' },
          { t: 'Câu 30. Trong tam giác cân, góc ở đỉnh luôn bằng góc ở mỗi góc đáy.', a: false, e: 'Chỉ đúng với tam giác đều. Ví dụ góc đỉnh 40° thì góc đáy 70°.' }
        ], e: '<p>Đáp án: 29 Đ · 30 S.</p>' },

      /* ---------- PHẦN I.C TRẢ LỜI NGẮN ---------- */
      { t: SH, src: PC, ic: '✏️', q: 'Câu 31. Tính giá trị biểu thức A = {{3|4}} − {{5|6}} + {{1|3}}.', o: ['{{1|4}}', '{{−1|4}}', '{{1|12}}', '{{3|4}}'], a: 0,
        hint: 'Quy đồng mẫu 12.', e: '<p>A = {{9|12}} − {{10|12}} + {{4|12}} = {{3|12}} = <b>{{1|4}}</b>.</p>' },
      { t: SH, src: PC, ic: '✏️', q: 'Câu 32. Tính B = ({{−2|5}})<sup>2</sup> + {{9|25}}.', o: ['{{13|25}}', '{{5|25}}', '{{1|5}}', '{{−13|25}}'], a: 0,
        hint: 'Bình phương số âm cho số dương.', e: '<p>B = {{4|25}} + {{9|25}} = <b>{{13|25}}</b>.</p>' },
      { t: TT, src: PC, ic: '🎒', q: 'Câu 33. Một chiếc cặp có giá niêm yết 250 000 đồng. Cửa hàng giảm giá 12% cho tất cả các mặt hàng. Sau khi giảm giá, chiếc cặp có giá bao nhiêu tiền?', o: ['30 000 đồng', '220 000 đồng', '238 000 đồng', '280 000 đồng'], a: 1,
        hint: 'Giá mới = 100% − 12% = 88% giá cũ.', e: '<p>Số tiền giảm: 250 000 × 12% = 30 000 đồng. Giá sau giảm: 250 000 − 30 000 = <b>220 000 đồng</b>.</p><div class="memo">Bản làm ghi 30 000 đ – đó là số tiền <b>được giảm</b>, chưa phải giá phải trả.</div>',
        why: ['Đây là số tiền được giảm', 'Đúng', 'Trừ nhầm 12 000', 'Cộng thêm thay vì trừ'] },
      { t: SH, src: PC, ic: '🔎', q: 'Câu 34. Tìm số hữu tỉ x, biết x − 0,75 = {{5|6}}.', o: ['{{19|12}}', '{{1|12}}', '{{−1|12}}', '{{13|12}}'], a: 0,
        hint: 'x = {{5|6}} + {{3|4}}.', e: '<p>x = {{10|12}} + {{9|12}} = <b>{{19|12}}</b>.</p>' },
      { t: GO, src: PC, ic: '📐', q: 'Câu 35. Hai góc kề bù, trong đó góc thứ nhất có số đo 65°. Tính số đo góc thứ hai.', o: ['25°', '115°', '125°', '65°'], a: 1,
        hint: 'Kề bù: tổng 180°.', e: '<p>180° − 65° = <b>115°</b>.</p>' },
      { t: GO, src: PC, ic: '📐', q: 'Câu 36. Hai đường thẳng song song a và b bị cắt bởi đường thẳng c. Biết một góc đồng vị có số đo 72°. Tính số đo góc đồng vị với góc đó.', o: ['18°', '108°', '72°', '144°'], a: 2,
        hint: 'Hai đường thẳng song song → các góc đồng vị bằng nhau.', e: '<p>Góc đồng vị bằng nhau: <b>72°</b>.</p><div class="memo">Bản làm ghi 75° – có thể do nhầm số khi chép; đáp án là 72°.</div>', ef: ['parallel', { lines: ['a', 'b'], t: 'c', hl: { '0LR': 'w1', '1LR': 'w1' }, vals: { '0LR': '72°', '1LR': '72°' } }] },
      { t: TG, src: PC, ic: '🔺', q: 'Câu 37. Cho tam giác ABC cân tại A, biết góc A bằng 40°. Tính số đo góc B.', o: ['40°', '70°', '140°', '80°'], a: 1,
        hint: 'Góc đáy = (180° − góc đỉnh) : 2.', e: '<p>B̂ = (180° − 40°) : 2 = <b>70°</b>.</p>' },
      { t: TG, src: PC, ic: '🔺', q: 'Câu 38. Cho tam giác ABC cân tại A, biết góc B bằng 55°. Tính số đo góc A.', o: ['55°', '70°', '110°', '62,5°'], a: 1,
        hint: 'Hai góc đáy B̂ = Ĉ = 55°.', e: '<p>Â = 180° − 2 · 55° = <b>70°</b>.</p>' },
      { t: TG, src: PC, ic: '📏', q: 'Câu 39. Cho đoạn thẳng AB = 12 cm. Điểm M nằm trên đường trung trực của AB. Biết MA = 7 cm. Tính MB.', o: ['5 cm', '6 cm', '7 cm', '12 cm'], a: 2,
        hint: 'Điểm trên đường trung trực cách đều hai đầu mút. Độ dài AB không cần dùng.', e: '<p>MB = MA = <b>7 cm</b>.</p>' },
      { t: TG, src: PC, ic: '📏', q: 'Câu 40. Cho đoạn thẳng AB = 10 cm. Điểm M nằm trên đường trung trực của AB. Biết MA = 13 cm. Tính MB.', o: ['5 cm', '10 cm', '13 cm', '23 cm'], a: 2,
        hint: 'Giống câu 39.', e: '<p>MB = MA = <b>13 cm</b>.</p>' },

      /* ---------- ĐỀ ÔN TẬP ---------- */
      { t: SH, src: DE, ic: '📝', q: 'Đề ôn tập – Câu 1. Tất cả các giá trị của x để |x| = 10 là', o: ['x = −(−10)', 'x = −10', 'x = 10 hoặc x = −10', 'x = 10'], a: 2,
        hint: 'Hai số cách 0 đúng 10 đơn vị.', e: '<p>|x| = 10 ⇔ x = 10 hoặc x = −10. Phương án A chính là x = 10 (thiếu nghiệm).</p>' },
      { t: TG, src: DE, ic: '📝', q: 'Đề ôn tập – Câu 2. Cho ΔABC = ΔDEF. Khẳng định nào sau đây là <b>sai</b>?', o: ['B̂ = Ê', 'BC = DE', 'Â = D̂', 'AB = DE'], a: 1,
        hint: 'BC tương ứng với cạnh nối 2 đỉnh thứ hai và thứ ba của ΔDEF.', e: '<p>BC = <b>EF</b>, không phải DE → B sai.</p>' },
      { t: TK, src: DE, ic: '📝', q: 'Đề ôn tập – Câu 3. Cho biểu đồ doanh thu 12 tháng của cửa hàng A (triệu đồng). Nhìn vào biểu đồ ta biết được:', o: ['Tháng 10 có doanh thu thấp nhất', 'Tổng doanh thu 2 tháng cuối năm là 155 triệu đồng', 'Tháng 3 có doanh thu là 68 triệu đồng', 'Tổng doanh thu 2 tháng đầu năm là 54 triệu đồng'], a: 1,
        f: line(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], [['Doanh thu (triệu đồng)', SALES, 'ln-c']], { min: 40, max: 90, step: 10 }),
        hint: 'Đọc từng tháng và kiểm tra từng phương án.', e: '<p>Tháng 11 + tháng 12 = 70 + 85 = <b>155</b> ✔. Tháng 3 là 56 (68 là tháng 4); hai tháng đầu 52 + 54 = 106; tháng 5 (50) thấp hơn tháng 10.</p><div class="memo">Số liệu đọc theo nhãn trên biểu đồ của đề cương.</div>',
        ef: line(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], [['Doanh thu (triệu đồng)', SALES, 'ln-c']], { min: 40, max: 90, step: 10, hl: [[10, 70, ''], [11, 85, '70 + 85 = 155']] }) },
      { t: TG, src: DE, ic: '📝', q: 'Đề ôn tập – Câu 4. Cho ΔABC và ΔNPM có BC = PM; B̂ = P̂. Cần thêm điều kiện gì để ΔABC = ΔNPM theo trường hợp góc – cạnh – góc?', o: ['Â = P̂', 'Ĉ = N̂', 'Â = M̂', 'Ĉ = M̂'], a: 3,
        hint: 'Hai góc kề cạnh BC là B và C; kề cạnh PM là P và M.', e: '<p>Cần <b>Ĉ = M̂</b> (giống câu 17 phần I).</p>' },
      { t: ST, src: DE, ic: '✅', type: 'tf', q: 'Đề ôn tập – Câu 5 – 8. Chọn Đúng hoặc Sai.', hint: 'Câu 6: độ chính xác 0,05 → làm tròn đến hàng phần mười.',
        s: [
          { t: 'Câu 5. Cho ΔABC có Â = 50°, B̂ = 70°. Số đo góc C bằng 80°.', a: false, e: 'Ĉ = 180° − 50° − 70° = 60°.' },
          { t: 'Câu 6. Kết quả làm tròn số 12,475 với độ chính xác 0,05 là 12,5.', a: true, e: 'Độ chính xác 0,05 → làm tròn đến hàng phần mười: 12,475 ≈ 12,5.' },
          { t: 'Câu 7. Trong các số √{13}; 13; 0,15; −5{{2|7}}, số √{13} không phải là số hữu tỉ.', a: true, e: '13 không là số chính phương nên √13 là số vô tỉ.' },
          { t: 'Câu 8. Giá trị của biểu thức √{{{25|64}}} bằng {{5|8}}.', a: true, e: '(5/8)<sup>2</sup> = 25/64.' }
        ], e: '<p>Đáp án: 5 S · 6 Đ · 7 Đ · 8 Đ.</p>' },
      { t: TT, src: DE, ic: '🎒', q: 'Đề ôn tập – Câu 9. Một chiếc cặp sách giá niêm yết 250 000 đồng, giảm giá 12%. Bạn An phải trả bao nhiêu tiền?', o: ['220 000 đồng', '30 000 đồng', '248 000 đồng', '212 000 đồng'], a: 0,
        hint: '250 000 × 88%.', e: '<p>250 000 × 0,88 = <b>220 000 đồng</b>.</p>' }
    ],
    essays: [
      { t: SH, src: 'Bài 1', ic: '🧮', kind: 'fill', bank: false, q: 'Thực hiện phép tính (ghi kết quả dạng phân số tối giản, ví dụ −25/72):',
        items: [
          { q: '1) (−{{3|7}})<sup>8</sup> : ({{9|49}})<sup>3</sup> = ___', a: ['9/49'], why: '({{9|49}})<sup>3</sup> = ({{3|7}})<sup>6</sup> ⇒ ({{3|7}})<sup>8−6</sup> = ({{3|7}})<sup>2</sup>.' },
          { q: '2) ({{1|3}} − {{1|2}}) − ({{5|9}} − {{3|8}}) = ___', a: ['-25/72', '−25/72'], why: '−{{1|6}} − {{13|72}} = −{{12|72}} − {{13|72}}.' },
          { q: '3) 0,75 − {{1|3}}(2024<sup>0</sup> − 1{{1|2}})<sup>2</sup> = ___', a: ['2/3'], why: '2024<sup>0</sup> = 1; (1 − {{3|2}})<sup>2</sup> = {{1|4}}; {{3|4}} − {{1|12}} = {{8|12}}.' },
          { q: '4) {{2|3}} · {{4|7}} + {{2|3}} · {{1|7}} + {{2|3}} : 3{{1|2}} = ___', a: ['2/3'], why: 'Chia cho {{7|2}} = nhân {{2|7}}; đặt {{2|3}} làm thừa số chung: {{2|3}}({{4|7}} + {{1|7}} + {{2|7}}) = {{2|3}} · 1.' },
          { q: '5) {{3|4}} : ({{3|2}} − {{2|3}}) = ___', a: ['9/10'], why: '{{3|2}} − {{2|3}} = {{5|6}}; {{3|4}} · {{6|5}} = {{18|20}}.' },
          { q: '6) |−{{2|3}} + {{1|6}}| − √{(−{{1|2}})<sup>2</sup>} = ___', a: ['0'], why: '|−{{1|2}}| − {{1|2}} = 0.' },
          { q: '7) (−3)<sup>2</sup> · {{√25|36}} + 3<sup>2</sup> · {{(−4)<sup>1</sup>|36}} = ___', a: ['1/4'], why: '9 · {{5|36}} + 9 · {{−4|36}} = {{45 − 36|36}} = {{9|36}}.' },
          { q: '8) ({{1|2}})<sup>2</sup> · {{2|7}} + √{(−{{1|4}})<sup>2</sup>} · {{3|7}} + {{5|7}} : 1{{1|3}} = ___', a: ['5/7'], why: '{{1|4}}({{2|7}} + {{3|7}}) + {{5|7}} · {{3|4}} = {{5|28}} + {{15|28}} = {{20|28}}.' },
          { q: '9) √{{{9|25}}} · {{4|11}} + {{5|11}} : {{5|3}} + |{{−2|11}}| · {{3|5}} = ___', a: ['3/5'], why: '{{3|5}} · {{4|11}} + {{3|5}} · {{5|11}} + {{3|5}} · {{2|11}} = {{3|5}} · {{11|11}}.' },
          { q: '10) √{{{16|81}}} · {{2|5}} + (−{{2|3}})<sup>2</sup> · {{1|5}} + {{3|5}} : 1{{4|5}} = ___', a: ['3/5'], why: '{{8|45}} + {{4|45}} + {{3|5}} · {{5|9}} = {{8 + 4 + 15|45}} = {{27|45}}.' }
        ],
        a: '<p>Mẹo: luôn tìm thừa số chung trước khi tính (câu 4, 8, 9) để tính nhanh; đổi hỗn số ra phân số; phép chia đổi thành nhân nghịch đảo.</p>' },
      { t: SH, src: 'Bài 2', ic: '🔎', q: 'Tìm x, biết:',
        items: ['{{1|2}}x + {{1|4}} = −{{1|3}}', '{{1|2}} − |x + {{1|3}}| = −1', '1 − (x + {{1|3}})<sup>2</sup> = {{5|9}}', '{{1|3}}(√{x} − {{1|2}}) = {{1|6}}', '(−{{2|3}})<sup>2x+1</sup> = −{{8|27}}', '√{2x − 1} + 51 = 100', '(|2x| − 1)(x − 2) = 0', '|2x − 1| = |5x + 8|', '(√{x} + 1)(x<sup>2</sup> − 3) = 0', '(4x<sup>2</sup> − 1)(3<sup>x−1</sup> − 1) = 0'],
        hint: G('Chuyển vế để x đứng một mình.', '|A| = k (k > 0) ⇒ A = k hoặc A = −k.', 'A<sup>2</sup> = k<sup>2</sup> ⇒ A = ±k.', 'Tích bằng 0 ⇒ một trong các thừa số bằng 0.'),
        a: window.FIG.table({ head: ['Câu', 'Biến đổi chính', 'Kết quả'], rows: [
          ['1', '{{1|2}}x = −{{1|3}} − {{1|4}} = −{{7|12}}', 'x = −{{7|6}}'],
          ['2', '|x + {{1|3}}| = {{3|2}} ⇒ x + {{1|3}} = ±{{3|2}}', 'x = {{7|6}} hoặc x = −{{11|6}}'],
          ['3', '(x + {{1|3}})<sup>2</sup> = {{4|9}} ⇒ x + {{1|3}} = ±{{2|3}}', 'x = {{1|3}} hoặc x = −1'],
          ['4', '√x − {{1|2}} = {{1|2}} ⇒ √x = 1', 'x = 1'],
          ['5', '−{{8|27}} = (−{{2|3}})<sup>3</sup> ⇒ 2x + 1 = 3', 'x = 1'],
          ['6', '√(2x − 1) = 49 ⇒ 2x − 1 = 2401', 'x = 1201'],
          ['7', '|2x| = 1 hoặc x − 2 = 0', 'x = {{1|2}}; x = −{{1|2}}; x = 2'],
          ['8', '2x − 1 = 5x + 8 hoặc 2x − 1 = −(5x + 8)', 'x = −3 hoặc x = −1'],
          ['9', '√x + 1 &gt; 0 nên x<sup>2</sup> = 3; điều kiện x ≥ 0', 'x = √3'],
          ['10', '4x<sup>2</sup> = 1 hoặc 3<sup>x−1</sup> = 1 = 3<sup>0</sup>', 'x = ±{{1|2}}; x = 1']] }) + '<div class="memo">Câu 9: loại x = −√3 vì √x chỉ xác định khi x ≥ 0.</div>' },
      { t: TK, src: 'Bài 3', ic: '☕', q: 'Biểu đồ cơ cấu thị trường cung cấp cà phê cho Tây Ban Nha (10 tháng năm 2019 và 2020).<br>a) Hai biểu đồ thể hiện thông tin gì? Quốc gia nào cung cấp cà phê cho Tây Ban Nha nhiều nhất?<br>b) Tỉ lệ cà phê của Việt Nam cung cấp cho Tây Ban Nha thay đổi như thế nào giữa hai năm?<br>c) Nhập khẩu cà phê của Tây Ban Nha 10 tháng năm 2020 đạt 297,1 nghìn tấn. Ước tính sản lượng nhập khẩu từ Việt Nam.',
        f: pie([['Việt Nam', 36, PAL[0]], ['Brazil', 16, PAL[1]], ['Đức', 12, PAL[2]], ['Uganda', 6, PAL[3]], ['Colombia', 5, PAL[4]], ['Bờ Biển Ngà', 4, PAL[5]], ['Pháp', 3, PAL[6]], ['Khác', 18, PAL[8]]], '10 tháng năm 2020'),
        hint: G('Đọc tên biểu đồ và chú thích.', 'So sánh phần trăm của Việt Nam hai năm.', 'Sản lượng = tổng × tỉ lệ %.'),
        a: '<p>a) Hai biểu đồ thể hiện <b>cơ cấu (tỉ lệ %) các thị trường cung cấp cà phê cho Tây Ban Nha</b> trong 10 tháng năm 2019 và 10 tháng năm 2020. <b>Việt Nam</b> cung cấp nhiều nhất (41% và 36%).</p><p>b) Tỉ lệ của Việt Nam <b>giảm</b> từ 41% xuống 36%, tức giảm 5 điểm phần trăm (vẫn đứng đầu).</p><p>c) 297,1 × 36% = 106,956 ≈ <b>107 nghìn tấn</b>.</p>' },
      { t: TK, src: 'Bài 4', ic: '📈', q: 'Biểu đồ tăng trưởng GDP và lạm phát (%) từ năm 2011.<br>a) Chỉ số lạm phát cao nhất, thấp nhất vào những năm nào?<br>b) Từ 2011 đến 2018, tăng trưởng GDP năm nào lớn nhất?<br>c) Từ 2012 đến 2018, chênh lệch giữa tăng trưởng GDP và lạm phát năm nào cao nhất?<br>d) Nhận xét xu thế tăng trưởng GDP giai đoạn 2012 – 2018.',
        f: line(GY, [['Tăng trưởng GDP', GDP, 'ln-c'], ['Lạm phát', LP, 'ln-a']], { min: 0, max: 20, step: 4 }),
        hint: 'Đọc số liệu ghi trên từng điểm của mỗi đường. Chênh lệch = GDP − lạm phát.',
        a: '<p>a) Lạm phát cao nhất năm <b>2011 (18,6%)</b>, thấp nhất năm <b>2015 (0,6%)</b>.</p><p>b) GDP lớn nhất năm <b>2018 (7,08%)</b>.</p>' + window.FIG.table({ head: ['Năm', '2012', '2013', '2014', '2015', '2016', '2017', '2018'], rows: [['GDP − lạm phát', '−1,55', '−0,62', '−0,02', '<b>6,08</b>', '1,51', '3,31', '3,54']] }) + '<p>c) Chênh lệch cao nhất năm <b>2015</b> (6,68 − 0,6 = 6,08 điểm %).</p><p>d) Tăng trưởng GDP giai đoạn 2012 – 2018 có <b>xu thế tăng</b> (từ 5,25% lên 7,08%), chỉ giảm nhẹ năm 2016.</p><div class="memo">Số liệu đọc theo nhãn trên biểu đồ của đề cương; bản chụp có chỗ hai đường cắt nhau nên em đối chiếu lại với đề in.</div>' },
      { t: TG, src: 'Bài 5', ic: '📐', q: 'Cho ΔABC nhọn, M là trung điểm của BC. Trên tia đối của tia MA lấy điểm D sao cho MA = MD.<br>a) Chứng minh ΔAMB = ΔDMC.<br>b) Chứng minh AC // BD.<br>c) Gọi I là trung điểm của AC, vẽ điểm E sao cho I là trung điểm của BE. Chứng minh C là trung điểm của DE.<br>d) Tam giác ABC có thêm điều kiện gì để BE ⊥ AC?',
        f: geo({ w: 360, h: 290, pts: { A: [150, 30], B: [60, 150], C: [250, 150], M: [155, 150], D: [160, 270], I: [200, 90], E: [340, 30] }, lab: { A: 't', B: 'l', C: 'r', M: 'b', D: 'b', I: 'r', E: 'r' }, segs: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D', 'ln-c'], ['B', 'D'], ['C', 'D'], ['B', 'E', 'ln-a'], ['C', 'E']], ticks: [['B', 'M', 1], ['M', 'C', 1], ['A', 'M', 2, 'ln-c'], ['M', 'D', 2, 'ln-c']] }),
        hint: G('a) c-g-c: MB = MC, hai góc đối đỉnh, MA = MD.', 'b) Chứng minh ΔAMC = ΔDMB → cặp góc so le trong bằng nhau.', 'c) Chứng minh CE // AB và CD // AB, CE = CD = AB.', 'd) BI vừa là trung tuyến vừa là đường cao.'),
        a: `<p><b>a)</b> Xét ΔAMB và ΔDMC: MB = MC (M trung điểm BC); ∠AMB = ∠DMC (đối đỉnh); MA = MD (gt) ⇒ ΔAMB = ΔDMC (c-g-c).</p>
          <p><b>b)</b> Tương tự ΔAMC = ΔDMB (c-g-c) ⇒ ∠MAC = ∠MDB, hai góc ở vị trí so le trong ⇒ AC // BD.</p>
          <p><b>c)</b> ΔAIB = ΔCIE (c-g-c: IA = IC, ∠AIB = ∠CIE, IB = IE) ⇒ CE = AB và ∠IAB = ∠ICE (so le trong) ⇒ CE // AB.<br>Từ a): CD = AB và ∠ABM = ∠DCM (so le trong) ⇒ CD // AB.<br>Qua C chỉ có một đường thẳng song song với AB (tiên đề Euclid) ⇒ D, C, E thẳng hàng; lại có CD = CE (= AB) ⇒ <b>C là trung điểm của DE</b>.</p>
          <p><b>d)</b> BE ⊥ AC ⇔ BI ⊥ AC. Khi đó ΔBIA = ΔBIC (c-g-c: IA = IC, ∠BIA = ∠BIC = 90°, BI chung) ⇒ BA = BC. Vậy cần <b>ΔABC cân tại B</b> (BA = BC).</p>` },
      { t: TG, src: 'Bài 6', ic: '📐', q: 'Cho ΔABC (AB < AC). Kẻ AM là tia phân giác của góc BAC (M ∈ BC). Trên AC lấy điểm D sao cho AB = AD.<br>a) Chứng minh ΔABM = ΔADM.<br>b) Gọi I là giao điểm của AM và BD. Chứng minh AI ⊥ BD.<br>c) Kéo dài DM cắt AB tại H. Chứng minh ΔMBH = ΔMDC.<br>d) Gọi P là trung điểm của HC. Chứng minh ba điểm A, M, P thẳng hàng.',
        hint: G('a) c-g-c.', 'b) ΔABI = ΔADI ⇒ hai góc kề bù bằng nhau ⇒ mỗi góc 90°.', 'c) g-c-g: dùng góc ngoài ∠MBH = ∠MDC và hai góc đối đỉnh.', 'd) ΔAHC cân tại A; đường phân giác từ đỉnh cũng là đường trung tuyến.'),
        a: `<p><b>a)</b> ΔABM và ΔADM: AB = AD; ∠BAM = ∠DAM (AM phân giác); AM chung ⇒ ΔABM = ΔADM (c-g-c).</p>
          <p><b>b)</b> ΔABI = ΔADI (c-g-c: AB = AD, ∠BAI = ∠DAI, AI chung) ⇒ ∠AIB = ∠AID; mà ∠AIB + ∠AID = 180° ⇒ ∠AIB = 90° ⇒ AI ⊥ BD.</p>
          <p><b>c)</b> Từ a): MB = MD, ∠ABM = ∠ADM ⇒ ∠MBH = 180° − ∠ABM = 180° − ∠ADM = ∠MDC. Lại có ∠BMH = ∠DMC (đối đỉnh) ⇒ ΔMBH = ΔMDC (g-c-g).</p>
          <p><b>d)</b> Từ c): BH = DC ⇒ AH = AB + BH = AD + DC = AC ⇒ ΔAHC cân tại A. ΔAPH = ΔAPC (c-c-c) ⇒ AP là phân giác của ∠HAC = ∠BAC. Mà AM cũng là phân giác của ∠BAC ⇒ tia AP trùng tia AM ⇒ <b>A, M, P thẳng hàng</b>.</p>` },
      { t: TG, src: 'Bài 7', ic: '📐', q: 'Cho ΔADE vuông tại D có AD < DE. Trên cạnh AE lấy điểm I sao cho AI = AD. Gọi G là trung điểm của DI, tia AG cắt DE tại O.<br>a) Chứng minh ΔADG = ΔAIG và tính số đo góc DAE nếu ∠DEA = 26°.<br>b) Chứng minh OI ⊥ AE.<br>c) Gọi M là giao điểm của hai đường thẳng AD và IO. Chứng minh DM = IE.<br>d) Kẻ DH ⊥ OM (H ∈ OM) và IK ⊥ OE (K ∈ OE). Gọi N là giao điểm của DH và IK. Chứng minh ba điểm A, O, N thẳng hàng.',
        hint: G('a) c-c-c; hai góc nhọn của tam giác vuông phụ nhau.', 'b) ΔADO = ΔAIO (c-g-c).', 'c) ΔODM = ΔOIE (g-c-g).', 'd) Chứng minh ON và OA cùng là phân giác (của một góc và góc đối đỉnh/kề bù tương ứng).'),
        a: `<p><b>a)</b> ΔADG và ΔAIG: AD = AI, GD = GI, AG chung ⇒ ΔADG = ΔAIG (c-c-c). ∠DAE = 90° − 26° = <b>64°</b>.</p>
          <p><b>b)</b> Từ a): ∠DAO = ∠IAO. ΔADO = ΔAIO (c-g-c) ⇒ ∠AIO = ∠ADO = 90° ⇒ OI ⊥ AE.</p>
          <p><b>c)</b> ΔODM và ΔOIE: ∠ODM = ∠OIE = 90°; OD = OI (từ b); ∠DOM = ∠IOE (đối đỉnh) ⇒ ΔODM = ΔOIE (g-c-g) ⇒ DM = IE.</p>
          <p><b>d)</b> Từ c): OM = OE và ∠DOM = ∠IOE. ΔODH = ΔOIK (cạnh huyền – góc nhọn) ⇒ OH = OK. ΔOHN = ΔOKN (cạnh huyền – cạnh góc vuông, ON chung) ⇒ ON là phân giác của ∠MOE.<br>Mặt khác AM = AD + DM = AI + IE = AE; ΔAOM = ΔAOE (c-c-c) ⇒ ∠AOM = ∠AOE, nên tia đối của tia OA là phân giác của ∠MOE. Một góc chỉ có một tia phân giác ⇒ tia ON là tia đối của tia OA ⇒ <b>A, O, N thẳng hàng</b>.</p>` },
      { t: TG, src: 'Bài 8', ic: '📐', q: 'Cho ΔABC có AB = AC (Â < 90°). Vẽ AH ⊥ BC tại H.<br>a) Chứng minh ΔABH = ΔACH rồi suy ra AH là tia phân giác của góc A.<br>b) Từ H vẽ HE ⊥ AB tại E, HF ⊥ AC tại F. Chứng minh HE = HF.<br>c) Đường thẳng vuông góc với AC tại C cắt tia AH tại K. Chứng minh EH // BK.<br>d) Qua A vẽ đường thẳng song song với BC cắt tia HF tại N. Trên tia HE lấy điểm M sao cho HM = HN. Chứng minh M, A, N thẳng hàng.',
        f: geo({ w: 360, h: 230, pts: { A: [180, 25], B: [70, 180], C: [290, 180], H: [180, 180], E: [125, 103], F: [235, 103] }, lab: { A: 't', B: 'bl', C: 'br', H: 'b', E: 'l', F: 'r' }, segs: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['A', 'H', 'ln-c'], ['H', 'E', 'ln-a'], ['H', 'F', 'ln-a']], ticks: [['A', 'B', 1], ['A', 'C', 1]], right: [['H', 'A', 'C']] }),
        hint: G('a) Cạnh huyền – cạnh góc vuông.', 'b) Cạnh huyền – góc nhọn.', 'c) ΔABK = ΔACK ⇒ ∠ABK = 90°.', 'd) ΔAHM = ΔAHN ⇒ ∠HAM = ∠HAN = 90°.'),
        a: `<p><b>a)</b> ΔABH và ΔACH vuông tại H: AB = AC, AH chung ⇒ ΔABH = ΔACH (cạnh huyền – cạnh góc vuông) ⇒ ∠BAH = ∠CAH ⇒ AH là phân giác của Â.</p>
          <p><b>b)</b> ΔAEH và ΔAFH vuông: AH chung, ∠EAH = ∠FAH ⇒ bằng nhau (cạnh huyền – góc nhọn) ⇒ HE = HF.</p>
          <p><b>c)</b> ΔABK = ΔACK (c-g-c: AB = AC, ∠BAK = ∠CAK, AK chung) ⇒ ∠ABK = ∠ACK = 90° ⇒ BK ⊥ AB. Mà HE ⊥ AB ⇒ EH // BK.</p>
          <p><b>d)</b> Từ b): ∠AHE = ∠AHF ⇒ ∠AHM = ∠AHN. ΔAHM = ΔAHN (c-g-c: HM = HN, AH chung) ⇒ ∠HAM = ∠HAN. Vì AN // BC và AH ⊥ BC nên AH ⊥ AN ⇒ ∠HAN = 90° ⇒ ∠HAM = 90°. Hai tia AM, AN cùng vuông góc với AH tại A và nằm ở hai phía của AH ⇒ <b>M, A, N thẳng hàng</b>.</p>` },
      { t: SH, src: 'Bài 9 – 10', ic: '🚀', q: 'Nâng cao.<br>Bài 9. Chứng minh {{1|2<sup>2</sup>}} − {{1|2<sup>4</sup>}} + {{1|2<sup>6</sup>}} − … + {{1|2<sup>2002</sup>}} − {{1|2<sup>2004</sup>}} &lt; 0,2.<br>Bài 10. Cho H = {{7|3}} + {{13|3<sup>2</sup>}} + {{19|3<sup>3</sup>}} + … + {{601|3<sup>100</sup>}}. Chứng minh 3{{7|9}} &lt; H &lt; 5.',
        hint: G('Nhân tổng với công bội (4 hoặc 3) rồi cộng/trừ để triệt tiêu các số hạng.', 'Bài 10: tử số tăng đều 6 đơn vị; 3H − H đưa về tổng các phân số có tử 6.'),
        a: `<p><b>Bài 9.</b> Gọi S là tổng, q = {{1|4}}: S = q − q<sup>2</sup> + q<sup>3</sup> − … + q<sup>1001</sup> − q<sup>1002</sup>.<br>4S = 1 − q + q<sup>2</sup> − … + q<sup>1000</sup> − q<sup>1001</sup>.<br>4S + S = 1 − q<sup>1002</sup> ⇒ S = {{1 − 1/4<sup>1002</sup>|5}} &lt; {{1|5}} = 0,2.</p>
          <p><b>Bài 10.</b> Hai số hạng đầu: {{7|3}} + {{13|9}} = {{34|9}} = 3{{7|9}}, các số hạng sau dương ⇒ H &gt; 3{{7|9}}.<br>3H = 7 + {{13|3}} + {{19|3<sup>2</sup>}} + … + {{601|3<sup>99</sup>}}. Lấy 3H − H: 2H = 7 + 6({{1|3}} + {{1|3<sup>2</sup>}} + … + {{1|3<sup>99</sup>}}) − {{601|3<sup>100</sup>}}.<br>Đặt A = {{1|3}} + … + {{1|3<sup>99</sup>}}: 3A − A = 1 − {{1|3<sup>99</sup>}} ⇒ A &lt; {{1|2}}.<br>Vậy 2H &lt; 7 + 6 · {{1|2}} = 10 ⇒ H &lt; 5.</p>` },
      { t: SH, src: 'Bài 11 – 12', ic: '🚀', q: 'Nâng cao.<br>Bài 11. Tìm GTLN hoặc GTNN: a) C = −|4x + 8| − (x<sup>2</sup> − 4)<sup>4</sup> + 2023; b) D = {{8|18 − 2√(2x<sup>2</sup> + 49)}}.<br>Bài 12. a) Tìm x, y nguyên: 4(x − 2022)<sup>2</sup> + y<sup>2</sup> = 25. b) Tìm x, y nguyên: |2024 − y| + 4 = {{12|3 + (2x − 4040)<sup>2</sup>}}.',
        hint: G('|A| ≥ 0, A<sup>2</sup> ≥ 0, A<sup>4</sup> ≥ 0 ⇒ đánh giá biểu thức.', 'Bài 12a: 4(x − 2022)<sup>2</sup> ≤ 25 nên (x − 2022)<sup>2</sup> ∈ {0; 1; 4}.', 'Bài 12b: vế trái ≥ 4, vế phải ≤ 4.'),
        a: `<p><b>11a)</b> −|4x + 8| ≤ 0 và −(x<sup>2</sup> − 4)<sup>4</sup> ≤ 0 ⇒ C ≤ 2023. Dấu "=" khi 4x + 8 = 0 và x<sup>2</sup> = 4 ⇒ x = −2. <b>GTLN của C là 2023 khi x = −2.</b></p>
          <p><b>11b)</b> 2x<sup>2</sup> + 49 ≥ 49 ⇒ √(2x<sup>2</sup> + 49) ≥ 7 ⇒ mẫu 18 − 2√(…) ≤ 4. Xét các giá trị x làm mẫu dương (x<sup>2</sup> &lt; 16): 0 &lt; mẫu ≤ 4 ⇒ D ≥ 2. <b>GTNN của D là 2 khi x = 0.</b></p>
          <div class="memo">Bài 11b: nếu không giới hạn x thì mẫu có thể âm hoặc bằng 0 và D không có GTNN; lời giải trên xét khi mẫu dương – em hỏi lại thầy cô về điều kiện của đề.</div>
          <p><b>12a)</b> (x − 2022)<sup>2</sup> = 0 ⇒ y<sup>2</sup> = 25 ⇒ y = ±5, x = 2022. (x − 2022)<sup>2</sup> = 1 ⇒ y<sup>2</sup> = 21 (loại). (x − 2022)<sup>2</sup> = 4 ⇒ y<sup>2</sup> = 9 ⇒ y = ±3, x = 2024 hoặc 2020.<br>Đáp số: (2022; 5), (2022; −5), (2024; 3), (2024; −3), (2020; 3), (2020; −3).</p>
          <p><b>12b)</b> Vế trái ≥ 4; vế phải ≤ {{12|3}} = 4. Hai vế bằng nhau khi y = 2024 và 2x − 4040 = 0 ⇒ <b>x = 2020, y = 2024</b>.</p>` },
      { t: SH, src: 'Đề ôn tập – Câu 1, 2', ic: '📝', kind: 'fill', bank: false, q: 'Câu 1. Thực hiện phép tính (tính nhanh nếu có thể). Câu 2. Tìm x. (Ghi phân số dạng a/b.)',
        items: [
          { q: '1a) {{3|5}} − {{1|2}} + {{1|10}} = ___', a: ['1/5'], why: '{{6|10}} − {{5|10}} + {{1|10}} = {{2|10}}.' },
          { q: '1b) {{−19|10}} + {{6|23}} + {{9|10}} + {{17|23}} = ___', a: ['0'], why: 'Nhóm: ({{−19|10}} + {{9|10}}) + ({{6|23}} + {{17|23}}) = −1 + 1.' },
          { q: '1c) 12,5 · (−{{5|14}}) + 1,5 · (−{{5|14}}) = ___', a: ['-5', '−5'], why: '−{{5|14}} · (12,5 + 1,5) = −{{5|14}} · 14.' },
          { q: '1d) (−{{1|3}})<sup>2</sup> : √{{{4|9}}} + {{5|6}} · ({{2025|2026}})<sup>0</sup> + |−0,5| = ___', a: ['3/2'], why: '{{1|9}} : {{2|3}} = {{1|6}}; {{1|6}} + {{5|6}} + {{1|2}}.' },
          { q: '2a) x + {{3|4}} = {{1|2}} ⇒ x = ___', a: ['-1/4', '−1/4'], why: 'x = {{2|4}} − {{3|4}}.' },
          { q: '2b) ({{2|3}}x + 4)<sup>2</sup> + √{{{1|16}}} = {{5|2}} ⇒ giá trị x lớn hơn là ___', a: ['-15/4', '−15/4'], why: '({{2|3}}x + 4)<sup>2</sup> = {{9|4}} ⇒ {{2|3}}x + 4 = ±{{3|2}} ⇒ x = −{{15|4}} hoặc x = −{{33|4}}.' }
        ],
        a: '<p>Câu 2b có hai nghiệm: x = −{{15|4}} và x = −{{33|4}}.</p>' },
      { t: TK, src: 'Đề ôn tập – Câu 3', ic: '🎨', q: 'Biểu đồ tỉ lệ học sinh đăng ký câu lạc bộ ngoài giờ chính khoá của trường THCS A: Bơi lội 5%, Thời trang 14%, Ca hát 18%, Mĩ thuật 39%, Võ thuật 24%.<br>a) Câu lạc bộ nào được nhiều học sinh đăng ký nhất và chiếm bao nhiêu phần trăm?<br>b) Biết trường có 500 học sinh đăng ký các câu lạc bộ. Tính số học sinh đăng ký câu lạc bộ bơi lội.',
        f: pie([['Bơi lội', 5, PAL[0]], ['Thời trang', 14, PAL[6]], ['Ca hát', 18, PAL[2]], ['Mĩ thuật', 39, PAL[1]], ['Võ thuật', 24, PAL[3]]], 'Đăng ký câu lạc bộ'),
        hint: 'Số học sinh = tổng số × tỉ lệ %.', a: '<p>a) <b>Mĩ thuật</b> nhiều nhất, chiếm <b>39%</b>.</p><p>b) 500 × 5% = <b>25 học sinh</b>.</p>' },
      { t: TG, src: 'Đề ôn tập – Câu 4', ic: '📐', q: 'Cho ΔMNP vuông tại M. Gọi H là trung điểm của NP, trên tia đối của tia HM lấy điểm E sao cho HE = HM.<br>a) Chứng minh ΔNHE = ΔPHM.<br>b) Chứng minh NE // MP.<br>c) Trên tia đối của tia MP lấy điểm Q sao cho MQ = MP. Chứng minh NM là tia phân giác của góc QNP.<br>d) Gọi I là trung điểm của NQ. Trên tia đối của tia IM lấy điểm D sao cho ID = IM. Chứng minh N là trung điểm của DE.',
        f: geo({ w: 360, h: 230, pts: { M: [60, 190], N: [60, 40], P: [220, 190], H: [140, 115], E: [220, 40], Q: [-0 + 10, 190] }, lab: { M: 'bl', N: 'tl', P: 'br', H: 'r', E: 'tr', Q: 'b' }, segs: [['M', 'N'], ['M', 'P'], ['N', 'P'], ['M', 'E', 'ln-c'], ['N', 'E', 'ln-a'], ['Q', 'M'], ['N', 'Q']], right: [['M', 'N', 'P']], ticks: [['N', 'H', 1], ['H', 'P', 1], ['M', 'H', 2, 'ln-c'], ['H', 'E', 2, 'ln-c']] }),
        hint: G('a) c-g-c (hai góc đối đỉnh).', 'b) Góc so le trong bằng nhau.', 'c) ΔNMQ = ΔNMP (c-g-c).', 'd) Chứng minh ND // MP, ND = MP; NE // MP, NE = MP rồi dùng tiên đề Euclid.'),
        a: `<p><b>a)</b> ΔNHE và ΔPHM: HN = HP; ∠NHE = ∠PHM (đối đỉnh); HE = HM ⇒ ΔNHE = ΔPHM (c-g-c).</p>
          <p><b>b)</b> Từ a) ∠HNE = ∠HPM, ở vị trí so le trong ⇒ NE // MP.</p>
          <p><b>c)</b> ΔNMQ và ΔNMP: MQ = MP; ∠NMQ = ∠NMP = 90°; NM chung ⇒ bằng nhau (c-g-c) ⇒ ∠MNQ = ∠MNP ⇒ NM là tia phân giác của ∠QNP.</p>
          <p><b>d)</b> ΔNID = ΔQIM (c-g-c: IN = IQ, ∠NID = ∠QIM, ID = IM) ⇒ ND = QM = MP và ∠NDI = ∠QMI (so le trong) ⇒ ND // MQ, tức ND // MP.<br>Từ a), b): NE = MP và NE // MP. Qua N chỉ có một đường thẳng song song với MP ⇒ D, N, E thẳng hàng; ND = NE ⇒ <b>N là trung điểm của DE</b>.</p>` },
      { t: SH, src: 'Đề ôn tập – Câu 5', ic: '🚀', q: 'Cho B = {{1|3}} + {{2|3<sup>2</sup>}} + {{3|3<sup>3</sup>}} + {{4|3<sup>4</sup>}} + … + {{99|3<sup>99</sup>}} + {{100|3<sup>100</sup>}}. Chứng minh B &lt; {{3|4}}.',
        hint: 'Tính 3B − B, sau đó đánh giá tổng 1 + {{1|3}} + … + {{1|3<sup>99</sup>}}.',
        a: `<p>3B = 1 + {{2|3}} + {{3|3<sup>2</sup>}} + … + {{100|3<sup>99</sup>}}.<br>3B − B: 2B = 1 + {{1|3}} + {{1|3<sup>2</sup>}} + … + {{1|3<sup>99</sup>}} − {{100|3<sup>100</sup>}} &lt; C, với C = 1 + {{1|3}} + … + {{1|3<sup>99</sup>}}.<br>3C − C = 3 − {{1|3<sup>99</sup>}} ⇒ C = {{3 − 1/3<sup>99</sup>|2}} &lt; {{3|2}}.<br>Vậy 2B &lt; {{3|2}} ⇒ <b>B &lt; {{3|4}}</b>.</p>` }
    ]
  };
})();
