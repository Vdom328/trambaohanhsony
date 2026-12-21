(function () {
  const cfg = window.SITE_CONFIG || {};
  const messengerUrl = cfg.messengerUrl || "https://m.me/61597737516080";
  const fanpageUrl = cfg.fanpageUrl || "https://www.facebook.com/profile.php?id=61597737516080";
  const hasHotline = Boolean(cfg.hotlineTel && cfg.hotlineDisplay);

  // 1. Viewport responsiveness matching 420px mobile / 960px desktop canvas
  function applyViewportScale() {
    const vp = document.getElementById("viewport");
    if (!vp) return;
    const sw = window.screen.width || window.innerWidth;
    if (sw < 768) {
      const scale = Math.min(sw / 420, 1.5);
      vp.setAttribute("content", `width=420, initial-scale=${scale.toFixed(4)}, user-scalable=yes`);
    } else {
      vp.setAttribute("content", "width=device-width, initial-scale=1");
    }
  }
  applyViewportScale();

  // 2. Hydrate dynamic Hotline / Messenger / Zalo labels & actions
  const primaryLabel = hasHotline ? cfg.hotlineDisplay : "NHẮN TƯ VẤN";
  const primaryHref = hasHotline ? `tel:${cfg.hotlineTel}` : messengerUrl;
  const zaloHref = cfg.zaloUrl || messengerUrl;

  ["#BUTTON_TEXT26 .ladi-headline", "#HEADLINE141 .ladi-headline"].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = primaryLabel;
  });

  const footerHotline = document.querySelector("#HEADLINE117 .ladi-headline");
  if (footerHotline) {
    footerHotline.innerHTML = hasHotline
      ? `Hotline: <a href="tel:${cfg.hotlineTel}" style="color:inherit;text-decoration:none;">${cfg.hotlineDisplay}</a>`
      : `Fanpage: <a href="${fanpageUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">Sửa Tivi Tại Nhà Minh Nhật</a>`;
  }

  function openContactAction() {
    if (hasHotline) {
      window.location.href = primaryHref;
    } else {
      window.open(messengerUrl, "_blank", "noopener,noreferrer");
    }
  }

  // Wire call/consult buttons & floating pill
  ["#BUTTON26", "#BUTTON40", "#BUTTON36", "#BUTTON5", "#BUTTON31", "#BOX68", "#SHAPE6", "#HEADLINE141"].forEach((sel) => {
    const el = document.querySelector(sel);
    if (!el) return;
    if (el.tagName === "A") {
      el.setAttribute("href", primaryHref);
      if (hasHotline) el.removeAttribute("target");
    }
    el.style.cursor = "pointer";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openContactAction();
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openContactAction();
      }
    });
  });

  // Floating Zalo / Messenger button
  const shape5 = document.querySelector("#SHAPE5");
  if (shape5) {
    if (shape5.tagName === "A") shape5.setAttribute("href", zaloHref);
    shape5.style.cursor = "pointer";
    shape5.setAttribute("role", "button");
    shape5.setAttribute("tabindex", "0");
    shape5.setAttribute("aria-label", cfg.zaloUrl ? "Nhắn Zalo" : "Nhắn Messenger");
    const openZaloOrMsg = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      window.open(zaloHref, "_blank", "noopener,noreferrer");
    };
    shape5.addEventListener("click", openZaloOrMsg);
    shape5.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openZaloOrMsg();
      }
    });
  }

  // Smooth scroll navigation buttons
  const btnWarranty = document.querySelector("#BUTTON37");
  if (btnWarranty) {
    btnWarranty.setAttribute("href", "#SECTION27");
    btnWarranty.removeAttribute("target");
    btnWarranty.style.cursor = "pointer";
    btnWarranty.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("SECTION27");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  const headContact = document.querySelector("#HEADLINE142");
  if (headContact) {
    headContact.setAttribute("href", "#SECTION150");
    headContact.removeAttribute("target");
    headContact.style.cursor = "pointer";
    headContact.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("SECTION150");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 3. Interactive 7-item Accordion (SECTION27) matching LadiPage collapse behavior
  const accordionPairs = [
    { menu: "ACCORDION_MENU11", content: "ACCORDION_CONTENT10", shape: "ACCORDION_SHAPE62" },
    { menu: "ACCORDION_MENU13", content: "ACCORDION_CONTENT12", shape: "ACCORDION_SHAPE63" },
    { menu: "ACCORDION_MENU15", content: "ACCORDION_CONTENT14", shape: "ACCORDION_SHAPE64" },
    { menu: "ACCORDION_MENU17", content: "ACCORDION_CONTENT16", shape: "ACCORDION_SHAPE65" },
    { menu: "ACCORDION_MENU23", content: "ACCORDION_CONTENT22", shape: "ACCORDION_SHAPE68" },
    { menu: "ACCORDION_MENU27", content: "ACCORDION_CONTENT26", shape: "ACCORDION_SHAPE70" },
    { menu: "ACCORDION_MENU29", content: "ACCORDION_CONTENT28", shape: "ACCORDION_SHAPE71" }
  ];

  const PLUS_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 24 24" fill="#000"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"></path></svg>';
  const MINUS_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 24 24" fill="#000"><path d="M19,13H5V11H19V13Z"></path></svg>';

  const section27 = document.getElementById("SECTION27");
  const baseSection27Height = section27 ? section27.offsetHeight : 534;

  function relayoutAccordions() {
    const isMobile = window.innerWidth <= 767;
    const itemStarts = accordionPairs.map((p) => document.getElementById(p.menu));
    // Reset to CSS default top first to compute cleanly
    let extraOffset = 0;
    accordionPairs.forEach((pair) => {
      const menuEl = document.getElementById(pair.menu);
      const contentEl = document.getElementById(pair.content);
      const shapeEl = document.getElementById(pair.shape);
      if (!menuEl || !contentEl) return;

      if (!menuEl.dataset.baseTopDesktop) {
        menuEl.dataset.baseTopDesktop = String(parseFloat(getComputedStyle(menuEl).top) || 0);
      }
      const isOpen = contentEl.classList.contains("is-open");
      menuEl.style.transform = extraOffset ? `translateY(${extraOffset}px)` : "";

      if (isOpen) {
        contentEl.classList.remove("ladi-hidden");
        contentEl.style.display = "block";
        contentEl.style.position = "absolute";
        contentEl.style.height = "auto";
        contentEl.style.transform = extraOffset ? `translateY(${extraOffset}px)` : "";
        const contentBox = contentEl.querySelector(".ladi-paragraph");
        const measuredH = contentBox ? contentBox.scrollHeight + (isMobile ? 28 : 34) : 140;
        contentEl.style.height = measuredH + "px";
        extraOffset += measuredH + 8;
        if (shapeEl) {
          const box = shapeEl.querySelector(".ladi-shape");
          if (box) box.innerHTML = MINUS_SVG;
        }
      } else {
        contentEl.classList.add("ladi-hidden");
        contentEl.style.display = "none";
        contentEl.style.transform = "";
        if (shapeEl) {
          const box = shapeEl.querySelector(".ladi-shape");
          if (box) box.innerHTML = PLUS_SVG;
        }
      }
    });

    if (section27) {
      section27.style.height = extraOffset ? `${baseSection27Height + extraOffset}px` : "";
    }
  }

  accordionPairs.forEach((pair) => {
    const menuEl = document.getElementById(pair.menu);
    const contentEl = document.getElementById(pair.content);
    if (!menuEl || !contentEl) return;
    menuEl.style.cursor = "pointer";
    menuEl.setAttribute("role", "button");
    menuEl.setAttribute("tabindex", "0");
    menuEl.setAttribute("aria-expanded", "false");

    const toggle = () => {
      const willOpen = !contentEl.classList.contains("is-open");
      accordionPairs.forEach((other) => {
        const c = document.getElementById(other.content);
        const m = document.getElementById(other.menu);
        if (c) c.classList.remove("is-open");
        if (m) m.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        contentEl.classList.add("is-open");
        menuEl.setAttribute("aria-expanded", "true");
      }
      relayoutAccordions();
    };

    menuEl.addEventListener("click", toggle);
    menuEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Render initial '+' icons on all 7 accordion rows immediately
  relayoutAccordions();

  // 4. Interactive Booking Modal triggered by BUTTON38 ("ĐẶT LỊCH SỬA CHỮA")
  const modal = document.getElementById("booking-modal");
  const modalClose = document.getElementById("booking-modal-close");
  const modalForm = document.getElementById("quick-booking-form");
  const modalFeedback = document.getElementById("quick-booking-feedback");
  const btnBook = document.querySelector("#BUTTON38");

  function openModal() {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (btnBook) {
    btnBook.setAttribute("href", "#dat-lich");
    btnBook.removeAttribute("target");
    btnBook.style.cursor = "pointer";
    btnBook.setAttribute("role", "button");
    btnBook.setAttribute("tabindex", "0");
    btnBook.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    });
  }
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  if (modalForm) {
    modalForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const district = (document.getElementById("qb-district") || {}).value || "Hà Nội";
      const size = (document.getElementById("qb-size") || {}).value || "55 inch";
      const issue = (document.getElementById("qb-issue") || {}).value || "Cần kiểm tra tivi";
      const note = ((document.getElementById("qb-note") || {}).value || "").trim();
      const msg = [
        "Chào Sửa Tivi Tại Nhà Minh Nhật, mình cần đặt lịch sửa tivi:",
        `- Khu vực: ${district}, Hà Nội`,
        `- Kích thước: ${size}`,
        `- Tình trạng: ${issue}`,
        note ? `- Ghi chú: ${note}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(msg);
        }
      } catch (_) {}

      if (modalFeedback) {
        modalFeedback.style.display = "block";
        modalFeedback.textContent =
          "Đã sao chép yêu cầu đặt lịch và đang mở Messenger — bạn chỉ cần dán (Ctrl+V) rồi gửi để kỹ thuật Minh Nhật phản hồi ngay.";
      }
      window.open(messengerUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
