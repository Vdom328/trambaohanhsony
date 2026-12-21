# ARCHITECTURE.md — Kiến Trúc & Sơ Đồ Hệ Thống

Tài liệu mô tả cấu trúc thư mục, quan hệ phụ thuộc giữa các file, luồng chuyển đổi đặt lịch + tracking Ads và quy ước UI/CSS/JS của dự án `trambaohanhsony.com`.

---

## 1. Cấu trúc thư mục chuẩn

```text
trambaohanhsony/
├── index.html                  # Trang chủ (Hero, AEO Summary, Chẩn đoán, Mã nháy Sony, Bảng giá, Form, FAQ)
├── ve-chung-toi.html           # Giới thiệu Công ty Minh Nhật & 4 nguyên tắc làm nghề
├── quy-trinh-bao-hanh.html     # Quy trình 6 bước & bảng thời hạn / điều kiện bảo hành
├── cac-loi-thuong-gap.html     # Bộ lọc 8 lỗi thường gặp + bảng mã nháy đèn đỏ Sony
├── lien-he.html                # Thông tin liên hệ, 12 quận Hà Nội & form đặt lịch
├── llms.txt                    # Tóm tắt dữ liệu có cấu trúc cho AI Answer Engines (GEO)
├── robots.txt                  # Cấu hình cho Googlebot, Bingbot & AI crawlers
├── sitemap.xml                 # Sơ đồ URL sạch (clean URL) cho Search Engines
├── CNAME                       # Custom domain GitHub Pages (trambaohanhsony.com)
├── AGENTS.md                   # Quy chuẩn bắt buộc dành cho AI Agents & MCP
├── ARCHITECTURE.md             # Tài liệu kiến trúc & sơ đồ hệ thống (file này)
├── README.md                   # Hướng dẫn tổng quan, chạy local & deploy
├── assets/
│   ├── css/
│   │   └── main.css            # Hệ thống CSS Grid/Flexbox responsive duy nhất
│   ├── js/
│   │   ├── config.js           # Single source of truth: Contact, Fanpage, Pixel/GA4/GTM, Webhook
│   │   └── main.js             # Tracking loader, hydrate liên hệ, tabs, filter, booking form
│   └── images/
│       ├── hero-technician.webp # 1280x720 WebP (~41 KB) — Ảnh Hero (LCP)
│       ├── repair-board.webp    # 840x840 WebP (~69 KB) — Ảnh đo mạch
│       ├── living-room-4k.webp  # 900x900 WebP (~66 KB) — Ảnh phòng khách
│       ├── avatar-logo.webp     # 256x256 WebP (~3 KB) — Logo & Favicon
│       ├── logo.svg             # 735 B — Vector wordmark
│       └── og-cover.jpg         # 1200x630 JPG (~75 KB) — Ảnh Open Graph cho FB/Zalo
├── docs/
│   ├── SEO-AEO-GEO-GUIDE.md    # Hướng dẫn tối ưu tìm kiếm & AI trích dẫn
│   └── ADS-TRACKING-GUIDE.md   # Hướng dẫn gắn Meta Pixel, GA4, GTM & Webhook
└── scripts/
    └── qa-verify.mjs           # Script Playwright kiểm thử tự động 5 trang × 3 viewport
```

---

## 2. Sơ đồ kiến trúc trang & tài nguyên

```mermaid
flowchart TD
  subgraph Pages["5 Trang HTML5 Chuẩn SEO/AEO/GEO"]
    P1["index.html (/)"]
    P2["ve-chung-toi.html (/ve-chung-toi)"]
    P3["quy-trinh-bao-hanh.html (/quy-trinh-bao-hanh)"]
    P4["cac-loi-thuong-gap.html (/cac-loi-thuong-gap)"]
    P5["lien-he.html (/lien-he)"]
  end

  subgraph CoreAssets["Tài Nguyên Dùng Chung (assets/)"]
    CSS["assets/css/main.css"]
    CFG["assets/js/config.js"]
    JS["assets/js/main.js"]
    IMG["assets/images/*.webp + og-cover.jpg"]
  end

  subgraph Discovery["Crawl & AI Discovery"]
    ROB["robots.txt"]
    MAP["sitemap.xml"]
    LLM["llms.txt"]
  end

  subgraph Hosting["Triển Khai Song Song"]
    GH["GitHub Pages (trambaohanhsony.com)"]
    CF["Cloudflare DNS & Cloudflare Pages (.pages.dev)"]
  end

  Pages --> CSS
  Pages --> CFG
  CFG --> JS
  Pages --> JS
  Pages --> IMG
  Discovery --> Pages
  Pages --> GH
  Pages --> CF
  CoreAssets --> GH
  CoreAssets --> CF
```

---

## 3. Sơ đồ luồng chuyển đổi & Ads Tracking

```mermaid
sequenceDiagram
  actor User as Khách hàng Hà Nội
  participant Page as Trang HTML + main.js
  participant Config as assets/js/config.js
  participant Track as Meta Pixel / GA4 / GTM
  participant Hook as Webhook (tùy chọn)
  participant Msg as Messenger / Hotline / Zalo

  User->>Page: Truy cập từ Facebook Ads / Google / AI Search
  Page->>Config: Đọc window.SITE_CONFIG
  Page->>Track: Nạp Pixel/GA4/GTM nếu có ID và gửi PageView
  Page->>Page: Hydrate nút Hotline, Zalo, Messenger, Mobile Sticky Bar

  alt Bấm nút Gọi / Zalo / Messenger
    User->>Page: Click CTA (data-hotline-link / data-messenger-link / data-zalo-link)
    Page->>Track: Gửi event click_call / click_messenger / click_zalo + Meta Contact
    Page->>Msg: Mở kênh liên hệ tương ứng
  else Gửi Form đặt lịch (#booking-form)
    User->>Page: Nhập thông tin và bấm Gửi lịch hẹn
    Page->>Track: Gửi event submit_booking_form + Meta Lead
    opt Có cấu hình formWebhookUrl
      Page->>Hook: POST JSON dữ liệu đặt lịch
    end
    Page->>Page: Sao chép mẫu tin vào clipboard & hiện #form-feedback
    Page->>Msg: Mở Messenger Fanpage để khách dán gửi nhanh
  end
```

---

## 4. Hợp đồng `data-*` & ID tương tác (HTML ↔ `main.js`)

| Selector / Thuộc tính | Vai trò trong `assets/js/main.js` | Trang áp dụng |
| --- | --- | --- |
| `[data-messenger-link]` | Gắn `cfg.messengerUrl` & bắn event `click_messenger` / `Contact` | Cả 5 trang |
| `[data-fanpage-link]` | Gắn `cfg.fanpageUrl` | Cả 5 trang |
| `[data-hotline-link]`, `[data-hotline-text]`, `[data-hotline-row]` | Tự bỏ `.hidden`, gắn `tel:` & bắn `click_call` khi `hotlineTel` có giá trị | Cả 5 trang |
| `[data-msb-primary]` | Trên mobile bar tự chuyển thành nút `Gọi <hotline>` nếu đã khai báo Hotline | Cả 5 trang |
| `[data-zalo-link]` | Tự bỏ `.hidden`, gắn `cfg.zaloUrl` & bắn `click_zalo` | Cả 5 trang |
| `[data-menu-toggle]`, `[data-mobile-nav]` | Đóng mở drawer điều hướng di động (`<= 980px`) | Cả 5 trang |
| `.symptom-tab[data-symptom]` + `#diag-*` | Chuyển đổi nội dung chẩn đoán 5 nhóm lỗi | `index.html` |
| `[data-issue-filter]` + `[data-issue-cat]` | Lọc danh mục 8 lỗi theo nhóm | `cac-loi-thuong-gap.html` |
| `#booking-form`, `#copy-request-btn`, `#form-feedback` | Thu thập form, gửi webhook (nếu có), copy & mở Messenger | `index.html`, `lien-he.html` |

---

## 5. Design Tokens & Breakpoints (`assets/css/main.css`)

- **Bảng màu:** `--ink: #0f2238`, `--ink-muted: #46596e`, `--brand-blue: #0b63b8`, `--action: #d95b00`, `--success: #0d7a43`, `--surface: #ffffff`, `--surface-alt: #f4f7fb`, `--surface-tint: #eaf2fb`, `--border: #d8e2ee`.
- **Breakpoints:**
  - Desktop: `> 980px` (nav ngang đầy đủ, `.desktop-float` hiển thị, `.mobile-sticky-bar` ẩn).
  - Tablet: `768px – 980px` (drawer menu, lưới 2 cột chuyển gọn 1 cột cho hero/diagnosis).
  - Mobile: `<= 767px` (`.desktop-float` ẩn, `.mobile-sticky-bar` cố định đáy màn hình, footer tự tăng `padding-bottom: 84px` để không bị che nội dung).
