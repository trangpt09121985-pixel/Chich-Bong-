# Ôn tập cuối kỳ I – Lớp 7 – THCS Trần Duy Hưng (2026–2027)

Dashboard ôn tập trực tuyến cho học sinh lớp 7, soạn theo "Nội dung ôn tập cuối học kì I" của Trường THCS Trần Duy Hưng (phường Yên Hòa, Hà Nội).

| Môn | Trắc nghiệm | Tự luận | Thi thử |
|---|---|---|---|
| Toán 7 | 39 (Phần I A, B, C + đề ôn tập) | 14 | 90 phút |
| Ngữ văn 7 | 21 (Đề 1, Đề 2, Tiếng Việt) | 8 | 90 phút |
| Tiếng Anh 7 | 69 (Worksheet 1, 2, đọc hiểu, bổ sung) | 5 | 60 phút |
| KHTN 7 | 21 | 10 | 60 phút |
| Lịch sử & Địa lí 7 | 32 | 5 | 60 phút |
| GDCD 7 | 11 | 4 | 45 phút |
| Công nghệ 7 | 26 | 3 | 45 phút |
| Tin học 7 | 32 | 2 | 45 phút |

Văn bản đọc hiểu môn Ngữ văn (Thầy giáo dạy vẽ, Lời ru của mẹ – Xuân Quỳnh) còn bản quyền nên không chép toàn văn; học sinh đọc trên tập đề cương, có thể tự dán văn bản vào tab "Văn bản" (chỉ lưu trên máy) để trang tô màu chi tiết.

## Tính năng

- Chọn đáp án → hiện ngay đúng/sai, cách làm, lời giải, lí do từng phương án, hình minh hoạ (có hình động).
- Thanh bên mỗi môn đếm: **đã làm · ✅ đúng · ❌ sai · tự luận**.
- **🔁 Làm lại câu sai**: lọc chỉ các câu sai/chưa làm.
- **↺ Làm lại cả bài**: xoá kết quả của môn và làm lại từ câu 1 (bấm 2 lần để xác nhận). Nút này có ở thanh bên và trong báo cáo thi thử.
- **⏱ Thi thử** có đồng hồ đếm ngược, tạm dừng, nộp bài, tự nộp khi hết giờ; sau khi nộp có báo cáo: điểm, bản đồ ô xanh/đỏ, bảng chủ đề cần ôn, danh sách câu sai.
- Tự luận: gợi ý cách làm, lời giải mẫu, tự chấm; Tiếng Anh có bài ghép câu bằng ô chữ, Tin học có bài điền công thức.
- Tiến độ lưu trong trình duyệt (localStorage) của từng máy.

## Lưu ý về đáp án

Một số câu trên bản chụp đã được khoanh/viết tay khác với đáp án theo SGK. Trong ứng dụng có ghi chú ở phần lời giải:

- Lịch sử câu 11: đáp án A (bản chụp khoanh B).
- KHTN Phần I câu 10: đáp án B – cây chết vì ngộ độc (bản chụp khoanh C).
- Tiếng Anh đọc hiểu câu 4: Energetic (bản chụp khoanh C – Quiet là từ gần nghĩa, không phải trái nghĩa).
- KHTN tự luận câu 6: sửa kí hiệu C, N, Mg, K và tên nguyên tố.
- Tiếng Anh VII, VIII: sửa các câu viết sai (Comedies aren't…, the same as, some sugar in, relaxed, does Andrew, had a sandwich).
- Công nghệ Đ/S ý c (bò vàng): số liệu khối lượng nên đối chiếu SGK/giáo viên.
- Tin học bài 2: ghi chú cách tính số ngày có/không tính ngày bắt đầu và cách hiểu "làm tròn đến hàng phần nghìn".

## Đưa lên GitHub Pages

**Cách 1 – nhanh nhất (1 file):** dùng file `index.html` trong gói `goi-0-mot-file.zip` (đã gộp toàn bộ). Tạo repository → **Add file → Upload files** → kéo đúng file `index.html` vào → **Commit changes** → **Settings → Pages** → Branch `main`, thư mục `/ (root)` → **Save**.

**Cách 2 – nhiều gói nhỏ:** giải nén lần lượt `goi-1-khung.zip` … `goi-5-su-dia-gdcd-cn.zip` vào cùng một thư mục trên máy (chọn "Giải nén vào đây", ghi đè nếu hỏi). Sau đó mở trang **Upload files** của repository và kéo **các thư mục/tệp đã giải nén** (`index.html`, `README.md`, `assets`, `data`) vào – mỗi lần một gói cũng được. GitHub **không tự giải nén** file .zip, vì vậy không tải nguyên file .zip lên.

Sau 1–2 phút, trang có địa chỉ dạng `https://<tên-tài-khoản>.github.io/<tên-repository>/`.

## Cấu trúc

```
index.html
assets/app.js       – giao diện, chấm điểm, thi thử, báo cáo
assets/figures.js   – thư viện hình vẽ SVG
assets/style.css
data/toan.js, van.js, anh.js, anh-ws.js, khtn.js, lsdl.js, gdcd.js, cn.js, tin.js – câu hỏi từng môn
```
