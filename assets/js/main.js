(function () {
  const cfg = window.SITE_CONFIG || {};
  const tracking = cfg.tracking || {};

  /* ========================================================================
     1. Plug-and-Play Ads & Analytics Tracking (Meta Pixel, GA4, GTM)
     ======================================================================== */
  function initTracking() {
    if (tracking.metaPixelId && !window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", tracking.metaPixelId);
      window.fbq("track", "PageView");
    }

    if (tracking.ga4MeasurementId && !window.gtag) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tracking.ga4MeasurementId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", tracking.ga4MeasurementId);
    }

    if (tracking.gtmId && !window._gtmLoaded) {
      window._gtmLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tracking.gtmId)}`;
      document.head.appendChild(s);
    }
  }

  function trackEvent(eventName, metaEvent, params) {
    const payload = Object.assign({ page_path: window.location.pathname }, params || {});
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
    }
    if (typeof window.fbq === "function" && metaEvent) {
      window.fbq("track", metaEvent, payload);
    }
  }

  initTracking();

  /* ========================================================================
     2. Hydrate Contact Links from SITE_CONFIG
     ======================================================================== */
  document.querySelectorAll("[data-messenger-link]").forEach((el) => {
    if (cfg.messengerUrl) el.href = cfg.messengerUrl;
    el.addEventListener("click", () => trackEvent("click_messenger", "Contact", { channel: "messenger" }));
  });

  document.querySelectorAll("[data-fanpage-link]").forEach((el) => {
    if (cfg.fanpageUrl) el.href = cfg.fanpageUrl;
  });

  if (cfg.hotlineTel && cfg.hotlineDisplay) {
    document.querySelectorAll("[data-hotline-row]").forEach((el) => el.classList.remove("hidden"));
    document.querySelectorAll("[data-hotline-link]").forEach((el) => {
      el.href = "tel:" + cfg.hotlineTel;
      el.classList.remove("hidden");
      el.addEventListener("click", () => trackEvent("click_call", "Contact", { channel: "phone" }));
    });
    document.querySelectorAll("[data-hotline-text]").forEach((el) => {
      el.textContent = cfg.hotlineDisplay;
    });
    document.querySelectorAll("[data-msb-primary]").forEach((el) => {
      el.href = "tel:" + cfg.hotlineTel;
      el.removeAttribute("target");
      el.textContent = "Gọi " + cfg.hotlineDisplay;
    });
  }

  if (cfg.zaloUrl) {
    document.querySelectorAll("[data-zalo-link]").forEach((el) => {
      el.href = cfg.zaloUrl;
      el.classList.remove("hidden");
      el.addEventListener("click", () => trackEvent("click_zalo", "Contact", { channel: "zalo" }));
    });
  }

  if (cfg.address) {
    document.querySelectorAll("[data-address-text]").forEach((el) => {
      el.textContent = cfg.address;
    });
  }

  if (cfg.email) {
    document.querySelectorAll("[data-email-row]").forEach((el) => el.classList.remove("hidden"));
    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = cfg.email;
      if (el.tagName === "A") el.href = "mailto:" + cfg.email;
    });
  }

  /* ========================================================================
     3. Mobile Navigation Drawer
     ======================================================================== */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      mobileNav.classList.toggle("open", !expanded);
    });
  }

  /* ========================================================================
     4. Interactive Symptom Diagnosis (index.html)
     ======================================================================== */
  const symptoms = {
    backlight: {
      title: "Tivi có tiếng nhưng mất hình, màn hình tối đen hoặc bị tối góc",
      summary:
        "Lỗi phổ biến nhất trên tivi LED/Smart TV dùng từ 3–5 năm. Phần lớn trường hợp chỉ hỏng thanh đèn LED nền chứ không phải hỏng tấm nền màn hình.",
      cause: "Cháy thanh LED nền, suy giảm mạch driver LED hoặc lỏng cáp tín hiệu lên bo T-con.",
      action:
        "Bật tivi rồi lấy đèn pin điện thoại soi sát mặt màn hình: nếu thấy hình mờ chạy bên trong thì chỉ cần thay bộ LED nền. Nên tắt nguồn, tránh cố bật đi bật lại.",
      onsite: "Thường hoàn thiện ngay tại nhà trong 60–90 phút, không cần mang tivi đi.",
      warranty: "Thay đồng bộ thanh LED mới đúng mã model, bảo hành 6–12 tháng."
    },
    power: {
      title: "Tivi không lên nguồn hoặc nháy đèn đỏ theo nhịp (2, 3, 4, 6 nhịp)",
      summary:
        "Gặp nhiều sau đợt trời nồm ẩm Hà Nội hoặc điện lưới dao động. Đèn nguồn nháy đỏ theo số nhịp cố định là mã tự chẩn đoán trên tivi Sony Bravia.",
      cause: "Tụ nguồn phồng/khô, chập IC bo nguồn, quá dòng mạch LED nền (6 nhịp) hoặc lỗi bo chính.",
      action:
        "Rút phích cắm điện 10 phút rồi cắm thử 1 lần. Nếu vẫn nháy đèn đỏ, đếm số nhịp nháy và rút điện để tránh chập lan.",
      onsite: "Đo kiểm bo nguồn trực tiếp tại nhà, ưu tiên phục hồi bo zin nếu còn ổn định.",
      warranty: "Bảo hành hạng mục sửa/thay bo nguồn 6–12 tháng bằng phiếu rõ ràng."
    },
    screen: {
      title: "Màn hình bị kẻ sọc ngang, sọc dọc, chồng hình hoặc nhảy ảnh",
      summary:
        "Ban đầu thường chỉ xuất hiện 1–2 đường sọc mảnh hoặc nhân đôi hình sau 15–20 phút xem. Kiểm tra sớm giúp tăng tỷ lệ xử lý giữ lại màn hình gốc.",
      cause: "Ẩm/nước lau kính chảy xuống mép dưới màn hình, oxy hóa tab/mạch gỗ hoặc lỏng cáp LVDS.",
      action:
        "Không xịt dung dịch trực tiếp lên mặt màn hình và không gõ khung máy. Chụp ảnh màn hình lúc đang lỗi để kỹ thuật đánh giá trước.",
      onsite: "Đo kiểm cáp và bo T-con tận nhà; báo rõ tỷ lệ bền trước khi thao tác.",
      warranty: "Bảo hành 3–6 tháng cho hạng mục xử lý cáp/bo T-con, 6–12 tháng khi thay màn mới."
    },
    software: {
      title: "Tivi treo logo khởi động, không kết nối Wi-Fi hoặc mất YouTube",
      summary:
        "Tivi lên sáng nhưng đứng mãi ở màn hình khởi động, tự khởi động lại liên tục hoặc không quét được mạng Wi-Fi dù điện thoại vẫn vào bình thường.",
      cause: "Lỗi bộ nhớ eMMC/chip nhớ trên bo chính hoặc hỏng module Wi-Fi/Bluetooth tích hợp.",
      action: "Thử khởi động lại router Wi-Fi hoặc cắm thử dây mạng LAN. Tránh rút cắm nguồn dồn dập khi máy treo logo.",
      onsite: "Kiểm tra nạp lại phần mềm chuẩn hoặc thay card Wi-Fi/bo chính ngay tại nhà.",
      warranty: "Bảo hành 6 tháng đối với bo mạch và module thay thế."
    },
    replace: {
      title: "Tivi bị nứt vỡ màn hình hoặc cần báo giá thay màn / bo mạch",
      summary:
        "Với tivi va đập vỡ mặt kính hiển thị (32–85 inch), kỹ thuật tra đúng mã panel theo tem model phía sau lưng máy để bạn so sánh rõ chi phí thay màn với mua máy mới.",
      cause: "Va chạm vật lý nứt vỡ tấm nền LCD/LED/OLED hoặc chập cháy nặng do sét đánh/nước vào.",
      action: "Chụp ảnh tem model phía sau lưng tivi (ví dụ KD-55X..., KDL-43W...) gửi tin nhắn để nhận báo giá ngay.",
      onsite: "Hỗ trợ giao lắp, kiểm tra hiển thị trực tiếp tại nhà ở 12 quận Hà Nội.",
      warranty: "Màn hình đúng mã tương thích, ghi rõ bảo hành 6–12 tháng."
    }
  };

  const tabs = document.querySelectorAll(".symptom-tab");
  const titleEl = document.getElementById("diag-title");
  const summaryEl = document.getElementById("diag-summary");
  const causeEl = document.getElementById("diag-cause");
  const actionEl = document.getElementById("diag-action");
  const onsiteEl = document.getElementById("diag-onsite");
  const warrantyEl = document.getElementById("diag-warranty");
  const symptomSelect = document.getElementById("symptom-select");

  function renderSymptom(key) {
    const item = symptoms[key];
    if (!item || !titleEl) return;
    titleEl.textContent = item.title;
    summaryEl.textContent = item.summary;
    causeEl.textContent = item.cause;
    actionEl.textContent = item.action;
    onsiteEl.textContent = item.onsite;
    warrantyEl.textContent = item.warranty;
    tabs.forEach((btn) => btn.setAttribute("aria-selected", btn.dataset.symptom === key ? "true" : "false"));
    if (symptomSelect) symptomSelect.value = key;
  }

  tabs.forEach((btn) => btn.addEventListener("click", () => renderSymptom(btn.dataset.symptom)));

  /* ========================================================================
     5. Filterable Issue Catalog (cac-loi-thuong-gap.html)
     ======================================================================== */
  const filterBtns = document.querySelectorAll("[data-issue-filter]");
  const issueCards = document.querySelectorAll("[data-issue-cat]");
  if (filterBtns.length && issueCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.issueFilter;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        issueCards.forEach((card) => {
          card.classList.toggle("hidden", !(cat === "all" || card.dataset.issueCat === cat));
        });
      });
    });
  }

  /* ========================================================================
     6. Booking Form (Optional Webhook + Clipboard + Messenger Handoff)
     ======================================================================== */
  const form = document.getElementById("booking-form");
  const feedback = document.getElementById("form-feedback");
  const copyBtn = document.getElementById("copy-request-btn");

  function collectFormPayload() {
    const name = ((document.getElementById("name-input") || {}).value || "").trim();
    const phone = ((document.getElementById("phone-input") || {}).value || "").trim();
    const district = (document.getElementById("district-select") || {}).value || "Hà Nội";
    const size = (document.getElementById("size-select") || {}).value || "49 – 55 inch";
    const symptomLabel =
      symptomSelect && symptomSelect.options[symptomSelect.selectedIndex]
        ? symptomSelect.options[symptomSelect.selectedIndex].text
        : "Cần kiểm tra tivi";
    const note = ((document.getElementById("note-input") || {}).value || "").trim();
    return { name, phone, district, size, symptomLabel, note, sourceUrl: window.location.href };
  }

  function formatMessage(d) {
    const lines = ["Chào Sửa Tivi Tại Nhà Minh Nhật, mình cần tư vấn sửa tivi:"];
    if (d.name) lines.push(`- Khách hàng: ${d.name}`);
    if (d.phone) lines.push(`- Số điện thoại: ${d.phone}`);
    lines.push(`- Khu vực: ${d.district}, Hà Nội`);
    lines.push(`- Kích thước: ${d.size}`);
    lines.push(`- Tình trạng: ${d.symptomLabel}`);
    if (d.note) lines.push(`- Ghi chú thêm: ${d.note}`);
    return lines.join("\n");
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      return false;
    }
    return false;
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = collectFormPayload();
      const msg = formatMessage(data);
      trackEvent("submit_booking_form", "Lead", { district: data.district, symptom: data.symptomLabel });

      if (cfg.formWebhookUrl) {
        try {
          await fetch(cfg.formWebhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
          });
        } catch (_) {}
      }

      const copied = await copyText(msg);
      if (feedback) {
        feedback.classList.remove("hidden");
        feedback.textContent = copied
          ? "Đã ghi nhận & sao chép yêu cầu đặt lịch, đồng thời mở Messenger — bạn chỉ cần dán (Ctrl+V) và gửi để kỹ thuật Minh Nhật phản hồi ngay."
          : "Đang mở khung chat Messenger của Sửa Tivi Tại Nhà Minh Nhật để bạn gửi yêu cầu trực tiếp.";
      }
      if (cfg.messengerUrl) {
        window.open(cfg.messengerUrl, "_blank", "noopener,noreferrer");
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const msg = formatMessage(collectFormPayload());
      const copied = await copyText(msg);
      if (feedback) {
        feedback.classList.remove("hidden");
        feedback.textContent = copied
          ? "Đã sao chép mẫu thông tin sửa tivi — bạn có thể dán gửi qua Messenger hoặc Zalo ngay."
          : msg;
      }
    });
  }
})();
