/**
 * XE DU LỊCH HẠO THIÊN — Interactive Landing Page Script
 * Features: GSAP Stagger & Parallax, AOS, Swiper Carousel, Animated Counters,
 * Glassmorphism Quick Booking Form, Checkmark + Confetti Modal, Social Proof Popup.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    initScrollUI();
    initMobileDrawer();
    initAOS();
    initGSAPAnimations();
    initFleetSwiper();
    initCounters();
    initBookingForm();
    initSocialProof();
    initLightbox();
    initPolicyModal();
  });

  /* ==================== 1. STICKY HEADER, PROGRESS BAR & SCROLL TOP ==================== */
  function initScrollUI() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    const sections = Array.from(navLinks)
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${progress}%`;
      if (header) header.classList.toggle("scrolled", scrollY > 36);
      if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", scrollY > 420);

      // Highlight current section in nav
      let currentId = "";
      const offset = scrollY + 140;
      sections.forEach((sec) => {
        if (offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight) {
          currentId = `#${sec.id}`;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === currentId);
      });

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateOnScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ==================== 2. MOBILE NAVIGATION DRAWER ==================== */
  function initMobileDrawer() {
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    const setOpen = (isOpen) => {
      toggle.classList.toggle("open", isOpen);
      drawer.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    };

    toggle.addEventListener("click", () => {
      setOpen(!drawer.classList.contains("open"));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setOpen(false);
      }
    });
  }

  /* ==================== 3. AOS (ANIMATE ON SCROLL) ==================== */
  function initAOS() {
    if (typeof window.AOS !== "undefined") {
      window.AOS.init({
        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 55,
        disable: prefersReducedMotion,
      });
    }
  }

  /* ==================== 4. GSAP HERO STAGGER REVEAL & PARALLAX ==================== */
  function initGSAPAnimations() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;

    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Stagger reveal hero copy
    const staggerEls = document.querySelectorAll(".js-hero-stagger");
    if (staggerEls.length) {
      gsap.from(staggerEls, {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    // Smooth reveal glassmorphism booking card
    const heroForm = document.querySelector(".js-hero-form");
    if (heroForm) {
      gsap.from(heroForm, {
        y: 34,
        opacity: 0,
        scale: 0.97,
        duration: 0.88,
        delay: 0.22,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    // Subtle Hero Parallax on scroll (desktop/tablet)
    const heroParallax = document.getElementById("heroParallax");
    if (heroParallax && typeof window.ScrollTrigger !== "undefined" && window.innerWidth >= 768) {
      gsap.to(heroParallax, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }

  /* ==================== 5. SWIPER.JS FLEET GALLERY CAROUSEL ==================== */
  function initFleetSwiper() {
    if (typeof window.Swiper === "undefined") return;

    new window.Swiper(".fleet-swiper", {
      slidesPerView: 1.12,
      spaceBetween: 18,
      loop: true,
      speed: 650,
      grabCursor: true,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 4200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          },
      pagination: {
        el: ".fleet-pagination",
        clickable: true,
      },
      navigation: {
        prevEl: ".fleet-prev",
        nextEl: ".fleet-next",
      },
      breakpoints: {
        640: {
          slidesPerView: 1.8,
          spaceBetween: 20,
        },
        960: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
      },
    });
  }

  /* ==================== 6. ANIMATED STAT COUNTERS ==================== */
  function initCounters() {
    const counters = document.querySelectorAll(".counter[data-target]");
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute("data-target"), 10) || 0;
      const suffix = el.getAttribute("data-suffix") || "";

      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 1550;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;

        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      window.requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((c) => observer.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ==================== 7. GLASSMORPHISM BOOKING FORM & CONFIRMATION MODAL ==================== */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const pickupInput = document.getElementById("pickupInput");
    const dropoffInput = document.getElementById("dropoffInput");
    const carTypeSelect = document.getElementById("carTypeSelect");
    const phoneInput = document.getElementById("phoneInput");
    const dateInput = document.getElementById("dateInput");
    const timeInput = document.getElementById("timeInput");
    const fareEstimateText = document.getElementById("fareEstimateText");
    const swapBtn = document.getElementById("swapRouteBtn");
    const routePills = document.querySelectorAll(".route-pill");

    const pickupError = document.getElementById("pickupError");
    const dropoffError = document.getElementById("dropoffError");
    const phoneError = document.getElementById("phoneError");

    // Default date = today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayStr = `${yyyy}-${mm}-${dd}`;
    if (dateInput) {
      dateInput.value = todayStr;
      dateInput.min = todayStr;
    }

    // Update live fare hint based on selected route, car type & trip direction
    const updateFareHint = (customPrice) => {
      if (!fareEstimateText) return;
      const tripType = form.querySelector('input[name="tripType"]:checked')?.value || "Một chiều";
      const car = carTypeSelect?.value || "";

      if (car.includes("Gửi hàng")) {
        fareEstimateText.textContent = "200K / kiện (Giao hỏa tốc)";
        return;
      }

      if (car.includes("16 chỗ")) {
        fareEstimateText.textContent = "Báo giá ưu đãi đoàn • Gọi 0338.140.041";
        return;
      }

      const routeText = `${pickupInput.value} ${dropoffInput.value}`.toLowerCase();
      let basePrice = customPrice || "";

      if (!basePrice) {
        if (routeText.includes("hạ long") && routeText.includes("hà nội")) {
          basePrice = "450K – 500K";
        } else if (routeText.includes("hạ long") && routeText.includes("hải phòng")) {
          basePrice = "250K – 300K";
        } else if (routeText.includes("hải phòng") && routeText.includes("hà nội")) {
          basePrice = "400K – 450K";
        } else {
          basePrice = "Rẻ hơn thị trường 30–50%";
        }
      }

      fareEstimateText.textContent =
        tripType === "Hai chiều"
          ? `${basePrice} (Ưu đãi thêm khứ hồi!)`
          : `${basePrice} / ghế ghép`;
    };

    // Route quick-fill chips
    routePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        routePills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        pickupInput.value = pill.dataset.from || "";
        dropoffInput.value = pill.dataset.to || "";
        clearError(pickupInput, pickupError);
        clearError(dropoffInput, dropoffError);
        updateFareHint(pill.dataset.price);
      });
    });

    // Swap pickup <-> dropoff
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        const tmp = pickupInput.value;
        pickupInput.value = dropoffInput.value;
        dropoffInput.value = tmp;
        updateFareHint();
      });
    }

    // Listen to tripType / carType / route edits
    form.querySelectorAll('input[name="tripType"]').forEach((radio) => {
      radio.addEventListener("change", () => updateFareHint());
    });
    if (carTypeSelect) {
      carTypeSelect.addEventListener("change", () => updateFareHint());
    }
    [pickupInput, dropoffInput].forEach((inp) => {
      inp?.addEventListener("input", () => {
        clearError(inp, inp === pickupInput ? pickupError : dropoffError);
        updateFareHint();
      });
    });
    phoneInput?.addEventListener("input", () => clearError(phoneInput, phoneError));

    // Pricing card & Vehicle tier quick-select buttons
    const focusBookingCard = () => {
      const target = document.getElementById("dat-xe");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      setTimeout(() => phoneInput?.focus(), 550);
    };

    document.querySelectorAll(".js-select-route").forEach((btn) => {
      btn.addEventListener("click", () => {
        pickupInput.value = btn.dataset.from || "";
        dropoffInput.value = btn.dataset.to || "";
        if (btn.dataset.car && carTypeSelect) {
          carTypeSelect.value = btn.dataset.car;
        }
        routePills.forEach((p) => p.classList.remove("active"));
        updateFareHint(btn.dataset.price);
        focusBookingCard();
      });
    });

    document.querySelectorAll(".js-select-car").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.car && carTypeSelect) {
          carTypeSelect.value = btn.dataset.car;
        }
        updateFareHint();
        focusBookingCard();
      });
    });

    function setError(input, errEl, msg) {
      input.classList.add("is-invalid");
      if (errEl) errEl.textContent = msg;
    }

    function clearError(input, errEl) {
      input.classList.remove("is-invalid");
      if (errEl) errEl.textContent = "";
    }

    // Form submit validation + Modal confirmation
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const pickup = pickupInput.value.trim();
      const dropoff = dropoffInput.value.trim();
      const rawPhone = phoneInput.value.trim();
      const cleanPhone = rawPhone.replace(/[\s.\-()]/g, "");
      const vnPhoneRegex = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

      if (pickup.length < 2) {
        setError(pickupInput, pickupError, "Vui lòng nhập điểm đón của quý khách.");
        isValid = false;
      } else {
        clearError(pickupInput, pickupError);
      }

      if (dropoff.length < 2) {
        setError(dropoffInput, dropoffError, "Vui lòng nhập điểm đến của quý khách.");
        isValid = false;
      } else {
        clearError(dropoffInput, dropoffError);
      }

      if (!vnPhoneRegex.test(cleanPhone)) {
        setError(phoneInput, phoneError, "Số điện thoại chưa đúng định dạng (VD: 0338140041).");
        isValid = false;
      } else {
        clearError(phoneInput, phoneError);
      }

      if (!isValid) return;

      const tripType = form.querySelector('input[name="tripType"]:checked')?.value || "Một chiều";
      const carType = carTypeSelect?.value || "Xe 7 chỗ (Limo Green / VF9)";
      const dateVal = dateInput?.value || todayStr;
      const timeVal = timeInput?.value || "Sớm nhất";

      openBookingModal({
        tripType,
        carType,
        pickup,
        dropoff,
        phone: rawPhone,
        date: formatVietnameseDate(dateVal),
        time: timeVal,
      });

      // Reset phone field only so user sees smooth clean state
      phoneInput.value = "";
    });
  }

  function formatVietnameseDate(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "Hôm nay";
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  }

  /* ==================== BOOKING CONFIRMATION MODAL + CONFETTI ENGINE ==================== */
  let confettiAnimId = null;

  function openBookingModal(data) {
    const modal = document.getElementById("bookingModal");
    const receipt = document.getElementById("bookingReceipt");
    const codeEl = document.getElementById("modalBookingCode");
    const closeBtn = document.getElementById("closeBookingModal");
    if (!modal || !receipt) return;

    const randomCode = `HT-${Math.floor(100000 + Math.random() * 900000)}`;
    if (codeEl) codeEl.textContent = `MÃ ĐẶT XE: #${randomCode}`;

    receipt.innerHTML = `
      <div class="receipt-row"><span>Hình thức</span><strong>${escapeHtml(data.tripType)}</strong></div>
      <div class="receipt-row"><span>Loại xe</span><strong>${escapeHtml(data.carType)}</strong></div>
      <div class="receipt-row"><span>Điểm đi</span><strong>${escapeHtml(data.pickup)}</strong></div>
      <div class="receipt-row"><span>Điểm đến</span><strong>${escapeHtml(data.dropoff)}</strong></div>
      <div class="receipt-row"><span>Thời gian đón</span><strong>${escapeHtml(data.time)} • ${escapeHtml(data.date)}</strong></div>
      <div class="receipt-row"><span>Số điện thoại</span><strong>${escapeHtml(data.phone)}</strong></div>
    `;

    // Re-trigger SVG checkmark stroke animation cleanly
    const svg = modal.querySelector(".checkmark-svg");
    if (svg) {
      const clone = svg.cloneNode(true);
      svg.parentNode.replaceChild(clone, svg);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (!prefersReducedMotion) {
      launchConfetti();
    }

    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      stopConfetti();
    };

    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
    document.addEventListener(
      "keydown",
      function onEsc(e) {
        if (e.key === "Escape" && modal.classList.contains("open")) {
          closeModal();
          document.removeEventListener("keydown", onEsc);
        }
      }
    );
  }

  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    stopConfetti();

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#10b981", "#34d399", "#fbbf24", "#f59e0b", "#38bdf8", "#ffffff"];
    const pieces = Array.from({ length: 95 }, () => {
      const angle = (Math.random() * Math.PI * 2);
      const velocity = 4 + Math.random() * 9;
      return {
        x: canvas.width / 2,
        y: canvas.height / 2 - 40,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        alpha: 1,
      };
    });

    const startTime = performance.now();
    const maxDuration = 3400;

    const render = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24; // gravity
        p.vx *= 0.99;
        p.rot += p.vRot;
        if (elapsed > maxDuration - 900) {
          p.alpha = Math.max(0, (maxDuration - elapsed) / 900);
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (elapsed < maxDuration) {
        confettiAnimId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiAnimId = null;
      }
    };

    confettiAnimId = window.requestAnimationFrame(render);
  }

  function stopConfetti() {
    if (confettiAnimId) {
      window.cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    const canvas = document.getElementById("confettiCanvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ==================== 8. SOCIAL PROOF POPUP (REAL CUSTOMER DATA FROM OLD SITE) ==================== */
  function initSocialProof() {
    const popup = document.getElementById("socialProof");
    const avatarEl = document.getElementById("spAvatar");
    const nameEl = document.getElementById("spName");
    const contentEl = document.getElementById("spContent");
    const timeEl = document.getElementById("spTime");
    const closeBtn = document.getElementById("spClose");

    if (!popup || !nameEl || !contentEl) return;

    // Authentic customer list preserved from old website notification feed
    const bookings = [
      { name: "Linh", phone: "0912.xxx.656", action: "vừa đặt xe điện tuyến Hạ Long ⇔ Hà Nội", time: "Vừa xong" },
      { name: "Ng Hoa", phone: "036.xxx.198", action: "vừa đặt xe ghép Limo Green 7 chỗ đi tỉnh", time: "1 phút trước" },
      { name: "Hải Huy", phone: "0989.xxx.123", action: "vừa đặt xe điện tuyến Hạ Long ⇔ Hải Phòng", time: "2 phút trước" },
      { name: "Mạnh Lê", phone: "090.xxx.678", action: "vừa đặt xe tiện chuyến Hà Nội → Hạ Long", time: "3 phút trước" },
      { name: "Hiếu Hoa", phone: "0902.xxx.287", action: "vừa đặt xe điện đưa đón sân bay Nội Bài", time: "4 phút trước" },
      { name: "Nguyễn Duy", phone: "0912.xxx.222", action: "vừa đặt xe VinFast VF9 tuyến Hạ Long ⇔ Hà Nội", time: "5 phút trước" },
      { name: "Hương Tống", phone: "0944.xxx.555", action: "vừa đặt xe ghép 2 chiều đi tỉnh", time: "6 phút trước" },
      { name: "Quang Hùng", phone: "0969.xxx.538", action: "vừa đặt xe điện sân bay Cát Bi → Hạ Long", time: "8 phút trước" },
      { name: "Phương Lê", phone: "0982.xxx.698", action: "vừa đặt gửi hàng hỏa tốc Hạ Long → Hà Nội", time: "10 phút trước" },
      { name: "Đặng Trang", phone: "099.xxx.999", action: "vừa đặt xe tiện chuyến Hải Phòng ⇔ Hà Nội", time: "12 phút trước" },
      { name: "Thu Hằng", phone: "0975.xxx.551", action: "vừa đặt xe điện 7 chỗ đi công tác", time: "14 phút trước" },
      { name: "Lê Bách", phone: "0979.xxx.798", action: "vừa đặt bao xe riêng Hạ Long ⇔ Hà Nội", time: "15 phút trước" },
    ];

    let index = 0;
    let dismissed = false;
    let hideTimer = null;
    let cycleTimer = null;

    const showNext = () => {
      if (dismissed) return;
      const item = bookings[index % bookings.length];
      index += 1;

      if (avatarEl) avatarEl.textContent = item.name.trim().charAt(0).toUpperCase();
      nameEl.textContent = `Khách hàng: ${item.name}`;
      contentEl.textContent = `${item.action} (${item.phone})`;
      if (timeEl) timeEl.textContent = item.time;

      popup.classList.add("show");

      hideTimer = setTimeout(() => {
        popup.classList.remove("show");
        if (!dismissed) {
          cycleTimer = setTimeout(showNext, 5500);
        }
      }, 5200);
    };

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        dismissed = true;
        clearTimeout(hideTimer);
        clearTimeout(cycleTimer);
        popup.classList.remove("show");
      });
    }

    // Start gently after visitor reads hero
    cycleTimer = setTimeout(showNext, 4200);
  }

  /* ==================== 9. IMAGE LIGHTBOX MODAL ==================== */
  function initLightbox() {
    const modal = document.getElementById("lightboxModal");
    const imgEl = document.getElementById("lightboxImg");
    const capEl = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("closeLightbox");
    if (!modal || !imgEl) return;

    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    document.querySelectorAll(".js-lightbox-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-src");
        const caption = trigger.getAttribute("data-caption") || "";
        if (!src) return;
        imgEl.src = src;
        imgEl.alt = caption;
        if (capEl) capEl.textContent = caption;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
      });
    });

    closeBtn?.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  /* ==================== 10. POLICY INFO MODAL ==================== */
  function initPolicyModal() {
    const modal = document.getElementById("policyModal");
    const titleEl = document.getElementById("policyModalTitle");
    const bodyEl = document.getElementById("policyModalBody");
    const closeBtn = document.getElementById("closePolicyModal");
    if (!modal || !titleEl || !bodyEl) return;

    const policies = {
      privacy: {
        title: "Chính Sách Bảo Mật Thông Tin",
        html: `
          <p><strong>Công ty TNHH Vận tải và Du lịch Hạo Thiên</strong> cam kết bảo mật tuyệt đối thông tin cá nhân của quý khách hàng (họ tên, số điện thoại, địa chỉ đón trả).</p>
          <p><strong>1. Mục đích sử dụng:</strong> Thông tin đặt xe chỉ được dùng để điều phối tài xế, xác nhận lộ trình, hỗ trợ đón trả đúng giờ và xuất hóa đơn VAT theo yêu cầu.</p>
          <p><strong>2. Cam kết không chia sẻ:</strong> Chúng tôi tuyệt đối không mua bán, chia sẻ hoặc tiết lộ thông tin khách hàng cho bất kỳ bên thứ ba nào ngoài phạm vi phục vụ chuyến đi.</p>
          <p><strong>3. Liên hệ hỗ trợ:</strong> Mọi yêu cầu chỉnh sửa hoặc xóa dữ liệu vui lòng gọi tổng đài <strong>0338.140.041</strong> hoặc email <strong>xedulichhaothien@gmail.com</strong>.</p>
        `,
      },
      terms: {
        title: "Điều Khoản Sử Dụng Dịch Vụ",
        html: `
          <p><strong>1. Quy định đặt xe:</strong> Quý khách nên đặt trước tối thiểu 30 – 60 phút để tổng đài sắp xếp xe điện phù hợp nhất đón tận nhà đúng giờ.</p>
          <p><strong>2. Chính sách giá &amp; VAT:</strong> Bảng giá niêm yết đã bao gồm thuế VAT và <strong>không áp dụng trong các dịp Lễ, Tết</strong>. Quý khách cần xuất hóa đơn VAT vui lòng thông báo trước khi kết thúc chuyến đi.</p>
          <p><strong>3. Hành lý &amp; Gửi hàng:</strong> Hạo Thiên hỗ trợ gửi hàng hỏa tốc các tuyến Hạ Long – Hải Phòng – Hà Nội với cước phí minh bạch 200K/kiện, không nhận vận chuyển hàng cấm theo quy định pháp luật.</p>
          <p><strong>4. Thanh toán doanh nghiệp:</strong> Hình thức trả sau áp dụng cho cá nhân, doanh nghiệp có ký hợp đồng vận tải với Công ty TNHH Vận tải và Du lịch Hạo Thiên.</p>
        `,
      },
    };

    const close = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    document.querySelectorAll(".js-policy-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-policy");
        const content = policies[key];
        if (!content) return;
        titleEl.textContent = content.title;
        bodyEl.innerHTML = content.html;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
      });
    });

    closeBtn?.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
