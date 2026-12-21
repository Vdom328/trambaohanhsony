# Sửa Tivi Tại Nhà Minh Nhật (`trambaohanhsony.com`)

Website tĩnh 5 trang chuẩn HTML5, CSS Grid/Flexbox responsive, tối ưu SEO/AEO/GEO và sẵn sàng chạy Facebook Ads / Google Ads cho **Công ty Minh Nhật — Sửa Tivi Tại Nhà Hà Nội**.

- **Production:** https://trambaohanhsony.com/
- **Cloudflare Pages Mirror:** https://trambaohanhsony.pages.dev/
- **Fanpage chính thức:** https://www.facebook.com/profile.php?id=61597737516080

---

## Điểm nổi bật kiến trúc

- **100% mã nguồn sạch:** Không phụ thuộc LadiPage, không framework nặng, không ảnh từ CDN bên thứ ba.
- **Tối ưu tốc độ:** Toàn bộ ảnh nội dung nén chuẩn WebP (tổng ~180 KB) + `og-cover.jpg` (75 KB) riêng cho chia sẻ Facebook/Zalo.
- **Chuẩn Mobile CRO:** Header gọn 64px, Mobile Sticky Bottom Bar (`<= 767px`) không che nội dung, form đặt lịch tích hợp sao chép + mở Messenger + Webhook tùy chọn.
- **Sẵn sàng SEO / AEO / GEO:** Clean URL thống nhất, 1 thẻ `<h1>` mỗi trang, bảng mã nháy đèn đỏ tivi Sony (2–8 nhịp), bảng giá tham khảo, JSON-LD đầy đủ trên 5 trang, `llms.txt`, `robots.txt`, `sitemap.xml`.
- **Tài liệu hóa cho AI & Developer:** Xem [AGENTS.md](./AGENTS.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [docs/SEO-AEO-GEO-GUIDE.md](./docs/SEO-AEO-GEO-GUIDE.md) và [docs/ADS-TRACKING-GUIDE.md](./docs/ADS-TRACKING-GUIDE.md).

---

## Cập nhật thông tin liên hệ & Tracking Ads

Chỉnh sửa duy nhất file [`assets/js/config.js`](./assets/js/config.js) để đồng bộ Hotline, Zalo, Địa chỉ, Meta Pixel, GA4, GTM và Webhook trên toàn bộ 5 trang.

---

## Kiểm thử tự động (Playwright)

```powershell
node --check assets/js/config.js
node --check assets/js/main.js
node scripts/qa-verify.mjs
```

Script tự khởi động HTTP server cục bộ hỗ trợ clean URL, kiểm tra 5 trang trên 3 kích thước màn hình (`1440×900`, `768×1024`, `390×844`), xác nhận 0 lỗi LadiPage, 0 tràn ngang, 0 lỗi ảnh/console, hợp lệ JSON-LD và lưu ảnh chụp kiểm chứng tại `D:\tmp\pixel-qa\`.

---

## Triển khai (Deploy)

1. **GitHub Pages (`trambaohanhsony.com`):** Commit và `git push origin main` lên repo `Vdom328/trambaohanhsony`.
2. **Cloudflare Pages (`trambaohanhsony.pages.dev`):** Nén các file web công khai (`*.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, `assets/`) — bỏ qua `.git/`, `docs/`, `scripts/`, `*.md` — và tải lên qua Cloudflare Pages Direct Upload.
