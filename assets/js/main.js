(function () {
  const cfg = window.SITE_CONFIG || {};
  const tracking = cfg.tracking || {};
  const rootPrefix = document.documentElement.getAttribute("data-root") || ".";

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
  }

  if (cfg.zaloUrl) {
    document.querySelectorAll("[data-zalo-link]").forEach((el) => {
      if (el.tagName === "A") el.href = cfg.zaloUrl;
      el.classList.remove("hidden");
      if (el.tagName === "A") {
        el.addEventListener("click", () => trackEvent("click_zalo", "Contact", { channel: "zalo" }));
      }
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
     3. Non-Intrusive Collapsible Quick-Contact Capsule (Auto-Injected)
        - Appears ONLY after scrolling > 320px past the top hero
        - Auto-hides when #booking-form or footer is visible (never blocks inputs)
        - Minimizable with 1 click (saved in sessionStorage)
     ======================================================================== */
  function mountContactDock() {
    if (document.querySelector(".contact-dock")) return;

    const hasPhone = Boolean(cfg.hotlineTel && cfg.hotlineDisplay);
    const hasZalo = Boolean(cfg.zaloUrl);
    const bookingHref = document.getElementById("dat-lich")
      ? "#dat-lich"
      : document.getElementById("booking-form")
        ? "#booking-form"
        : `${rootPrefix}/lien-he.html#booking-form`;

    const dock = document.createElement("aside");
    dock.className = "contact-dock";
    dock.setAttribute("aria-label", "Hỗ trợ kỹ thuật nhanh");

    let minimized = false;
    try {
      minimized = sessionStorage.getItem("mn_dock_min") === "1";
    } catch (_) {}
    if (minimized) dock.classList.add("is-minimized");

    const phoneSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    const chatSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
    const calSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    const closeSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    const primaryAction = hasPhone
      ? `<a class="dock-link dock-link-primary" data-dock-call href="tel:${cfg.hotlineTel}">${phoneSvg}<span>${cfg.hotlineDisplay}</span></a>`
      : `<a class="dock-link dock-link-primary" href="${bookingHref}">${calSvg}<span>Đặt lịch thợ</span></a>`;

    const zaloAction = hasZalo
      ? `<a class="dock-link" data-dock-zalo href="${cfg.zaloUrl}" target="_blank" rel="noopener noreferrer">${chatSvg}<span>Zalo</span></a>`
      : "";

    const msgAction = cfg.messengerUrl
      ? `<a class="dock-link" data-dock-msg href="${cfg.messengerUrl}" target="_blank" rel="noopener noreferrer">${chatSvg}<span>Messenger</span></a>`
      : "";

    dock.innerHTML = `
      <div class="dock-items">
        ${primaryAction}
        ${zaloAction}
        ${msgAction}
      </div>
      <button type="button" class="dock-toggle" aria-label="${minimized ? "Mở thanh liên hệ nhanh" : "Thu gọn thanh liên hệ"}" title="Thu gọn / Mở rộng">
        ${minimized ? chatSvg : closeSvg}
      </button>
    `;

    document.body.appendChild(dock);

    const toggleBtn = dock.querySelector(".dock-toggle");
    toggleBtn.addEventListener("click", () => {
      const nextMin = !dock.classList.contains("is-minimized");
      dock.classList.toggle("is-minimized", nextMin);
      toggleBtn.innerHTML = nextMin ? chatSvg : closeSvg;
      toggleBtn.setAttribute("aria-label", nextMin ? "Mở thanh liên hệ nhanh" : "Thu gọn thanh liên hệ");
      try {
        sessionStorage.setItem("mn_dock_min", nextMin ? "1" : "0");
      } catch (_) {}
    });

    const callEl = dock.querySelector("[data-dock-call]");
    if (callEl) callEl.addEventListener("click", () => trackEvent("click_call", "Contact", { channel: "phone_dock" }));
    const zaloEl = dock.querySelector("[data-dock-zalo]");
    if (zaloEl) zaloEl.addEventListener("click", () => trackEvent("click_zalo", "Contact", { channel: "zalo_dock" }));
    const msgEl = dock.querySelector("[data-dock-msg]");
    if (msgEl) msgEl.addEventListener("click", () => trackEvent("click_messenger", "Contact", { channel: "messenger_dock" }));

    function syncScrollVisibility() {
      if (window.scrollY > 320) {
        dock.classList.add("is-visible");
      } else {
        dock.classList.remove("is-visible");
      }
    }
    window.addEventListener("scroll", syncScrollVisibility, { passive: true });
    syncScrollVisibility();

    // Auto-suppress when booking form or footer is in view so it NEVER annoys or blocks inputs
    const targets = [document.getElementById("booking-form"), document.querySelector(".site-footer")].filter(Boolean);
    if ("IntersectionObserver" in window && targets.length) {
      const visibleSet = new Set();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          });
          dock.classList.toggle("is-suppressed", visibleSet.size > 0);
        },
        { threshold: 0.15 }
      );
      targets.forEach((t) => io.observe(t));
    }
  }

  mountContactDock();

  /* ========================================================================
     4. Mobile Navigation Drawer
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
     5. Interactive Symptom Diagnosis (index.html)
     ======================================================================== */
  const symptoms = {
    backlight: {
      title: "Tivi có tiếng nhưng mất hình, màn hình tối đen hoặc bị tối góc",
      summary:
        "Chiếm hơn 40% ca sửa tivi LED/Smart TV sau 3–5 năm sử dụng. Đa số trường hợp tấm nền LCD vẫn còn nguyên, chỉ cháy một số bóng trên thanh LED nền khiến mạch bảo vệ ngắt sáng.",
      cause: "Cháy thanh LED nền, già hóa chóa tản sáng hoặc sụt áp mạch driver cấp nguồn LED.",
      action:
        "Bật tivi, mở một kênh có tiếng rồi bật đèn pin điện thoại soi sát mặt kính: nếu thấy hình ảnh mờ vẫn chuyển động bên trong thì chắc chắn màn hình chưa hỏng, chỉ cần thay bộ LED nền.",
      onsite: "Thay trọn bộ thanh LED mới đúng mã model ngay tại nhà trong 60–90 phút.",
      warranty: "Bảo hành 6–12 tháng bằng tem và phiếu ghi rõ ngày thay."
    },
    power: {
      title: "Tivi không lên nguồn hoặc nháy đèn đỏ theo nhịp (2, 3, 4, 5, 6, 8 nhịp)",
      summary:
        "Tăng mạnh vào mùa nồm ẩm tháng 2–4 tại Hà Nội hoặc sau khi điện lưới chập chờn. Trên tivi Sony Bravia, số nhịp đèn đỏ chớp liên tục trước khi nghỉ là mã tự chẩn đoán vùng mạch lỗi.",
      cause: "Phồng tụ lọc nguồn, chập IC dao động bo nguồn (2 nhịp), quá dòng LED nền (6 nhịp) hoặc lỗi bo chính (3/8 nhịp).",
      action:
        "Đếm chính xác số nhịp đèn đỏ nháy trong 1 chu kỳ, rút phích điện chờ 10 phút rồi cắm thử lại đúng 1 lần. Nếu vẫn nháy đỏ, rút hẳn nguồn để tránh đánh thủng IC công suất.",
      onsite: "Đo kiểm áp nguồn STANDBY 3.3V / 12V trực tiếp tại nhà; sửa hoặc thay bo nguồn chuẩn mã.",
      warranty: "Bảo hành 6–12 tháng đối với hạng mục bo nguồn."
    },
    screen: {
      title: "Màn hình bị kẻ sọc ngang, sọc dọc, chồng hình hoặc nhảy hai hình",
      summary:
        "Thường bắt đầu bằng vài đường chỉ mảnh hoặc nháy chồng ảnh sau khi bật nóng máy 15–20 phút. Kiểm tra sớm khi mạch tab chưa cháy đen giúp giữ lại được màn hình gốc.",
      cause: "Hơi ẩm hoặc nước lau kính chảy xuống khe dưới màn hình gây oxy hóa tab COF/mạch gỗ, hoặc lỗi bo T-con.",
      action:
        "Tuyệt đối không xịt nước lau kính trực tiếp lên mặt tivi và không ấn tay vào viền dưới màn hình. Chụp lại ảnh lúc màn đang bị sọc gửi kỹ thuật xem trước.",
      onsite: "Đo áp VGH/VGL trên bo T-con và cáp LVDS tại nhà; báo rõ tỷ lệ bền trước khi làm.",
      warranty: "Bảo hành 3–6 tháng cho xử lý T-con/cáp; 6–12 tháng nếu thay màn mới."
    },
    software: {
      title: "Tivi treo logo khởi động, tự khởi động lại hoặc mất kết nối Wi-Fi",
      summary:
        "Tivi Sony Android/Google TV đứng ở chữ SONY hoặc 4 vòng tròn xoay mãi không vào màn hình chính, hoặc mục Wi-Fi bị mờ không quét được mạng gia đình.",
      cause: "Lỗi phân vùng bộ nhớ eMMC trên bo chính sau cập nhật OTA hoặc hỏng module Wi-Fi/Bluetooth rời.",
      action: "Rút dây nguồn và giữ nút nguồn cứng sau lưng tivi 15 giây khi cắm lại. Không rút cắm điện liên tục làm lỗi nặng chip nhớ.",
      onsite: "Nạp lại firmware chuẩn, thay chip eMMC/bo chính hoặc thay card Wi-Fi tại nhà trong 45–60 phút.",
      warranty: "Bảo hành 6 tháng cho bo chính và module Wi-Fi thay thế."
    },
    replace: {
      title: "Tivi bị nứt vỡ màn hình trong, chảy mực đen hoặc cần báo giá thay panel",
      summary:
        "Khi bề mặt hiển thị có vết nứt chân chim hoặc mảng đen loang rộng do trẻ nhỏ ném đồ vật vào, tấm kính tinh thể lỏng không thể hàn hay ép lại mà cần thay đúng mã panel.",
      cause: "Tác động ngoại lực làm vỡ lớp kính LCD/OLED bên trong hoặc chập cháy đứt tab màn hình.",
      action: "Chụp rõ tem bạc phía sau lưng tivi (ghi mã Model như KD-55X80K, XR-65X90K, KDL-43W800C) để tra đúng giá panel và so sánh với mua tivi mới.",
      onsite: "Hỗ trợ lắp đặt, cân chỉnh và test điểm chết màn hình trực tiếp tại nhà ở Hà Nội.",
      warranty: "Màn hình mới đúng mã tương thích, bảo hành 6–12 tháng."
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
     6. Filterable Issue Catalog & Filterable Blog Hub
     ======================================================================== */
  function bindFilterGroup(btnSelector, cardSelector, btnAttr, cardAttr) {
    const btns = document.querySelectorAll(btnSelector);
    const cards = document.querySelectorAll(cardSelector);
    if (!btns.length || !cards.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute(btnAttr);
        btns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        cards.forEach((card) => {
          card.classList.toggle("hidden", !(cat === "all" || card.getAttribute(cardAttr) === cat));
        });
      });
    });
  }

  bindFilterGroup("[data-issue-filter]", "[data-issue-cat]", "data-issue-filter", "data-issue-cat");
  bindFilterGroup("[data-blog-filter]", "[data-blog-cat]", "data-blog-filter", "data-blog-cat");

  /* ========================================================================
     7. Booking Form (Optional Webhook + Clipboard + Messenger Handoff)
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
    const lines = ["Chào Sửa Tivi Tại Nhà Minh Nhật, mình cần kiểm tra tivi tại nhà:"];
    if (d.name) lines.push(`- Khách hàng: ${d.name}`);
    if (d.phone) lines.push(`- Số điện thoại: ${d.phone}`);
    lines.push(`- Khu vực: ${d.district}, Hà Nội`);
    lines.push(`- Kích thước: ${d.size}`);
    lines.push(`- Biểu hiện: ${d.symptomLabel}`);
    if (d.note) lines.push(`- Model / Ghi chú: ${d.note}`);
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
          ? "Đã sao chép thông tin đặt lịch và mở Messenger. Bạn dán (Ctrl+V) tin nhắn để kỹ thuật viên quận gần nhất phản hồi ngay."
          : "Đang mở khung chat Messenger chính thức của Sửa Tivi Tại Nhà Minh Nhật để tiếp nhận lịch hẹn.";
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
          ? "Đã sao chép mẫu thông tin sửa tivi. Bạn có thể dán gửi qua Messenger hoặc Zalo ngay."
          : msg;
      }
    });
  }
})();
