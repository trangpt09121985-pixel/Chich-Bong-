/* GDCD 7 – CUỐI HỌC KÌ I: Bài 1 → Bài 6 (tiết 1) */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const B1 = 'Truyền thống quê hương', B2 = 'Quan tâm, chia sẻ', B3 = 'Học tập tự giác', B4 = 'Giữ chữ tín', B5 = 'Di sản văn hoá', B6 = 'Tâm lí căng thẳng';
  const D1 = 'Dạng 1', D2 = 'Dạng 2 · Đúng/Sai';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const BAC = '<p>Năm 1941, khi đang hoạt động bí mật tại Pác Bó (Cao Bằng), trước lúc lên đường đi công tác xa, Bác Hồ gặp một em bé dân tộc Nùng. Em bé lễ phép nhờ Bác khi nào về thì mua tặng em một chiếc vòng bạc. Gần hai năm sau, sau nhiều chuyến đi gian khổ và bận rộn việc nước, Bác trở lại Pác Bó và trao tận tay em bé chiếc vòng bạc mới tinh đúng như lời đã hẹn năm xưa. Khi mọi người xung quanh tỏ vẻ bất ngờ vì Bác vẫn nhớ chuyện nhỏ ấy giữa bộn bề công việc, Bác nhẹ nhàng chia sẻ rằng đã hứa với trẻ nhỏ thì nhất định phải làm được, bởi có như vậy các cháu mới tin lời người lớn.</p><p><i>(Kể theo câu chuyện "Chiếc vòng bạc", sách "Bác Hồ và những bài học về đạo đức, lối sống dành cho học sinh", NXB Giáo dục Việt Nam)</i></p>';

  QZ.subjects.gdcd = {
    name: 'GDCD 7', short: 'GDCD',
    tagline: 'Truyền thống quê hương → Ứng phó với tâm lí căng thẳng (Bài 1 – 6)',
    topics: [B1, B2, B3, B4, B5, B6],
    scope: [
      { h: 'Bài học (Bài 1 → Bài 6 tiết 1)', items: ['Bài 1: Tự hào về truyền thống quê hương.', 'Bài 2: Quan tâm, cảm thông và chia sẻ.', 'Bài 3: Học tập tự giác, tích cực.', 'Bài 4: Giữ chữ tín.', 'Bài 5: Bảo tồn di sản văn hoá.', 'Bài 6: Ứng phó với tâm lí căng thẳng (tiết 1).'] },
      { h: 'Câu hỏi ôn tập', items: ['Câu 1: Chữ tín là gì? Biểu hiện, ý nghĩa của giữ chữ tín.', 'Câu 2: Di sản văn hoá là gì? Quy định của pháp luật về quyền và nghĩa vụ của tổ chức, cá nhân đối với di sản văn hoá. Trách nhiệm của học sinh.', 'Câu 3: Biểu hiện của cơ thể khi bị căng thẳng.'],
        tip: 'Tự luận: xem lại các bài tập giải quyết tình huống trong SGK từ bài 1 đến bài 5.' }
    ],
    questions: [
      { t: B1, src: D1, ic: '🏮', q: 'Câu 1. Khi đi tham quan lễ hội truyền thống ở địa phương, thấy một số người vứt rác bừa bãi và chen lấn gây mất trật tự, em sẽ chọn phương án nào để giữ gìn nét đẹp truyền thống quê hương?',
        o: ['Quay phim tỏ thái độ không đồng tình để đăng mạng xã hội nhằm thu hút tương tác', 'Coi như chưa nhìn thấy gì vì cho rằng việc giữ gìn vệ sinh không phải việc của mình', 'Nhắc nhở nhẹ nhàng mọi người giữ gìn vệ sinh chung và báo cho ban tổ chức khi cần thiết', 'Tỏ thái độ và tranh cãi gay gắt để yêu cầu những người đó làm theo ý mình'], a: 2,
        hint: 'Cách ứng xử tốt nhất: <b>có trách nhiệm</b> nhưng <b>lịch sự</b>, <b>đúng mực</b>, không gây thêm mâu thuẫn.',
        e: '<p>Nhắc nhở nhẹ nhàng và báo ban tổ chức là cách vừa có trách nhiệm vừa tôn trọng người khác, góp phần giữ nét đẹp lễ hội.</p>',
        why: ['Mục đích "thu hút tương tác" là vì bản thân, dễ gây xúc phạm người khác', 'Thờ ơ, thiếu trách nhiệm', 'Đúng mực, có trách nhiệm', 'Gay gắt, dễ gây xung đột'] },
      { t: B2, src: D1, ic: '🤗', q: 'Câu 2. Hành động nào dưới đây thể hiện sự quan tâm, cảm thông, chia sẻ?',
        o: ['Sẵn sàng san sẻ đồ dùng học tập và hỗ trợ bạn ôn bài khi bạn bị ốm', 'Lảng tránh câu chuyện khi bạn bè đang muốn chia sẻ về nỗi buồn của mình', 'Chỉ hỏi thăm qua loa cho có lệ rồi tiếp tục làm công việc riêng của mình', 'Đưa ra lời khuyên mang tính phán xét khi người khác đang gặp trở ngại'], a: 0,
        hint: 'Chọn hành động <b>chân thành</b>, <b>giúp được việc cụ thể</b> cho người đang khó khăn.',
        e: '<p>San sẻ đồ dùng, giúp bạn ôn bài khi bạn ốm là hành động cụ thể, chân thành → quan tâm, cảm thông, chia sẻ.</p>' },
      { t: B3, src: D1, ic: '📚', q: 'Câu 3. Nội dung nào dưới đây <b>không phải</b> biểu hiện của học tập tự giác, tích cực?',
        o: ['Lập kế hoạch học tập khoa học và thực hiện đúng tiến độ đề ra', 'Rèn luyện thói quen tự kiểm tra, đánh giá kết quả bài làm của mình', 'Đợi đến sát ngày kiểm tra mới vội vàng học thuộc lòng kiến thức', 'Mạnh dạn đặt câu hỏi cho thầy cô khi gặp nội dung chưa hiểu rõ'], a: 2,
        hint: 'Đề hỏi điều <b>KHÔNG phải</b>. Tìm cách học <b>đối phó</b>.',
        e: '<p>"Nước đến chân mới nhảy" – học dồn sát ngày kiểm tra là học đối phó, thiếu tự giác.</p>' },
      { t: B4, src: D1, ic: '🤝', q: 'Câu 4. Câu tục ngữ nào dưới đây có ý nghĩa khuyên răn con người về việc giữ chữ tín?',
        o: ['Một lần bất tín, vạn lần bất tin', 'Tay làm hàm nhai, tay quai miệng trễ', 'Một miếng khi đói bằng một gói khi no', 'Treo đầu dê, bán thịt chó'], a: 0,
        hint: '"Tín" = lòng tin. Câu nào nói về việc <b>mất lòng tin</b>?',
        e: '<p>"Một lần bất tín, vạn lần bất tin": chỉ cần một lần thất hứa, người khác sẽ không còn tin mình nữa → khuyên giữ chữ tín.</p>',
        why: ['Khuyên giữ chữ tín', 'Khuyên chăm chỉ lao động', 'Khuyên giúp đỡ người khác đúng lúc', 'Phê phán sự lừa dối (nói một đằng làm một nẻo) – gần nghĩa nhưng nói về gian dối khi buôn bán'] },
      { t: B4, src: D1, ic: '⌛', q: 'Câu 5. Trong các hành vi dưới đây, hành vi nào <b>thiếu</b> giữ chữ tín?',
        o: ['Nhận lời giúp bạn ôn bài nhưng lại quên mất không thực hiện', 'Trả lại sách mượn cho bạn đúng thời gian đã hẹn trước', 'Hoàn thành phần việc nhóm được phân công theo đúng cam kết', 'Có mặt đúng giờ đã thống nhất khi đi làm bài tập nhóm'], a: 0,
        hint: 'Giữ chữ tín = làm đúng điều đã hứa. Hành vi nào <b>không làm</b> điều đã hứa?',
        e: '<p>Đã nhận lời mà không thực hiện là <b>thất hứa</b> → thiếu giữ chữ tín. Ba hành vi còn lại đều giữ đúng lời hẹn, cam kết.</p>' },
      { t: B4, src: D1, ic: '💞', q: 'Câu 6. Việc giữ chữ tín mang lại ý nghĩa nào sau đây đối với các mối quan hệ xã hội?',
        o: ['Giúp con người dễ dàng đạt được mục đích', 'Giúp con người bảo vệ nhau bằng mọi cách', 'Giúp các mối quan hệ trở nên tốt đẹp hơn', 'Giúp chúng ta nhận được nhiều giá trị vật chất'], a: 2,
        hint: 'Câu hỏi về <b>mối quan hệ xã hội</b>. Loại các phương án nói về lợi ích riêng, vật chất hoặc "bằng mọi cách".',
        e: '<p>Giữ chữ tín giúp mọi người tin tưởng, tôn trọng nhau → <b>các mối quan hệ trở nên tốt đẹp hơn</b>.</p>' },
      { t: B5, src: D1, ic: '🎭', q: 'Câu 7. Di sản văn hoá phi vật thể là sản phẩm tinh thần được truyền từ đời này qua đời khác và có giá trị',
        o: ['lịch sử, văn hoá, khoa học', 'kinh tế, thương mại, du lịch', 'vật chất, tài sản, hàng hoá', 'sử dụng, tiêu dùng, trao đổi'], a: 0,
        hint: 'Nhớ cụm "3 giá trị" của di sản văn hoá trong Luật Di sản văn hoá.',
        e: '<p>Di sản văn hoá (vật thể và phi vật thể) có giá trị <b>lịch sử, văn hoá, khoa học</b>.</p>' },
      { t: B5, src: D1, ic: '🪷', q: 'Câu 8. Di sản văn hoá nào dưới đây là di sản văn hoá phi vật thể?',
        o: ['Tín ngưỡng thờ Mẫu', 'Thành Nhà Hồ', 'Thánh địa Mỹ Sơn', 'Vịnh Hạ Long'], a: 0,
        hint: 'Phi vật thể = <b>không sờ thấy được</b> (lễ hội, tín ngưỡng, dân ca…). Vật thể = công trình, danh lam thắng cảnh.',
        e: '<p><b>Tín ngưỡng thờ Mẫu Tam phủ</b> được UNESCO công nhận là di sản văn hoá phi vật thể (2016). Thành Nhà Hồ, Mỹ Sơn là di sản văn hoá vật thể; Vịnh Hạ Long là di sản thiên nhiên.</p>' },
      { t: B5, src: D1, ic: '🌉', q: 'Câu 9. Địa điểm nào dưới đây <b>không</b> được công nhận là di sản văn hoá?',
        o: ['Khu đền tháp Mỹ Sơn, thành phố Đà Nẵng', 'Quần thể di tích Cố đô Huế, thành phố Huế', 'Khu di tích Hoàng Thành Thăng Long, Hà Nội', 'Cầu Cần Thơ, thành phố Cần Thơ'], a: 3,
        hint: 'Di sản văn hoá phải có giá trị lịch sử lâu đời. Công trình nào mới được xây dựng gần đây?',
        e: '<p>Cầu Cần Thơ khánh thành năm 2010, là công trình giao thông hiện đại, không phải di sản văn hoá. Mỹ Sơn, Cố đô Huế, Hoàng thành Thăng Long đều là di sản văn hoá thế giới.</p>' },
      { t: B6, src: D1, ic: '😵‍💫', q: 'Câu 10. Biểu hiện nào dưới đây cho thấy một người đang gặp tâm lí căng thẳng?',
        o: ['Khó ngủ kéo dài, giảm khả năng tập trung và dễ cáu gắt', 'Mỏi cơ chân tay tạm thời sau một buổi tập luyện thể dục cường độ cao', 'Cảm thấy buồn ngủ nhẹ vào đầu giờ chiều do buổi trưa chưa nghỉ ngơi', 'Khát nước và đổ mồ hôi nhiều khi đang di chuyển ngoài trời nắng gắt'], a: 0,
        hint: 'Các phương án B, C, D đều có <b>nguyên nhân sinh lí rõ ràng, tạm thời</b>. Biểu hiện căng thẳng thường <b>kéo dài</b>, ảnh hưởng cả cơ thể, cảm xúc, hành vi.',
        e: '<p>Căng thẳng biểu hiện ở: cơ thể (khó ngủ, mệt mỏi, đau đầu), cảm xúc (lo âu, dễ cáu), suy nghĩ (khó tập trung) và kéo dài → A.</p>' },
      { t: B4, src: D2, ic: '💍', type: 'tf', passage: BAC, q: 'Đọc đoạn thông tin và chọn Đúng/Sai cho mỗi ý.',
        hint: G('Đọc kĩ từng chi tiết: dân tộc của em bé, Bác có nhớ lời hứa không, lời Bác nói.', 'So từng ý với câu chuyện; chi tiết nào bị đổi là Sai.'),
        s: [
          { t: 'Năm 1941, trước lúc lên đường đi công tác xa tại Pác Bó (Cao Bằng), em bé dân tộc Tày đã nhờ Bác Hồ khi nào trở về thì mua tặng một chiếc vòng bạc.', a: false, e: 'Câu chuyện ghi em bé dân tộc <b>Nùng</b>, không phải Tày.' },
          { t: 'Suốt gần hai năm đi công tác và lo nhiều việc nước, Bác Hồ đã quên mất lời hẹn nên không mua chiếc vòng bạc tặng em bé khi trở lại Pác Bó.', a: false, e: 'Bác vẫn nhớ và trao tận tay chiếc vòng bạc.' },
          { t: 'Theo lời chia sẻ của Bác Hồ, giữ lời hứa với trẻ nhỏ giúp các cháu tin tưởng vào những lời nói của người lớn.', a: true, e: 'Bác nói: "có như vậy các cháu mới tin lời người lớn".' },
          { t: 'Học sinh noi gương Bác Hồ giữ chữ tín bằng cách thực hiện đúng lời hứa với thầy cô, bạn bè và người thân trong học tập lẫn sinh hoạt hằng ngày.', a: true, e: 'Đây là bài học rút ra cho học sinh.' }
        ], e: '<p>Đáp án: a) Sai · b) Sai · c) Đúng · d) Đúng.</p>' }
    ],
    essays: [
      { t: 'Câu hỏi ôn tập', src: 'Câu 1', ic: '🤝', q: 'Chữ tín là gì? Trình bày biểu hiện, ý nghĩa của giữ chữ tín.',
        hint: G('Câu có 3 ý: <b>khái niệm</b> – <b>biểu hiện</b> – <b>ý nghĩa</b>.', 'Biểu hiện: nghĩ đến lời hứa, hẹn, cam kết hằng ngày của em.'),
        a: `<p><b>1. Khái niệm:</b> Chữ tín là sự tin tưởng giữa con người với nhau. Giữ chữ tín là coi trọng lòng tin của mọi người đối với mình, biết trọng lời hứa và tin tưởng nhau.</p>
          <p><b>2. Biểu hiện:</b></p><ul><li>Giữ đúng lời hứa, đúng hẹn.</li><li>Làm việc có trách nhiệm, hoàn thành nhiệm vụ được giao đúng cam kết.</li><li>Trung thực trong lời nói và việc làm; nói đi đôi với làm.</li><li>Khi không thực hiện được lời hứa thì thông báo, xin lỗi kịp thời.</li></ul>
          <p><b>3. Ý nghĩa:</b></p><ul><li>Giúp ta nhận được sự tin cậy, tôn trọng của người khác.</li><li>Giúp mọi người đoàn kết, hợp tác tốt; các mối quan hệ trở nên tốt đẹp hơn.</li><li>Là đức tính cần thiết để thành công trong học tập, công việc.</li></ul>
          <div class="memo">📜 "Một lần bất tín, vạn lần bất tin." · "Nói lời phải giữ lấy lời."</div>` },
      { t: 'Câu hỏi ôn tập', src: 'Câu 2', ic: '🏯', q: 'Thế nào là di sản văn hoá? Trình bày quy định cơ bản của pháp luật về quyền và nghĩa vụ của tổ chức, cá nhân đối với việc bảo vệ di sản văn hoá. Trình bày trách nhiệm của học sinh trong việc bảo tồn di sản văn hoá.',
        hint: G('Ý 1: định nghĩa + 2 loại (vật thể, phi vật thể), mỗi loại 1 ví dụ.', 'Ý 2: pháp luật quy định ta <b>được làm gì</b> (quyền), <b>phải làm gì</b> (nghĩa vụ), <b>bị cấm</b> gì.', 'Ý 3: việc học sinh làm được.'),
        a: `<p><b>1. Khái niệm:</b> Di sản văn hoá là sản phẩm tinh thần, vật chất có giá trị lịch sử, văn hoá, khoa học, được lưu truyền từ thế hệ này qua thế hệ khác.</p>
          <ul><li><b>Phi vật thể:</b> tín ngưỡng thờ Mẫu, nhã nhạc cung đình Huế, quan họ, ca trù…</li><li><b>Vật thể:</b> di tích, danh lam thắng cảnh, cổ vật: Hoàng thành Thăng Long, Cố đô Huế, Văn Miếu…</li></ul>
          <p><b>2. Quy định của pháp luật (Luật Di sản văn hoá):</b></p>
          <ul><li><b>Quyền:</b> tổ chức, cá nhân được sở hữu hợp pháp di sản văn hoá; được tham quan, nghiên cứu di sản.</li><li><b>Nghĩa vụ:</b> tôn trọng, bảo vệ và phát huy giá trị di sản; khi phát hiện di vật, cổ vật phải báo ngay cho cơ quan nhà nước; ngăn chặn, báo cáo hành vi xâm hại di sản.</li><li><b>Nghiêm cấm:</b> chiếm đoạt, làm sai lệch, phá hoại di sản; mua bán, trao đổi trái phép di vật, cổ vật; lợi dụng di sản để làm việc trái pháp luật.</li></ul>
          <p><b>3. Trách nhiệm của học sinh:</b> tìm hiểu, giới thiệu di sản; giữ gìn vệ sinh, không viết vẽ bậy khi tham quan di tích; tham gia các hoạt động bảo tồn, giữ gìn văn hoá truyền thống; phê phán, báo cho người có trách nhiệm khi thấy hành vi xâm hại di sản.</p>` },
      { t: 'Câu hỏi ôn tập', src: 'Câu 3', ic: '😵', q: 'Em hãy trình bày biểu hiện của cơ thể khi bị căng thẳng.',
        hint: 'Chia theo 4 nhóm: <b>cơ thể – cảm xúc – suy nghĩ – hành vi</b>, mỗi nhóm 2 biểu hiện.',
        a: window.FIG.table({ head: ['Nhóm', 'Biểu hiện'], rows: [['Cơ thể', 'Đau đầu, mệt mỏi, tim đập nhanh, khó thở, đổ mồ hôi, đau bụng, khó ngủ, chán ăn hoặc ăn quá nhiều'], ['Cảm xúc', 'Lo lắng, bồn chồn, dễ cáu gắt, buồn bã, sợ hãi'], ['Suy nghĩ', 'Khó tập trung, hay quên, suy nghĩ tiêu cực'], ['Hành vi', 'Thu mình, ngại giao tiếp, nóng nảy, có thể khóc, bỏ dở công việc']] }) + '<div class="memo">💡 Cách ứng phó: hít thở sâu, nghỉ ngơi, vận động, nói chuyện với người tin cậy, sắp xếp công việc hợp lí.</div>' },
      { t: 'Tình huống', src: 'Luyện tập', ic: '🎭', q: 'Tình huống: Nam hứa sẽ cho Hùng mượn sách tham khảo vào sáng thứ Hai. Đến hẹn, Nam ham chơi nên quên mang sách, lại nói dối là sách bị mất. Em có nhận xét gì về việc làm của Nam? Nếu là Nam, em sẽ làm gì?',
        hint: G('Nhận xét: Nam đã làm sai ở <b>những điểm nào</b>? (thất hứa + nói dối)', 'Hậu quả của việc làm đó.', 'Nếu là Nam: nhận lỗi, khắc phục thế nào.'),
        a: `<ol class="steps"><li><b>Nhận xét:</b> Nam đã thất hứa (không giữ chữ tín) và còn nói dối (thiếu trung thực). Việc làm này khiến Hùng mất lòng tin vào Nam, ảnh hưởng tình bạn.</li>
          <li><b>Nếu là Nam:</b> em sẽ thành thật xin lỗi Hùng vì đã quên, hẹn mang sách vào ngày hôm sau (hoặc chiều hôm đó mang đến tận nhà) và thực hiện đúng; rút kinh nghiệm ghi lời hứa vào sổ để không quên.</li></ol>
          <div class="memo">✍️ Khung giải quyết tình huống: <b>Nhận xét đúng/sai → Vì sao → Em sẽ làm gì cụ thể</b>.</div>` }
    ]
  };
})();
