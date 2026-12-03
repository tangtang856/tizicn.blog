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
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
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
