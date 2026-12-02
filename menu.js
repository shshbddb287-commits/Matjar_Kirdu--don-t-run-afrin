
/* تشغيل القائمة الجانبية لمتجر كردو */
(function () {
  "use strict";

  function setupKirduMenu() {
    const menuButton = document.querySelector(".menu-btn");

    if (!menuButton) return;

    // منع إنشاء القائمة أكثر من مرة
    if (document.getElementById("kirduSidebar")) return;

    const backdrop = document.createElement("div");
    backdrop.className = "menu-backdrop";
    backdrop.id = "kirduMenuBackdrop";

    const sidebar = document.createElement("aside");
    sidebar.className = "kirdu-sidebar";
    sidebar.id = "kirduSidebar";

    sidebar.innerHTML = `
      <div class="kirdu-menu-head">
        <div class="kirdu-menu-logo">
          <i class="fa-solid fa-cart-shopping"></i>
        </div>
        <div class="kirdu-menu-brand">
          <strong>Matjar <span>Kirdu</span></strong>
          <small>كل ما تحتاجه في مكان واحد 💜</small>
        </div>
        <button class="kirdu-menu-close" type="button">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <p class="kirdu-menu-caption">تصفّح المتجر</p>

      <div class="kirdu-menu-links">
        <button class="kirdu-menu-link menu-highlight" data-action="home">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-house"></i></span>
          الرئيسية
        </button>

        <button class="kirdu-menu-link" data-action="categories">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-layer-group"></i></span>
          جميع الأقسام
        </button>

        <button class="kirdu-menu-link" data-action="orders">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-clipboard-list"></i></span>
          طلباتي
        </button>

        <button class="kirdu-menu-link" data-action="recharge">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-wallet"></i></span>
          شحن المحفظة
        </button>

        <button class="kirdu-menu-link" data-action="notifications">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-bell"></i></span>
          الإشعارات
        </button>
      </div>

      <div class="kirdu-menu-divider"></div>

      <p class="kirdu-menu-caption">حسابك والمساعدة</p>

      <div class="kirdu-menu-links">
        <button class="kirdu-menu-link" data-action="account">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-user"></i></span>
          حسابي
        </button>

        <button class="kirdu-menu-link" data-action="contact">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-headset"></i></span>
          تواصل معنا
        </button>
      </div>

      <div class="kirdu-menu-footer">
        متجر كردو · أهلاً وسهلاً بك 💜
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(sidebar);

    const closeButton = sidebar.querySelector(".kirdu-menu-close");

    function openMenu() {
      sidebar.classList.add("is-open");
      backdrop.classList.add("is-open");
      document.body.classList.add("kirdu-menu-open");
    }

    function closeMenu() {
      sidebar.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("kirdu-menu-open");
    }

    // إلغاء أمر الرسالة القديم
    menuButton.removeAttribute("onclick");

    // ربط زر القائمة
    menuButton.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openMenu();
    }, true);

    closeButton.addEventListener("click", closeMenu);
    backdrop.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    sidebar.addEventListener("click", function (event) {
      const button = event.target.closest("[data-action]");
      if (!button) return;

      const action = button.dataset.action;
      closeMenu();

      if (action === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (action === "categories") {
        const section = document.getElementById("categories");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }

      if (action === "orders" && typeof window.showMyOrders === "function") {
        window.showMyOrders();
      }

      if (action === "recharge" && typeof window.openRecharge === "function") {
        window.openRecharge();
      }

      if (action === "notifications" && typeof window.openNotifications === "function") {
        window.openNotifications();
      }

      if (action === "account" && typeof window.openAccount === "function") {
        window.openAccount();
      }

      if (action === "contact" && typeof window.message === "function") {
        window.message("يمكنك التواصل مع إدارة متجر كردو.");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupKirduMenu);
  } else {
    setupKirduMenu();
  }
})();
