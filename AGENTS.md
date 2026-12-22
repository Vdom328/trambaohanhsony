# AGENTS.md — Quy Chuẩn Làm Việc Cho AI Agent

Tài liệu giúp mọi AI coding agent đọc nhanh cấu trúc dự án **Sửa Tivi Tại Nhà Minh Nhật** (`trambaohanhsony.com`), chỉnh sửa chính xác, thêm bài Blog mới trong vài giây và deploy an toàn.

---

## 1. Bản đồ chỉnh sửa nhanh

| Nhu cầu thay đổi | File cần mở | Lưu ý bắt buộc |
| --- | --- | --- |
| Cập nhật Hotline, Zalo, Địa chỉ, Email, Fanpage | `assets/js/config.js` | Sửa 1 nơi; `main.js` tự đồng bộ lên toàn bộ 14 trang + thanh liên hệ gọn `.contact-dock` |
| Gắn Meta Pixel, GA4, GTM, Form Webhook | `assets/js/config.js` | Xem chi tiết trong `docs/ADS-TRACKING-GUIDE.md` |
| Đổi màu sắc, font, spacing, giao diện | `assets/css/main.css` | Bảng màu chuẩn: Obsidian Slate (`#0D1726`) + Mineral Paper (`#F6F8FB`) + Precision Cobalt (`#155EEF`) |
| Sửa logic chẩn đoán, bộ lọc, contact dock, form | `assets/js/main.js` | Chạy `node --check assets/js/main.js` sau khi sửa |
| Thêm hoặc sửa bài viết Blog chuyên sâu | `scripts/build-blog.mjs` & `blog.html` | Chạy `node scripts/build-blog.mjs` để sinh các trang `blog/*.html`, sau đó cập nhật `sitemap.xml` & `llms.txt` |
| Sửa 6 trang gốc | `index.html`, `cac-loi-thuong-gap.html`, `quy-trinh-bao-hanh.html`, `blog.html`, `ve-chung-toi.html`, `lien-he.html` | Giữ đồng bộ 6 mục trên `.site-nav`, `.quick-nav-strip` và `.mobile-nav` |

---

## 2. Nguyên tắc bắt buộc

1. **Không LadiPage & không ảnh AI giả tạo:** Không dùng `.ladi-*`, `ladicdn.com`, hoặc ảnh render AI phi thực tế. Mọi ảnh trong `assets/images/*.webp` là ảnh chụp thực tế phần cứng bo mạch, khay đèn LED nền, đồng hồ vạn năng và kỹ thuật viên.
2. **Liên kết tương đối đa môi trường:**
   - 6 trang ở thư mục gốc (`data-root="."`) dùng đường dẫn tương đối `./ten-trang.html` và `./assets/...`.
   - Các bài viết trong `blog/*.html` (`data-root=".."`) dùng `../ten-trang.html` và `../assets/...`.
   - Cách này đảm bảo click menu hoạt động 100% trên cả `file://`, Live Server, `python -m http.server`, GitHub Pages và Cloudflare Pages.
   - `<link rel="canonical">`, `sitemap.xml` và `llms.txt` giữ clean URL (`https://trambaohanhsony.com/...`).
3. **Thanh liên hệ nhanh không gây phiền (`.contact-dock`):**
   - Được tự động gắn bởi `assets/js/main.js`: ẩn ở đầu trang (`scrollY <= 320`), tự ẩn khi người dùng cuộn tới `#booking-form` hoặc `.site-footer`, và có nút thu gọn `×` lưu vào `sessionStorage`. Tuyệt đối không thêm các thanh nổi to đè lên chữ.
4. **Trung thực thương hiệu:** Minh Nhật là đơn vị sửa chữa điện tử độc lập tại Hà Nội; không mạo danh trung tâm bảo hành ủy quyền hãng Sony, không bịa số điện thoại/địa chỉ giả.

---

## 3. Kiểm thử bắt buộc trước khi commit / deploy

```powershell
node --check assets/js/config.js; node --check assets/js/main.js
node scripts/build-blog.mjs
node scripts/qa-verify.mjs
```

Tiêu chí đạt: `14 trang × 3 viewport` (`42` lượt tải trang) đạt `0` link hỏng, `0` lỗi console, `0px` tràn ngang, `6/6` link menu đồng bộ, JSON-LD hợp lệ.

---

## 4. Quy tắc đóng gói Cloudflare Pages Direct Upload

- Chỉ đóng gói file web công khai: `*.html`, `blog/*.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, `assets/css/*`, `assets/js/*`, `assets/images/*`.
- Loại trừ `.git/`, `docs/`, `scripts/`, `AGENTS.md`, `ARCHITECTURE.md`, `README.md`.
