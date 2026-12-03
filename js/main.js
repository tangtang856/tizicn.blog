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
})();
