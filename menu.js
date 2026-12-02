/* قائمة متجر كردو الجانبية */
(function(){
  "use strict";

  function setupKirduMenu(){
    const menuButton=document.querySelector(".menu-btn");
    if(!menuButton || document.getElementById("kirduSidebar")) return;

    const backdrop=document.createElement("div");
    backdrop.className="menu-backdrop";
    backdrop.id="kirduMenuBackdrop";
    backdrop.setAttribute("aria-hidden","true");

    const sidebar=document.createElement("aside");
    sidebar.className="kirdu-sidebar";
    sidebar.id="kirduSidebar";
    sidebar.setAttribute("aria-label","القائمة الرئيسية");
    sidebar.setAttribute("aria-hidden","true");

    sidebar.innerHTML=`
      <div class="kirdu-menu-head">
        <div class="kirdu-menu-logo"><i class="fa-solid fa-cart-shopping"></i></div>
        <div class="kirdu-menu-brand">
          <strong>Matjar <span>Kirdu</span></strong>
          <small>كل ما تحتاجه في مكان واحد 💜</small>
        </div>
        <button class="kirdu-menu-close" type="button" aria-label="إغلاق القائمة"><i class="fa-solid fa-xmark"></i></button>
      </div>

      <p class="kirdu-menu-caption">تصفّح المتجر</p>

      <div class="kirdu-menu-links">
        <button class="kirdu-menu-link menu-highlight" type="button" data-action="home"><span class="kirdu-menu-icon"><i class="fa-solid fa-house"></i></span>الرئيسية<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>

        <button class="kirdu-menu-link" type="button" data-action="categories"><span class="kirdu-menu-icon"><i class="fa-solid fa-layer-group"></i></span>جميع الأقسام<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>

        <button class="kirdu-menu-link" type="button" data-action="orders"><span class="kirdu-menu-icon"><i class="fa-solid fa-clipboard-list"></i></span>طلباتي<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>

        <button class="kirdu-menu-link" type="button" data-action="recharge"><span class="kirdu-menu-icon"><i class="fa-solid fa-wallet"></i></span>شحن المحفظة<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>

        <button class="kirdu-menu-link" type="button" data-action="notifications"><span class="kirdu-menu-icon"><i class="fa-solid fa-bell"></i></span>الإشعارات<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>
      </div>

      <div class="kirdu-menu-divider"></div>

      <p class="kirdu-menu-caption">حسابك والمساعدة</p>

      <div class="kirdu-menu-links">
        <button class="kirdu-menu-link" type="button" data-action="account"><span class="kirdu-menu-icon"><i class="fa-solid fa-user"></i></span>حسابي<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>

        <button class="kirdu-menu-link" type="button" data-action="contact"><span class="kirdu-menu-icon"><i class="fa-solid fa-headset"></i></span>تواصل معنا<span class="kirdu-menu-arrow"><i class="fa-solid fa-chevron-left"></i></span></button>
      </div>

      <div class="kirdu-menu-footer">متجر كردو · أهلاً وسهلاً بك 💜</div>
    `;

    document.body.append(backdrop,sidebar);

    const closeButton=sidebar.querySelector(".kirdu-menu-close");

    function openMenu(){
      backdrop.classList.add("is-open");
      sidebar.classList.add("is-open");
      document.body.classList.add("kirdu-menu-open");
      backdrop.setAttribute("aria-hidden","false");
      sidebar.setAttribute("aria-hidden","false");
      menuButton.setAttribute("aria-expanded","true");
      closeButton.focus();
    }

    function closeMenu(){
      backdrop.classList.remove("is-open");
      sidebar.classList.remove("is-open");
      document.body.classList.remove("kirdu-menu-open");
      backdrop.setAttribute("aria-hidden","true");
      sidebar.setAttribute("aria-hidden","true");
      menuButton.setAttribute("aria-expanded","false");
    }

    menuButton.removeAttribute("onclick");
    menuButton.setAttribute("aria-expanded","false");

    menuButton.addEventListener("click",function(e){
      e.preventDefault();
      e.stopImmediatePropagation();
      openMenu();
    },true);

    closeButton.addEventListener("click",closeMenu);
    backdrop.addEventListener("click",closeMenu);

    document.addEventListener("keydown",function(e){
      if(e.key==="Escape")closeMenu();
    });

    sidebar.addEventListener("click",function(e){
      const button=e.target.closest("[data-action]");
      if(!button)return;

      const action=button.dataset.action;
      closeMenu();

      const actions={
        home:()=>window.scrollTo({top:0,behavior:"smooth"}),
        categories:()=>{
          const el=document.getElementById("categories");
          if(el)el.scrollIntoView({behavior:"smooth"});
        },
        orders:()=>typeof window.showMyOrders==="function"&&window.showMyOrders(),
        recharge:()=>typeof window.openRecharge==="function"&&window.openRecharge(),
        notifications:()=>typeof window.openNotifications==="function"&&window.openNotifications(),
        account:()=>typeof window.openAccount==="function"&&window.openAccount(),
        contact:()=>typeof window.message==="function"&&window.message("يمكنك التواصل مع إدارة متجر كردو عبر قنوات التواصل التي ستُضاف قريباً.")
      };

      if(actions[action])actions[action]();
    });
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",setupKirduMenu);
  }else{
    setupKirduMenu();
  }
})();
