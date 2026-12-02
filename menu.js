
(function () {
  "use strict";

  function initKirduMenu() {
    if (document.getElementById("kirduSidebar")) return;

    // تصميم القائمة
    const style = document.createElement("style");

    style.textContent = `
      #kirduMenuBackdrop {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.78);
        backdrop-filter: blur(5px);
        z-index: 99998;
        opacity: 0;
        visibility: hidden;
        transition: .35s ease;
      }

      #kirduMenuBackdrop.is-open {
        opacity: 1;
        visibility: visible;
      }

      #kirduSidebar {
        position: fixed;
        top: 0;
        left: 0;
        width: min(86%, 390px);
        height: 100%;
        height: 100dvh;
        overflow-y: auto;
        direction: rtl;
        z-index: 99999;
        padding: 22px 18px 25px;
        box-sizing: border-box;
        color: white;
        background:
          radial-gradient(ellipse at 15% 5%, rgba(151,0,255,.22), transparent 40%),
          radial-gradient(ellipse at 90% 90%, rgba(102,0,255,.18), transparent 45%),
          linear-gradient(160deg,#10051c,#05020b 65%,#160522);
        border-right: 1px solid rgba(190,70,255,.65);
        box-shadow: 8px 0 45px rgba(143,0,255,.28);
        transform: translateX(-110%);
        transition: transform .42s cubic-bezier(.2,.8,.2,1);
        scrollbar-width: thin;
        scrollbar-color: #8d20d9 #10051c;
      }

      #kirduSidebar.is-open {
        transform: translateX(0);
      }

      #kirduSidebar * {
        box-sizing: border-box;
      }

      .kirdu-menu-close {
        position: absolute;
        top: 18px;
        left: 18px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid #b52cff;
        background: rgba(10,0,20,.8);
        color: white;
        font-size: 30px;
        line-height: 1;
        cursor: pointer;
        box-shadow: 0 0 15px rgba(174,0,255,.65);
        transition: .25s;
      }

      .kirdu-menu-close:active {
        transform: scale(.88);
      }

      .kirdu-menu-brand {
        text-align: center;
        padding: 27px 5px 25px;
      }

      .kirdu-menu-logo {
        width: 112px;
        height: 112px;
        margin: 0 auto 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        border-radius: 30px;
        border: 2px solid #b52cff;
        background: linear-gradient(145deg,#4d087d,#140020 70%);
        box-shadow:
          0 0 15px #9b19ff,
          0 0 40px rgba(150,0,255,.55),
          inset 0 0 22px rgba(191,80,255,.35);
        transform: rotate(-5deg);
      }

      .kirdu-menu-logo span {
        font-family: Georgia,serif;
        font-size: 76px;
        font-weight: bold;
        color: #fff0c5;
        text-shadow: 0 0 12px #dca1ff;
      }

      .kirdu-menu-crown {
        position: absolute;
        top: -30px;
        right: 28px;
        font-size: 39px;
        filter: drop-shadow(0 0 8px #ffb52e);
      }

      .kirdu-menu-brand h2 {
        margin: 17px 0 5px;
        font-size: 31px;
        font-weight: 900;
        color: #e7b5ff;
        text-shadow: 0 0 9px #a900ff, 0 0 24px #7900c9;
      }

      .kirdu-menu-brand p {
        margin: 0;
        color: #eee1f7;
        font-size: 14px;
      }

      .kirdu-menu-line {
        height: 1px;
        margin: 4px 8px 22px;
        background: linear-gradient(90deg,transparent,#a900ff,transparent);
        box-shadow: 0 0 9px #a900ff;
      }

      .kirdu-menu-items {
        display: flex;
        flex-direction: column;
        gap: 13px;
      }

      .kirdu-menu-item {
        width: 100%;
        min-height: 69px;
        display: flex;
        align-items: center;
        gap: 13px;
        padding: 9px 13px;
        border: 1px solid rgba(190,65,255,.8);
        border-radius: 23px;
        background:
          linear-gradient(100deg,rgba(90,0,145,.17),rgba(12,5,20,.95) 45%,rgba(75,0,120,.28));
        color: #fff;
        font-family: inherit;
        font-size: 19px;
        font-weight: 800;
        text-align: right;
        cursor: pointer;
        box-shadow:
          0 0 9px rgba(160,0,255,.22),
          inset 0 0 12px rgba(160,0,255,.09);
        transition: .25s ease;
      }

      .kirdu-menu-item:active {
        transform: scale(.96);
        background: rgba(110,0,180,.35);
        box-shadow: 0 0 22px #a900ff;
      }

      .kirdu-menu-icon {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 16px;
        background: linear-gradient(145deg,#6d0ca8,#21002f);
        border: 1px solid #c45bff;
        color: #fff;
        font-size: 23px;
        text-shadow: 0 0 10px white;
        box-shadow: 0 0 13px rgba(176,0,255,.65);
      }

      .kirdu-menu-label {
        flex: 1;
      }

      .kirdu-menu-arrow {
        color: #d99aff;
        font-size: 25px;
        text-shadow: 0 0 9px #b000ff;
      }

      .kirdu-menu-badge {
        min-width: 23px;
        height: 23px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: #ed183e;
        color: white;
        font-size: 12px;
        font-weight: bold;
        box-shadow: 0 0 10px #ff1744;
      }

      .kirdu-menu-footer {
        text-align: center;
        padding: 27px 5px 0;
        color: #d9a4ff;
        font-size: 16px;
        font-weight: bold;
      }

      .kirdu-menu-heart {
        display: block;
        margin-bottom: 9px;
        color: #d64aff;
        font-size: 30px;
        text-shadow: 0 0 15px #a900ff;
      }

      body.kirdu-menu-open {
        overflow: hidden !important;
      }

      @media (max-height: 700px) {
        .kirdu-menu-brand {
          padding-top: 15px;
          padding-bottom: 15px;
        }

        .kirdu-menu-logo {
          width: 80px;
          height: 80px;
        }

        .kirdu-menu-logo span {
          font-size: 55px;
        }

        .kirdu-menu-brand h2 {
          font-size: 25px;
        }

        .kirdu-menu-item {
          min-height: 58px;
        }

        .kirdu-menu-icon {
          width: 41px;
          height: 41px;
        }
      }
    `;

    document.head.appendChild(style);

    // خلفية القائمة
    const backdrop = document.createElement("div");
    backdrop.id = "kirduMenuBackdrop";

    // القائمة الجانبية
    const sidebar = document.createElement("aside");
    sidebar.id = "kirduSidebar";
    sidebar.setAttribute("aria-hidden", "true");

    sidebar.innerHTML = `
      <button class="kirdu-menu-close" type="button" aria-label="إغلاق">×</button>

      <div class="kirdu-menu-brand">
        <div class="kirdu-menu-logo">
          <span>K</span>
          <b class="kirdu-menu-crown">♛</b>
        </div>
        <h2>متجر كردو</h2>
        <p>كل ما تحتاجه في مكان واحد</p>
      </div>

      <div class="kirdu-menu-line"></div>

      <nav class="kirdu-menu-items">

        <button class="kirdu-menu-item" data-action="home">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-house"></i></span>
          <span class="kirdu-menu-label">الرئيسية</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="categories">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-border-all"></i></span>
          <span class="kirdu-menu-label">جميع الأقسام</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="orders">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-box"></i></span>
          <span class="kirdu-menu-label">طلباتي</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="recharge">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-wallet"></i></span>
          <span class="kirdu-menu-label">شحن المحفظة</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="notifications">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-bell"></i></span>
          <span class="kirdu-menu-label">الإشعارات</span>
          <span class="kirdu-menu-badge">3</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="account">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-user"></i></span>
          <span class="kirdu-menu-label">حسابي</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

        <button class="kirdu-menu-item" data-action="contact">
          <span class="kirdu-menu-icon"><i class="fa-solid fa-comments"></i></span>
          <span class="kirdu-menu-label">تواصل معنا</span>
          <span class="kirdu-menu-arrow">‹</span>
        </button>

      </nav>

      <div class="kirdu-menu-footer">
        <span class="kirdu-menu-heart">♡</span>
        💜 متجر كردو .. دائماً معك
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(sidebar);

    function openMenu() {
      sidebar.classList.add("is-open");
      backdrop.classList.add("is-open");
      document.body.classList.add("kirdu-menu-open");
      sidebar.setAttribute("aria-hidden", "false");
    }

    function closeMenu() {
      sidebar.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("kirdu-menu-open");
      sidebar.setAttribute("aria-hidden", "true");
    }

    // اعتراض زر القائمة الأصلي
    document.addEventListener("click", function (event) {
      const menuButton = event.target.closest(".menu-btn");

      if (menuButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openMenu();
      }
    }, true);

    sidebar.querySelector(".kirdu-menu-close").addEventListener("click", closeMenu);
    backdrop.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    // وظائف أزرار القائمة الأصلية
    sidebar.querySelectorAll("[data-action]").forEach(function (button) {
      button.addEventListener("click", function () {
        const action = button.dataset.action;

        closeMenu();

        setTimeout(function () {
          switch (action) {
            case "home":
              window.scrollTo({ top: 0, behavior: "smooth" });
              break;

            case "categories":
              const categories = document.querySelector("#categories");
              if (categories) {
                categories.scrollIntoView({ behavior: "smooth" });
              } else if (typeof window.message === "function") {
                window.message("لم يتم العثور على الأقسام");
              }
              break;

            case "orders":
              if (typeof window.showMyOrders === "function") {
                window.showMyOrders();
              } else {
                window.message?.("قسم طلباتي غير متاح حالياً");
              }
              break;

            case "recharge":
              if (typeof window.openRecharge === "function") {
                window.openRecharge();
              } else {
                window.message?.("شحن المحفظة غير متاح حالياً");
              }
              break;

            case "notifications":
              if (typeof window.openNotifications === "function") {
                window.openNotifications();
              } else {
                window.message?.("الإشعارات غير متاحة حالياً");
              }
              break;

            case "account":
              if (typeof window.openAccount === "function") {
                window.openAccount();
              } else {
                window.message?.("الحساب غير متاح حالياً");
              }
              break;

            case "contact":
              if (typeof window.message === "function") {
                window.message("أهلاً بك في متجر كردو 💜");
              }
              break;
          }
        }, 250);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initKirduMenu);
  } else {
    initKirduMenu();
  }
})();
