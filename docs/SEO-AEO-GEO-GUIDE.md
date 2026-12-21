# Hướng Dẫn Duy Trì SEO, AEO & GEO

Tài liệu quy chuẩn tối ưu tìm kiếm truyền thống (Google/Bing) và công cụ trả lời AI (ChatGPT Search, Perplexity, Google AI Overviews, Claude) cho `trambaohanhsony.com`.

---

## 1. Kiến trúc URL & Canonical thống nhất

Mọi trang đều sử dụng **clean URL không có `.html`** (tương thích 200 OK trên cả GitHub Pages và Cloudflare Pages):

| File nguồn | Canonical & Sitemap URL | Mục tiêu từ khóa chính |
| --- | --- | --- |
| `index.html` | `https://trambaohanhsony.com/` | sửa tivi tại nhà hà nội, sửa tivi sony tại nhà |
| `cac-loi-thuong-gap.html` | `https://trambaohanhsony.com/cac-loi-thuong-gap` | tivi sony nháy đèn đỏ 2 3 4 5 6 8 nhịp, tivi có tiếng mất hình |
| `quy-trinh-bao-hanh.html` | `https://trambaohanhsony.com/quy-trinh-bao-hanh` | quy trình sửa tivi tại nhà, bảo hành sửa tivi hà nội |
| `ve-chung-toi.html` | `https://trambaohanhsony.com/ve-chung-toi` | sửa tivi tại nhà minh nhật hà nội |
| `lien-he.html` | `https://trambaohanhsony.com/lien-he` | đặt lịch sửa tivi tại nhà 12 quận hà nội |

---

## 2. Ma trận dữ liệu có cấu trúc (JSON-LD Schema)

Áp dụng tiêu chuẩn Google Search 2026 (không dựa vào các định dạng đã ngừng rich snippet như HowTo hoặc Sitelinks Searchbox):

- `index.html`: `WebSite` + `LocalBusiness` (`areaServed` 12 quận Hà Nội, `openingHoursSpecification`, `sameAs`) + `Service` (`hasOfferCatalog` kèm khoảng giá VND) + `FAQPage` (khớp chính xác 5 câu hỏi hiển thị trên trang để hỗ trợ AI trích dẫn).
- `ve-chung-toi.html`: `AboutPage` + `BreadcrumbList`.
- `quy-trinh-bao-hanh.html`: `WebPage` + `BreadcrumbList`.
- `cac-loi-thuong-gap.html`: `WebPage` + `BreadcrumbList`.
- `lien-he.html`: `ContactPage` + `BreadcrumbList`.

> **Lưu ý khi bổ sung Hotline/Địa chỉ:** Khi điền `hotlineTel` hoặc địa chỉ văn phòng cụ thể vào `assets/js/config.js`, cần bổ sung đồng bộ thuộc tính `"telephone"` và `"streetAddress"` vào khối `LocalBusiness` JSON-LD trong `index.html` và tệp `llms.txt`.

---

## 3. Quy chuẩn AEO & GEO (Tối ưu AI trích dẫn)

1. **Khối Answer-First (40–60 từ):** Trang chủ giữ khối `.aeo-summary` ngay trong vùng Hero, nêu rõ tên đơn vị độc lập (Công ty Minh Nhật), phạm vi 12 quận Hà Nội, dòng máy (Sony Bravia & Smart TV 32–85 inch), thời gian xử lý (60–90 phút), giá từ 450.000đ và bảo hành 3–12 tháng.
2. **Bảng HTML ngữ nghĩa (`<table>`):** Các dữ liệu có khả năng được AI trích xuất cao nhất (mã nháy đèn đỏ Sony 2–8 nhịp, bảng giá tham khảo, bảng thời hạn bảo hành) luôn đặt trong `<table><thead><tbody>` thật, tuyệt đối không nhét vào ảnh.
3. **File `llms.txt` & `robots.txt`:**
   - `robots.txt` cho phép rõ `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Applebot`.
   - Khi thay đổi giá hoặc dịch vụ, cập nhật đồng bộ `index.html` và `llms.txt`.

---

## 4. Checklist đăng ký công cụ tìm kiếm sau khi hoàn tất thông tin liên hệ

1. **Google Search Console:** Xác minh domain `trambaohanhsony.com` qua bản ghi TXT trên Cloudflare DNS, sau đó gửi `https://trambaohanhsony.com/sitemap.xml`.
2. **Bing Webmaster Tools:** Import từ Google Search Console (giúp tăng tốc index trên Bing & ChatGPT Search).
3. **Google Business Profile (Google Maps):** Tạo hồ sơ doanh nghiệp dịch vụ tận nơi (Service Area Business — Hà Nội) cho **Sửa Tivi Tại Nhà Minh Nhật** khi có số Hotline cố định, dẫn website về `https://trambaohanhsony.com/`.
4. **Kiểm tra dữ liệu có cấu trúc:** Dán `https://trambaohanhsony.com/` vào Google Rich Results Test và Schema.org Validator sau mỗi lần sửa JSON-LD.
