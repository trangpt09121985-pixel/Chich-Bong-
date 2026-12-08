/* TIN HỌC 7 – CUỐI HỌC KÌ I: Bài 6 – 11 (bảng tính và bài trình chiếu) + 2 bài thực hành */
window.QZ = window.QZ || { subjects: {} };
(function () {
  const B6 = 'Làm quen bảng tính', B7 = 'Công thức & hàm', B9 = 'Trình bày bảng tính', B11 = 'Bài trình chiếu', TH1 = 'Thực hành 1: Hoá đơn', TH2 = 'Thực hành 2: Trồng cây';
  const LT = 'Lí thuyết', T1 = 'Bài thực hành số 1', T2 = 'Bài thực hành số 2';
  const G = (...li) => '<ol class="step-guide">' + li.map(x => `<li>${x}</li>`).join('') + '</ol>';
  const F = window.FIG;
  const COLS1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const D1 = [['1', '04/04/2027', 'Vở ô li', '85', '12,000'], ['2', '07/04/2027', 'Bút bi xanh', '120', '5,000'], ['3', '11/04/2027', 'Thước kẻ', '65', '15,000'], ['4', '14/04/2027', 'Bộ compa', '40', '35,000'], ['5', '19/04/2027', 'Hộp bút màu', '95', '48,000']];
  const TT1 = ['1,020,000', '600,000', '975,000', '1,400,000', '4,560,000'];
  const NK1 = ['24/04/2027', '27/04/2027', '23/04/2027', '26/04/2027', '09/05/2027'];
  const sheet1 = (hl, formula, cell, full) => F.sheet({ cols: COLS1, start: 2, hl, formula, cell,
    rows: [['STT', 'Ngày nhập', 'Tên sản phẩm', 'Số lượng', 'Đơn giá', 'Thành tiền', 'HĐ lớn nhất', 'Ngày nhập kế tiếp']]
      .concat(D1.map((r, i) => r.concat([full ? TT1[i] : '', i === 0 && full ? '4,560,000' : (i === 3 ? '<b>HĐ bé nhất</b>' : (i === 4 && full ? '600,000' : '')), full ? NK1[i] : ''])))
      .concat([['', '', '<b>Tổng</b>', full ? '405' : '', full ? '115,000' : '', full ? '8,555,000' : '', '', ''], ['', '', '<b>Trung bình</b>', full ? '81' : '', full ? '23,000' : '', full ? '1,711,000' : '', '', '']]) });

  const COLS2 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  const D2 = [['1', '05/02/2027', '12/02/2027', 'Cầu Giấy', 'Bàng lá nhỏ', '820'], ['2', '20/02/2027', '02/03/2027', 'Thanh Xuân', 'Phượng vĩ', '1,150'], ['3', '10/03/2027', '25/03/2027', 'Đống Đa', 'Bằng lăng', '640'], ['4', '02/04/2027', '20/04/2027', 'Ba Đình', 'Hoa sữa', '2,180'], ['5', '01/05/2027', '12/05/2027', 'Tây Hồ', 'Xà cừ', '1,460']];
  const TL2 = ['13.1%', '18.4%', '10.2%', '34.9%', '23.4%'], ND2 = ['7', '10', '15', '18', '11'];
  const sheet2 = (hl, formula, cell) => F.sheet({ cols: COLS2, start: 2, hl, formula, cell,
    rows: [['STT', 'Ngày bắt đầu', 'Ngày kết thúc', 'Khu vực', 'Loại cây', 'Số cây', 'Tỉ lệ', 'Số ngày', 'Nhiều nhất / Ít nhất']]
      .concat(D2.map((r, i) => r.concat([TL2[i], ND2[i], i === 0 ? '2,180' : i === 3 ? '7' : ''])))
      .concat([['', '', '', '', '', '6,250', '100.0%', '12.2', '']]) });

  QZ.subjects.tin = {
    name: 'Tin học 7', short: 'Tin học',
    tagline: 'Bảng tính Excel: công thức, hàm, định dạng · Bài trình chiếu',
    topics: [B6, B7, B9, B11, TH1, TH2],
    scope: [
      { h: 'Phạm vi kiến thức', items: ['Bài 6. Làm quen với phần mềm bảng tính.', 'Bài 7. Tính toán tự động trên bảng tính.', 'Bài 8. Công cụ hỗ trợ tính toán.', 'Bài 9. Trình bày bảng tính.', 'Bài 10. Hoàn thiện bảng tính.', 'Bài 11. Tạo bài trình chiếu.'] },
      { h: 'Nội dung kiểm tra', items: ['Bài thực hành số 1: Ghi chép hoá đơn nhập đồ dùng học tập (Thành tiền, SUM, AVERAGE, MAX, MIN, Ngày nhập kế tiếp).', 'Bài thực hành số 2: Nhật ký chiến dịch trồng cây xanh (SUM, Tỉ lệ %, Số ngày thực hiện, AVERAGE, MAX, MIN).', 'Định dạng: font Times New Roman cỡ 14, tiêu đề cỡ 18; định dạng ngày; dấu phân cách hàng nghìn; gộp ô.'],
        tip: 'Mọi công thức bắt đầu bằng dấu <b>=</b>. Muốn sao chép công thức mà giữ cố định một ô (ví dụ ô tổng F8) thì dùng địa chỉ tuyệt đối <b>$F$8</b>.' }
    ],
    questions: [
      { t: B6, src: LT, ic: '🔲', q: 'Giao của một hàng và một cột trong trang tính được gọi là gì?', o: ['Ô tính', 'Vùng dữ liệu', 'Trang tính', 'Thanh công thức'], a: 0,
        hint: 'Ví dụ: cột B giao hàng 3 → B3.', e: '<p>Giao của cột và hàng là một <b>ô tính</b>; địa chỉ ô gồm tên cột rồi đến số hàng (B3).</p>' },
      { t: B6, src: LT, ic: '📍', q: 'Ô nằm ở cột D, hàng 7 có địa chỉ là', o: ['7D', 'D7', 'D:7', '$7$D'], a: 1,
        hint: 'Viết tên <b>cột trước</b>, số <b>hàng sau</b>.', e: '<p>Địa chỉ ô = tên cột + số hàng → <b>D7</b>.</p>' },
      { t: B6, src: LT, ic: '↔️', q: 'Khi nhập vào ô tính, theo mặc định dữ liệu kiểu số được căn thẳng lề nào?', o: ['Lề trái', 'Lề phải', 'Giữa ô', 'Đều hai bên'], a: 1,
        hint: 'Số căn một bên, văn bản căn bên còn lại.', e: '<p>Mặc định: <b>số căn phải</b>, văn bản căn trái. Nếu một số bị căn trái, có thể Excel đang hiểu nó là văn bản (ví dụ ngày nhập sai định dạng).</p>' },
      { t: B7, src: LT, ic: '🟰', q: 'Để nhập công thức vào ô tính, đầu tiên ta phải gõ kí tự nào?', o: ['Dấu #', 'Dấu =', 'Dấu +', 'Dấu @'], a: 1,
        hint: 'Kí tự này báo cho Excel biết "đây là phép tính".', e: '<p>Công thức luôn bắt đầu bằng dấu <b>=</b>, ví dụ <code>=D3*E3</code>.</p>' },
      { t: B7, src: LT, ic: '♻️', q: 'Ô F3 chứa công thức <code>=D3*E3</code>. Sao chép công thức này xuống ô F4 thì công thức tại F4 là', o: ['=D3*E3', '=D4*E4', '=E3*F3', '=D4*E3'], a: 1,
        hint: 'Địa chỉ tương đối thay đổi theo vị trí: xuống 1 hàng thì số hàng tăng 1.', e: '<p>Sao chép xuống 1 hàng → các địa chỉ tương đối tăng 1 hàng: <b>=D4*E4</b>. Nhờ đó chỉ cần nhập 1 công thức rồi kéo thả (fill handle) cho cả cột.</p>' },
      { t: B7, src: LT, ic: '📌', q: 'Ở Bài thực hành số 2, công thức Tỉ lệ tại G3 là <code>=F3/$F$8</code>. Vì sao phải viết <b>$F$8</b>?', o: ['Để ô F8 hiển thị dạng tiền tệ', 'Để khi sao chép công thức xuống, địa chỉ ô tổng F8 không bị thay đổi', 'Để làm tròn kết quả', 'Vì Excel bắt buộc mọi địa chỉ phải có dấu $'], a: 1,
        hint: 'Nếu viết F8, khi kéo xuống G4 công thức sẽ thành F4/F9 – ô F9 trống.', e: '<p><b>$F$8</b> là địa chỉ tuyệt đối: sao chép đi đâu cũng vẫn chia cho ô tổng F8. Nếu viết F8 thì ở G4 công thức thành <code>=F4/F9</code> → lỗi chia cho 0 (#DIV/0!).</p>',
        ef: sheet2({ G3: 'w1', F8: 'w2' }, '=F3/$F$8', 'G3') },
      { t: B7, src: LT, ic: '➕', q: 'Hàm nào dùng để tính <b>tổng</b> các giá trị trong một vùng?', o: ['AVERAGE', 'SUM', 'MAX', 'MIN'], a: 1,
        hint: '"Sum" trong tiếng Anh nghĩa là tổng.', e: '<p><b>SUM</b>: tổng; AVERAGE: trung bình cộng; MAX: lớn nhất; MIN: nhỏ nhất; COUNT: đếm số ô chứa số.</p>' },
      { t: B7, src: LT, ic: '📊', q: 'Công thức nào tính đúng <b>trung bình</b> Số lượng ở Bài thực hành số 1 (dữ liệu từ D3 đến D7)?', o: ['=AVERAGE(D3:D7)', '=AVERAGE(D3;D7)', '=SUM(D3:D7)/7', 'AVERAGE(D3:D7)'], a: 0,
        hint: 'Vùng liên tục viết bằng dấu hai chấm; công thức phải có dấu =.', e: '<p><b>=AVERAGE(D3:D7)</b> = (85 + 120 + 65 + 40 + 95) : 5 = 405 : 5 = <b>81</b>.</p>',
        why: ['Đúng cú pháp', 'D3;D7 chỉ lấy 2 ô D3 và D7 (trung bình = 62,5)', 'Có 5 ô dữ liệu, không phải 7', 'Thiếu dấu = nên Excel hiểu là văn bản'] },
      { t: B7, src: LT, ic: '🔝', q: 'Cho vùng F3:F7 gồm 1 020 000; 600 000; 975 000; 1 400 000; 4 560 000. Kết quả của <code>=MIN(F3:F7)</code> là', o: ['600 000', '4 560 000', '1 711 000', '8 555 000'], a: 0,
        hint: 'MIN = giá trị nhỏ nhất.', e: '<p>MIN = <b>600 000</b> (Bút bi xanh). MAX = 4 560 000; AVERAGE = 1 711 000; SUM = 8 555 000.</p>' },
      { t: B9, src: LT, ic: '🔗', q: 'Để gộp các ô A1:H1 thành một ô và căn tiêu đề vào giữa, ta dùng lệnh nào?', o: ['Wrap Text', 'Merge & Center', 'Align Left', 'AutoSum'], a: 1,
        hint: 'Merge = gộp, Center = căn giữa.', e: '<p>Chọn A1:H1 → Home → <b>Merge &amp; Center</b>. Wrap Text dùng để xuống dòng trong ô.</p>' },
      { t: B9, src: LT, ic: '📅', q: 'Muốn định dạng cột Ngày nhập theo kiểu 14/07/2026, ta chọn các ô rồi vào', o: ['Format Cells → Number → Date (hoặc Custom dd/mm/yyyy)', 'Insert → Picture', 'Format Cells → Border', 'Data → Sort'], a: 0,
        hint: 'Kiểu dữ liệu ngày nằm trong thẻ Number của hộp thoại Format Cells.', e: '<p>Chuột phải → <b>Format Cells</b> → thẻ <b>Number</b> → Date (hoặc Custom, gõ <code>dd/mm/yyyy</code>).</p>' },
      { t: B9, src: LT, ic: '1️⃣', q: 'Để thêm dấu phân cách hàng nghìn, triệu, tỷ cho cột Đơn giá và Thành tiền, ta dùng nút lệnh nào?', o: ['Comma Style (,)', 'Percent Style (%)', 'Increase Indent', 'Merge & Center'], a: 0,
        hint: 'Nút có biểu tượng dấu phẩy trong nhóm Number.', e: '<p><b>Comma Style</b> (hoặc Format Cells → Number → tích "Use 1000 Separator") hiển thị 4560000 thành 4,560,000. Percent Style dùng cho cột Tỉ lệ.</p>' },
      { t: B9, src: LT, ic: '％', q: 'Ô G3 có giá trị 0,1312. Sau khi định dạng phần trăm (%) và làm tròn 1 chữ số thập phân, ô G3 hiển thị', o: ['0.1%', '13.1%', '131.2%', '1312%'], a: 1,
        hint: 'Định dạng % nhân giá trị với 100.', e: '<p>0,1312 × 100 = 13,12% → làm tròn 1 chữ số thập phân: <b>13.1%</b> (tương ứng 0,131 – làm tròn đến hàng phần nghìn).</p>' },
      { t: B9, src: LT, ic: '🅰️', q: 'Yêu cầu đề: "Font chữ Times New Roman, cỡ chữ 14 (tiêu đề cỡ chữ 18)". Các lệnh này nằm ở nhóm nào trên thẻ Home?', o: ['Font', 'Alignment', 'Number', 'Editing'], a: 0,
        hint: 'Phông chữ và cỡ chữ thuộc nhóm có tên giống chính nó.', e: '<p>Nhóm <b>Font</b>: chọn phông, cỡ chữ, đậm/nghiêng, màu chữ, kẻ viền. Alignment: căn lề, gộp ô. Number: kiểu dữ liệu.</p>' },
      { t: B9, src: LT, ic: '📏', q: 'Ô tính hiện kí hiệu <b>#######</b> sau khi nhập số. Nguyên nhân thường gặp là', o: ['Công thức bị sai', 'Cột quá hẹp, không hiển thị hết số', 'Ô bị xoá dữ liệu', 'Máy tính bị lỗi'], a: 1,
        hint: 'Thử kéo rộng cột ra.', e: '<p>Cột <b>quá hẹp</b> để hiển thị số/ngày. Kéo rộng cột (hoặc nháy đúp vào vạch phân cách tên cột) là hết.</p>' },
      { t: B9, src: LT, ic: '➕', q: 'Muốn chèn thêm một hàng trống phía trên hàng 5, ta thực hiện', o: ['Chọn hàng 5 → chuột phải → Insert', 'Chọn hàng 5 → chuột phải → Delete', 'Chọn hàng 5 → Ctrl + C', 'Chọn hàng 5 → Merge & Center'], a: 0,
        hint: 'Insert = chèn; Delete = xoá.', e: '<p>Chọn hàng 5 → chuột phải → <b>Insert</b>: hàng mới được chèn phía trên, hàng 5 cũ dịch xuống thành hàng 6. Excel tự điều chỉnh địa chỉ trong công thức.</p>' },
      { t: B11, src: LT, ic: '🖥️', q: 'Trang chiếu đầu tiên của bài trình chiếu thường là', o: ['Trang tiêu đề', 'Trang kết thúc', 'Trang nội dung chi tiết', 'Trang mục lục cuối'], a: 0,
        hint: 'Trang mở đầu cho người xem biết bài nói về gì, ai trình bày.', e: '<p><b>Trang tiêu đề</b>: tên chủ đề, tên người trình bày. Các trang sau là nội dung.</p>' },
      { t: B11, src: LT, ic: '🪜', q: 'Trong bài trình chiếu, cấu trúc phân cấp giúp', o: ['Nội dung rõ ràng: ý chính và ý chi tiết được phân biệt theo mức thụt lề', 'Tăng cỡ chữ cho mọi dòng', 'Tự động tạo hiệu ứng', 'Chèn ảnh vào trang chiếu'], a: 0,
        hint: 'Nhấn Tab để hạ cấp một dòng.', e: '<p>Cấu trúc phân cấp: ý cấp 1 (ý chính) và ý cấp 2, 3 (chi tiết) thụt vào trong. Tab: hạ cấp; Shift + Tab: nâng cấp.</p>' },
      { t: B11, src: LT, ic: '🎨', q: 'Trong PowerPoint, để áp dụng nhanh một mẫu thiết kế (màu nền, phông chữ) cho toàn bộ bài trình chiếu, ta dùng thẻ nào?', o: ['Design', 'Insert', 'Review', 'View'], a: 0,
        hint: 'Design = thiết kế.', e: '<p>Thẻ <b>Design</b> → chọn một mẫu trong nhóm Themes; mẫu được áp dụng cho tất cả trang chiếu.</p>' },

      /* ---------- Bài thực hành số 1 ---------- */
      { t: TH1, src: T1, ic: '🧾', q: 'Thành tiền = Đơn giá * Số lượng. Công thức tại ô F3 là', o: ['=D3*E3', '=D3+E3', '=SUM(D3:E3)', '=F3*D3'], a: 0,
        f: sheet1({ D3: 'w1', E3: 'w1' }, '', '', false), hint: 'Số lượng ở cột D, Đơn giá ở cột E, cùng hàng 3.',
        e: '<p><b>=D3*E3</b> = 85 × 12 000 = <b>1 020 000</b>. Kéo công thức từ F3 xuống F7.</p>', ef: sheet1({ F3: 'w1', F4: 'w2', F5: 'w2', F6: 'w2', F7: 'w2' }, '=D3*E3', 'F3', true) },
      { t: TH1, src: T1, ic: '💰', q: 'Thành tiền của Hộp bút màu (ô F7) là bao nhiêu?', o: ['4 560 000', '456 000', '143', '4 650 000'], a: 0,
        hint: 'F7 = D7 * E7 = 95 × 48 000.', e: '<p>95 × 48 000 = <b>4 560 000</b>. Đây cũng là hoá đơn lớn nhất.</p>' },
      { t: TH1, src: T1, ic: '➕', q: 'Kết quả của ô Tổng Thành tiền <code>=SUM(F3:F7)</code> là', o: ['8 555 000', '8 455 000', '1 711 000', '4 560 000'], a: 0,
        hint: 'Cộng 5 giá trị: 1 020 000 + 600 000 + 975 000 + 1 400 000 + 4 560 000.', e: '<p>Tổng = <b>8 555 000</b>. Tương tự: Tổng Số lượng = 405; Tổng Đơn giá = 115 000.</p>' },
      { t: TH1, src: T1, ic: '📈', q: 'Ô Trung bình Thành tiền (F9) có kết quả', o: ['1 711 000', '1 425 833', '8 555 000', '2 280 000'], a: 0,
        hint: '=AVERAGE(F3:F7) = tổng : 5.', e: '<p>8 555 000 : 5 = <b>1 711 000</b>. Trung bình Số lượng = 81; trung bình Đơn giá = 23 000.</p>',
        why: ['Đúng', 'Chia cho 6 là sai (chỉ có 5 sản phẩm)', 'Đây là tổng, không phải trung bình', 'Không đúng phép tính'] },
      { t: TH1, src: T1, ic: '🗓️', q: 'Số lượng trên 80 thì nhập bổ sung sau 20 ngày, dưới 80 thì sau 12 ngày. Ngày nhập kế tiếp của Thước kẻ (nhập 11/04/2027, số lượng 65) là', o: ['23/04/2027', '01/05/2027', '31/04/2027', '21/04/2027'], a: 0,
        hint: '65 < 80 → cộng 12 ngày.', e: '<p>11/04 + 12 ngày = <b>23/04/2027</b>. Trong Excel, ngày là số nên có thể cộng trực tiếp: <code>=B5+12</code>.</p>' },
      { t: TH1, src: T1, ic: '🧠', q: 'Ngày nhập kế tiếp của Hộp bút màu (nhập 19/04/2027, số lượng 95) là', o: ['09/05/2027', '01/05/2027', '08/05/2027', '39/04/2027'], a: 0,
        hint: '95 > 80 → cộng 20 ngày. Tháng 4 có 30 ngày.', e: '<p>19/04 + 20 ngày: hết tháng 4 còn 11 ngày (20 → 30), cần thêm 9 ngày → <b>09/05/2027</b>.</p>' },
      { t: TH1, src: T1, ic: '🔀', q: 'Công thức tự động tính Ngày nhập kế tiếp tại H3 (một công thức dùng cho cả cột) là', o: ['=IF(D3>80,B3+20,B3+12)', '=IF(D3>80,B3+12,B3+20)', '=B3+20', '=IF(B3>80,D3+20,D3+12)'], a: 0,
        hint: 'IF(điều kiện, giá trị nếu đúng, giá trị nếu sai). Điều kiện xét <b>Số lượng</b> (cột D), cộng ngày vào cột B.',
        e: '<p><b>=IF(D3&gt;80,B3+20,B3+12)</b>, sau đó kéo xuống H7. Nếu chưa học hàm IF, em có thể nhập từng ô: =B3+20, =B4+20, =B5+12, =B6+12, =B7+20.</p>', ef: sheet1({ H3: 'w1', H4: 'w2', H5: 'w2', H6: 'w2', H7: 'w2' }, '=IF(D3>80,B3+20,B3+12)', 'H3', true) },

      /* ---------- Bài thực hành số 2 ---------- */
      { t: TH2, src: T2, ic: '🌳', q: 'Tổng Số cây trồng được tại ô F8 <code>=SUM(F3:F7)</code> là', o: ['6 250', '6 150', '5 250', '1 250'], a: 0,
        hint: '820 + 1 150 + 640 + 2 180 + 1 460.', e: '<p>820 + 1 150 + 640 + 2 180 + 1 460 = <b>6 250</b> cây.</p>' },
      { t: TH2, src: T2, ic: '％', q: 'Tỉ lệ số cây của khu vực Ba Đình (2 180 cây) so với tổng là', o: ['34.9%', '3.5%', '21.8%', '43.9%'], a: 0,
        hint: '=F6/$F$8 = 2180 : 6250.', e: '<p>2 180 : 6 250 = 0,3488 → định dạng % và làm tròn: <b>34.9%</b>. Năm khu vực: 13.1% · 18.4% · 10.2% · 34.9% · 23.4%; tổng G8 = 100%.</p>' },
      { t: TH2, src: T2, ic: '📆', q: 'Số ngày thực hiện = Ngày kết thúc − Ngày bắt đầu. Công thức tại H3 là', o: ['=C3-B3', '=B3-C3', '=C3+B3', '=SUM(B3:C3)'], a: 0,
        hint: 'Lấy ngày <b>sau</b> trừ ngày <b>trước</b>.', e: '<p><b>=C3-B3</b> = 12/02 − 05/02 = <b>7</b> ngày. Định dạng ô H là số (General), không phải Date.</p>' },
      { t: TH2, src: T2, ic: '🗓️', q: 'Khu vực Thanh Xuân thực hiện từ 20/02/2027 đến 02/03/2027. Số ngày thực hiện (=C4-B4) là', o: ['10', '11', '12', '8'], a: 0,
        hint: 'Năm 2027 không nhuận → tháng 2 có 28 ngày.', e: '<p>Từ 20/02 đến 28/02 là 8 ngày, thêm 2 ngày sang tháng 3 → <b>10</b> ngày. Các khu vực: 7 · 10 · 15 · 18 · 11.</p>' },
      { t: TH2, src: T2, ic: '📊', q: 'Trung bình Số ngày thực hiện tại H8 <code>=AVERAGE(H3:H7)</code> là', o: ['12.2', '61', '12', '15.25'], a: 0,
        hint: '(7 + 10 + 15 + 18 + 11) : 5.', e: '<p>Tổng 61 ngày : 5 = <b>12.2</b> ngày.</p>' },
      { t: TH2, src: T2, ic: '🏆', q: 'Ô gộp I3:I4 "Số cây trồng nhiều nhất" và ô gộp I6:I7 "Số ngày thực hiện ít nhất" lần lượt có công thức', o: ['=MAX(F3:F7) và =MIN(H3:H7)', '=MIN(F3:F7) và =MAX(H3:H7)', '=MAX(H3:H7) và =MIN(F3:F7)', '=SUM(F3:F7) và =MIN(H3:H7)'], a: 0,
        hint: 'Số cây ở cột F; Số ngày ở cột H.', e: '<p>I3 = <b>=MAX(F3:F7)</b> = 2 180 (Ba Đình); I6 = <b>=MIN(H3:H7)</b> = 7 ngày (Cầu Giấy).</p>', ef: sheet2({ I3: 'w1', I6: 'w1', F6: 'w2', H3: 'w2' }, '=MAX(F3:F7)', 'I3') }
    ],
    essays: [
      { t: TH1, src: 'Thực hành 1', ic: '🧾', kind: 'fill', q: 'Bài thực hành số 1 – Ghi chép hoá đơn nhập đồ dùng học tập. Điền công thức/kết quả còn thiếu.',
        items: [
          { q: 'Thành tiền tại F3: ___', a: ['=D3*E3', '=E3*D3'], clue: 'Số lượng × Đơn giá' },
          { q: 'Tổng Số lượng tại D8: ___', a: ['=SUM(D3:D7)'], clue: 'Hàm tính tổng' },
          { q: 'Trung bình Thành tiền tại F9: ___', a: ['=AVERAGE(F3:F7)'], clue: 'Hàm trung bình cộng' },
          { q: 'Hoá đơn lớn nhất (ô gộp G3): ___', a: ['=MAX(F3:F7)'], clue: 'Giá trị lớn nhất cột Thành tiền' },
          { q: 'Hoá đơn bé nhất (ô gộp G6): ___', a: ['=MIN(F3:F7)'], clue: 'Giá trị nhỏ nhất cột Thành tiền' },
          { q: 'Ngày nhập kế tiếp tại H3: ___', a: ['=IF(D3>80,B3+20,B3+12)'], clue: 'Trên 80 → +20 ngày; dưới 80 → +12 ngày' }
        ],
        a: '<p>Bảng kết quả hoàn chỉnh:</p>' + sheet1({}, '', '', true) + '<div class="memo">Các bước định dạng: chọn toàn bảng → Times New Roman, cỡ 14; ô tiêu đề A1:H1 → Merge &amp; Center, cỡ 18; cột B và H → Format Cells → Date (dd/mm/yyyy); cột E, F → Comma Style.</div>' },
      { t: TH2, src: 'Thực hành 2', ic: '🌳', kind: 'fill', q: 'Bài thực hành số 2 – Nhật ký chiến dịch trồng cây xanh. Điền công thức còn thiếu.',
        items: [
          { q: 'Tổng số cây tại F8: ___', a: ['=SUM(F3:F7)'], clue: 'Cộng cột F' },
          { q: 'Tỉ lệ tại G3 (để sao chép được xuống G7): ___', a: ['=F3/$F$8'], clue: 'Chia cho ô tổng, cố định ô tổng' },
          { q: 'Số ngày thực hiện tại H3: ___', a: ['=C3-B3'], clue: 'Ngày kết thúc − Ngày bắt đầu' },
          { q: 'Tổng tỉ lệ tại G8: ___', a: ['=SUM(G3:G7)'], clue: 'Kết quả phải là 100%' },
          { q: 'Trung bình số ngày tại H8: ___', a: ['=AVERAGE(H3:H7)'], clue: 'Kết quả 12.2' },
          { q: 'Số cây trồng nhiều nhất tại I3: ___', a: ['=MAX(F3:F7)'], clue: 'Kết quả 2,180' },
          { q: 'Số ngày thực hiện ít nhất tại I6: ___', a: ['=MIN(H3:H7)'], clue: 'Kết quả 7' }
        ],
        a: '<p>Bảng kết quả hoàn chỉnh:</p>' + sheet2({}) + `<div class="memo">Lưu ý:<br>• Ngày trong bảng mẫu nhập theo kiểu tháng/ngày/năm (2/5/2027 = ngày 5 tháng 2). Sau khi định dạng lại thành dd/mm/yyyy sẽ hiển thị 05/02/2027.<br>• Nếu thầy cô yêu cầu tính cả ngày bắt đầu thì Số ngày = C3 − B3 + 1 (8 · 11 · 16 · 19 · 12; trung bình 13.2).<br>• "Làm tròn đến hàng phần nghìn": 0,131 = 13.1%. Nếu thầy cô hiểu là 3 chữ số thập phân của phần trăm thì hiển thị 13.120%.</div>` }
    ]
  };
  /* Đảo vị trí phương án (cố định) để đáp án đúng không luôn nằm ở A */
  QZ.subjects.tin.questions.forEach((q, i) => {
    if (q.type === 'tf' || !q.o) return;
    const n = q.o.length, k = (i * 3 + 1) % n, rot = (arr) => arr.map((_, j) => arr[(j - k + n) % n]);
    q.o = rot(q.o); if (q.why) q.why = rot(q.why); q.a = (q.a + k) % n;
  });
})();
