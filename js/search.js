(function () {
  var input = document.getElementById("search-input");
  var resultsEl = document.getElementById("search-results");
  var rootPrefix = document.body.getAttribute("data-root-prefix") || ".";
  var items = window.SITE_SEARCH_INDEX || [];

  function resolveUrl(rel) {
    if (rootPrefix === "." || rootPrefix === "") return rel;
    return rootPrefix.replace(/\/+$/, "") + "/" + rel;
  }

  function render(query) {
    if (!resultsEl) return;
    var q = (query || "").trim().toLowerCase();
    var matched = items.filter(function (item) {
      if (!q) return true;
      return (
        item.title.toLowerCase().indexOf(q) !== -1 ||
        item.desc.toLowerCase().indexOf(q) !== -1 ||
        item.tag.toLowerCase().indexOf(q) !== -1
      );
    });

    if (!matched.length) {
      resultsEl.innerHTML =
        '<div style="padding:1rem;color:#64748b;font-size:0.9rem;">未找到与“' +
        q.replace(/</g, "&lt;") +
        '”相关的页面，请尝试搜索：机场推荐、性价比、微风网络、飞猫云、Clash、IEPL。</div>';
      return;
    }

    resultsEl.innerHTML = matched
      .slice(0, 12)
      .map(function (item) {
        return (
          '<a class="search-item" href="' +
          resolveUrl(item.url) +
          '">' +
          '<div class="search-item-title"><span class="badge badge-neutral" style="margin-right:0.4rem;">' +
          item.tag +
          "</span>" +
          item.title +
          "</div>" +
          '<div class="search-item-desc">' +
          item.desc +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  window.renderSearchResults = render;

  if (input) {
    input.addEventListener("input", function () {
      render(input.value);
    });
  }
  render("");
})();
