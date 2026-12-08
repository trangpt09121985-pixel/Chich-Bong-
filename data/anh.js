/* TIẾNG ANH 7 – CUỐI HỌC KÌ I: phần VI – VIII của đề cương + bài bổ sung Units 4 – 6 */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const PH = 'Phát âm', LG = 'Ngữ pháp & từ vựng', RD = 'Đọc hiểu', WR = 'Viết câu';
  const R6 = 'Phần VI · Reading', NEW = 'Bài bổ sung (Units 4 – 6)';
  const say = true;
  const READ = `<p><b>Colours in art</b></p>
    <p>Artists use colour to create patterns. Colour can also show different <u>moods</u>. Bright colours make us feel happy and energetic. Dark colours make us feel <u>calm</u> or sad. The primary colours are red, yellow, and blue. They are the colours that can be mixed together to make different colours. Mixing two primary colours makes a secondary colour. The secondary colours are orange, green, and violet. Orange is made by mixing yellow and red. Green is made by mixing yellow and blue. Violet is made by mixing red and blue. Intermediate colours can be made by mixing two primary colours and a secondary colour together. Some intermediate colours are blue violet and red orange. Black, white, and grey are special colours. They are called neutral colours.</p>
    <p>Colours have been organised into a colour wheel. It shows the three primary colours, the three secondary colours, and the six intermediate colours. Artists use the colour wheel to help them know which colours they want to use together.</p>`;

  /* Bánh xe màu: 3 màu cơ bản → 3 màu thứ cấp */
  function wheel() {
    const C = [['#e53935', 'red'], ['#fb8c00', 'orange'], ['#fdd835', 'yellow'], ['#43a047', 'green'], ['#1e88e5', 'blue'], ['#8e24aa', 'violet']];
    let s = '';
    C.forEach(([col, n], i) => {
      const a0 = (i * 60 - 120) * Math.PI / 180, a1 = ((i + 1) * 60 - 120) * Math.PI / 180, r = 70, cx = 110, cy = 95;
      const p = (a, rr) => (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
      s += `<path d="M${cx} ${cy} L${p(a0, r)} A${r} ${r} 0 0 1 ${p(a1, r)} Z" style="fill:${col};stroke:#fff;stroke-width:2" class="pop" />`;
      const am = (a0 + a1) / 2;
      s += `<text x="${(cx + 88 * Math.cos(am)).toFixed(1)}" y="${(cy + 88 * Math.sin(am)).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="${i % 2 ? '' : 'b'}" style="font-size:11px">${n}</text>`;
    });
    s += `<text x="230" y="40" class="b" style="font-size:11px">Primary (cơ bản):</text><text x="230" y="56" style="font-size:11px">red · yellow · blue</text>`;
    s += `<text x="230" y="86" class="b" style="font-size:11px">Secondary (thứ cấp):</text><text x="230" y="102" style="font-size:11px">yellow + red = orange</text><text x="230" y="118" style="font-size:11px">yellow + blue = green</text><text x="230" y="134" style="font-size:11px">red + blue = violet</text>`;
    s += `<text x="230" y="164" class="b" style="font-size:11px">Neutral: black · white · grey</text>`;
    return `<svg class="fig" viewBox="0 0 380 190" role="img" aria-label="Bánh xe màu">${s}</svg>`;
  }

  QZ.subjects.anh = {
    name: 'Tiếng Anh 7', short: 'Tiếng Anh',
    tagline: 'Đọc hiểu · Viết lại câu · Viết câu hoàn chỉnh · Ôn Units 4 – 6',
    topics: [RD, WR, PH, LG],
    scope: [
      { h: 'Nội dung trong đề cương (trang cuối)', items: ['VI. Đọc đoạn văn "Colours in art" và chọn đáp án A, B, C, D (6 câu).', 'VII. Viết lại câu theo từ cho sẵn: fond, as, same, cost, different, How about, interested (7 câu).', 'VIII. Viết câu hoàn chỉnh từ từ gợi ý (5 câu).'] },
      { h: 'Cấu trúc cần nhớ', items: ['like / enjoy + V-ing = be fond of / be interested in + V-ing.', 'So sánh: (not) as + adj + as; the same as; different from.', 'How much is…? = How much does … cost?', "Let's + V = How about / What about + V-ing?", 'Would you like + N/to V…?'],
        tip: 'Sau giới từ (of, in, about…) động từ luôn ở dạng <b>V-ing</b>: fond of <b>listening</b>, interested in <b>taking</b>, How about <b>going</b>.' },
      { h: 'Ôn bổ sung Units 4 – 6', items: ['Unit 4 – Music and arts: /ʃ/ và /ʒ/; so sánh as…as, the same as, different from, like.', 'Unit 5 – Food and drink: /ɒ/ và /ɔː/; some / a lot of / lots of; How much / How many.', 'Unit 6 – A visit to a school: /tʃ/ và /dʒ/; giới từ chỉ thời gian at / in / on.'],
        tip: 'Phần bổ sung do giáo viên biên soạn thêm để luyện tập, không có trong bản chụp đề cương.' }
    ],
    questions: [
      /* ---------- VI. READING ---------- */
      { t: RD, src: R6, ic: '🎨', passage: READ, q: '1. What is the main idea of the passage?', o: ['Artists only use dark colours.', 'Artists like to paint sad pictures.', 'Colours are used in art to create moods and patterns.', 'The colour wheel is not useful to artists.'], a: 2,
        hint: 'Câu chủ đề thường nằm ở câu đầu đoạn: "Artists use colour to create patterns. Colour can also show different moods."', e: '<p>Cả bài nói về cách dùng màu trong nghệ thuật để tạo hoa văn (patterns) và thể hiện tâm trạng (moods) → <b>C</b>.</p>',
        why: ['Sai: bài nói cả màu sáng (bright colours)', 'Không được nhắc trong bài', 'Đúng – ý chính của cả đoạn', 'Trái với bài: bánh xe màu giúp họa sĩ chọn màu'] },
      { t: RD, src: R6, ic: '🔍', passage: READ, q: '2. Which of the following is NOT true according to the passage?', o: ['Orange is made by mixing yellow and red.', 'Neutral colours include black and white.', 'Primary colours are made from secondary colours.', 'Artists use the colour wheel to choose colours.'], a: 2,
        hint: 'Tìm câu <b>sai</b> so với bài. Màu thứ cấp được tạo ra từ màu nào?', e: '<p>Bài viết: "Mixing two primary colours makes a secondary colour" – màu <b>thứ cấp</b> được tạo từ màu <b>cơ bản</b>, không phải ngược lại → C sai.</p>', ef: wheel() },
      { t: RD, src: R6, ic: '😊', passage: READ, q: '3. The word "moods" in the passage is CLOSEST in meaning to:', o: ['Feelings', 'Colours', 'Paintings', 'Pictures'], a: 0,
        hint: 'Câu sau giải thích: "Bright colours make us feel happy…" – "feel" gợi ý nghĩa của moods.', e: '<p><b>moods</b> = tâm trạng ≈ <b>feelings</b> (cảm xúc).</p>' },
      { t: RD, src: R6, ic: '⚡', passage: READ, q: '4. The word "calm" in the passage is OPPOSITE in meaning to:', o: ['Sad', 'Energetic', 'Quiet', 'Gentle'], a: 1,
        hint: 'OPPOSITE = <b>trái nghĩa</b>. Trong bài, calm (dark colours) đối lập với từ nào ở câu trước (bright colours)?',
        e: '<p>calm = bình tĩnh, êm dịu. Trái nghĩa là <b>energetic</b> (tràn đầy năng lượng). Bài đặt hai từ đối lập: bright colours → happy and <b>energetic</b>; dark colours → <b>calm</b> or sad.</p><div class="memo">Bản làm của học sinh khoanh C (Quiet) – đây là từ <b>gần nghĩa</b> với calm, không phải trái nghĩa. Gentle cũng gần nghĩa.</div>',
        why: ['Sad không phải trái nghĩa của calm', 'Đúng – trái nghĩa', 'Quiet gần nghĩa (đồng nghĩa) với calm', 'Gentle gần nghĩa với calm'] },
      { t: RD, src: R6, ic: '🎡', passage: READ, q: '5. Why do artists use the colour wheel?', o: ['To avoid using bright colours', 'To learn how to make paints', 'To decide which colours look good together', 'To stop using neutral colours'], a: 2,
        hint: 'Câu cuối bài: "…to help them know which colours they want to use together."', e: '<p>"Artists use the colour wheel to help them know which colours they want to use together" → <b>C</b>.</p>' },
      { t: RD, src: R6, ic: '🧪', passage: READ, q: '6. What happens when you mix two primary colours?', o: ['You get a neutral colour', 'You get a darker colour', 'You get a secondary colour', 'You get a colour wheel'], a: 2,
        hint: '"Mixing two primary colours makes a …"', e: '<p>"Mixing two primary colours makes a <b>secondary colour</b>" → C. Ví dụ: yellow + blue = green.</p>', ef: wheel() },

      /* ---------- BỔ SUNG: PHÁT ÂM ---------- */
      { t: PH, src: NEW, ic: '🔈', say, q: 'Choose the word whose underlined part is pronounced differently: musi<u>c</u>ian · televi<u>s</u>ion · o<u>c</u>ean · ma<u>ch</u>ine', o: ['musician', 'television', 'ocean', 'machine'], a: 1,
        hint: 'Âm /ʃ/ (như "sh") và /ʒ/ (như "s" trong usually).', e: '<p>television /ˈtelɪvɪʒn/ đọc <b>/ʒ/</b>; ba từ còn lại đọc /ʃ/: musician /mjuˈzɪʃn/, ocean /ˈəʊʃn/, machine /məˈʃiːn/.</p>' },
      { t: PH, src: NEW, ic: '🔈', say, q: 'Choose the word whose underlined part is pronounced differently: p<u>o</u>rk · sp<u>o</u>rt · h<u>o</u>t · f<u>o</u>rk', o: ['pork', 'sport', 'hot', 'fork'], a: 2,
        hint: '/ɒ/ ngắn và /ɔː/ dài. Chữ "or" thường đọc /ɔː/.', e: '<p>hot /hɒt/ đọc <b>/ɒ/</b> (ngắn); pork, sport, fork đọc /ɔː/ (dài).</p>' },
      { t: PH, src: NEW, ic: '🔈', say, q: 'Choose the word whose underlined part is pronounced differently: <u>ch</u>ess · tea<u>ch</u>er · ju<u>dg</u>e · lun<u>ch</u>', o: ['chess', 'teacher', 'judge', 'lunch'], a: 2,
        hint: '/tʃ/ (như "ch") và /dʒ/ (như "j").', e: '<p>judge /dʒʌdʒ/ đọc <b>/dʒ/</b>; chess, teacher, lunch đọc /tʃ/.</p>' },

      /* ---------- BỔ SUNG: NGỮ PHÁP ---------- */
      { t: LG, src: NEW, ic: '⚖️', q: 'Comedies aren\'t ___ exciting as action films.', o: ['so', 'as', 'more', 'than'], a: 1,
        hint: 'Cấu trúc so sánh ngang bằng: (not) as + adj + as.', e: '<p>(not) <b>as</b> + tính từ + as. Câu này chính là câu VII.2 trong đề.</p>' },
      { t: LG, src: NEW, ic: '⚖️', q: 'The first university of Viet Nam was different ___ other universities in the world.', o: ['from', 'with', 'as', 'to than'], a: 0,
        hint: 'different + giới từ nào?', e: '<p><b>different from</b> = khác với. Còn <b>the same as</b> = giống với.</p>' },
      { t: LG, src: NEW, ic: '🎶', q: 'I am really fond ___ listening to pop ballad songs.', o: ['in', 'of', 'on', 'with'], a: 1,
        hint: 'be fond ___ + V-ing; be interested ___ + V-ing.', e: '<p>be fond <b>of</b> + V-ing; be interested <b>in</b> + V-ing; be keen <b>on</b> + V-ing.</p>' },
      { t: LG, src: NEW, ic: '🎭', q: 'How about ___ to see the water puppet show this Saturday night?', o: ['go', 'to go', 'going', 'goes'], a: 2,
        hint: 'Sau How about / What about là dạng nào của động từ?', e: "<p>How about + <b>V-ing</b>. Câu gốc: Let's go to see… → How about <b>going</b> to see…?</p>" },
      { t: LG, src: NEW, ic: '🍜', q: 'How much ___ a bowl of noodles cost?', o: ['is', 'do', 'does', 'are'], a: 2,
        hint: 'Câu hỏi với động từ thường "cost", chủ ngữ số ít "a bowl".', e: '<p>How much <b>does</b> + chủ ngữ số ít + cost? = How much is + chủ ngữ số ít?</p>' },
      { t: LG, src: NEW, ic: '🥚', q: 'How ___ eggs do you need to make the cake?', o: ['much', 'many', 'any', 'some'], a: 1,
        hint: 'eggs là danh từ đếm được số nhiều.', e: '<p>How <b>many</b> + danh từ đếm được số nhiều; How <b>much</b> + danh từ không đếm được (milk, sugar, rice).</p>' },
      { t: LG, src: NEW, ic: '☕', q: 'Would you like ___ sugar in your coffee?', o: ['some', 'any', 'many', 'a'], a: 0,
        hint: 'Câu mời lịch sự dùng "some" dù là câu hỏi.', e: '<p>Lời mời <b>Would you like some…?</b>. "sugar" không đếm được nên không dùng a/many. Câu VIII.2: Would you like some sugar in your coffee?</p>' },
      { t: LG, src: NEW, ic: '🕖', q: 'Classes at my school start ___ 7 o\'clock ___ the morning.', o: ['at – in', 'in – at', 'on – in', 'at – on'], a: 0,
        hint: '<b>at</b> + giờ; <b>in</b> + buổi (the morning), tháng, năm; <b>on</b> + thứ, ngày.', e: '<p><b>at</b> 7 o\'clock, <b>in</b> the morning. Ghi nhớ: on Monday, in September, at night.</p>' },
      { t: LG, src: NEW, ic: '🥪', q: 'I ___ a sandwich and a bottle of milk for breakfast this morning.', o: ['have', 'had', 'has', 'am having'], a: 1,
        hint: '"this morning" khi nói về bữa sáng <b>đã ăn xong</b>.', e: '<p>Bữa sáng đã xong → quá khứ đơn <b>had</b>. Không viết "in this morning" (bỏ "in").</p>' }
    ],
    essays: [
      { t: WR, src: 'Phần VII', ic: '✍️', kind: 'build', q: 'Rewrite the following sentences based on the given words. Bấm các ô chữ theo đúng thứ tự để ghép câu.',
        items: [
          { q: '1. I really like listening to pop ballad songs. (fond)', clue: 'be fond of + V-ing', a: 'I am really fond of listening to pop ballad songs.' },
          { q: '2. I think action films are more exciting than comedies. (as)', clue: 'Đảo chủ ngữ: Comedies … not as … as', a: "Comedies aren't as exciting as action films.", why: 'Bản làm: "Comedy isn\'t as exiting…" → phải dùng số nhiều Comedies aren\'t và viết đúng exciting.' },
          { q: "3. This year's music festival is different from last year's. (same)", clue: "not the same as", a: "This year's music festival isn't the same as last year's.", why: 'Bản làm thiếu "the": isn\'t <b>the</b> same as.' },
          { q: '4. How much is a bowl of noodles? (cost)', clue: 'How much does … cost?', a: 'How much does a bowl of noodles cost?' },
          { q: '5. The first university of Viet Nam was not the same as other universities in the world. (different)', clue: 'different from', a: 'The first university of Viet Nam was different from other universities in the world.' },
          { q: "6. Let's go to see the water puppet show this Saturday night! (How about)", clue: 'How about + V-ing … ?', a: 'How about going to see the water puppet show this Saturday night?' },
          { q: '7. Teenagers really enjoy taking part in sports activities after school. (interested)', clue: 'be interested in + V-ing', a: 'Teenagers are really interested in taking part in sports activities after school.' }
        ],
        a: '<p>Mẹo: sau giới từ (of, in, about) dùng V-ing; "not the same as" và "different from" có nghĩa tương đương.</p>' },
      { t: WR, src: 'Phần VIII', ic: '🧩', kind: 'build', q: 'Write complete sentences, using the given words and phrases. Bấm các ô chữ theo đúng thứ tự.',
        items: [
          { q: '1. What time / classes / start?', clue: 'Hiện tại đơn, chủ ngữ số nhiều → do', a: 'What time do classes start?' },
          { q: '2. Would / you / like / sugar / coffee / ?', clue: 'Would you like some … in …?', a: 'Would you like some sugar in your coffee?', why: 'Bản làm viết "Would do you like sugar of coffee" – sai: không thêm "do"; cần "some" và giới từ "in".' },
          { q: '3. When / I / listen / music / I / feel / relax / happy.', clue: 'listen to; feel + tính từ (relaxed)', a: 'When I listen to music, I feel relaxed and happy.', why: 'Bản làm viết "relax" (động từ) – sau feel cần tính từ <b>relaxed</b>.' },
          { q: '4. What / kind / music / Andrew / like?', clue: 'What kind of … does … like?', a: 'What kind of music does Andrew like?', why: 'Bản làm thiếu trợ động từ <b>does</b>.' },
          { q: '5. I / have / sandwich / and / bottle / milk / breakfast / this morning.', clue: 'Quá khứ đơn (đã ăn sáng xong)', a: 'I had a sandwich and a bottle of milk for breakfast this morning.', why: 'Bản làm: "I have sandwich…in this morning" – cần <b>had</b>, mạo từ <b>a</b>, bỏ "in".' }
        ],
        a: '<p>Kiểm tra 4 điểm khi viết câu từ gợi ý: thì của động từ, trợ động từ (do/does), mạo từ (a/an/some), giới từ (to, of, in, for).</p>' }
    ]
  };
  /* Đảo vị trí phương án ở phần bổ sung (cố định) để đáp án phân bố đều A–D */
  QZ.subjects.anh.questions.forEach((q, i) => {
    if (q.src !== NEW || !q.o || q.t === PH) return;
    const n = q.o.length, k = (i * 3 + 2) % n, rot = (arr) => arr.map((_, j) => arr[(j - k + n) % n]);
    q.o = rot(q.o); if (q.why) q.why = rot(q.why); q.a = (q.a + k) % n;
  });
})();
