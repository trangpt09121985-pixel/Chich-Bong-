/* NGỮ VĂN 7 – CUỐI HỌC KÌ I
   Văn bản đọc hiểu trong đề cương (Thầy giáo dạy vẽ – Xuân Quỳnh; Lời ru của mẹ – Xuân Quỳnh) còn bản quyền,
   nên không chép toàn văn ở đây. Học sinh đọc trên tập đề cương in; tab "Văn bản" cho phép tự dán văn bản
   (chỉ lưu trên máy của em) để trang tô màu các chi tiết cần chú ý. */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const TR = 'Đọc hiểu truyện', TH = 'Đọc hiểu thơ 4 – 5 chữ', TV = 'Tiếng Việt', VI = 'Viết';
  const D1 = 'Đề 1 · Thầy giáo dạy vẽ', D2 = 'Đề 2 · Lời ru của mẹ', KT = 'Kiến thức Tiếng Việt';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const F = window.FIG;
  const READ1 = '<p><b>Văn bản: "Thầy giáo dạy vẽ"</b> (Xuân Quỳnh) – em mở tập đề cương, <b>Đề 1</b>, đọc toàn văn trước khi làm.</p><p><i>Tóm tắt:</i> Người kể là một học trò cũ của thầy Bản. Nghe tin thầy mất, "tôi" nhớ lại người thầy dạy vẽ già, ăn mặc kiểu xưa, hiền hậu, tận tuỵ; thầy học cùng khoá với nhiều hoạ sĩ nổi tiếng nhưng chỉ là giáo viên bình thường. Khi tranh của thầy được bày ở triển lãm mà không ai để ý, nhóm học trò đã viết lời khen vào sổ cảm tưởng và kí tên giả. Thầy rất cảm động mà không biết đó là học trò mình. Cuối truyện, các học trò viết lời xin thầy tha lỗi và nói lòng biết ơn thầy.</p>';
  const READ2 = '<p><b>Văn bản: "Lời ru của mẹ"</b> (Xuân Quỳnh) – em mở tập đề cương, <b>Đề 2</b>, đọc toàn bài thơ trước khi làm.</p><p><i>Gợi ý đọc:</i> bài thơ chia khổ, mỗi dòng 5 chữ; hình ảnh "lời ru" lặp lại và theo con qua từng chặng: khi con ra đời, khi con ngủ, khi con tỉnh giấc, khi con đến lớp, khi con lớn khôn đi xa.</p>';

  QZ.subjects.van = {
    name: 'Ngữ văn 7', short: 'Ngữ văn',
    tagline: 'Đọc hiểu truyện · Thơ bốn chữ, năm chữ · Tiếng Việt · Viết đoạn, viết bài',
    topics: [TR, TH, TV, VI],
    scope: [
      { h: 'I. Đọc hiểu văn bản văn học', items: ['Truyện: chi tiết tiêu biểu, ngôi kể, đề tài, tính cách nhân vật; phân biệt lời người kể chuyện và lời nhân vật; tác dụng của việc thay đổi người kể; nêu suy nghĩ về chi tiết tiêu biểu; thái độ với cách giải quyết của tác giả.', 'Thơ bốn chữ, năm chữ: từ ngữ, hình ảnh, vần, nhịp, biện pháp tu từ; cảm xúc của tác giả; giải thích nghĩa của từ trong ngữ cảnh; cảm nhận một đoạn thơ bằng đoạn văn.'] },
      { h: 'II. Tạo lập văn bản', items: ['Viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ bốn chữ hoặc năm chữ.', 'Viết bài văn phân tích đặc điểm nhân vật trong một tác phẩm văn học.'] },
      { h: 'III. Tiếng Việt', items: ['Câu mở rộng thành phần chính, mở rộng trạng ngữ bằng cụm từ.', 'Biện pháp tu từ: nói giảm nói tránh, điệp ngữ, ẩn dụ, hoán dụ, so sánh, nhân hoá.', 'Nghĩa của từ trong ngữ cảnh.', 'Số từ, phó từ và chức năng.'],
        tip: 'Trả lời câu hỏi "tác dụng" theo 3 ý: <b>(1)</b> gọi đúng tên biện pháp/ngôi kể + chỉ ra từ ngữ; <b>(2)</b> tác dụng về diễn đạt (sinh động, gợi hình, gợi cảm, nhấn mạnh); <b>(3)</b> tác dụng về nội dung (làm nổi bật điều gì, thể hiện tình cảm gì).' },
      { h: 'Đề tham khảo trong đề cương', items: ['Đề 1: "Thầy giáo dạy vẽ" (Xuân Quỳnh) – 5 câu đọc hiểu + viết bài phân tích nhân vật người thầy.', 'Đề 2: "Lời ru của mẹ" (Xuân Quỳnh) – 4 câu đọc hiểu + đoạn văn khoảng 150 chữ về ý nghĩa của lòng biết ơn.'] }
    ],
    questions: [
      /* ---------- ĐỀ 1 ---------- */
      { t: TR, src: D1, ic: '🗣️', passage: READ1, q: 'Câu chuyện "Thầy giáo dạy vẽ" được kể bằng lời của người kể chuyện ngôi thứ mấy?', o: ['Ngôi thứ nhất – người kể xưng "tôi", là học trò cũ của thầy Bản', 'Ngôi thứ ba – người kể giấu mình', 'Ngôi thứ hai – người kể xưng "bạn"', 'Ngôi thứ nhất – người kể là thầy Bản'], a: 0,
        hint: 'Tìm đại từ người kể dùng để tự gọi mình ngay câu đầu truyện.', e: '<p>Người kể xưng "tôi", là một học trò cũ của thầy → <b>ngôi thứ nhất</b>. Tác dụng: câu chuyện chân thực, người kể trực tiếp bộc lộ tình cảm thương quý, biết ơn và cả sự day dứt với thầy.</p>' },
      { t: TR, src: D1, ic: '🎩', passage: READ1, q: 'Chi tiết miêu tả trang phục của thầy (com-lê đen đã cũ nhưng cà-vát vẫn thắt chỉnh tề, mũ nồi, giày cũ, cặp da sờn rách) cho em hiểu gì về nhân vật?', o: ['Thầy giàu có, thích ăn diện', 'Thầy sống giản dị, hoàn cảnh không khá giả nhưng luôn chỉn chu, nghiêm túc và tôn trọng nghề dạy học', 'Thầy cẩu thả, không quan tâm đến vẻ ngoài', 'Thầy muốn mọi người chú ý đến mình'], a: 1,
        hint: 'Đặt hai vế cạnh nhau: đồ dùng <b>cũ, sờn rách</b> nhưng cà-vát <b>vẫn chỉnh tề</b>.', e: '<p>Đồ dùng cũ → cuộc sống thanh bạch, giản dị. Dù vậy thầy vẫn ăn mặc chỉnh tề khi lên lớp → người nghiêm túc, tự trọng, tôn trọng học trò và nghề dạy học.</p>' },
      { t: TV, src: D1, ic: '🔤', passage: READ1, q: 'Phó từ trong cụm từ "những câu chuyện của thầy" là từ nào và có tác dụng gì?', o: ['"những" – bổ sung ý nghĩa về số lượng (số nhiều) cho danh từ "câu chuyện"', '"của" – chỉ sự sở hữu', '"thầy" – chỉ người', '"câu chuyện" – chỉ sự việc'], a: 0,
        hint: 'Phó từ đi kèm danh từ thường đứng <b>trước</b> danh từ: những, các, mọi, mỗi, từng…', e: '<p>"<b>những</b>" là phó từ đứng trước danh từ "câu chuyện", bổ sung ý nghĩa về <b>số lượng</b> (nhiều câu chuyện). "của" là quan hệ từ.</p>' },
      { t: TV, src: D1, ic: '🕊️', passage: READ1, q: 'Trong lời nhân vật Châu báo tin "Thầy mới mất hôm đầu tháng", từ "mất" thể hiện biện pháp tu từ nào?', o: ['Nói giảm nói tránh', 'Ẩn dụ', 'Điệp ngữ', 'Hoán dụ'], a: 0,
        hint: '"mất" được dùng thay cho từ nào để bớt đau buồn?', e: '<p>"mất" thay cho "chết" → <b>nói giảm nói tránh</b>: giảm cảm giác đau thương, thể hiện sự kính trọng với người đã khuất.</p>' },
      { t: TR, src: D1, ic: '📖', passage: READ1, q: 'Việc nhóm học trò viết lời khen vào sổ cảm tưởng và kí những cái tên giả thể hiện điều gì?', o: ['Các em muốn trêu đùa thầy', 'Các em thương thầy, muốn an ủi, động viên thầy khi tranh của thầy không được ai chú ý', 'Các em muốn được nổi tiếng', 'Các em không thích bức tranh của thầy'], a: 1,
        hint: 'Chú ý cảm xúc của "chúng tôi" ngay trước khi nảy ra ý định: "Càng thương thầy…".', e: '<p>Xuất phát từ tình thương và sự bất bình khi người xem thờ ơ, các em muốn <b>an ủi, động viên</b> thầy. Kí tên giả để thầy tin rằng có người lạ yêu thích tranh của mình.</p>' },
      { t: TR, src: D1, ic: '🎨', passage: READ1, q: 'Lời thầy nói khi nhận tin bức tranh được khen ("Bức tranh ấy tôi vẽ chưa được vừa ý… Nếu vẽ lại, tôi sẽ sửa chữa nhiều…") cho thấy phẩm chất nào của thầy?', o: ['Kiêu ngạo, tự mãn', 'Khiêm nhường, nghiêm khắc với chính mình, luôn muốn hoàn thiện', 'Buồn bã, chán nản', 'Không yêu hội hoạ'], a: 1,
        hint: 'Được khen nhưng thầy lại nói gì về tranh của mình?', e: '<p>Được khen, thầy vẫn thấy tranh "chưa được vừa ý" và muốn sửa → <b>khiêm nhường</b>, nghiêm túc với nghệ thuật, luôn muốn làm tốt hơn.</p>' },
      { t: TR, src: D1, ic: '💬', passage: READ1, q: 'Câu nào dưới đây là <b>lời nhân vật</b> (không phải lời người kể chuyện)?', o: ['Câu thầy nói với học trò: "Các em đến xem thử…"', 'Câu giới thiệu hoàn cảnh của thầy khi về hưu', 'Câu miêu tả phòng triển lãm chan hoà ánh sáng', 'Câu kể việc mấy đứa rủ nhau đến phòng triển lãm'], a: 0,
        hint: 'Lời nhân vật thường đặt trong ngoặc kép hoặc sau dấu gạch ngang đầu dòng.', e: '<p>"Các em đến xem thử…" là lời thầy Bản nói trực tiếp, đặt trong ngoặc kép → <b>lời nhân vật</b>. Các câu kể, tả còn lại là lời người kể chuyện.</p>' },
      { t: TR, src: D1, ic: '🙏', passage: READ1, q: 'Đề tài và thông điệp chính của truyện "Thầy giáo dạy vẽ" là gì?', o: ['Tình bạn tuổi học trò; hãy chơi thân với bạn bè', 'Tình thầy trò; biết trân trọng, biết ơn những người thầy giản dị, tận tuỵ', 'Nghề hội hoạ; ai cũng nên trở thành hoạ sĩ', 'Cảnh triển lãm tranh ở thành phố'], a: 1,
        hint: 'Nhân vật trung tâm là ai? Lời cuối truyện học trò muốn nói gì với thầy?', e: '<p>Đề tài: <b>tình thầy trò</b>. Thông điệp: trân trọng vẻ đẹp của những con người bình dị, tận tuỵ; biết ơn thầy cô và bày tỏ lòng biết ơn khi còn có thể.</p>' },

      /* ---------- ĐỀ 2 ---------- */
      { t: TH, src: D2, ic: '🎵', passage: READ2, q: 'Bài thơ "Lời ru của mẹ" được sáng tác theo thể thơ nào?', o: ['Thơ bốn chữ', 'Thơ năm chữ', 'Thơ lục bát', 'Thơ tự do'], a: 1,
        hint: 'Đếm số tiếng trong một dòng thơ bất kì.', e: '<p>Mỗi dòng có <b>5 tiếng</b>, bài chia khổ (mỗi khổ 4 dòng), có vần và nhịp ngắn (thường 2/3 hoặc 3/2) → thể thơ <b>năm chữ</b>.</p>' },
      { t: TV, src: D2, ic: '🛏️', passage: READ2, q: 'Ở khổ (2), hình ảnh "lời ru" được nói là "tấm chăn" khi con nằm ấm áp. Hai câu thơ này sử dụng biện pháp tu từ chủ yếu nào?', o: ['So sánh', 'Hoán dụ', 'Nói giảm nói tránh', 'Điệp ngữ'], a: 0,
        hint: 'Cấu trúc "A là B" đặt hai sự vật cạnh nhau để thấy điểm giống.', e: '<p>Biện pháp <b>so sánh</b> (A là B): lời ru – tấm chăn. Tác dụng: hình ảnh cụ thể, gần gũi; gợi sự ấm áp, che chở của tình mẹ bao bọc giấc ngủ của con.</p>' },
      { t: TV, src: D2, ic: '🚶', passage: READ2, q: 'Ở khổ (3), lời ru "đi chơi", "xuống ruộng khoai", "ra bờ ao" cùng con. Biện pháp tu từ được dùng là', o: ['Nhân hoá', 'So sánh', 'Nói giảm nói tránh', 'Hoán dụ'], a: 0,
        hint: '"đi chơi", "xuống ruộng" là hoạt động của ai?', e: '<p>Gán hoạt động của người cho "lời ru" → <b>nhân hoá</b>. Lời ru trở nên sống động như người bạn, người mẹ luôn bên con.</p>' },
      { t: TV, src: D2, ic: '🔁', passage: READ2, q: 'Cụm từ "lời ru" được lặp lại ở hầu hết các khổ thơ. Đây là biện pháp tu từ gì và có tác dụng gì?', o: ['Điệp ngữ – nhấn mạnh lời ru (tình mẹ) luôn có mặt, theo con suốt cuộc đời; tạo nhịp điệu như lời hát ru', 'Ẩn dụ – so sánh ngầm lời ru với con', 'Hoán dụ – lấy bộ phận chỉ toàn thể', 'Nói quá – phóng đại sự việc'], a: 0,
        hint: 'Lặp lại từ ngữ có chủ ý → biện pháp gì?', e: '<p><b>Điệp ngữ</b> "lời ru": nhấn mạnh hình ảnh trung tâm, tạo nhịp điệu êm như lời ru, khẳng định tình mẹ đồng hành cùng con qua mọi chặng đời.</p>' },
      { t: TH, src: D2, ic: '🤱', passage: READ2, q: 'Hình ảnh "lời ru" trong bài thơ chủ yếu tượng trưng cho điều gì?', o: ['Tiếng hát của một ca sĩ', 'Tình yêu thương, sự chăm sóc và che chở của mẹ dõi theo con suốt cuộc đời', 'Âm thanh của thiên nhiên', 'Bài học trên lớp'], a: 1,
        hint: 'Lời ru đi theo con từ lúc nào đến lúc nào?', e: '<p>Lời ru có mặt từ khi con ra đời, khi con ngủ, khi con đến lớp, đến khi con lớn khôn đi xa → biểu tượng cho <b>tình mẹ</b> luôn ở bên, nâng đỡ con.</p>' },
      { t: TH, src: D2, ic: '🌊', passage: READ2, q: 'Hai dòng cuối bài thơ nói khi con ra biển rộng thì lời ru thành "mênh mông". Ý nghĩa của hình ảnh này là', o: ['Lời ru bị mất đi khi con đi xa', 'Con càng đi xa, tình mẹ càng rộng lớn, bao la, vẫn luôn theo con', 'Mẹ không muốn con đi xa', 'Biển rất rộng và đẹp'], a: 1,
        hint: '"mênh mông" gợi kích thước như thế nào? Liên hệ câu thơ Chế Lan Viên được dẫn trong đề.', e: '<p>Tình mẹ rộng lớn như biển, theo con đến mọi nơi. Ý thơ gặp gỡ với câu thơ của Chế Lan Viên được dẫn trong đề: con dù lớn vẫn là con của mẹ, lòng mẹ theo con suốt đời.</p>' },

      /* ---------- TIẾNG VIỆT ---------- */
      { t: TV, src: KT, ic: '🔢', q: 'Trong câu "Tuần trước, có hai người bạn học cũ đến thăm tôi.", số từ là', o: ['tuần', 'hai', 'người', 'cũ'], a: 1,
        hint: 'Số từ chỉ số lượng hoặc thứ tự của sự vật.', e: '<p>"<b>hai</b>" là số từ chỉ số lượng, đứng trước danh từ "người bạn".</p>' },
      { t: TV, src: KT, ic: '⏳', q: 'Trong câu "Thầy vẫn luôn thắt cà-vát chỉnh tề.", các phó từ là', o: ['vẫn, luôn', 'thầy, cà-vát', 'thắt, chỉnh tề', 'luôn, chỉnh tề'], a: 0,
        hint: 'Phó từ đi kèm động từ/tính từ: đã, đang, sẽ, vẫn, cứ, luôn, rất, không, chưa…', e: '<p>"<b>vẫn</b>" (sự tiếp diễn) và "<b>luôn</b>" (tần số) là phó từ bổ sung ý nghĩa cho động từ "thắt".</p>' },
      { t: TV, src: KT, ic: '🧩', q: 'Câu nào có <b>chủ ngữ được mở rộng bằng cụm từ</b>?', o: ['Thầy cười.', 'Người thầy dạy vẽ của chúng tôi rất hiền hậu.', 'Hôm qua, em đọc truyện.', 'Mẹ hát.'], a: 1,
        hint: 'Tìm câu có chủ ngữ là một cụm danh từ (nhiều từ, có danh từ trung tâm).', e: '<p>Chủ ngữ "<b>Người thầy dạy vẽ của chúng tôi</b>" là cụm danh từ (trung tâm "thầy") → chủ ngữ được mở rộng. Câu A, D chủ ngữ chỉ một từ; câu C mở rộng bằng trạng ngữ "Hôm qua" (một từ).</p>' },
      { t: TV, src: KT, ic: '🧩', q: 'Câu nào có <b>trạng ngữ được mở rộng bằng cụm từ</b>?', o: ['Chiều nay, em đi học.', 'Vào một buổi tối mùa đông lạnh giá, hai người bạn cũ đến thăm tôi.', 'Em đi học.', 'Lan rất chăm chỉ.'], a: 1,
        hint: 'Trạng ngữ thường đứng đầu câu, ngăn với nòng cốt bằng dấu phẩy.', e: '<p>Trạng ngữ "<b>Vào một buổi tối mùa đông lạnh giá</b>" là cụm từ (cụm danh từ có phụ ngữ) → trạng ngữ được mở rộng, cho biết thời gian cụ thể, giàu hình ảnh.</p>' },
      { t: TV, src: KT, ic: '🔦', q: 'Câu "Cả lớp im lặng lắng nghe cô giảng bài." sử dụng biện pháp tu từ nào?', o: ['Hoán dụ', 'Ẩn dụ', 'Nhân hoá', 'Điệp ngữ'], a: 0,
        hint: '"Cả lớp" chỉ căn phòng hay chỉ những người trong lớp?', e: '<p>"Cả lớp" (vật chứa) dùng để chỉ <b>các bạn học sinh</b> trong lớp (vật bị chứa) → <b>hoán dụ</b>.</p>' },
      { t: TV, src: KT, ic: '☀️', q: 'Trong câu "Cô giáo là người lái đò thầm lặng đưa chúng em qua sông.", cụm từ "người lái đò" là biện pháp', o: ['Ẩn dụ (gọi cô giáo bằng hình ảnh người lái đò dựa trên nét tương đồng)', 'Hoán dụ', 'Nói giảm nói tránh', 'Nhân hoá'], a: 0,
        hint: 'Hai đối tượng khác nhau nhưng có <b>điểm giống</b> (đưa người khác đến nơi cần đến).', e: '<p>Gọi cô giáo bằng tên "người lái đò" dựa trên nét tương đồng: đều âm thầm đưa người khác đến bờ → <b>ẩn dụ</b>.</p>' },
      { t: TV, src: KT, ic: '📚', q: 'Trong ngữ cảnh "Thầy ăn mặc theo kiểu xưa", từ "xưa" có nghĩa là', o: ['thuộc về thời đã qua từ lâu, không còn phổ biến', 'mới, hiện đại', 'đắt tiền', 'rách nát'], a: 0,
        hint: 'Thay thử từ "cũ, thời trước" vào câu.', e: '<p>"xưa" = thuộc thời trước, đã lâu → cách ăn mặc cổ, không theo thời trang mới.</p>' }
    ],
    essays: [
      { t: TR, src: 'Đề 1 – Câu 1, 2', ic: '🗣️', q: 'Câu 1. Câu chuyện được kể bằng lời của người kể chuyện ngôi thứ mấy? Nêu tác dụng của ngôi kể đó.<br>Câu 2. Những chi tiết miêu tả trang phục của thầy giáo dạy vẽ cho em cảm nhận như thế nào về nhân vật?',
        hint: G('Câu 1: gọi tên ngôi kể + người kể là ai + 2 tác dụng (chân thực; bộc lộ cảm xúc).', 'Câu 2: tách "cũ, sờn rách" (hoàn cảnh) và "vẫn chỉnh tề" (phẩm chất).'),
        a: `<p><b>Câu 1.</b> Truyện được kể theo <b>ngôi thứ nhất</b>, người kể xưng "tôi" – một học trò cũ của thầy Bản. Tác dụng: câu chuyện trở nên chân thực, gần gũi vì người kể là người trong cuộc; người kể trực tiếp bộc lộ tình thương, sự kính trọng và nỗi day dứt, biết ơn đối với thầy.</p>
          <p><b>Câu 2.</b> Trang phục cũ kĩ (com-lê đã cũ, giày cũ, cặp da sờn rách) cho thấy thầy sống <b>giản dị, thanh bạch</b>, hoàn cảnh không khá giả. Nhưng cà-vát vẫn thắt chỉnh tề, thầy đội mũ nồi theo kiểu xưa → thầy là người <b>chỉn chu, nghiêm túc, tự trọng</b>, tôn trọng học trò và nghề dạy học. Từ đó người đọc thêm quý mến, cảm phục người thầy.</p>` },
      { t: TV, src: 'Đề 1 – Câu 3, 4', ic: '🔤', q: 'Câu 3. Xác định và chỉ rõ tác dụng của phó từ trong cụm "những câu chuyện của thầy".<br>Câu 4. Nêu ý nghĩa lời tâm sự của người kể chuyện ở cuối truyện (lời xin thầy tha lỗi và nói lòng biết ơn thầy).',
        hint: G('Câu 3: phó từ đứng trước danh từ.', 'Câu 4: vì sao lại "xin tha lỗi"? (kí tên giả, thầy không biết sự thật) – và lời "biết ơn" thể hiện gì?'),
        a: `<p><b>Câu 3.</b> Phó từ "<b>những</b>" đứng trước danh từ "câu chuyện", bổ sung ý nghĩa về số lượng (nhiều), cho thấy thầy kể cho học trò rất nhiều câu chuyện về hội hoạ – thầy say mê nghề và tận tâm với học trò.</p>
          <p><b>Câu 4.</b> Lời tâm sự thể hiện sự <b>ân hận</b> của những học trò đã giấu thầy việc viết cảm tưởng bằng tên giả (dù xuất phát từ lòng tốt), đến khi thầy mất vẫn chưa nói được sự thật; đồng thời thể hiện <b>lòng biết ơn sâu sắc, bền lâu</b> với người thầy giản dị, tận tuỵ. Qua đó tác giả nhắn nhủ: hãy trân trọng và bày tỏ lòng biết ơn với thầy cô khi còn có thể.</p>` },
      { t: TR, src: 'Đề 1 – Câu 5', ic: '💡', q: 'Bằng một đoạn văn khoảng 7 câu, trình bày suy nghĩ của em về một bức thông điệp sâu sắc được gửi gắm qua tác phẩm "Thầy giáo dạy vẽ". Lí giải vì sao em chọn thông điệp đó.',
        hint: G('Câu mở đoạn: nêu thông điệp em chọn.', '2 – 3 câu: thông điệp thể hiện qua chi tiết nào trong truyện.', '2 câu: vì sao thông điệp có ý nghĩa với em/với cuộc sống.', 'Câu kết: hành động của bản thân.'),
        a: `<p><b>Đoạn văn tham khảo:</b> Thông điệp em thấm thía nhất từ truyện "Thầy giáo dạy vẽ" là: hãy biết trân trọng và bày tỏ lòng biết ơn với những người thầy giản dị, tận tuỵ. Thầy Bản không nổi tiếng như bạn bè cùng khoá, nhưng thầy dạy học trò bằng tất cả sự ân cần, chưa bao giờ bỏ một tiết dạy. Những học trò nhỏ đã thương thầy, âm thầm viết lời khen để thầy được vui. Thế nhưng đến khi thầy mất, các em vẫn chưa kịp nói với thầy lời cảm ơn thật lòng. Em chọn thông điệp này vì xung quanh em cũng có những thầy cô lặng lẽ hi sinh mà ít khi được ghi nhận. Lòng biết ơn chỉ trọn vẹn khi được thể hiện bằng lời nói và việc làm cụ thể. Vì vậy, em sẽ chăm chỉ học tập và không ngại nói lời cảm ơn với thầy cô của mình.</p>` },
      { t: VI, src: 'Đề 1 – Phần Viết', ic: '✍️', q: 'Viết bài văn phân tích đặc điểm nhân vật người thầy trong văn bản "Thầy giáo dạy vẽ" của tác giả Xuân Quỳnh.',
        hint: G('Mở bài: giới thiệu tác giả, tác phẩm, nhân vật thầy Bản và nhận xét khái quát.', 'Thân bài: mỗi đặc điểm = 1 đoạn: nêu đặc điểm → dẫn chứng (chi tiết) → phân tích.', 'Đánh giá nghệ thuật xây dựng nhân vật.', 'Kết bài: khẳng định vẻ đẹp nhân vật, cảm xúc của em.'),
        a: `<p><b>Dàn ý chi tiết</b></p>
          <ol class="steps">
            <li><b>Mở bài:</b> Xuân Quỳnh – nhà thơ, nhà văn viết nhiều tác phẩm cho thiếu nhi. Truyện "Thầy giáo dạy vẽ" khắc hoạ thầy Bản – người thầy giản dị, khiêm nhường, tận tuỵ, để lại trong lòng học trò sự kính yêu và biết ơn.</li>
            <li><b>Thân bài:</b>
              <ul>
                <li><b>Ngoại hình, lối sống giản dị, chỉn chu:</b> ăn mặc theo kiểu xưa, đồ dùng cũ, sờn rách nhưng cà-vát luôn chỉnh tề → nghèo mà tự trọng, tôn trọng nghề.</li>
                <li><b>Tận tuỵ, yêu nghề, yêu học trò:</b> dạy ân cần, tỉ mỉ từng li từng tí; say sưa kể chuyện hội hoạ; không bỏ tiết nào kể cả khi ốm; coi công việc và học sinh là niềm vui sau khi vợ con mất.</li>
                <li><b>Tài năng nhưng khiêm nhường, lặng lẽ:</b> học khoá đầu Cao đẳng Mỹ thuật Đông Dương, bạn bè thành danh, còn thầy chỉ là giáo viên bình thường; vẽ chậm, vẽ kỹ; khi tranh được khen vẫn thấy "chưa vừa ý", muốn sửa.</li>
                <li><b>Tâm hồn nhạy cảm, đáng thương:</b> ở triển lãm, thầy bồn chồn, hồi hộp nhìn người xem; khi nghe tin tranh được khen thì bối rối vì cảm động.</li>
                <li><b>Nghệ thuật:</b> kể theo ngôi thứ nhất, lời kể chân thành; chi tiết chọn lọc (trang phục, sổ cảm tưởng, lời thầy nói); kết hợp kể – tả – biểu cảm.</li>
              </ul></li>
            <li><b>Kết bài:</b> Thầy Bản là hình ảnh đẹp của người thầy bình dị mà cao quý. Bài học: trân trọng, biết ơn thầy cô và những người lặng lẽ cống hiến.</li>
          </ol>` },
      { t: TH, src: 'Đề 2 – Câu 1, 2, 3', ic: '🎵', q: 'Câu 1. Bài thơ "Lời ru của mẹ" được sáng tác theo thể thơ nào? Chỉ ra những đặc điểm của thể thơ trong bài.<br>Câu 2. Hai câu thơ đầu khổ (2) (lời ru được ví là tấm chăn) sử dụng biện pháp tu từ nào? Chỉ rõ và nêu tác dụng.<br>Câu 3. Em hiểu gì về hình ảnh "lời ru" trong bài thơ?',
        hint: G('Câu 1: số chữ mỗi dòng, số dòng mỗi khổ, vần, nhịp.', 'Câu 2: gọi tên – chỉ rõ vế A, vế B, từ so sánh – tác dụng hình thức và nội dung.', 'Câu 3: nghĩa thực (bài hát ru) và nghĩa biểu tượng (tình mẹ).'),
        a: `<p><b>Câu 1.</b> Thể thơ <b>năm chữ</b>. Đặc điểm: mỗi dòng 5 tiếng; bài chia khổ, mỗi khổ 4 dòng; gieo vần chân, vần cách giữa một số dòng (ví dụ "gắt – mát" ở khổ 5; em tìm thêm trong bài); nhịp ngắn 2/3 hoặc 3/2 tạo âm điệu nhẹ nhàng như lời ru.</p>
          <p><b>Câu 2.</b> Biện pháp <b>so sánh</b>: "lời ru" (sự vật được so sánh) – "là" (từ so sánh) – "tấm chăn" (sự vật dùng để so sánh). Tác dụng: lời thơ cụ thể, sinh động, gợi cảm; diễn tả lời ru của mẹ ấm áp, bao bọc, che chở cho giấc ngủ của con; thể hiện tình yêu thương dịu dàng của mẹ.</p>
          <p><b>Câu 3.</b> "Lời ru" vừa là những câu hát ru của mẹ, vừa là <b>biểu tượng cho tình mẹ</b>: theo con từ lúc lọt lòng, khi ngủ, khi chơi, khi đến lớp, khi lớn khôn đi xa; lời ru "biến hoá" thành tấm chăn, giấc mộng, ngọn cỏ, bóng mát… để nâng đỡ con. Tình mẹ luôn đồng hành, che chở con trên mọi chặng đường.</p>` },
      { t: TH, src: 'Đề 2 – Câu 4', ic: '🌊', q: 'Viết khoảng 5 câu về bức thông điệp chung từ hai dòng thơ cuối bài "Lời ru của mẹ" (khi con ra biển rộng, lời ru thành mênh mông) và hai câu thơ của Chế Lan Viên được dẫn trong đề (con dù lớn vẫn là con của mẹ, lòng mẹ theo con suốt đời).',
        hint: 'Thông điệp chung: tình mẹ bao la, bền bỉ, theo con suốt đời → con cần biết ơn mẹ.',
        a: '<p><b>Đoạn tham khảo:</b> Cả hai đoạn thơ cùng gửi gắm một thông điệp: tình yêu của mẹ dành cho con là bao la và bền bỉ suốt cuộc đời. Dù con còn bé bỏng hay đã lớn khôn, đi xa đến đâu, mẹ vẫn luôn dõi theo và lo lắng cho con. Hình ảnh lời ru "mênh mông" như biển cả cho thấy tình mẹ rộng lớn không gì đo được. Vì vậy, mỗi người con cần trân trọng, biết ơn và đáp lại tình mẹ bằng những việc làm cụ thể. Em sẽ cố gắng học tập tốt và quan tâm, giúp đỡ mẹ nhiều hơn mỗi ngày.</p>' },
      { t: VI, src: 'Đề 2 – Phần Viết', ic: '💌', q: 'Từ việc đọc bài thơ "Lời ru của mẹ" và những hiểu biết của bản thân, hãy viết đoạn văn (khoảng 150 chữ) trình bày suy nghĩ của em về ý nghĩa của lòng biết ơn trong cuộc sống.',
        hint: G('Câu chủ đề: lòng biết ơn là gì.', 'Ý nghĩa với bản thân, với người được biết ơn, với xã hội.', 'Dẫn chứng gần gũi (biết ơn cha mẹ, thầy cô…).', 'Phê phán người vô ơn; bài học hành động.'),
        a: '<p><b>Đoạn văn tham khảo:</b> Lòng biết ơn là sự ghi nhớ, trân trọng công lao của những người đã giúp đỡ, yêu thương mình và mong muốn đền đáp. Bài thơ "Lời ru của mẹ" cho em hiểu tình mẹ theo con suốt cuộc đời, vì thế biết ơn mẹ là điều đầu tiên mỗi người cần có. Lòng biết ơn giúp chúng ta sống tình cảm, khiêm tốn, biết quý trọng những gì mình đang có. Người được biết ơn cảm thấy hạnh phúc vì sự hi sinh của mình được ghi nhận. Khi mọi người biết ơn nhau, xã hội trở nên gắn bó và ấm áp hơn; truyền thống "uống nước nhớ nguồn" của dân tộc được giữ gìn. Ngược lại, người vô ơn sẽ trở nên ích kỉ và dần bị mọi người xa lánh. Là học sinh, em thể hiện lòng biết ơn bằng việc chăm ngoan, học tốt, nói lời cảm ơn và giúp đỡ cha mẹ, thầy cô bằng những việc làm nhỏ hằng ngày.</p>' },
      { t: VI, src: 'Viết đoạn cảm xúc về thơ', ic: '📝', q: 'Viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ bốn chữ hoặc năm chữ (ví dụ: bài "Lời ru của mẹ").',
        hint: G('Mở đoạn: tên bài, tác giả, cảm xúc chung.', 'Thân đoạn: cảm xúc về nội dung (hình ảnh, tình cảm) + nghệ thuật (thể thơ, vần nhịp, biện pháp tu từ) – trích dẫn ngắn.', 'Kết đoạn: điều đọng lại, bài học.'),
        a: `<p><b>Khung đoạn văn (tự điền theo bài thơ em chọn):</b></p>
          <ol class="steps"><li>Mở đoạn: "Bài thơ … của … đã để lại trong em cảm xúc …"</li><li>Em ấn tượng với hình ảnh … (trích 1 – 2 dòng ngắn), vì nó gợi …</li><li>Biện pháp tu từ … (so sánh/nhân hoá/điệp ngữ) giúp …</li><li>Thể thơ năm chữ (bốn chữ), nhịp … tạo âm điệu …</li><li>Kết đoạn: "Bài thơ giúp em hiểu … và nhắc em …"</li></ol>
          <div class="memo">Đoạn văn nên dùng ngôi thứ nhất ("em"), có từ ngữ cảm xúc (xúc động, yêu thương, bồi hồi…), dài khoảng 150 – 200 chữ.</div>` }
    ]
  };

  /* Đảo vị trí phương án (cố định) để đáp án phân bố đều A – D */
  QZ.subjects.van.questions.forEach((q, i) => {
    if (!q.o) return;
    const n = q.o.length, k = (i * 3 + 1) % n, rot = (arr) => arr.map((_, j) => arr[(j - k + n) % n]);
    q.o = rot(q.o); if (q.why) q.why = rot(q.why); q.a = (q.a + k) % n;
  });

  QZ.subjects.van.texts = [
    { id: 'thaygiaodayve', title: 'Thầy giáo dạy vẽ', author: 'Xuân Quỳnh', ic: '🎨',
      source: 'Đề 1 trong đề cương – trích "Thầy giáo dạy vẽ của tôi", Tuyển tập truyện ngắn hay Việt Nam dành cho thiếu nhi, tập 5',
      legend: [['nt', 'Chi tiết nghệ thuật, ý nghĩa'], ['me', 'Phẩm chất của thầy Bản'], ['con', 'Học trò ("chúng tôi")'], ['tv', 'Từ ngữ, biện pháp cần chú ý']],
      body: '',
      guide: `<ol class="step-guide"><li><b>Đầu → "cô cháu gái…"</b>: tin thầy mất, người kể nhớ lại. ❓ Ngôi kể? Biện pháp trong từ "mất"?</li><li><b>Tiếp → "tên hoạ sĩ Nguyễn Thừa Bản"</b>: chân dung thầy (trang phục, cách dạy, cuộc đời). ❓ Thầy là người thế nào?</li><li><b>Tiếp → "không ai biết việc này"</b>: triển lãm và sổ cảm tưởng. ❓ Vì sao học trò kí tên giả?</li><li><b>Phần cuối</b>: lời thầy khi được khen, lời tâm sự của học trò. ❓ Thông điệp của truyện?</li></ol>`,
      marks: [{ k: 'mới mất', c: 'tv', n: 'Nói giảm nói tránh.' }, { k: 'mũ nồi', c: 'me', n: 'Trang phục kiểu xưa → giản dị, chỉn chu.' }, { k: 'cà-vát', c: 'me', n: 'Đồ cũ nhưng vẫn chỉnh tề → tự trọng, tôn trọng nghề.' }, { k: 'những câu chuyện', c: 'tv', n: 'Phó từ "những" chỉ số lượng.' }, { k: 'sổ ghi cảm tưởng', c: 'con', n: 'Chi tiết then chốt: tình thương của học trò.' }, { k: 'tên giả', c: 'con', n: 'Vì thương thầy; cũng là lí do cuối truyện xin thầy tha lỗi.' }, { k: 'chưa được vừa ý', c: 'me', n: 'Khiêm nhường, nghiêm khắc với bản thân.' }, { k: 'biết ơn thầy', c: 'nt', n: 'Thông điệp: lòng biết ơn thầy cô.' }] },
    { id: 'loirucuame', title: 'Lời ru của mẹ', author: 'Xuân Quỳnh', ic: '🤱',
      source: 'Đề 2 trong đề cương – Thơ Xuân Quỳnh, NXB Đồng Nai, 1997',
      legend: [['me', 'Lời ru – tình mẹ'], ['con', 'Các chặng đời của con'], ['tv', 'Biện pháp tu từ']],
      body: '',
      guide: `<ol class="step-guide"><li>Đếm số tiếng mỗi dòng, số dòng mỗi khổ → thể thơ.</li><li>Gạch chân các cụm "Lời ru …" → điệp ngữ; lời ru biến thành những gì?</li><li>Theo dõi các chặng của con: ra đời → ngủ → tỉnh giấc → đến lớp → lớn khôn → ra biển rộng.</li><li>Hai dòng cuối: hình ảnh "mênh mông" nói gì về tình mẹ?</li></ol>`,
      marks: [{ k: 'tấm chăn', c: 'tv', n: 'So sánh: lời ru ấm áp, che chở.' }, { k: 'đi chơi', c: 'tv', n: 'Nhân hoá: lời ru như người bạn đồng hành.' }, { k: 'cổng trường', c: 'con', n: 'Chặng con đến lớp.' }, { k: 'ngọn cỏ', c: 'me', n: 'Lời ru nâng bước con.' }, { k: 'bóng mát', c: 'me', n: 'Che chở con giữa nắng gắt cuộc đời.' }, { k: 'mênh mông', c: 'me', n: 'Tình mẹ bao la, theo con mọi nơi.' }] }
  ];
})();
