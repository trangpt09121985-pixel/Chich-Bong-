/* LỊCH SỬ & ĐỊA LÍ 7 – CUỐI HỌC KÌ I (đề cương THCS Trần Duy Hưng 2026–2027) */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const TA = 'Tây Âu & phát kiến', TQ = 'Trung Quốc', AD = 'Ấn Độ', DNA = 'Đông Nam Á', VN = 'Việt Nam', CA = 'Châu Á', CP = 'Châu Phi';
  const LS = 'Lịch sử · Dạng 1', LS2 = 'Lịch sử · Dạng 2', DL = 'Địa lí · Dạng 1', DL2 = 'Địa lí · Dạng 2';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const PHAN = '<p>Chữ Phạn đạt đến mức hoàn chỉnh, trở thành ngôn ngữ – văn tự để sáng tác các tác phẩm văn học, thơ ca, đồng thời là nguồn gốc của chữ viết Hin-đi ngày nay.</p><p>Văn học Ấn Độ hết sức phong phú, đa dạng (sử thi, kịch thơ, truyện thần thoại,…) với nội dung thể hiện chủ nghĩa nhân đạo, đề cao tư tưởng tự do, ca ngợi tình yêu lứa đôi và trong chừng mực nhất định đã chống lại quan niệm về sự phân biệt đẳng cấp. Nổi tiếng nhất là Ka-li-đa-sa – tác giả của nhiều tác phẩm văn học và sân khấu, trong đó có vở kịch Sơ-kun-tơ-la.</p><p><i>(Trích Lịch sử và Địa lí 7, tr. 32, bộ "Kết nối tri thức với cuộc sống")</i></p>';
  const PHI = '<p>Địa hình của lục địa Phi bị chia cắt yếu. Gần như toàn bộ bề mặt lục địa Phi có thể xem là một bán bình nguyên khổng lồ, với độ cao trung bình khoảng 750 m trên mực nước biển. Địa hình bề mặt tương đối bằng phẳng là kết quả của quá trình san bằng lâu dài, diễn ra trên vùng nền cổ. […] Nguồn khoáng sản của lục địa Phi rất giàu có và đa dạng, trong đó có một số loại có trữ lượng lớn. Các loại khoáng sản quan trọng nhất là đồng, vàng, u-ra-ni-um, kim cương, dầu mỏ và phốt-pho-rít.</p><p><i>(Nguồn: Giáo trình Địa lí các lục địa tập một, tr. 32–34)</i></p>';

  QZ.subjects.lsdl = {
    name: 'Lịch sử & Địa lí 7', short: 'Sử – Địa',
    tagline: 'Lịch sử: bài 1–10, chủ đề chung 2 · Địa lí: bài 1–12 (châu Á, châu Phi)',
    topics: [TA, TQ, AD, DNA, VN, CA, CP],
    scope: [
      { h: 'Phân môn Lịch sử (bài 1 – 10, chủ đề chung 2)', items: [
        'Tây Âu thời trung đại; các cuộc phát kiến địa lí; Văn hoá Phục hưng.',
        'Trung Quốc từ thế kỉ III TCN đến giữa thế kỉ XIX: Tần, Hán, Đường, Tống, Nguyên, Minh, Thanh.',
        'Ấn Độ từ thế kỉ IV đến giữa thế kỉ XIX: vương triều Gúp-ta, Hồi giáo Đê-li, Mô-gôn; thành tựu văn hoá.',
        'Đông Nam Á từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI; Vương quốc Cam-pu-chia (thời Ăng-co); Vương quốc Lào (Lan Xang).'],
        tip: 'Tự luận: (1) sơ đồ tiến trình Trung Quốc; (2) đánh giá sự phát triển của Lào thời Lan Xang; (3) nhận xét thành tựu văn hoá Đông Nam Á.' },
      { h: 'Phân môn Địa lí (bài 1 – 12)', items: [
        'Châu Á: các khu vực Bắc Á, Trung Á, Tây Á, Nam Á, Đông Á, Đông Nam Á – địa hình, khí hậu, khoáng sản.',
        'Châu Phi: vị trí, hình dạng, kích thước; địa hình, khí hậu, sông hồ, các môi trường tự nhiên.',
        'Dân cư – xã hội châu Phi; khai thác, sử dụng và bảo vệ thiên nhiên ở các môi trường.'],
        tip: 'Tự luận: (1) vị trí, hình dạng, kích thước châu Phi; (2) khai thác, sử dụng, bảo vệ thiên nhiên ở môi trường xích đạo.' }
    ],
    questions: [
      /* ---------- LỊCH SỬ ---------- */
      { t: TA, src: LS, ic: '🏰', q: 'Câu 1. Vương quốc nào sau đây <b>không phải</b> là vương quốc do người Giéc-man thành lập ở Tây Âu?',
        o: ['Vương quốc Tây Gốt', 'Vương quốc Ăng-glô Xắc-xông', 'Vương quốc Ba-bi-lon', 'Vương quốc Phơ-răng'], a: 2,
        hint: G('Người Giéc-man tràn vào đế quốc Tây La Mã (thế kỉ V) và lập nhiều vương quốc ở <b>châu Âu</b>.', 'Ba-bi-lon nằm ở đâu, thuộc thời kì nào?'),
        e: '<p>Ba-bi-lon là quốc gia cổ đại ở <b>Lưỡng Hà (Tây Á)</b>, ra đời từ hàng nghìn năm TCN, không liên quan tới người Giéc-man. Các vương quốc Tây Gốt, Ăng-glô Xắc-xông, Phơ-răng đều do người Giéc-man lập ra.</p>',
        why: ['Vương quốc của người Giéc-man ở Tây Ban Nha', 'Vương quốc của người Giéc-man ở Anh', 'Quốc gia cổ đại ở Lưỡng Hà, không phải của người Giéc-man', 'Vương quốc lớn nhất của người Giéc-man (Pháp)'] },
      { t: TA, src: LS, ic: '⛵', q: 'Câu 2. Đoàn thám hiểm của V. Ga-ma gồm 4 chiếc tàu với 160 thuỷ thủ đã cập bến Ca-li-cut ở phía tây nam',
        o: ['Ấn Độ', 'Trung Quốc', 'Tây Ban Nha', 'Bồ Đào Nha'], a: 0,
        hint: 'Va-xcô đơ Ga-ma đi vòng qua châu Phi để tìm đường biển sang đâu?',
        e: '<p>Năm 1498, Va-xcô đơ Ga-ma (Bồ Đào Nha) vòng qua cực nam châu Phi và cập bến <b>Ca-li-cut</b> ở tây nam <b>Ấn Độ</b>, mở ra con đường biển từ châu Âu sang Ấn Độ.</p>',
        why: ['Ca-li-cut ở tây nam Ấn Độ', 'Đoàn chưa đến Trung Quốc', 'Ca-li-cut không thuộc Tây Ban Nha', 'Bồ Đào Nha là nơi xuất phát'] },
      { t: TA, src: LS, ic: '🖼️', q: 'Câu 3. Ai là tác giả của bức tranh nổi tiếng "Nàng La Giô-công-đơ" (Mô-na Li-sa)?',
        o: ['N. Cô-péc-ních', 'Mi-ken-lăng-giơ', 'M. Xéc-van-tét', 'Lê-ô-na đơ Vanh-xi'], a: 3,
        hint: 'Nhớ tác giả các thành tựu Phục hưng: nhà thiên văn, nhà điêu khắc, nhà văn, hoạ sĩ.',
        e: '<p>Bức tranh "La Giô-công-đơ" (Mô-na Li-sa) là của <b>Lê-ô-na đơ Vanh-xi</b> (Leonardo da Vinci).</p>',
        ef: ['table', { head: ['Nhân vật', 'Lĩnh vực / tác phẩm'], rows: [['Cô-péc-ních', 'Thiên văn: thuyết Mặt Trời là trung tâm'], ['Mi-ken-lăng-giơ', 'Điêu khắc, hội hoạ: tượng Đa-vít'], ['Xéc-van-tét', 'Văn học: Đôn Ki-hô-tê'], ['<b>Lê-ô-na đơ Vanh-xi</b>', '<b>Hội hoạ: La Giô-công-đơ, Bữa tiệc cuối cùng</b>']] }] },
      { t: TQ, src: LS, ic: '⚓', q: 'Câu 4. Thương cảng nào sau đây dưới thời Minh – Thanh trở thành trung tâm buôn bán sầm uất với các nước Đông Nam Á, Ấn Độ và Ba Tư?',
        o: ['Nam Kinh', 'Quảng Châu', 'Trường An', 'Lạc Dương'], a: 1,
        hint: 'Thương cảng phải nằm <b>ven biển phía nam</b> Trung Quốc mới thuận tiện giao thương với Đông Nam Á.',
        e: '<p><b>Quảng Châu</b> nằm ven biển phía nam, là cảng giao thương lớn với Đông Nam Á, Ấn Độ, Ba Tư. Trường An, Lạc Dương là kinh đô cũ nằm sâu trong nội địa; Nam Kinh là thành phố trên sông Trường Giang.</p>',
        why: ['Thành phố trên sông, từng là kinh đô', 'Cảng biển phía nam', 'Kinh đô cổ, sâu trong nội địa', 'Kinh đô cổ, sâu trong nội địa'] },
      { t: AD, src: LS, ic: '🗺️', q: 'Câu 5. Quốc gia nào sau đây được ví như một "tiểu lục địa"?',
        o: ['Đại Việt', 'Trung Quốc', 'Ấn Độ', 'Cam-pu-chia'], a: 2,
        hint: 'Quốc gia hình tam giác nhô ra Ấn Độ Dương, được dãy Hi-ma-lay-a ngăn cách với phần còn lại của châu Á.',
        e: '<p><b>Ấn Độ</b> có lãnh thổ rộng lớn, tách biệt bởi dãy Hi-ma-lay-a và bao quanh bởi biển, nên được gọi là "tiểu lục địa Nam Á".</p>' },
      { t: AD, src: LS, ic: '👑', q: 'Câu 6. Trong lịch sử phong kiến Ấn Độ, vương triều nào được coi là thời kì phát triển hoàng kim?',
        o: ['Vương triều Gúp-ta', 'Vương triều Hồi giáo Đê-li', 'Vương triều Mô-gôn', 'Vương triều Đường'], a: 0,
        hint: 'Vương triều Đường là của Trung Quốc → loại ngay. Vương triều nào thống nhất miền Bắc Ấn Độ, phát triển rực rỡ về văn hoá (thế kỉ IV–VI)?',
        e: '<p>Thời <b>Gúp-ta</b> (thế kỉ IV – VI) là thời kì thống nhất, kinh tế và văn hoá phát triển rực rỡ (chữ Phạn hoàn chỉnh, văn học, nghệ thuật, toán học với chữ số 0), được coi là "thời kì hoàng kim".</p>',
        why: ['Thời kì hoàng kim', 'Vương triều của người Hồi giáo (thế kỉ XIII – XVI)', 'Vương triều cuối cùng (thế kỉ XVI – XIX)', 'Triều đại của Trung Quốc'] },
      { t: AD, src: LS, ic: '🕌', q: 'Câu 7. Nội dung nào dưới đây <b>không phải</b> là điểm tích cực trong các chính sách xã hội thời vương triều Mô-gôn?',
        o: ['Xây dựng khối hoà hợp dân tộc trên cơ sở hạn chế sự phân biệt sắc tộc, tôn giáo', 'Khuyến khích và ủng hộ các hoạt động sáng tạo văn hoá, nghệ thuật', 'Có biện pháp ngăn chặn sự bóc lột nặng nề của quý tộc với người dân', 'Các chức vụ cao trong bộ máy nhà nước chỉ cho người theo đạo Hồi nắm giữ'], a: 3,
        hint: 'Đề hỏi điều <b>không tích cực</b>. Chính sách nào gây <b>phân biệt</b> tôn giáo?',
        e: '<p>Vua A-cơ-ba (Mô-gôn) chủ trương hoà hợp dân tộc, tôn giáo. Việc chỉ cho người theo đạo Hồi giữ chức vụ cao là chính sách <b>phân biệt tôn giáo</b> (đặc điểm của vương triều Hồi giáo Đê-li), không phải điểm tích cực.</p>' },
      { t: DNA, src: LS, ic: '🏝️', q: 'Câu 8. Từ nửa sau thế kỉ X đến thế kỉ XIII, Sri Vi-giay-a trở thành một quốc gia hùng mạnh ở',
        o: ['bán đảo Đông Dương', 'đảo Gia-va', 'đảo Xu-ma-tơ-ra', 'lưu vực sông I-ra-oa-đi'], a: 2,
        hint: 'Sri Vi-giay-a là vương quốc hàng hải ở In-đô-nê-xi-a, kiểm soát eo biển Ma-lắc-ca. Hòn đảo nào nằm sát eo biển này?',
        e: '<p>Vương quốc Sri Vi-giay-a ở đảo <b>Xu-ma-tơ-ra</b>, kiểm soát eo Ma-lắc-ca. Trên đảo Gia-va là vương quốc Ma-ta-ram, Ma-gia-pa-hit; lưu vực sông I-ra-oa-đi là Mi-an-ma (Pa-gan).</p>' },
      { t: VN, src: LS, ic: '✍️', q: 'Câu 9. Trên cơ sở cải tiến chữ Hán (Trung Quốc), người Việt đã sáng tạo ra',
        o: ['chữ Chăm cổ', 'chữ Nôm', 'chữ La-tinh', 'chữ Khơ-me cổ'], a: 1,
        hint: 'Chữ Chăm cổ và Khơ-me cổ dựa trên chữ Phạn (Ấn Độ). Chữ nào của người Việt dựa trên chữ Hán?',
        e: '<p><b>Chữ Nôm</b> được người Việt sáng tạo trên cơ sở chữ Hán để ghi tiếng Việt. Chữ Chăm cổ, Khơ-me cổ có nguồn gốc từ chữ Phạn.</p>' },
      { t: DNA, src: LS, ic: '🐘', q: 'Câu 10. Hai vương quốc A-út-thay-a và Su-khô-thay là tiền thân của quốc gia nào ngày nay?',
        o: ['Cam-pu-chia', 'Thái Lan', 'Ma-lay-xi-a', 'Lào'], a: 1,
        hint: 'Su-khô-thay là vương quốc đầu tiên của người Thái (thế kỉ XIII).',
        e: '<p>Vương quốc Su-khô-thay (thế kỉ XIII) và A-út-thay-a (từ 1351) của người Thái là tiền thân của <b>Thái Lan</b> ngày nay.</p>' },
      { t: DNA, src: LS, ic: '🇱🇦', q: 'Câu 11. Đến thế kỉ XIII, một nhóm người nói tiếng Thái di cư đến Lào sinh sống gọi là',
        o: ['người Lào Lùm', 'người Lào Thơng', 'người Khơ-me', 'người Cam-pu-chia'], a: 0,
        hint: G('Chủ nhân <b>đầu tiên</b> (bản địa) của đất Lào là ai?', 'Nhóm người nói tiếng Thái di cư đến <b>sau</b> (thế kỉ XIII), sống ở vùng thấp, gọi là gì?'),
        e: '<p>Theo SGK: cư dân cổ, chủ nhân đầu tiên của Lào là <b>người Lào Thơng</b> (Lào ở vùng cao). Đến thế kỉ XIII, nhóm người nói tiếng Thái di cư đến, gọi là <b>người Lào Lùm</b> (Lào ở vùng thấp).</p><p class="note">Trong ảnh đề cương, phương án B đang được khoanh. Theo SGK, đáp án đúng là A (Lào Lùm).</p>',
        why: ['Người di cư đến từ thế kỉ XIII', 'Chủ nhân đầu tiên của đất Lào, không phải người di cư', 'Cư dân Cam-pu-chia', 'Không phải tên gọi nhóm người ở Lào'] },
      { t: DNA, src: LS, ic: '🏘️', q: 'Câu 12. Tổ chức sơ khai của người Lào là',
        o: ['các làng, bản', 'các chiềng, chạ', 'các mường cổ', 'các công xã'], a: 2,
        hint: 'Người Lào Lùm cùng người Lào Thơng sinh sống, lập nên các tổ chức gọi là "mường".',
        e: '<p>Người Lào sống thành các <b>mường cổ</b> – tổ chức sơ khai, tiền đề hình thành nhà nước Lan Xang (năm 1353, Pha Ngừm thống nhất các mường).</p>' },
      { t: DNA, src: LS, ic: '🛕', q: 'Câu 13. Thế kỉ XV, người Khơ-me phải chuyển kinh đô từ Ăng-co về',
        o: ['phía nam Biển Hồ', 'phía đông Biển Hồ', 'phía tây Biển Hồ', 'phía bắc Biển Hồ'], a: 0,
        hint: 'Kinh đô mới chính là Phnôm Pênh ngày nay. Phnôm Pênh nằm ở phía nào của Biển Hồ (Tôn-lê Sáp)?',
        e: '<p>Do bị Xiêm (Thái Lan) tấn công, năm 1432 người Khơ-me bỏ Ăng-co, dời đô về <b>phía nam Biển Hồ</b> (khu vực Phnôm Pênh).</p>' },
      { t: DNA, src: LS, ic: '🗿', q: 'Câu 14. Vị vua nào đã thống nhất lãnh thổ, mở ra thời kì Ăng-co ở Cam-pu-chia?',
        o: ['Giay-a-vác-man I', 'Giay-a-vác-man II', 'Giay-a-vác-man III', 'Giay-a-vác-man IV'], a: 1,
        hint: 'Thời kì Ăng-co bắt đầu năm 802.',
        e: '<p>Năm 802, <b>Giay-a-vác-man II</b> thống nhất lãnh thổ, mở ra thời kì Ăng-co (802 – 1432) – thời kì phát triển huy hoàng của Cam-pu-chia.</p>' },
      { t: VN, src: LS, ic: '🏯', q: 'Câu 15. Năm 939, sau chiến thắng Bạch Đằng (938), Ngô Quyền xưng Vương và đóng đô ở',
        o: ['Đại La', 'Cổ Loa', 'Hoa Lư', 'Phong Châu'], a: 1,
        hint: 'Phong Châu (Hùng Vương), Cổ Loa (An Dương Vương), Hoa Lư (Đinh – Tiền Lê), Đại La/Thăng Long (Lý). Ngô Quyền chọn kinh đô cũ của An Dương Vương.',
        e: '<p>Năm 939, Ngô Quyền xưng Vương, đóng đô ở <b>Cổ Loa</b> (Đông Anh, Hà Nội).</p><p class="note">Bản in đề cương ghi "Năm 938, … xưng Vương": chiến thắng Bạch Đằng là năm 938, còn Ngô Quyền xưng Vương năm 939.</p>',
        ef: ['flow', ['Phong Châu (Hùng Vương)', 'Cổ Loa (An Dương Vương, Ngô Quyền)', 'Hoa Lư (Đinh, Tiền Lê)', 'Thăng Long (Lý, 1010)']] },
      { t: AD, src: LS2, ic: '📜', type: 'tf', passage: PHAN, q: 'Đọc đoạn tư liệu và chọn Đúng/Sai cho mỗi ý.',
        hint: G('Gạch chân các cụm quan trọng: "nguồn gốc của chữ Hin-đi", "chủ nghĩa nhân đạo", "đề cao tư tưởng tự do", "chống lại phân biệt đẳng cấp".', 'Ý nào nói ngược với tư liệu thì Sai. Chú ý từ "chỉ" (tuyệt đối).'),
        s: [
          { t: 'Chữ Phạn là cơ sở hình thành nên chữ viết Hin-đi của Ấn Độ hiện nay.', a: true, e: 'Tư liệu: chữ Phạn "là nguồn gốc của chữ viết Hin-đi ngày nay".' },
          { t: 'Thành tựu về chữ viết và văn học Ấn Độ thời kì này chỉ phục vụ cho tầng lớp tăng lữ và quý tộc trong xã hội.', a: false, e: 'Văn học thể hiện chủ nghĩa nhân đạo, chống phân biệt đẳng cấp → không chỉ phục vụ tầng lớp trên.' },
          { t: 'Việc chữ Phạn đạt đến mức hoàn chỉnh đã tạo điều kiện thuận lợi cho sự phát triển rực rỡ của văn học Ấn Độ.', a: true, e: 'Chữ Phạn trở thành văn tự để sáng tác văn học, thơ ca.' },
          { t: 'Văn học Ấn Độ mang giá trị nhân văn sâu sắc, bước đầu thể hiện tinh thần phục tùng đối với chế độ cai trị.', a: false, e: 'Văn học đề cao tư tưởng tự do, không phải phục tùng.' }
        ], e: '<p>Đáp án: a) Đúng · b) Sai · c) Đúng · d) Sai.</p>' },

      /* ---------- ĐỊA LÍ ---------- */
      { t: CA, src: DL, ic: '🌏', q: 'Câu 1. Khu vực nào sau đây của châu Á <b>không</b> tiếp giáp với đại dương?',
        o: ['Bắc Á', 'Trung Á', 'Tây Á', 'Đông Á'], a: 1,
        hint: 'Hình dung bản đồ châu Á: khu vực nào nằm hoàn toàn sâu trong lục địa (các nước "-xtan")?',
        e: '<p><b>Trung Á</b> (Ca-dắc-xtan, U-dơ-bê-ki-xtan…) nằm sâu trong nội địa, không giáp đại dương. Bắc Á giáp Bắc Băng Dương, Tây Á giáp Ấn Độ Dương (và các biển), Đông Á giáp Thái Bình Dương.</p>' },
      { t: CA, src: DL, ic: '⛰️', q: 'Câu 2. Địa hình của khu vực Tây Á có đặc điểm nào sau đây?',
        o: ['Địa hình thấp dần từ đông sang tây', 'Địa hình có nhiều núi và sơn nguyên', 'Địa hình chủ yếu là các đồng bằng thấp', 'Địa hình có nhiều núi và cao nguyên đồ sộ'], a: 1,
        hint: 'Nhớ: Tây Á có sơn nguyên A-ráp, I-ran, A-na-tô-li… Phân biệt "sơn nguyên" và "cao nguyên đồ sộ".',
        e: '<p>Tây Á có <b>nhiều núi và sơn nguyên</b> (sơn nguyên A-ráp, I-ran…), đồng bằng Lưỡng Hà nhỏ ở giữa. "Núi và cao nguyên đồ sộ" là đặc điểm của Trung Á/Đông Á (Tây Tạng).</p>' },
      { t: CA, src: DL, ic: '🛢️', q: 'Câu 3. Khoáng sản nào của Tây Á chiếm hơn một nửa trữ lượng của thế giới?',
        o: ['U-ra-ni-um', 'Dầu mỏ', 'Than đá', 'Kim cương'], a: 1,
        hint: 'Tây Á (vùng vịnh Pec-xích) nổi tiếng là "kho" khoáng sản gì?',
        e: '<p>Tây Á có trữ lượng <b>dầu mỏ</b> và khí đốt rất lớn, dầu mỏ chiếm hơn 1/2 trữ lượng thế giới (A-rập Xê-út, I-rắc, I-ran, Cô-oét…).</p>' },
      { t: CA, src: DL, ic: '🌧️', q: 'Câu 4. Đại bộ phận Nam Á có khí hậu',
        o: ['nhiệt đới gió mùa', 'ôn đới lục địa', 'ôn đới hải dương', 'cận nhiệt gió mùa'], a: 0,
        hint: 'Nam Á (Ấn Độ…) nằm ở vĩ độ thấp, mùa hạ có gió mùa tây nam mang mưa lớn.',
        e: '<p>Đại bộ phận Nam Á có khí hậu <b>nhiệt đới gió mùa</b>, mùa hạ mưa nhiều, mùa đông khô.</p>' },
      { t: CA, src: DL, ic: '🗾', q: 'Câu 5. Phần hải đảo của khu vực Đông Á có địa hình chủ yếu là',
        o: ['đồng bằng', 'cao nguyên', 'đồi núi', 'bồn địa'], a: 2,
        hint: 'Phần hải đảo Đông Á gồm Nhật Bản, Đài Loan… nằm trên vành đai lửa Thái Bình Dương.',
        e: '<p>Phần hải đảo (Nhật Bản, Đài Loan) chủ yếu là <b>đồi núi</b>, nhiều núi lửa, động đất.</p>' },
      { t: CA, src: DL, ic: '🧭', q: 'Câu 6. Phần đất liền của khu vực Đông Nam Á còn được gọi là',
        o: ['bán đảo Đông Dương', 'bán đảo Trung Ấn', 'bán đảo Triều Tiên', 'bán đảo A-ráp'], a: 1,
        hint: 'Bán đảo nằm giữa Trung Quốc và Ấn Độ → tên ghép của hai nước.',
        e: '<p>Phần đất liền Đông Nam Á nằm giữa Trung Quốc và Ấn Độ nên gọi là <b>bán đảo Trung Ấn</b>. Bán đảo Đông Dương chỉ gồm Việt Nam, Lào, Cam-pu-chia.</p>' },
      { t: CA, src: DL, ic: '🌀', q: 'Câu 7. Khu vực nào của châu Á chịu nhiều ảnh hưởng của các cơn bão nhiệt đới?',
        o: ['Tây Á', 'Trung Á', 'Bắc Á', 'Đông Nam Á'], a: 3,
        hint: 'Bão nhiệt đới hình thành trên biển nóng (Thái Bình Dương). Khu vực nào vừa ở vùng nhiệt đới vừa giáp biển?',
        e: '<p><b>Đông Nam Á</b> nằm trong vùng nhiệt đới, giáp Thái Bình Dương và Biển Đông nên chịu nhiều bão nhiệt đới (Việt Nam, Phi-líp-pin…).</p>' },
      { t: CP, src: DL, ic: '🌍', q: 'Câu 8. Châu Phi có diện tích nhỏ hơn',
        o: ['châu Á và châu Mỹ', 'châu Mỹ và châu Nam Cực', 'châu Âu và châu Mỹ', 'châu Á và châu Nam Cực'], a: 0,
        hint: 'Xếp diện tích các châu lục: châu Á (≈ 44 triệu km²) > châu Mỹ (≈ 42) > châu Phi (≈ 30) > …',
        e: '<p>Châu Phi rộng khoảng <b>30,3 triệu km²</b>, lớn thứ ba thế giới, chỉ nhỏ hơn <b>châu Á</b> và <b>châu Mỹ</b>.</p>' },
      { t: CP, src: DL, ic: '🏞️', q: 'Câu 9. Nhận định nào sau đây đúng với đặc điểm sông, hồ ở châu Phi?',
        o: ['Mạng lưới sông ngòi phân bố phụ thuộc vào chế độ mưa', 'Chế độ nước phức tạp do được cung cấp nước từ nhiều nguồn', 'Sông ngòi thuận lợi cho việc phát triển giao thông đường thuỷ', 'Các sông bị đóng băng vào mùa đông và có lũ vào mùa xuân'], a: 0,
        hint: G('Châu Phi nóng, khô, lượng mưa phân bố không đều → nơi mưa nhiều thì sông dày.', 'Sông châu Phi nhiều thác ghềnh → thuận lợi cho giao thông hay cho thuỷ điện?', 'Đóng băng mùa đông là đặc điểm của sông Bắc Á, không phải châu Phi.'),
        e: '<p>SGK: "Mạng lưới sông ngòi của châu Phi phân bố không đều, <b>tuỳ vào lượng mưa</b>. Các sông có nhiều thác ghềnh nên thuận lợi cho thuỷ điện nhưng <b>không thuận lợi cho giao thông</b>."</p>',
        why: ['Đúng theo SGK', 'Đặc điểm của sông châu Á (do nhiều nguồn cấp nước: mưa, băng tuyết)', 'Sai: nhiều thác ghềnh, không thuận lợi giao thông', 'Đặc điểm sông Bắc Á'] },
      { t: CP, src: DL, ic: '🧭', q: 'Câu 10. Các môi trường tự nhiên ở châu Phi phân bố đối xứng qua',
        o: ['Xích đạo', 'vòng cực', 'chí tuyến nam', 'chí tuyến bắc'], a: 0,
        hint: 'Đường Xích đạo cắt ngang gần giữa châu Phi.',
        e: '<p>Xích đạo đi qua gần giữa châu Phi nên các môi trường (xích đạo → nhiệt đới → hoang mạc → cận nhiệt) lặp lại <b>đối xứng</b> ở hai bên Xích đạo.</p>',
        ef: ['flow', ['Cận nhiệt (Bắc)', 'Hoang mạc', 'Nhiệt đới', '<b>XÍCH ĐẠO</b>', 'Nhiệt đới', 'Hoang mạc', 'Cận nhiệt (Nam)']] },
      { t: CP, src: DL, ic: '🦒', q: 'Câu 11. Thảm thực vật chủ yếu ở môi trường nhiệt đới của châu Phi là',
        o: ['rừng và cây bụi lá cứng', 'rừng rậm xanh quanh năm', 'rừng thưa và xa van cây bụi', 'hoang mạc và bán hoang mạc'], a: 2,
        hint: 'Nhiệt đới có một mùa mưa, một mùa khô → cây không rậm như ở xích đạo. Đây là quê hương của hươu cao cổ, ngựa vằn trên đồng cỏ.',
        e: '<p>Môi trường nhiệt đới: <b>rừng thưa và xa van (đồng cỏ cao) cây bụi</b>. Rừng rậm xanh quanh năm ở môi trường xích đạo; cây bụi lá cứng ở cận nhiệt; hoang mạc ở môi trường hoang mạc.</p>' },
      { t: CP, src: DL, ic: '⚔️', q: 'Câu 12. Xung đột quân sự ở châu Phi còn gọi là',
        o: ['xung đột văn hoá', 'xung đột tôn giáo', 'xung đột xã hội', 'xung đột vũ trang'], a: 3,
        hint: '"Quân sự" liên quan đến vũ khí, quân đội.',
        e: '<p>Xung đột quân sự = <b>xung đột vũ trang</b> (dùng vũ khí), gây thiệt hại người và của, làm chậm phát triển kinh tế – xã hội.</p>' },
      { t: CP, src: DL, ic: '💧', q: 'Câu 13. Chú ý xây dựng các công trình thuỷ lợi là cách thức người dân khai thác, sử dụng và bảo vệ thiên nhiên ở môi trường nào của châu Phi?',
        o: ['Môi trường xích đạo', 'Môi trường nhiệt đới', 'Môi trường hoang mạc', 'Môi trường cận nhiệt'], a: 1,
        hint: 'Môi trường nào có <b>mùa khô kéo dài</b> nhưng vẫn trồng trọt được nhiều, nên cần thuỷ lợi để tưới tiêu?',
        e: '<p>Môi trường nhiệt đới có mùa khô kéo dài, người dân trồng cây lương thực, cây công nghiệp nên <b>chú ý xây dựng các công trình thuỷ lợi</b>, trồng rừng chắn gió để giữ nước và đất.</p>' },
      { t: CP, src: DL, ic: '🌳', q: 'Câu 14. "Vành đai xanh" được thành lập với mục đích',
        o: ['bảo tồn đa dạng sinh học', 'đảm bảo nguồn nước trong mùa khô', 'phát triển du lịch sinh thái', 'chống lại tình trạng hoang mạc hoá'], a: 3,
        hint: 'Vành đai xanh là dải cây trồng ở rìa phía nam hoang mạc Xa-ha-ra (vùng Xa-hen).',
        e: '<p>"Vành đai xanh" (Great Green Wall) là dải rừng trồng ở rìa nam Xa-ha-ra nhằm <b>ngăn hoang mạc mở rộng</b> (chống hoang mạc hoá).</p>' },
      { t: CP, src: DL, ic: '🐑', q: 'Câu 15. Gia súc chính được nuôi ở môi trường cận nhiệt của châu Phi là',
        o: ['dê', 'cừu', 'lạc đà', 'lợn'], a: 1,
        hint: 'Lạc đà gắn với hoang mạc. Môi trường cận nhiệt (ven Địa Trung Hải, cực nam châu Phi) nổi tiếng nuôi con gì lấy lông?',
        e: '<p>Ở môi trường cận nhiệt, người dân trồng nho, cam, chanh, ô liu và chăn nuôi <b>cừu</b>. Lạc đà, dê là vật nuôi chính ở hoang mạc.</p>' },
      { t: CP, src: DL2, ic: '🏔️', type: 'tf', passage: PHI, q: 'Đọc đoạn thông tin và chọn Đúng/Sai cho mỗi ý.',
        hint: G('Kết hợp đoạn thông tin với kiến thức SGK về địa hình châu Phi.', 'Phía <b>đông</b> châu Phi có hệ thống đứt gãy lớn (thung lũng, hồ dài, núi lửa).'),
        s: [
          { t: 'Địa hình châu Phi khá đơn giản, chủ yếu là các sơn nguyên xen các bồn địa thấp.', a: true, e: 'Châu Phi như một khối sơn nguyên lớn, xen các bồn địa (Công-gô, Sát…).' },
          { t: 'Địa hình phía tây được nâng lên mạnh tạo thành nhiều thung lũng sâu, hồ dài và hẹp.', a: false, e: 'Đó là phía <b>đông</b> (Đông Phi: hồ Tan-ga-ni-ca, Ma-la-uy).' },
          { t: 'Ki-li-man-gia-rô là núi lửa từng hoạt động và có độ cao đồ sộ nhất châu Phi.', a: true, e: 'Ki-li-man-gia-rô cao khoảng 5 895 m, là núi lửa, cao nhất châu Phi.' },
          { t: 'Các loại khoáng sản ở châu Phi phân bố chủ yếu ở phía bắc và phía nam lục địa.', a: true, e: 'Dầu mỏ, khí đốt, phốt phát ở Bắc Phi; vàng, kim cương, đồng, u-ra-ni-um ở Nam Phi.' }
        ], e: '<p>Đáp án: a) Đúng · b) Sai · c) Đúng · d) Đúng.</p>' }
    ],
    essays: [
      { t: 'Lịch sử', src: 'Câu 1', ic: '🐉', q: 'Lập sơ đồ tiến trình phát triển của Trung Quốc từ thế kỉ III TCN đến giữa thế kỉ XIX (các thời Tần, Hán, Đường, Tống, Nguyên, Minh, Thanh).',
        hint: G('Vẽ một trục mũi tên từ trái sang phải.', 'Mỗi ô ghi: tên triều đại – năm – 1 đặc điểm nổi bật.', 'Mẹo nhớ thứ tự: "<b>Tần Hán Đường Tống Nguyên Minh Thanh</b>".'),
        a: window.FIG.table({ head: ['Triều đại', 'Thời gian', 'Nét chính'], rows: [['Tần', '221 – 206 TCN', 'Tần Thuỷ Hoàng thống nhất Trung Quốc, xác lập chế độ phong kiến; thống nhất chữ viết, tiền tệ, đo lường'], ['Hán', '206 TCN – 220', 'Củng cố chế độ phong kiến, mở "Con đường tơ lụa"'], ['Đường', '618 – 907', 'Thời kì thịnh trị: chế độ quân điền, khoa cử, lãnh thổ mở rộng; thơ Đường'], ['Tống', '960 – 1279', 'Kinh tế, thủ công nghiệp, thương nghiệp phát triển; la bàn, thuốc súng, in'], ['Nguyên', '1271 – 1368', 'Người Mông Cổ cai trị, phân biệt đối xử với người Hán'], ['Minh', '1368 – 1644', 'Mầm mống kinh tế tư bản chủ nghĩa; xây Tử Cấm Thành'], ['Thanh', '1644 – 1911', 'Người Mãn cai trị; triều đại phong kiến cuối cùng']] }) +
          '<div class="memo">🧠 Có thể vẽ dạng: Tần → Hán → (Tam quốc, Tấn, Nam – Bắc triều, Tùy) → Đường → (Ngũ đại) → Tống → Nguyên → Minh → Thanh.</div>' },
      { t: 'Lịch sử', src: 'Câu 2', ic: '🇱🇦', q: 'Đánh giá sự phát triển của Vương quốc Lào thời Lan Xang.',
        hint: G('"Đánh giá" = nêu các mặt phát triển + nhận xét chung.', 'Chia theo: chính trị – kinh tế – đối ngoại – văn hoá.', 'Thời kì thịnh vượng nhất: thế kỉ XV – XVII.'),
        a: `<ol class="steps"><li><b>Hoàn cảnh:</b> năm 1353, Pha Ngừm thống nhất các mường, lập nước Lan Xang ("Triệu voi").</li>
          <li><b>Chính trị:</b> chia đất nước thành các mường, đặt quan cai trị; xây dựng quân đội mạnh.</li>
          <li><b>Kinh tế:</b> buôn bán, trao đổi sản vật (thổ cẩm, ngà voi, sừng tê…) với các nước láng giềng.</li>
          <li><b>Đối ngoại:</b> giữ quan hệ hoà hiếu với Đại Việt, Cam-pu-chia; kiên quyết chống quân xâm lược Miến Điện.</li>
          <li><b>Văn hoá:</b> Phật giáo phát triển, xây dựng Thạt Luổng (Viêng Chăn) và nhiều chùa tháp.</li></ol>
          <div class="ans">Thế kỉ XV – XVII là thời kì thịnh vượng nhất. Lan Xang trở thành vương quốc độc lập, thống nhất, có nền văn hoá riêng.</div>` },
      { t: 'Lịch sử', src: 'Câu 3', ic: '🛕', q: 'Nhận xét về thành tựu văn hoá tiêu biểu của Đông Nam Á từ nửa sau thế kỉ X đến nửa đầu thế kỉ XVI.',
        hint: G('Kể thành tựu theo lĩnh vực: tôn giáo, chữ viết – văn học, kiến trúc – điêu khắc.', 'Rồi nêu <b>nhận xét</b>: tiếp thu văn hoá bên ngoài nhưng sáng tạo mang bản sắc riêng.'),
        a: `<ol class="steps"><li><b>Tôn giáo:</b> Phật giáo, Hin-đu giáo, Hồi giáo phát triển; Phật giáo phổ biến ở Đại Việt, Mi-an-ma, Thái Lan, Lào, Cam-pu-chia.</li>
          <li><b>Chữ viết – văn học:</b> sáng tạo chữ viết riêng (chữ Nôm của người Việt, chữ Khơ-me cổ, Chăm cổ…), văn học viết phát triển.</li>
          <li><b>Kiến trúc – điêu khắc:</b> đền Ăng-co Vát, Ăng-co Thom (Cam-pu-chia), chùa Vàng Swe-đa-gôn (Mi-an-ma), Thạt Luổng (Lào), tháp Chăm…</li></ol>
          <div class="ans">Nhận xét: văn hoá Đông Nam Á phong phú, đa dạng; tiếp thu văn hoá Ấn Độ, Trung Quốc nhưng sáng tạo, mang đậm bản sắc dân tộc; nhiều công trình được UNESCO công nhận là di sản thế giới.</div>` },
      { t: 'Địa lí', src: 'Câu 1', ic: '🌍', q: 'Trình bày đặc điểm vị trí địa lí, hình dạng và kích thước châu Phi.',
        hint: G('<b>Vị trí:</b> nằm giữa những vĩ tuyến nào, đường nào cắt qua giữa; tiếp giáp biển, đại dương, châu lục nào.', '<b>Hình dạng:</b> như một khối, đường bờ biển thế nào.', '<b>Kích thước:</b> diện tích, đứng thứ mấy thế giới.'),
        a: `<ol class="steps"><li><b>Vị trí:</b> phần lớn lãnh thổ nằm giữa hai chí tuyến; đường Xích đạo đi qua gần giữa châu lục. Giáp: phía bắc – Địa Trung Hải; phía đông bắc – biển Đỏ và châu Á (qua kênh Xuy-ê); phía đông – Ấn Độ Dương; phía tây – Đại Tây Dương.</li>
          <li><b>Hình dạng:</b> khá đơn giản, như một khối hình chữ nhật (cao nguyên khổng lồ); đường bờ biển ít bị chia cắt, ít vịnh biển, bán đảo, đảo (lớn nhất là đảo Ma-đa-ga-xca).</li>
          <li><b>Kích thước:</b> diện tích khoảng 30,3 triệu km², lớn thứ ba thế giới (sau châu Á và châu Mỹ).</li></ol>
          <div class="memo">🧠 Hệ quả: phần lớn lãnh thổ nằm trong vùng nội chí tuyến nên châu Phi có khí hậu nóng.</div>` },
      { t: 'Địa lí', src: 'Câu 2', ic: '🌴', q: 'Trình bày cách thức người dân châu Phi khai thác, sử dụng và bảo vệ thiên nhiên ở môi trường xích đạo.',
        hint: G('Môi trường xích đạo: nóng ẩm quanh năm, rừng rậm phát triển.', 'Trả lời theo 2 ý: <b>khai thác, sử dụng</b> (trồng gì, khai thác gì) và <b>bảo vệ</b> (làm gì để giữ rừng, đất).'),
        a: `<ol class="steps"><li><b>Khai thác, sử dụng:</b> trồng cây công nghiệp nhiệt đới (ca cao, cà phê, cọ dầu…) theo quy mô lớn để xuất khẩu; trồng cây lương thực (sắn, ngô…); khai thác gỗ và khoáng sản.</li>
          <li><b>Bảo vệ:</b> chú ý bảo vệ rừng, trồng lại rừng, không khai thác bừa bãi; bảo vệ đất trồng khỏi bị rửa trôi, xói mòn; thành lập các khu bảo tồn thiên nhiên.</li></ol>` }
    ]
  };
})();
