# Ôn tập cuối kỳ I – Lớp 7 – THCS Trần Duy Hưng (2026–2027)

Dashboard ôn tập trực tuyến cho học sinh lớp 7, soạn theo "Nội dung ôn tập cuối học kì I" của Trường THCS Trần Duy Hưng (phường Yên Hòa, Hà Nội).

| Môn | Trắc nghiệm | Tự luận | Thi thử |
|---|---|---|---|
| Tiếng Anh 7 | 18 (6 câu đọc hiểu + 12 câu bổ sung Units 4–6) | 2 bài ghép câu (VII: 7 câu, VIII: 5 câu) | 60 phút |
| KHTN 7 | 21 (Phần I: 10 · Phần II Đ/S: 3 · Phần III: 8) | 10 | 60 phút |
| Lịch sử & Địa lí 7 | 32 (Sử 15 + Đ/S, Địa 15 + Đ/S) | 5 | 60 phút |
| GDCD 7 | 11 (10 + Đ/S) | 4 | 45 phút |
| Công nghệ 7 | 26 (25 + Đ/S) | 3 | 45 phút |
| Tin học 7 | 32 (19 lí thuyết + 13 câu theo 2 bài thực hành) | 2 bài điền công thức | 45 phút |

Đề cương Toán và Ngữ văn không có trong bộ ảnh nên chưa đưa vào.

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

1. Tạo repository mới trên GitHub (ví dụ `on-tap-cuoi-ky-1-lop7`), chọn Public.
2. Bấm **Add file → Upload files**, kéo toàn bộ nội dung thư mục (gồm `index.html`, `assets/`, `data/`, `README.md`) vào, rồi **Commit changes**.
3. Vào **Settings → Pages**, mục *Build and deployment* chọn *Deploy from a branch*, Branch `main`, thư mục `/ (root)`, bấm **Save**.
4. Sau 1–2 phút, trang có địa chỉ dạng `https://<tên-tài-khoản>.github.io/on-tap-cuoi-ky-1-lop7/`.

Không cần cài đặt hay build; có thể mở trực tiếp `index.html` trên máy tính.

## Cấu trúc

```
index.html
assets/app.js       – giao diện, chấm điểm, thi thử, báo cáo
assets/figures.js   – thư viện hình vẽ SVG
assets/style.css
data/anh.js, khtn.js, lsdl.js, gdcd.js, cn.js, tin.js – câu hỏi từng môn
```
