/**
 * Cau hinh tap trung duy nhat cho website Sua Tivi Tai Nha Minh Nhat.
 * Cap nhat tai day de tu dong dong bo Hotline, Zalo, Dia chi, Pixel/GA4 va Webhook tren toan bo cac trang & Blog.
 */
window.SITE_CONFIG = {
  brandName: "Sửa Tivi Tại Nhà Minh Nhật",
  shortBrand: "Minh Nhật Kỹ Thuật Tivi",
  companyName: "Công ty Minh Nhật",
  siteUrl: "https://trambaohanhsony.com",
  city: "Hà Nội",
  hours: "07:30 – 21:30 (Thứ 2 – Chủ nhật)",

  // Thong tin lien he thuc te (bo trong neu chua gan; khi dien so that, nut Goi & Zalo tu dong kich hoat tel: / zalo.me)
  hotlineDisplay: "", // Vi du: "0912.345.678"
  hotlineTel: "",     // Vi du: "0912345678"
  zaloUrl: "",        // Vi du: "https://zalo.me/0912345678"
  address: "Phục vụ tận nơi 12 quận nội thành & khu vực lân cận Hà Nội",
  email: "",

  // Kenh Facebook chinh thuc
  fanpageUrl: "https://www.facebook.com/profile.php?id=61597737516080",
  messengerUrl: "https://m.me/61597737516080",

  // Ads & Analytics Tracking (dien ID vao la tu dong nap & ban su kien chuyen doi)
  tracking: {
    metaPixelId: "",      // Vi du: "123456789012345"
    ga4MeasurementId: "", // Vi du: "G-XXXXXXXXXX"
    gtmId: ""             // Vi du: "GTM-XXXXXXX"
  },

  // Webhook tuy chon de nhan lead form (Cloudflare Worker / Telegram / Google Apps Script)
  formWebhookUrl: ""
};
