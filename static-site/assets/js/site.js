/* サイト共通スクリプト（メニュー・事例スライダー・絞り込み・事例モーダル） */
(function () {
  "use strict";

  /* ---- ハンバーガーメニュー ---- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-menu]");
  var overlay = document.querySelector("[data-menu-overlay]");
  function setMenu(open) {
    var bars = toggle.querySelectorAll("span");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    bars.forEach(function (b) {
      b.classList.toggle("bg-white", open);
      b.classList.toggle("bg-black", !open);
    });
    bars[0].classList.toggle("top-2", !open);
    bars[0].classList.toggle("top-4", open);
    bars[0].classList.toggle("rotate-45", open);
    bars[1].classList.toggle("opacity-0", open);
    bars[2].classList.toggle("top-6", !open);
    bars[2].classList.toggle("top-4", open);
    bars[2].classList.toggle("-rotate-45", open);
    nav.classList.toggle("translate-x-0", open);
    nav.classList.toggle("translate-x-full", !open);
    overlay.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle && nav && overlay) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    overlay.addEventListener("click", function () {
      setMenu(false);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
    });
    /* ブラウザの「戻る」で復元されたときにメニューを閉じておく */
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) setMenu(false);
    });
  }

  /* ---- トップの事例スライダー ---- */
  if (window.Swiper && document.querySelector(".cases-slider")) {
    new window.Swiper(".cases-slider", {
      spaceBetween: 20,
      slidesPerView: 1,
      slidesPerGroup: 1,
      loop: true,
      autoplay: { delay: 3000, disableOnInteraction: false },
      breakpoints: {
        0: { slidesPerView: 1, spaceBetween: 10 },
        768: { slidesPerView: 2, spaceBetween: 15 },
        1024: { slidesPerView: 3, spaceBetween: 20 },
      },
    });
  }

  /* ---- カテゴリー絞り込み（事例・ナレッジ） ----
     ボタン: data-filter="キー" / 対象: data-category="キー" */
  var ON = ["bg-gray-500", "text-white", "border-gray-500"];
  var OFF = ["bg-transparent", "text-gray-500", "border-gray-500", "hover:bg-gray-500", "hover:text-white"];
  var TEXT_ON = ["bg-blue-100", "text-blue-700"];
  var TEXT_OFF = ["text-gray-700", "hover:bg-gray-100"];
  var buttons = document.querySelectorAll("[data-filter]");
  function applyFilter(key) {
    var shown = 0;
    document.querySelectorAll("[data-category]").forEach(function (el) {
      var ok = key === "all" || el.dataset.category === key;
      el.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    buttons.forEach(function (b) {
      var active = b.dataset.filter === key;
      var isText = b.dataset.filterStyle === "text";
      var on = isText ? TEXT_ON : ON;
      var off = isText ? TEXT_OFF : OFF;
      b.classList.remove.apply(b.classList, on.concat(off));
      b.classList.add.apply(b.classList, active ? on : off);
    });
    var empty = document.querySelector("[data-filter-empty]");
    if (empty) empty.hidden = shown > 0;
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      applyFilter(b.dataset.filter);
    });
  });
  var initial = new URLSearchParams(location.search).get("category");
  if (initial && document.querySelector("[data-filter-query]")) applyFilter(initial);

  /* ---- 事例モーダル ----
     ボタン: data-case="modal01" / 内容: <template id="modal01"> */
  var modal = document.querySelector("[data-modal]");
  if (modal) {
    var body = modal.querySelector("[data-modal-body]");
    var restore = null;
    var closeModal = function () {
      if (modal.hidden) return;
      modal.hidden = true;
      body.textContent = "";
      if (restore) {
        restore();
        restore = null;
      }
    };
    var openModal = function (id) {
      var tpl = document.getElementById(id);
      if (!tpl) return;
      body.replaceChildren(tpl.content.cloneNode(true));
      if (window.matchMedia("(min-width: 768px)").matches) {
        var s = document.body.style;
        var y = window.scrollY;
        var bar = window.innerWidth - document.documentElement.clientWidth;
        s.overflow = "hidden";
        s.position = "fixed";
        s.top = -y + "px";
        s.width = "100%";
        if (bar > 0) s.paddingRight = bar + "px";
        restore = function () {
          s.overflow = s.position = s.top = s.width = s.paddingRight = "";
          window.scrollTo(0, y);
        };
      }
      modal.hidden = false;
    };
    document.querySelectorAll("[data-case]").forEach(function (b) {
      b.addEventListener("click", function () {
        openModal(b.dataset.case);
      });
    });
    modal.querySelector("[data-modal-close]").addEventListener("click", closeModal);
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }
})();
