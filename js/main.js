(function () {
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var openSearchBtn = document.getElementById("open-search");
  var closeSearchBtn = document.getElementById("close-search");
  var modal = document.getElementById("search-modal");
  var input = document.getElementById("search-input");

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (input) {
      input.focus();
      if (typeof window.renderSearchResults === "function") {
        window.renderSearchResults(input.value);
      }
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (openSearchBtn) openSearchBtn.addEventListener("click", openModal);
  if (closeSearchBtn) closeSearchBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  // Contact Us Modal (Gmail & Telegram official channels)
  var openContactBtn = document.getElementById("open-contact");
  var contactModal = null;

  function copyWithFeedback(btn, value, defaultText) {
    function markDone() {
      btn.textContent = "已复制 ✓";
      setTimeout(function () { btn.textContent = defaultText; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(markDone, fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta);
      markDone();
    }
  }

  function ensureContactModal() {
    if (contactModal) return contactModal;
    var rootPrefix = (document.body.getAttribute("data-root-prefix") || ".").replace(/\/$/, "");
    var contactHref = rootPrefix === "." ? "contact/index.html" : rootPrefix + "/contact/index.html";

    var wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.id = "contact-modal";
    wrap.setAttribute("aria-hidden", "true");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "联络我们");
    wrap.innerHTML =
      '<div class="contact-dialog">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<h2>联络我们 · 商务合作与资料勘误</h2>' +
            '<p>欢迎机场收录洽谈、套餐/协议变更核验、内容纠错及原创教程投稿。</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="close-contact">关闭</button>' +
        '</div>' +
        '<div class="contact-modal-body">' +
          '<div class="contact-channel-card">' +
            '<div class="contact-channel-top">' +
              '<span class="contact-channel-name">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21.5 3.5L2.8 10.7c-.9.35-.88 1.62.03 1.94l4.6 1.54 1.78 5.56c.25.77 1.24.98 1.78.38l2.58-2.82 4.86 3.58c.71.52 1.72.14 1.91-.72L22.9 4.7c.18-.85-.55-1.54-1.4-1.2z" fill="#0f766e"/></svg>' +
                'Telegram 即时联络（推荐）' +
              '</span>' +
              '<span class="badge badge-official">商务 / 紧急勘误</span>' +
            '</div>' +
            '<div class="contact-channel-val">@xintangtang</div>' +
            '<p class="contact-channel-desc">适合机场品牌收录对接、最新套餐或优惠码更新、链接异常处理与商务合作咨询（响应更快）。</p>' +
            '<div class="contact-channel-actions">' +
              '<a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 Telegram 联系</a>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="copy-tlg">复制 @xintangtang</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-card">' +
            '<div class="contact-channel-top">' +
              '<span class="contact-channel-name">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2.5" stroke="#0f766e" stroke-width="2"/><path d="M3 6.5l9 6.5 9-6.5" stroke="#0f766e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
                'Gmail 官方电子邮箱' +
              '</span>' +
              '<span class="badge badge-editorial">正式邮件 / 投稿</span>' +
            '</div>' +
            '<div class="contact-channel-val">xintangtang888@gmail.com</div>' +
            '<p class="contact-channel-desc">适合发送完整节点评测资料文档、合作意向说明、版权沟通与客户端使用指南修订建议。</p>' +
            '<div class="contact-channel-actions">' +
              '<a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com?subject=%5B%E6%A2%AF%E5%AD%90%E6%B5%8B%E5%8D%97%5D%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%E4%B8%8E%E8%B5%84%E6%96%99%E5%8F%8D%E9%A6%88">通过 Gmail 发送邮件</a>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="copy-gmail">复制 Gmail 地址</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-modal-foot">' +
            '<span>提示：对接品牌或纠错请附带官网地址与公开套餐截图依据。</span>' +
            '<a href="' + contactHref + '">查看完整联络与合作准则 &rarr;</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    contactModal = wrap;

    var closeBtn = document.getElementById("close-contact");
    var copyTlg = document.getElementById("copy-tlg");
    var copyGmail = document.getElementById("copy-gmail");
    if (closeBtn) closeBtn.addEventListener("click", closeContactModal);
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeContactModal();
    });
    if (copyTlg) {
      copyTlg.addEventListener("click", function () {
        copyWithFeedback(copyTlg, "@xintangtang", "复制 @xintangtang");
      });
    }
    if (copyGmail) {
      copyGmail.addEventListener("click", function () {
        copyWithFeedback(copyGmail, "xintangtang888@gmail.com", "复制 Gmail 地址");
      });
    }
    return contactModal;
  }

  function openContactModal() {
    closeModal();
    var m = ensureContactModal();
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove("is-open");
    contactModal.setAttribute("aria-hidden", "true");
  }

  if (openContactBtn) openContactBtn.addEventListener("click", openContactModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
      closeContactModal();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal();
    }
  });

  // Floating Back-to-Top button for easy navigation on long guides & directories
  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "返回页面顶部");
  topBtn.textContent = "↑ 顶部";
  document.body.appendChild(topBtn);

  function toggleTopBtn() {
    if (window.scrollY > 360) topBtn.classList.add("is-visible");
    else topBtn.classList.remove("is-visible");
  }
  window.addEventListener("scroll", toggleTopBtn, { passive: true });
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
