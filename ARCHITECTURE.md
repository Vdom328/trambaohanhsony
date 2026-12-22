# ARCHITECTURE.md — Kiến Trúc & Sơ Đồ Hệ Thống

Tài liệu mô tả cấu trúc 14 trang (6 trang chính + 8 chuyên đề Blog kỹ thuật), hệ thống UI/UX đồng nhất, thanh liên hệ thu gọn thông minh và luồng SEO/AEO/GEO + Ads Tracking của `trambaohanhsony.com`.

---

## 1. Cấu trúc thư mục chuẩn

```text
trambaohanhsony/
├── index.html                  # Trang chủ (Hero, Bàn chẩn đoán, Ảnh linh kiện thật, Mã nháy Sony, Bảng giá, Blog nổi bật, Form, FAQ)
├── cac-loi-thuong-gap.html     # Bộ lọc 8 lỗi thường gặp + liên kết chéo sang từng bài Blog chuyên sâu
├── quy-trinh-bao-hanh.html     # Quy trình 6 bước & bảng thời hạn / điều kiện bảo hành 3–12 tháng
├── blog.html                   # Chuyên mục Blog kỹ thuật (lọc theo 3 cụm chủ đề SEO/AEO/GEO)
├── ve-chung-toi.html           # Giới thiệu Công ty Minh Nhật & 4 nguyên tắc làm nghề
├── lien-he.html                # Kênh liên hệ chính thức, 12 quận Hà Nội & phiếu đặt lịch
├── blog/                       # 8 bài viết kỹ thuật chuyên sâu (sinh đồng bộ từ scripts/build-blog.mjs)
│   ├── tivi-sony-nhay-den-do-6-nhip.html
│   ├── bang-ma-loi-nhay-den-do-tivi-sony.html
│   ├── tivi-co-tieng-nhung-mat-hinh.html
│   ├── man-hinh-tivi-bi-soc-ngang-soc-doc.html
│   ├── tivi-sony-treo-logo-khong-vao-duoc-youtube-wifi.html
│   ├── tivi-khong-len-nguon-mua-nom-am-ha-noi.html
│   ├── co-nen-thay-man-hinh-tivi-bi-vo-khong.html
│   └── kinh-nghiem-goi-tho-sua-tivi-tai-nha-ha-noi.html
├── assets/
│   ├── css/main.css            # Hệ thống thiết kế Obsidian Slate + Mineral Paper + Precision Cobalt
│   ├── js/config.js            # Cấu hình tập trung duy nhất (Hotline, Zalo, Fanpage, Pixel/GA4/GTM, Webhook)
│   ├── js/main.js              # Tracking, Hydrate liên hệ, Contact Dock thông minh, Chẩn đoán, Filter, Form
│   └── images/                 # 100% ảnh chụp máy ảnh thực tế nén WebP + vector logo.svg + og-cover.jpg
├── llms.txt                    # Hồ sơ dữ liệu GEO cho AI Search (gồm cả 6 trang + 8 bài Blog)
├── robots.txt                  # Mở quyền index cho Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot
├── sitemap.xml                 # 14 clean URL đồng bộ với canonical
├── docs/                       # Hướng dẫn SEO/AEO/GEO & gắn Ads Tracking
└── scripts/
    ├── build-blog.mjs          # Trình sinh 8 trang blog/*.html đồng bộ tuyệt đối menu & JSON-LD
    └── qa-verify.mjs           # Kiểm thử Playwright tự động 14 trang × 3 viewport + quét toàn bộ link nội bộ
```

---

## 2. Sơ đồ liên kết điều hướng & cụm nội dung (Hub & Spoke)

```mermaid
flowchart TD
  Nav["Header Menu 6 mục + Quick-Nav Strip Mobile"]
  Home["index.html (Trang chủ)"]
  Issues["cac-loi-thuong-gap.html (8 nhóm bệnh)"]
  Process["quy-trinh-bao-hanh.html (Quy trình & BH)"]
  BlogHub["blog.html (Hub 8 bài chuyên sâu)"]
  About["ve-chung-toi.html (Về Minh Nhật)"]
  Contact["lien-he.html (Đặt lịch 12 quận)"]

  subgraph Cluster1["Cụm Mã lỗi & Nguồn Sony"]
    B1["tivi-sony-nhay-den-do-6-nhip.html"]
    B2["bang-ma-loi-nhay-den-do-tivi-sony.html"]
    B5["tivi-sony-treo-logo-khong-vao-duoc-youtube-wifi.html"]
  end

  subgraph Cluster2["Cụm Màn hình & LED nền"]
    B3["tivi-co-tieng-nhung-mat-hinh.html"]
    B4["man-hinh-tivi-bi-soc-ngang-soc-doc.html"]
    B7["co-nen-thay-man-hinh-tivi-bi-vo-khong.html"]
  end

  subgraph Cluster3["Cụm Kinh nghiệm & Mùa nồm Hà Nội"]
    B6["tivi-khong-len-nguon-mua-nom-am-ha-noi.html"]
    B8["kinh-nghiem-goi-tho-sua-tivi-tai-nha-ha-noi.html"]
  end

  Nav --> Home & Issues & Process & BlogHub & About & Contact
  BlogHub --> Cluster1 & Cluster2 & Cluster3
  Issues --> Cluster1 & Cluster2
  Cluster1 & Cluster2 & Cluster3 --> Contact
```

---

## 3. Sơ đồ hành vi thanh liên hệ thông minh (`.contact-dock`)

```mermaid
stateDiagram-v2
  [*] --> HiddenAtTop: Tải trang (scrollY <= 320px)
  HiddenAtTop --> VisibleCapsule: Cuộn qua Hero (scrollY > 320px)
  VisibleCapsule --> HiddenAtTop: Cuộn về đầu trang
  VisibleCapsule --> AutoSuppressed: Gặp #booking-form hoặc .site-footer
  AutoSuppressed --> VisibleCapsule: Cuộn rời vùng Form / Footer
  VisibleCapsule --> MinimizedIcon: Người dùng bấm nút thu gọn (×)
  MinimizedIcon --> VisibleCapsule: Người dùng bấm mở lại
```
