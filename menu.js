
(function () {
  const styleId = "kirdu-menu-style";

  // منع تكرار إضافة التنسيقات
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;

    style.textContent = `
      .kirdu-menu-overlay {
        position: fixed !important;
        inset: 0 !important;
        background: rgba(0,0,0,.7) !important;
        z-index: 99998 !important;
        display: none;
      }

      .kirdu-menu-overlay.open {
        display: block !important;
      }

      .kirdu-side-menu {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: auto !important;
        width: min(85%, 350px) !important;
        height: 100vh !important;
        height: 100dvh !important;
        background: linear-gradient(160deg,#160b29,#080313) !important;
        color: white !important;
        z-index: 99999 !important;
        transform: translateX(-110%) !important;
        transition: transform .3s ease !important;
        padding: 25px 18px !important;
        box-sizing: border-box !important;
        overflow-y: auto !important;
        box-shadow: 5px 0 30px rgba(0,0,0,.5) !important;
        direction: rtl !important;
        display: block !important;
      }

      .kirdu-side-menu.open {
        transform: translateX(0) !important;
      }

      .kirdu-menu-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #ffffff25;
        padding-bottom: 20px;
        margin-bottom: 20px;
      }

      .kirdu-menu-header h2 {
        color: #d6a8ff;
        margin: 0;
        font-size: 22px;
      }

      .kirdu-menu-close {
        background: #ffffff15;
        color: white;
        border: 0;
        border-radius: 10px;
        padding: 8px 13px;
        font-size: 22px;
        cursor: pointer;
      }

      .kirdu-menu-item {
        display: flex;
        align-items: center;
        gap: 13px;
        width: 100%;
        padding: 15px;
        margin: 8px 0;
        color: white;
        background: #ffffff0d;
        border: 1px solid #ffffff12;
        border-radius: 13px;
        font-size: 16px;
        text-align: right;
        cursor: pointer;
      }

      .kirdu-menu-item:active {
        background: #7139a5;
      }

      .kirdu-menu-item span {
        font-size: 20px;
      }
    `;

    document.head.appendChild(style);
  }

  function createMenu() {
    // إزالة نسخة سابقة من القائمة التي أنشأها هذا الملف
    document.querySelectorAll(".kirdu-side-menu, .kirdu-menu-overlay")
      .forEach(function (element) {
        element.remove();
      });

    const overlay = document.createElement("div");
    overlay.className = "kirdu-menu-overlay";

    const menu = document.createElement("div");
    menu.className = "kirdu-side-menu";

    menu.innerHTML = `
      <div class="kirdu-menu-header">
        <h2>متجر كردو</h2>
        <button class="kirdu-menu-close" aria-label="إغلاق">×</button>
      </div>

      <button class="kirdu-menu-item" data-action="home">
        <span>🏠</span> الرئيسية
      </button>

      <button class="kirdu-menu-item" data-action="categories">
        <span>🛍️</span> جميع الأقسام
      </button>

      <button class="kirdu-menu-item" data-action="orders">
        <span>📦</span> طلباتي
      </button>

      <button class="kirdu-menu-item" data-action="wallet">
        <span>💳</span> شحن المحفظة
      </button>

      <button class="kirdu-menu-item" data-action="notifications">
        <span>🔔</span> الإشعارات
      </button>

      <button class="kirdu-menu-item" data-action="account">
        <span>👤</span> حسابي
      </button>

      <button class="kirdu-menu-item" data-action="contact">
        <span>💬</span> تواصل معنا
      </button>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(menu);

    function openMenu() {
      menu.classList.add("open");
      overlay.classList.add("open");
    }

    function closeMenu() {
      menu.classList.remove("open");
      overlay.classList.remove("open");
    }

    overlay.addEventListener("click", closeMenu);

    menu.querySelector(".kirdu-menu-close")
      .addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    // التقاط الضغط على زر القائمة دون تشغيل الوظيفة القديمة
    document.addEventListener("click", function (event) {
      const button = event.target.closest(".menu-btn");

      if (!button) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      openMenu();
    }, true);

    // وظائف عناصر القائمة
    menu.querySelectorAll("[data-action]").forEach(function (button) {
      button.addEventListener("click", function () {
        const action = button.dataset.action;

        closeMenu();

        if (action === "home") {
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
          return;
        }

        if (typeof window.message === "function") {
          window.message("هذا القسم قيد التجهيز");
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createMenu);
  } else {
    createMenu();
  }
})();
