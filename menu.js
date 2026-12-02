(function () {
  const style = document.createElement("style");
  style.textContent = `
    .kirdu-menu-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,.65);
      z-index: 9998;
      display: none;
    }

    .kirdu-side-menu {
      position: fixed;
      top: 0;
      left: 0;
      width: min(85%, 350px);
      height: 100vh;
      background: linear-gradient(160deg,#160b29,#080313);
      color: white;
      z-index: 9999;
      transform: translateX(-110%);
      transition: transform .3s ease;
      padding: 25px 18px;
      box-sizing: border-box;
      overflow-y: auto;
      box-shadow: 5px 0 30px rgba(0,0,0,.5);
      direction: rtl;
    }

    .kirdu-side-menu.open {
      transform: translateX(0);
    }

    .kirdu-menu-overlay.open {
      display: block;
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

  function createMenu() {
    if (document.querySelector(".kirdu-side-menu")) return;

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

    function closeMenu() {
      menu.classList.remove("open");
      overlay.classList.remove("open");
    }

    function openMenu() {
      menu.classList.add("open");
      overlay.classList.add("open");
    }

    overlay.addEventListener("click", closeMenu);
    menu.querySelector(".kirdu-menu-close").addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    document.querySelectorAll(".menu-btn").forEach(function (button) {
      button.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        openMenu();
      };
    });

    menu.querySelectorAll("[data-action]").forEach(function (button) {
      button.addEventListener("click", function () {
        const action = button.dataset.action;
        closeMenu();

        const actions = {
          home: ["showPage", "goHome", "showHome"],
          categories: ["showCategories", "openCategories"],
          orders: ["showOrders", "openOrders"],
          wallet: ["showWallet", "openWallet"],
          notifications: ["showNotifications", "openNotifications"],
          account: ["showAccount", "openAccount"],
          contact: ["contactUs", "showContact"]
        };

        if (action === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        const names = actions[action] || [];
        for (const name of names) {
          if (typeof window[name] === "function") {
            window[name]();
            return;
          }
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
