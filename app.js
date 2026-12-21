(function () {
  const cfg = window.SITE_CONFIG || {};

  // 1. Hydrate contact links from config.js
  document.querySelectorAll("[data-messenger-link]").forEach((el) => {
    if (cfg.messengerUrl) el.href = cfg.messengerUrl;
  });

  document.querySelectorAll("[data-fanpage-link]").forEach((el) => {
    if (cfg.fanpageUrl) el.href = cfg.fanpageUrl;
  });

  if (cfg.hotlineTel && cfg.hotlineDisplay) {
    document.querySelectorAll("[data-hotline-row]").forEach((el) => {
      el.classList.remove("hidden");
    });
    document.querySelectorAll("[data-hotline-link]").forEach((el) => {
      el.href = "tel:" + cfg.hotlineTel;
      el.classList.remove("hidden");
    });
    document.querySelectorAll("[data-hotline-text]").forEach((el) => {
      el.textContent = cfg.hotlineDisplay;
    });
  }

  if (cfg.zaloUrl) {
    document.querySelectorAll("[data-zalo-link]").forEach((el) => {
      el.href = cfg.zaloUrl;
      el.classList.remove("hidden");
    });
  }

  if (cfg.address) {
    document.querySelectorAll("[data-address-text]").forEach((el) => {
      el.textContent = cfg.address;
    });
  }

  if (cfg.email) {
    document.querySelectorAll("[data-email-row]").forEach((el) => {
      el.classList.remove("hidden");
    });
    document.querySelectorAll("[data-email-text]").forEach((el) => {
      el.textContent = cfg.email;
      if (el.tagName === "A") el.href = "mailto:" + cfg.email;
    });
  }

  // 2. Mobile navigation toggle
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      mobileNav.classList.toggle("open", !expanded);
    });
  }

  // 3. Interactive symptom diagnosis (Home page)
  const symptoms = {
    backlight: {
      title: "Tivi có tiếng nhưng mất hình, màn hình tối đen hoặc bị tối một góc",
      summary:
        "Đây là lỗi phổ biến nhất trên các dòng tivi LED/Smart TV dùng từ 3–5 năm. Nhiều gia đình tưởng hỏng màn hình nhưng phần lớn trường hợp chỉ lỗi hệ thống đèn LED nền hoặc mạch cấp nguồn cho LED.",
      cause:
        "Cháy thanh LED nền, giảm áp mạch cao áp/driver LED, hoặc đứt đường tín hiệu lên bo T-con.",
      action:
        "Bật tivi rồi lấy đèn pin điện thoại soi sát màn hình: nếu thấy hình ảnh chạy mờ bên trong thì chỉ cần thay bộ LED nền. Nên tắt nguồn, tránh cố bật nhiều lần.",
      onsite: "Thường xử lý gọn ngay tại nhà trong 60–90 phút, không cần mang máy đi.",
      warranty: "Thay đồng bộ thanh LED mới đúng mã máy, bảo hành 6–12 tháng."
    },
    power: {
      title: "Tivi không lên nguồn, bật rất lâu mới lên hoặc nháy đèn đỏ theo nhịp",
      summary:
        "Gặp nhiều sau những đợt trời nồm ẩm ở Hà Nội hoặc lúc điện áp chập chờn. Tivi Sony và các dòng Smart TV thường báo mã lỗi bằng số nhịp nháy đèn đỏ (2 nhịp, 3 nhịp, 4 nhịp hoặc 6 nhịp).",
      cause:
        "Tụ nguồn bị phồng/khô, chập IC nguồn, bảo vệ quá dòng bo nguồn hoặc lỗi chập tải bo chính.",
      action:
        "Rút phích cắm điện để 10 phút rồi cắm lại thử 1 lần. Nếu đèn đỏ vẫn nháy theo nhịp cố định, ghi nhớ số nhịp nháy và rút điện để tránh chập lan.",
      onsite: "Kỹ thuật đo đạc trực tiếp bo nguồn tại nhà, giữ nguyên bo zin nếu còn phục hồi tốt.",
      warranty: "Bảo hành hạng mục sửa/thay bo nguồn 6–12 tháng bằng phiếu rõ ràng."
    },
    screen: {
      title: "Màn hình bị kẻ sọc ngang, sọc dọc, chồng hình hoặc nhảy ảnh",
      summary:
        "Biểu hiện ban đầu có thể chỉ là 1–2 đường sọc mảnh hoặc hình bị nhân đôi sau khi xem 15–20 phút. Càng xử lý sớm khi chưa chập sâu thì khả năng cứu màn càng cao.",
      cause:
        "Ẩm nước vào mép dưới màn hình (thường do xịt nước lau kính trực tiếp), lỏng cáp tín hiệu hoặc lỗi mạch gỗ/tab màn hình.",
      action:
        "Tuyệt đối không xịt dung dịch trực tiếp lên màn hình và không gõ mạnh vào khung máy. Chụp ảnh màn hình đang lỗi để kỹ thuật đánh giá trước.",
      onsite: "Kiểm tra cáp và bo T-con tại nhà; trường hợp cần ép tab hoặc thay màn hình sẽ báo giá trọn gói trước khi nhận.",
      warranty: "Báo rõ tỷ lệ bền trước khi làm, bảo hành 3–12 tháng tùy hạng mục."
    },
    software: {
      title: "Tivi treo logo khi khởi động, không bắt được Wi-Fi hoặc không vào được YouTube",
      summary:
        "Tivi vẫn lên sáng nhưng dừng mãi ở màn hình khởi động, tự khởi động lại liên tục, điều khiển giọng nói không nhận hoặc báo lỗi kết nối mạng dù điện thoại vẫn vào Wi-Fi bình thường.",
      cause:
        "Lỗi bộ nhớ eMMC/chip nhớ trên bo main, lỗi module Wi-Fi/Bluetooth hoặc hỏng bo mạch xử lý chính.",
      action:
        "Thử khởi động lại bộ phát Wi-Fi và kiểm tra bằng dây mạng LAN nếu có. Nếu máy treo logo liên tục, không nên rút cắm điện dồn dập.",
      onsite: "Kiểm tra, nạp lại firmware hoặc thay module Wi-Fi/bo chính ngay tại nhà.",
      warranty: "Bảo hành 6 tháng đối với bo mạch và linh kiện thay thế."
    },
    replace: {
      title: "Tivi bị vỡ màn hình hoặc cần thay thế linh kiện bo mạch đúng mã",
      summary:
        "Với tivi bị va đập nứt vỡ mặt kính hiển thị (từ 32 inch đến 85 inch), kỹ thuật sẽ kiểm tra mã panel phía sau máy để báo chính xác chi phí thay màn mới so với giá mua máy mới giúp bạn dễ cân nhắc.",
      cause:
        "Va chạm vật lý làm vỡ tấm nền LCD/LED/OLED hoặc bo mạch bị chập cháy nặng do sét đánh/nước vào.",
      action:
        "Chụp tem model phía sau lưng tivi (ví dụ KD-55X..., KDL-43W...) gửi qua tin nhắn để nhận báo giá chính xác ngay mà chưa cần tháo máy.",
      onsite: "Hỗ trợ kiểm tra, giao lắp tận nhà tại các quận Hà Nội sau khi chốt mã màn/bo.",
      warranty: "Linh kiện đúng mã tương thích, ghi rõ thời hạn bảo hành từ 6–12 tháng."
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
    tabs.forEach((btn) => {
      const active = btn.dataset.symptom === key;
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (symptomSelect) {
      symptomSelect.value = key;
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => renderSymptom(btn.dataset.symptom));
  });

  // 4. Filterable issue catalog (cac-loi-thuong-gap.html)
  const filterBtns = document.querySelectorAll("[data-issue-filter]");
  const issueCards = document.querySelectorAll("[data-issue-cat]");
  if (filterBtns.length && issueCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.issueFilter;
        filterBtns.forEach((b) =>
          b.setAttribute("aria-pressed", b === btn ? "true" : "false")
        );
        issueCards.forEach((card) => {
          const match = cat === "all" || card.dataset.issueCat === cat;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  // 5. Quick consultation / booking form
  const form = document.getElementById("booking-form");
  const feedback = document.getElementById("form-feedback");
  const copyBtn = document.getElementById("copy-request-btn");

  function buildMessage() {
    const name = ((document.getElementById("name-input") || {}).value || "").trim();
    const phone = ((document.getElementById("phone-input") || {}).value || "").trim();
    const district = (document.getElementById("district-select") || {}).value || "Hà Nội";
    const size = (document.getElementById("size-select") || {}).value || "Chưa rõ kích thước";
    const symptomLabel =
      symptomSelect && symptomSelect.options[symptomSelect.selectedIndex]
        ? symptomSelect.options[symptomSelect.selectedIndex].text
        : "Cần kiểm tra tivi";
    const note = ((document.getElementById("note-input") || {}).value || "").trim();

    let lines = ["Chào Sửa Tivi Tại Nhà Minh Nhật, mình cần tư vấn sửa tivi:"];
    if (name) lines.push(`- Khách hàng: ${name}`);
    if (phone) lines.push(`- Số điện thoại: ${phone}`);
    lines.push(`- Khu vực: ${district}, Hà Nội`);
    lines.push(`- Kích thước: ${size}`);
    lines.push(`- Tình trạng: ${symptomLabel}`);
    if (note) lines.push(`- Ghi chú thêm: ${note}`);
    return lines.join("\n");
  }

  async function copyToClipboard(text) {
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
      const msg = buildMessage();
      const copied = await copyToClipboard(msg);
      if (feedback) {
        feedback.classList.remove("hidden");
        feedback.textContent = copied
          ? "Đã sao chép nội dung yêu cầu của bạn và đang mở khung chat Messenger — bạn chỉ cần dán (Ctrl+V) rồi gửi để kỹ thuật Minh Nhật phản hồi ngay."
          : "Đang mở khung chat Messenger của Sửa Tivi Tại Nhà Minh Nhật để bạn gửi yêu cầu trực tiếp.";
      }
      if (cfg.messengerUrl) {
        window.open(cfg.messengerUrl, "_blank", "noopener,noreferrer");
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const msg = buildMessage();
      const copied = await copyToClipboard(msg);
      if (feedback) {
        feedback.classList.remove("hidden");
        feedback.textContent = copied
          ? "Đã sao chép mẫu thông tin sửa tivi. Bạn có thể dán gửi qua Messenger hoặc Zalo ngay."
          : msg;
      }
    });
  }
})();
