/* CÔNG NGHỆ 7 – CUỐI HỌC KÌ I: Bài 1–6 (trồng trọt) và Bài 9 (giới thiệu về chăn nuôi) */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const TT = 'Trồng trọt & chăm sóc', TH = 'Thu hoạch', NG = 'Nhân giống vô tính', CN = 'Chăn nuôi';
  const P1 = 'Phần 1', P2 = 'Phần 2 · Đúng/Sai';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const GIAM = 'cắt đoạn bánh tẻ có đủ mắt, nhúng phần gốc vào dung dịch kích thích ra rễ, cắm xuống đất';
  const GHEP = 'dùng bộ phận sinh dưỡng của cây ghép vào cây khác rồi bó lại';
  const CHIET = 'chọn cây khoẻ mạnh, lấy dao tách đoạn vỏ, dùng thuốc kích thích ra rễ và hỗn hợp đất bó vào đoạn vừa tách, bọc nylon và dùng dây buộc chặt';
  const METHODS = window.FIG.table({ head: ['Phương pháp', 'Cách làm (ý chính)'], rows: [['<b>Giâm cành</b>', 'Cắt đoạn cành bánh tẻ có đủ mắt → nhúng gốc vào thuốc kích thích ra rễ → cắm xuống đất'], ['<b>Chiết cành</b>', 'Khoanh, tách vỏ cành trên cây mẹ → bôi thuốc ra rễ → bó đất ẩm → bọc nylon, buộc chặt → ra rễ thì cắt rời'], ['<b>Ghép</b>', 'Lấy mắt/cành (cành ghép) của cây này gắn vào gốc cây khác (gốc ghép) rồi buộc lại']] });

  QZ.subjects.cn = {
    name: 'Công nghệ 7', short: 'Công nghệ',
    tagline: 'Trồng trọt, nhân giống vô tính, thu hoạch, giới thiệu về chăn nuôi',
    topics: [TT, TH, NG, CN],
    scope: [
      { h: 'Hình thức kiểm tra', items: ['60% trắc nghiệm + 40% tự luận.', 'Thời gian làm bài: 45 phút.'] },
      { h: 'Nội dung ôn tập', items: ['Bài 1: Giới thiệu về trồng trọt.', 'Bài 2: Làm đất trồng cây.', 'Bài 3: Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng.', 'Bài 4: Thu hoạch sản phẩm trồng trọt.', 'Bài 5: Nhân giống vô tính cây trồng.', 'Bài 6: Dự án trồng rau an toàn.', 'Bài 9: Giới thiệu về chăn nuôi (vai trò, vật nuôi phổ biến và đặc trưng vùng miền, phương thức chăn nuôi, ngành nghề).'],
        tip: 'Nhớ 3 phương pháp nhân giống vô tính: <b>giâm cành – chiết cành – ghép</b>. Đề rất hay đảo lẫn cách làm của 3 phương pháp này.' }
    ],
    questions: [
      { t: TT, src: P1, ic: '🥀', q: 'Câu 1. Dấu hiệu dễ nhận biết nhất khi cây bị thiếu nước là gì?', o: ['Lá cây bị vàng úa', 'Lá cây bị rụng', 'Lá cây bị héo', 'Lá cây bị đốm'], a: 2,
        hint: 'Nước giúp tế bào lá căng. Thiếu nước, lá sẽ thế nào <b>đầu tiên</b>?', e: '<p>Thiếu nước, tế bào mất sức căng → lá <b>héo</b>, rủ xuống. Vàng úa thường do thiếu dinh dưỡng; lá đốm do sâu bệnh.</p>' },
      { t: TT, src: P1, ic: '🌱', q: 'Câu 2. Cần phải làm gì trước khi bón phân thúc cho cây trồng?', o: ['Tưới nước', 'Vun xới đất', 'Làm cỏ dại', 'Phun thuốc trừ sâu'], a: 2,
        hint: 'Bón phân là để cây hấp thụ. Nếu còn cỏ dại thì sao?', e: '<p>Cần <b>làm sạch cỏ dại</b> trước khi bón thúc để cỏ không tranh mất chất dinh dưỡng; sau khi bón thì xới đất, vùi phân vào đất (theo SBT Công nghệ 7 – Kết nối tri thức).</p>',
        why: ['Tưới nước thường làm sau khi bón', 'Vun xới thường làm sau khi bón để vùi phân', 'Làm cỏ trước để cỏ không tranh dinh dưỡng', 'Không liên quan trực tiếp đến bón phân'] },
      { t: TT, src: P1, ic: '⛅', q: 'Câu 3. Những bất lợi của hình thức trồng trọt ngoài tự nhiên là', o: ['đòi hỏi sự đầu tư lớn và kĩ thuật cao', 'cây trồng dễ bị tác động bởi sâu bệnh và điều kiện thời tiết', 'hầu hết các loại cây trồng được trồng trên diện tích lớn', 'cây trồng có thể sản xuất trái vụ an toàn'], a: 1,
        hint: 'Trồng ngoài trời thì cây "chịu trận" trước những gì?', e: '<p>Trồng ngoài tự nhiên phụ thuộc thời tiết, dễ bị sâu bệnh. A, D là đặc điểm của trồng trong nhà có mái che; C là ưu điểm.</p>' },
      { t: CN, src: P1, ic: '🐄', q: 'Câu 4. Phát biểu nào sau đây là <b>không đúng</b>?', o: ['Sản phẩm chăn nuôi rất phong phú và có giá trị dinh dưỡng cao, vì vậy phát triển chăn nuôi sẽ đáp ứng được nhu cầu dinh dưỡng của con người', 'Sản phẩm chăn nuôi có giá trị kinh tế cao, vì vậy phát triển chăn nuôi sẽ góp phần cải thiện đời sống người lao động', 'Chăn nuôi làm giảm ô nhiễm môi trường và chống biến đổi khí hậu', 'Chăn nuôi cung cấp nguồn phân hữu cơ cho trồng trọt, góp phần nâng cao năng suất cây trồng'], a: 2,
        hint: 'Chất thải chăn nuôi (phân, khí metan) làm môi trường <b>tốt hơn</b> hay <b>ô nhiễm hơn</b>?', e: '<p>Chăn nuôi nếu không xử lí chất thải sẽ <b>gây</b> ô nhiễm môi trường và phát thải khí nhà kính, nên C sai. A, B, D là vai trò đúng của chăn nuôi.</p>' },
      { t: TT, src: P1, ic: '🟫', q: 'Câu 5. Mục đích của việc lên luống là', o: ['dễ chăm sóc, tạo tầng đất dày cho cây sinh trưởng', 'chống ngập úng, giúp cây sinh trưởng và phát triển', 'tạo tầng đất dày cho cây sinh trưởng, phát triển', 'dễ chăm sóc, chống ngập úng, tạo tầng đất dày cho cây sinh trưởng và phát triển'], a: 3,
        hint: 'Các phương án đều có ý đúng → chọn phương án <b>đầy đủ nhất</b>.', e: '<p>Lên luống giúp <b>dễ chăm sóc, chống ngập úng, tạo tầng đất dày</b> cho cây sinh trưởng, phát triển. D gồm đủ cả ba ý.</p>' },
      { t: CN, src: P1, ic: '🥚', q: 'Câu 6. Trong các sản phẩm chăn nuôi sau đây, sản phẩm nào <b>không phải</b> của bò?', o: ['Trứng', 'Thịt', 'Sữa', 'Da'], a: 0,
        hint: 'Bò là gia súc, đẻ con. Trứng là sản phẩm của nhóm vật nuôi nào?', e: '<p>Bò cho thịt, sữa, da, sức kéo, phân bón. <b>Trứng</b> là sản phẩm của gia cầm (gà, vịt…).</p>' },
      { t: CN, src: P1, ic: '🐖', q: 'Câu 7. Con vật nào dưới đây thường <b>không</b> cung cấp sức kéo?', o: ['Trâu', 'Bò', 'Lợn', 'Ngựa'], a: 2,
        hint: 'Con nào kéo cày, kéo xe? Con nào chủ yếu nuôi lấy thịt?', e: '<p>Trâu, bò, ngựa dùng kéo cày, kéo xe. <b>Lợn</b> nuôi chủ yếu lấy thịt, không cung cấp sức kéo.</p>' },
      { t: NG, src: P1, ic: '🌿', q: 'Câu 8. Đâu <b>không phải</b> là phương pháp nhân giống vô tính?', o: ['Trồng bằng củ', 'Chiết cành', 'Trồng bằng đoạn thân', 'Trồng bằng cây con'], a: 3,
        hint: 'Vô tính = tạo cây mới từ <b>bộ phận sinh dưỡng</b> (thân, cành, củ, rễ, lá), không qua hạt. Cây con ở đây được gieo từ đâu?',
        e: '<p>Trồng bằng củ (khoai, gừng), bằng đoạn thân (sắn, mía), chiết cành đều dùng bộ phận sinh dưỡng → vô tính. "Trồng bằng cây con" (cây con mọc từ hạt) là hình thức gieo trồng thông thường, không phải phương pháp nhân giống vô tính.</p>' },
      { t: NG, src: P1, ic: '✂️', q: 'Câu 9. Phương pháp giâm cành là phương pháp', o: [GIAM, GHEP, CHIET, 'lấy dao tách đoạn vỏ, dùng đất bó vào đoạn vừa tách và bọc nylon lại'], a: 0,
        hint: '"Giâm" = cắm cành xuống đất cho ra rễ. Phương án nào có hành động <b>cắm xuống đất</b>?', e: '<p>Giâm cành: cắt cành bánh tẻ đủ mắt, nhúng gốc vào thuốc kích thích ra rễ, cắm xuống đất.</p>' + METHODS },
      { t: CN, src: P1, ic: '🐓', q: 'Câu 10. Đặc điểm nào sau đây <b>không phải</b> là của vật nuôi đặc trưng vùng miền ở nước ta?', o: ['Được nuôi ở hầu hết các địa phương', 'Được nuôi tại một số địa phương nhất định', 'Sản phẩm thơm ngon, được nhiều người yêu thích', 'Sản phẩm dễ bán, giá cao, góp phần đem lại thu nhập cao cho người lao động'], a: 0,
        hint: '"Đặc trưng vùng miền" = chỉ có ở một vài nơi. Phương án nào mâu thuẫn với ý này?', e: '<p>Vật nuôi đặc trưng vùng miền chỉ được nuôi ở <b>một số địa phương</b> (gà Đông Tảo – Hưng Yên, lợn Móng Cái – Quảng Ninh…). "Nuôi ở hầu hết các địa phương" là vật nuôi phổ biến.</p>' },
      { t: TH, src: P1, ic: '🧺', q: 'Câu 11. Thu hoạch sản phẩm trồng trọt đúng thời điểm, đúng phương pháp nhằm mục đích nào sau đây?', o: ['Đảm bảo sự tổn thất nhỏ nhất và chất lượng sản phẩm thu được tốt nhất', 'Giúp cây trồng sinh trưởng, phát triển tốt và cho năng suất cao', 'Giúp cây trồng sinh trưởng, phát triển tốt và nâng cao chất lượng sản phẩm thu được', 'Nâng cao khả năng chống chịu sâu, bệnh hại của cây trồng'], a: 0,
        hint: 'Lúc thu hoạch, cây đã ngừng "sinh trưởng". Thu hoạch liên quan đến <b>sản phẩm</b>, không phải cây.', e: '<p>Thu hoạch đúng lúc, đúng cách giúp <b>giảm hao hụt, giữ chất lượng sản phẩm tốt nhất</b>. B, C, D nói về chăm sóc cây đang lớn.</p>' },
      { t: CN, src: P1, ic: '🐔', q: 'Câu 12. Gà Đông Tảo có xuất xứ ở địa phương nào sau đây?', o: ['Văn Lâm – Hưng Yên', 'Khoái Châu – Hưng Yên', 'Tiên Lữ – Hưng Yên', 'Văn Giang – Hưng Yên'], a: 1,
        hint: 'Đông Tảo là tên một xã của huyện nổi tiếng với "chuối ngự, gà Đông Tảo".', e: '<p>Gà Đông Tảo có nguồn gốc ở xã Đông Tảo, huyện <b>Khoái Châu</b>, tỉnh Hưng Yên. Chân to, thô; thịt thơm ngon.</p>' },
      { t: CN, src: P1, ic: '🏡', q: 'Câu 13. Đâu là đặc điểm của chăn nuôi nông hộ?', o: ['Chăn nuôi tại hộ gia đình với số lượng vật nuôi lớn', 'Chăn nuôi tại hộ gia đình với số lượng vật nuôi ít', 'Chăn nuôi tại khu vực riêng biệt, xa nhà ở, số lượng vật nuôi nhiều', 'Chăn nuôi tại khu vực riêng biệt, xa nhà ở, số lượng vật nuôi tuỳ theo từng trang trại'], a: 1,
        hint: '"Nông hộ" = hộ gia đình nông dân. So sánh với "trang trại".', e: '<p>Chăn nuôi <b>nông hộ</b>: nuôi tại hộ gia đình, số lượng ít. Chăn nuôi <b>trang trại</b>: khu riêng biệt, xa nhà ở, số lượng nhiều.</p>',
        ef: ['table', { head: ['', 'Nông hộ', 'Trang trại'], rows: [['Địa điểm', 'Tại hộ gia đình', 'Khu riêng, xa nhà ở'], ['Số lượng', 'Ít', 'Nhiều'], ['Ưu điểm', 'Vốn ít, tận dụng thức ăn thừa', 'Năng suất cao, dễ kiểm soát dịch bệnh, ít ô nhiễm khu dân cư']] }] },
      { t: NG, src: P1, ic: '🍊', q: 'Câu 14. Phương pháp ghép là phương pháp', o: [GIAM, GHEP, CHIET, 'cắt đoạn bánh tẻ, nhúng phần gốc vào dung dịch kích thích ra rễ rồi dùng nylon bọc lại'], a: 1,
        hint: '"Ghép" = gắn một phần của cây này vào cây khác.', e: '<p>Ghép: dùng bộ phận sinh dưỡng (mắt, cành) của cây ghép gắn vào cây khác (gốc ghép) rồi buộc lại.</p>' + METHODS },
      { t: TH, src: P1, ic: '📋', q: 'Câu 15. Nội dung nào sau đây <b>không phải</b> là một trong những yêu cầu khi thu hoạch sản phẩm trồng trọt?', o: ['Thu hoạch hết sản phẩm cùng một thời điểm', 'Nhanh gọn, cẩn thận', 'Áp dụng phương pháp thu hoạch phù hợp đối với từng loại cây trồng', 'Sử dụng dụng cụ thu hoạch phù hợp đối với từng loại cây trồng'], a: 0,
        hint: 'Mỗi loại cây chín vào thời điểm khác nhau. Có nên thu hết cùng lúc không?', e: '<p>Yêu cầu: đúng thời điểm (khi sản phẩm đạt độ chín), nhanh gọn, cẩn thận, phương pháp và dụng cụ phù hợp. "Thu hết cùng một thời điểm" là sai vì sản phẩm chín không đều.</p>' },
      { t: TH, src: P1, ic: '🌾', q: 'Câu 16. Máy gặt được sử dụng để thu hoạch sản phẩm nào sau đây?', o: ['Cà phê', 'Chè', 'Lúa', 'Lạc'], a: 2,
        hint: '"Gặt" là từ dùng cho loại cây nào?', e: '<p>Máy gặt (gặt đập liên hợp) dùng thu hoạch <b>lúa</b>. Cà phê, chè thu bằng cách hái; lạc thu bằng cách nhổ.</p>' },
      { t: NG, src: P1, ic: '🪢', q: 'Câu 17. Phương pháp chiết cành là phương pháp', o: [GIAM, GHEP, CHIET, 'chọn cành bánh tẻ, lấy dao tách đoạn vỏ, dùng đất bó vào đoạn vừa tách và bọc nylon lại'], a: 2,
        hint: G('Chiết cành: cành vẫn ở <b>trên cây mẹ</b> khi ra rễ.', 'Phương án đúng phải đủ các bước: tách vỏ → <b>thuốc kích thích ra rễ</b> → bó đất → bọc nylon, buộc chặt.', 'D thiếu thuốc kích thích và dây buộc.'),
        e: '<p>Chiết cành: chọn cây khoẻ, khoanh tách đoạn vỏ, bôi thuốc kích thích ra rễ, bó hỗn hợp đất, bọc nylon và buộc chặt; khi cành ra rễ thì cắt rời đem trồng.</p>' + METHODS },
      { t: NG, src: P1, ic: '🔢', q: 'Câu 18. Thứ tự nào dưới đây là đúng trong quy trình nhân giống cây trồng bằng phương pháp giâm cành?', o: ['Chọn cành giâm → cắt cành giâm → xử lí cành giâm → cắm cành giâm → chăm sóc cành giâm', 'Cắt cành giâm → chọn cành giâm → xử lí cành giâm → cắm cành giâm → chăm sóc cành giâm', 'Chọn cành giâm → xử lí cành giâm → cắt cành giâm → cắm cành giâm → chăm sóc cành giâm', 'Cắt cành giâm → chọn cành giâm → cắm cành giâm → xử lí cành giâm → chăm sóc cành giâm'], a: 0,
        hint: 'Phải <b>chọn</b> trước khi cắt; phải cắt rồi mới xử lí; xử lí (nhúng thuốc) trước khi cắm.', e: '<p>Quy trình: Chọn → Cắt → Xử lí → Cắm → Chăm sóc.</p>', ef: ['flow', ['1. Chọn cành', '2. Cắt cành', '3. Xử lí (thuốc ra rễ)', '4. Cắm cành', '5. Chăm sóc']] },
      { t: NG, src: P1, ic: '🍃', q: 'Câu 19. Trong kĩ thuật giâm cành, việc cắt bớt phiến lá của cành giâm nhằm mục đích gì?', o: ['Giúp cây tăng khả năng quang hợp', 'Kích thích cành giâm nhanh ra rễ', 'Kích thích cành giâm hình thành lá mới', 'Giảm sự thoát hơi nước của cành giâm'], a: 3,
        hint: 'Cành giâm chưa có rễ để hút nước. Nước thoát ra ngoài chủ yếu qua bộ phận nào?', e: '<p>Cành chưa có rễ, nếu nhiều lá sẽ thoát hơi nước mạnh làm cành héo. Cắt bớt phiến lá để <b>giảm thoát hơi nước</b>.</p>' },
      { t: CN, src: P1, ic: '🐐', q: 'Câu 20. Hoạt động nào trong chăn nuôi dưới đây có thể gây ô nhiễm môi trường?', o: ['Xây hầm biogas để xử lí chất thải cho các trang trại chăn nuôi', 'Thường xuyên vệ sinh chuồng nuôi sạch sẽ', 'Thu chất thải để ủ làm phân hữu cơ', 'Thả rông vật nuôi, nuôi vật nuôi dưới gầm nhà sàn'], a: 3,
        hint: 'Ba phương án là cách <b>xử lí</b> chất thải. Phương án nào để chất thải phát tán khắp nơi, gần chỗ ở?', e: '<p>Thả rông, nuôi dưới gầm nhà sàn làm phân, nước thải phát tán, gây ô nhiễm và lây bệnh cho người.</p>' },
      { t: CN, src: P1, ic: '🩺', q: 'Câu 21. Nghề có nhiệm vụ phòng bệnh, khám và chữa bệnh cho vật nuôi là', o: ['người chăn nuôi', 'bác sĩ thú y', 'kỹ sư xây dựng', 'nhân viên bán hàng'], a: 1,
        hint: '"Thú y" = y tế cho thú (vật nuôi).', e: '<p><b>Bác sĩ thú y</b>: phòng bệnh, khám và chữa bệnh cho vật nuôi.</p>' },
      { t: NG, src: P1, ic: '🌽', q: 'Câu 22. Nhân giống vô tính thường <b>không</b> áp dụng cho đối tượng cây trồng nào sau đây?', o: ['Cây ăn quả như táo, xoài, bưởi', 'Cây hoa như hoa hồng, hoa lan, hoa cúc', 'Cây lấy hạt như lúa, ngô, lạc (đậu phộng)', 'Cây lấy gỗ như cây keo, bạch đàn'], a: 2,
        hint: 'Cây nào trồng bằng cách gieo hạt là chính?', e: '<p>Lúa, ngô, lạc nhân giống bằng <b>hạt</b> (nhanh, rẻ, số lượng lớn).</p>' },
      { t: NG, src: P1, ic: '🌳', q: 'Câu 23. Trong hình thức nhân giống vô tính, cây con có thể được hình thành từ những bộ phận nào của cơ thể mẹ?', o: ['Rễ, cành, lá, hoa', 'Thân, lá, hoa, quả', 'Lá, thân, cành, rễ', 'Thân, cành, quả, hạt'], a: 2,
        hint: 'Bộ phận <b>sinh dưỡng</b> gồm rễ, thân, lá (cành). Hoa, quả, hạt là bộ phận <b>sinh sản</b>.', e: '<p>Nhân giống vô tính dùng bộ phận sinh dưỡng: <b>lá, thân, cành, rễ</b>. Loại các phương án có hoa, quả, hạt.</p>' },
      { t: CN, src: P1, ic: '♻️', q: 'Câu 24. Biện pháp góp phần bảo vệ môi trường trong chăn nuôi là', o: ['xả trực tiếp nước thải ra sông, hồ', 'thu gom và xử lí chất thải bằng hầm biogas hoặc hệ thống xử lí phù hợp', 'đổ xác vật nuôi chết xuống ao', 'không vệ sinh chuồng trại'], a: 1,
        hint: 'Chọn phương án <b>xử lí</b> chất thải, không phải thải bừa ra môi trường.', e: '<p>Hầm biogas vừa xử lí chất thải, vừa tạo khí đốt; ba phương án còn lại đều gây ô nhiễm.</p>' },
      { t: CN, src: P1, ic: '👨‍🔬', q: 'Câu 25. Nghề có nhiệm vụ chọn và nhân giống, sản xuất thức ăn, chăm sóc, phòng bệnh cho vật nuôi là', o: ['người chăn nuôi', 'bác sĩ thú y', 'kỹ sư chăn nuôi', 'nhân viên bán hàng'], a: 2,
        hint: 'Nghề này làm <b>nhiều việc mang tính kĩ thuật</b>: giống, thức ăn, chăm sóc… (rộng hơn bác sĩ thú y).', e: '<p><b>Kỹ sư chăn nuôi</b>: nghiên cứu, chọn và nhân giống, sản xuất thức ăn, chăm sóc, phòng bệnh cho vật nuôi. Bác sĩ thú y chủ yếu phòng và chữa bệnh.</p>' },
      { t: CN, src: P2, ic: '🐕', type: 'tf', q: 'Vật nuôi vùng miền là các giống vật nuôi được hình thành và chăn nuôi nhiều ở một số địa phương, chúng thường có những đặc tính riêng biệt, nổi trội về chất lượng và sản phẩm. Chọn Đúng/Sai:',
        hint: 'Kiểm tra từng chi tiết: địa phương, màu lông, khối lượng.',
        s: [
          { t: 'Gà Đông Tảo là giống gà quý, có đôi chân to và thô, thịt thơm ngon. Được nuôi phổ biến ở các tỉnh miền Trung.', a: false, e: 'Gà Đông Tảo có nguồn gốc ở Khoái Châu – <b>Hưng Yên</b> (miền Bắc).' },
          { t: 'Lợn cỏ có da và lông đen. Lợn có khối lượng nhỏ, chậm lớn, đẻ ít. Tuy nhiên giống lợn này dễ nuôi, thịt chắc, thơm ngon.', a: true, e: 'Đúng với đặc điểm lợn cỏ (lợn bản địa miền núi).' },
          { t: 'Bò vàng có nguồn gốc ở các tỉnh miền Bắc, miền Trung và Tây Nguyên. Bò cái trưởng thành nặng khoảng 160 – 170 kg, bò đực nặng khoảng 250 – 260 kg.', a: false, e: 'Theo SGK, bò vàng có nguồn gốc ở các tỉnh miền Bắc và miền Trung (không nói Tây Nguyên); khối lượng bò cái khoảng 160 – 200 kg, bò đực khoảng 250 – 280 kg. <i>Hãy đối chiếu với SGK/thầy cô vì số liệu dễ được đổi để tạo bẫy.</i>' },
          { t: 'Chó Phú Quốc có đặc điểm nổi bật với các xoáy lông ở lưng, chân có màng bơi. Chúng nổi tiếng với sự tinh khôn, gan dạ và có 3 màu lông cơ bản là vện, đen và vàng.', a: true, e: 'Đúng với đặc điểm chó Phú Quốc.' }
        ], e: '<p>Đáp án gợi ý: a) Sai · b) Đúng · c) Sai · d) Đúng.</p>' }
    ],
    essays: [
      { t: 'Tự luận', src: 'Câu 1', ic: '✂️', q: 'Thế nào là phương pháp giâm cành?',
        hint: G('Nêu <b>khái niệm</b> (cắt đoạn cành → cho ra rễ → thành cây mới).', 'Kể các <b>bước</b>: chọn – cắt – xử lí – cắm – chăm sóc.', 'Cho <b>ví dụ</b> cây giâm cành được.'),
        a: `<p><b>Khái niệm:</b> Giâm cành là phương pháp nhân giống vô tính, trong đó người ta cắt một đoạn cành bánh tẻ có đủ mắt, lá, xử lí rồi cắm xuống đất (giá thể) để cành phát triển thành cây mới.</p>
          <ol class="steps"><li>Chọn cành giâm: cành bánh tẻ, khoẻ, không sâu bệnh.</li><li>Cắt cành giâm: dài 10 – 15 cm, có 2 – 4 mắt, cắt vát; cắt bớt phiến lá để giảm thoát hơi nước.</li><li>Xử lí cành giâm: nhúng gốc vào thuốc kích thích ra rễ.</li><li>Cắm cành giâm: cắm nghiêng vào đất/giá thể ẩm.</li><li>Chăm sóc: tưới phun sương giữ ẩm, che nắng.</li></ol>
          <div class="ans">Ví dụ: rau muống, sắn, mía, hoa hồng, dâu tằm.</div>` },
      { t: 'Tự luận', src: 'Câu 2', ic: '🏠', q: 'Nêu một số phương thức chăn nuôi phổ biến ở Việt Nam.',
        hint: 'Có 2 phương thức chính: <b>chăn nuôi nông hộ</b> và <b>chăn nuôi trang trại</b>. Với mỗi phương thức nêu: địa điểm, quy mô, ưu và nhược điểm.',
        a: window.FIG.table({ head: ['', 'Chăn nuôi nông hộ', 'Chăn nuôi trang trại'], rows: [['Đặc điểm', 'Nuôi tại hộ gia đình, số lượng ít', 'Nuôi tập trung tại khu riêng, xa nhà ở, số lượng lớn'], ['Ưu điểm', 'Vốn đầu tư ít, tận dụng thức ăn thừa, công lao động gia đình', 'Năng suất cao, áp dụng kĩ thuật hiện đại, dễ kiểm soát dịch bệnh'], ['Nhược điểm', 'Năng suất thấp, dễ gây ô nhiễm khu dân cư, khó kiểm soát dịch bệnh', 'Cần vốn lớn, kĩ thuật cao, phải xử lí chất thải tốt']] }) + '<div class="memo">Ngoài ra còn hình thức chăn thả tự do (thả rông) ở vùng núi; hình thức này năng suất thấp và dễ gây ô nhiễm.</div>' },
      { t: 'Tự luận', src: 'Câu 3', ic: '🐂', q: 'Hãy kể tên 3 giống vật nuôi thuộc nhóm gia súc, 3 giống thuộc nhóm gia cầm và vai trò của chúng theo mẫu bảng (Vật nuôi – Vai trò).',
        hint: G('<b>Gia súc</b>: động vật có vú, 4 chân (trâu, bò, lợn, dê…).', '<b>Gia cầm</b>: loài chim nuôi, có lông vũ, đẻ trứng (gà, vịt, ngan, ngỗng…).', 'Vai trò: thịt, trứng, sữa, sức kéo, da, lông, phân bón.'),
        a: window.FIG.table({ head: ['Nhóm', 'Vật nuôi', 'Vai trò'], rows: [['Gia súc', 'Bò', 'Cung cấp thịt, sữa, sức kéo, da, phân bón'], ['Gia súc', 'Lợn (lợn Móng Cái)', 'Cung cấp thịt, phân bón'], ['Gia súc', 'Trâu', 'Cung cấp thịt, sức kéo, da, phân bón'], ['Gia cầm', 'Gà (gà Đông Tảo)', 'Cung cấp thịt, trứng'], ['Gia cầm', 'Vịt', 'Cung cấp thịt, trứng, lông'], ['Gia cầm', 'Ngỗng', 'Cung cấp thịt, trứng, lông; canh giữ nhà']] }) }
    ]
  };
})();
