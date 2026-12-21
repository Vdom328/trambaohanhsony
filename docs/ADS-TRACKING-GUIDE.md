# Hướng Dẫn Gắn Tracking Ads & Thông Tin Liên Hệ

Mọi thông số vận hành quảng cáo (Facebook Ads, Google Ads, GA4, GTM), Webhook nhận lead và Hotline/Zalo đều tập trung duy nhất tại file **`assets/js/config.js`**. Không cần sửa HTML của từng trang.

---

## 1. Cấu hình mẫu trong `assets/js/config.js`

```js
window.SITE_CONFIG = {
  brandName: "Sửa Tivi Tại Nhà Minh Nhật",
  companyName: "Công ty Minh Nhật",
  siteUrl: "https://trambaohanhsony.com",
  city: "Hà Nội",
  hours: "07:30 – 21:30 (Thứ 2 – Chủ nhật)",

  // Điền số thật để tự động bật toàn bộ nút Gọi / Zalo trên 5 trang
  hotlineDisplay: "09xx.xxx.xxx",
  hotlineTel: "09xxxxxxxx",
  zaloUrl: "https://zalo.me/09xxxxxxxx",
  address: "Phục vụ tận nơi 12 quận nội thành & khu vực lân cận Hà Nội",
  email: "",

  fanpageUrl: "https://www.facebook.com/profile.php?id=61597737516080",
  messengerUrl: "https://m.me/61597737516080",

  // Điền ID vào đây — main.js tự động nạp script và gửi sự kiện chuyển đổi
  tracking: {
    metaPixelId: "",      // Ví dụ: "123456789012345"
    ga4MeasurementId: "", // Ví dụ: "G-XXXXXXXXXX"
    gtmId: ""             // Ví dụ: "GTM-XXXXXXX"
  },

  // Tùy chọn: endpoint nhận POST JSON khi khách bấm gửi Form đặt lịch
  formWebhookUrl: ""
};
```

> **Lưu ý:** Nếu đã nạp Meta Pixel hoặc GA4 bên trong GTM (`gtmId`), hãy để trống `metaPixelId` / `ga4MeasurementId` để tránh bắn trùng sự kiện 2 lần.

---

## 2. Bảng sự kiện chuyển đổi tự động (`assets/js/main.js`)

| Hành động người dùng | Sự kiện GA4 / `dataLayer` | Sự kiện Meta Pixel | Tham số gửi kèm |
| --- | --- | --- | --- |
| Tải trang bất kỳ | `page_view` | `PageView` | URL hiện tại |
| Bấm nút Gọi Hotline | `click_call` | `Contact` | `{ channel: "phone", page_path }` |
| Bấm nút Nhắn Messenger | `click_messenger` | `Contact` | `{ channel: "messenger", page_path }` |
| Bấm nút Nhắn Zalo | `click_zalo` | `Contact` | `{ channel: "zalo", page_path }` |
| Bấm gửi Form đặt lịch | `submit_booking_form` | `Lead` | `{ district, symptom, page_path }` |

---

## 3. Quy ước UTM khi chạy Facebook Ads / Google Ads

Đính kèm UTM vào link đích để tách hiệu quả từng nhóm quảng cáo:

- **Ads Messenger / Landing trang chủ:**
  `https://trambaohanhsony.com/?utm_source=facebook&utm_medium=cpc&utm_campaign=sua-tivi-ha-noi&utm_content=nhay-den-do-6-nhip`
- **Ads nhóm bệnh nháy đèn đỏ Sony:**
  `https://trambaohanhsony.com/cac-loi-thuong-gap?utm_source=facebook&utm_medium=cpc&utm_campaign=loi-sony-bravia`

---

## 4. Kiểm tra sau khi gắn Pixel / GA4

1. Mở trang bằng Chrome có cài tiện ích **Meta Pixel Helper** và **Tag Assistant**.
2. Kiểm tra sự kiện `PageView` xuất hiện đúng 1 lần khi tải trang.
3. Bấm thử nút **Nhắn Messenger** và nút **Mở Messenger gửi lịch hẹn** → xác nhận sự kiện `Contact` và `Lead` báo xanh.
4. Xác minh lại trang bằng `node scripts/qa-verify.mjs` trước khi đẩy lên GitHub & Cloudflare Pages.
