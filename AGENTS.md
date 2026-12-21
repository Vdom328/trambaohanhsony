# AGENTS.md — Quy Chuẩn Làm Việc Cho AI Agent

Tài liệu này giúp mọi AI coding agent đọc nhanh cấu trúc dự án **Sửa Tivi Tại Nhà Minh Nhật** (`trambaohanhsony.com`), chỉnh sửa chính xác mà không phá bố cục, kiểm chứng bằng Playwright và deploy an toàn.

---

## 1. Bản đồ chỉnh sửa nhanh (Đổi gì -> Mở đúng file nào)

| Nhu cầu thay đổi | File cần mở | Lưu ý bắt buộc |
| --- | --- | --- |
| Cập nhật Hotline, Zalo, Địa chỉ, Email, Fanpage | `assets/js/config.js` | Chỉ sửa 1 nơi; `main.js` tự đồng bộ lên cả 5 trang |
| Gắn Meta Pixel, GA4, GTM, Form Webhook | `assets/js/config.js` | Xem chi tiết trong `docs/ADS-TRACKING-GUIDE.md` |
| Đổi màu sắc, font, spacing, breakpoint | `assets/css/main.css` | Sửa CSS custom properties trong `:root` |
| Sửa logic chẩn đoán lỗi, bộ lọc, form, tracking | `assets/js/main.js` | Chạy `node --check assets/js/main.js` sau khi sửa |
| Sửa nội dung, bảng giá, mã nháy đèn đỏ, FAQ | `index.html`, `cac-loi-thuong-gap.html`, `quy-trinh-bao-hanh.html`, `ve-chung-toi.html`, `lien-he.html` | Giữ đúng 1 thẻ `<h1>` mỗi trang, cập nhật đồng bộ JSON-LD & `llms.txt` |
| Cập nhật dữ liệu cho AI Search / Crawler | `llms.txt`, `robots.txt`, `sitemap.xml` | Giữ clean URL không đuôi `.html` khớp với `<link rel="canonical">` |
| Hiểu kiến trúc & luồng dữ liệu | `ARCHITECTURE.md` | Có sơ đồ Mermaid kiến trúc file & luồng booking/tracking |

---

## 2. Nguyên tắc bắt buộc (Không được vi phạm)

1. **Tuyệt đối không dùng lại mã LadiPage:** Không đưa bất kỳ class `.ladi-*`, URL `ladicdn.com`, script `ladipage` hoặc layout `position: absolute` cố định pixel vào dự án.
2. **Trung thực thương hiệu & tuân thủ chính sách quảng cáo:**
   - Website là dịch vụ sửa chữa độc lập của **Công ty Minh Nhật / Sửa Tivi Tại Nhà Minh Nhật** tại Hà Nội.
   - **Cấm** tự nhận là "Trung tâm bảo hành Sony chính hãng / ủy quyền" hoặc cam kết phi thực tế ("100% không hỏng lại").
   - **Cấm** bịa số điện thoại, địa chỉ, email, đánh giá ảo hoặc gắn logo "Đã thông báo Bộ Công Thương" giả. Để trống trong `assets/js/config.js` nếu chưa có thông tin xác thực.
3. **Chuẩn đường dẫn (URL & Asset):**
   - Tài nguyên tĩnh trong HTML dùng đường dẫn tương đối `./assets/...` (chạy được trên localhost, GitHub Pages và Cloudflare Pages).
   - Liên kết nội bộ, `canonical`, `sitemap.xml`, `llms.txt`, `BreadcrumbList` dùng **clean URL không đuôi `.html`**: `/`, `/ve-chung-toi`, `/quy-trinh-bao-hanh`, `/cac-loi-thuong-gap`, `/lien-he`.
4. **Chuẩn hiệu năng & SEO/AEO/GEO:**
   - Ảnh nội dung dùng WebP đã nén trong `assets/images/`, luôn khai báo `alt`, `width`, `height`. Ảnh Hero dùng `fetchpriority="high"`; ảnh dưới màn hình đầu tiên dùng `loading="lazy"`.
   - Ảnh chia sẻ MXH (`og:image`) dùng `./assets/images/og-cover.jpg` (1200×630 JPG) để Facebook/Zalo đọc ổn định.
   - Giữ chính xác **1 thẻ `<h1>`** mỗi trang, không bỏ cấp heading, không ẩn nội dung chính bằng JS.

---

## 3. Quy trình kiểm thử bắt buộc trước khi commit / deploy

Chạy 2 lệnh sau từ thư mục gốc dự án:

```powershell
node --check assets/js/config.js; node --check assets/js/main.js
node scripts/qa-verify.mjs
```

Tiêu chí đạt (exit code `0`):
- `0` dấu vết LadiPage trong toàn bộ HTML/CSS/JS.
- Tất cả 5 trang trả về HTTP `200`, `0` lỗi console, `0` request 4xx/5xx.
- `0px` tràn ngang (`overflowX === 0`) trên cả 3 viewport: Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`).
- Mỗi trang có đúng `1` thẻ `<h1>`, `<link rel="canonical">`, JSON-LD parse hợp lệ, toàn bộ `<img>` tải thành công (`naturalWidth > 0`).
- Tương tác hoạt động: đổi tab chẩn đoán lỗi, lọc lỗi trên `/cac-loi-thuong-gap`, sao chép form đặt lịch, menu mobile và Mobile Sticky Bottom Bar (`<= 767px` hiện, `1440px` ẩn).

---

## 4. Hướng dẫn dùng MCP & Deploy

- **Phiên bản live hiện tại:**
  - Production domain: `https://trambaohanhsony.com/` (DNS Cloudflare → GitHub Pages repo `Vdom328/trambaohanhsony`, branch `main`).
  - Mirror Cloudflare Pages: `https://trambaohanhsony.pages.dev/` (Project `trambaohanhsony`, Account ID `afe59610332718cea49f22b6c795a3ce`).
- **Quy tắc đóng gói Cloudflare Pages Direct Upload:**
  - Chỉ đóng gói file web công khai: `*.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, `assets/css/*`, `assets/js/*`, `assets/images/*`.
  - **Không** đưa `.git/`, `docs/`, `scripts/`, `AGENTS.md`, `ARCHITECTURE.md`, `README.md` vào gói `.zip` upload lên Cloudflare Pages.
- **Công cụ MCP ưu tiên:**
  - Dùng `browsermcp` (khi người dùng yêu cầu thao tác Chrome đã đăng nhập sẵn) để quản lý Cloudflare Pages Direct Upload hoặc cập nhật Facebook Page (`61597737516080`).
  - Dùng Playwright (`scripts/qa-verify.mjs`, `channel: 'chrome'`) cho kiểm thử tự động & chụp screenshot so sánh.
  - Không thay đổi cấu hình DNS, mật khẩu, hoặc chi tiêu quảng cáo nếu người dùng chưa cho phép rõ ràng.
