(function () {
  var chipsEl = document.getElementById("compare-chips");
  var tableArea = document.getElementById("compare-table-area");
  var clearBtn = document.getElementById("compare-clear");
  var presetBtns = document.querySelectorAll("[data-compare-preset]");
  var data = window.AIRPORTS_DATA || [];

  if (!chipsEl || !tableArea || !data.length) return;

  var selectedIds = ["breezenet", "feimaoyun", "yinxingren"];

  var rows = [
    { key: "testStatus", label: "资料来源性质" },
    { key: "startingPrice", label: "参考起步价格" },
    { key: "trafficSummary", label: "套餐流量范围" },
    { key: "costPerGbEstimate", label: "每 GB 成本估算" },
    { key: "couponCode", label: "参考优惠码" },
    { key: "regions", label: "节点地区资料" },
    { key: "protocols", label: "支持协议" },
    { key: "deviceLimit", label: "在线设备限制" },
    { key: "aiSupport", label: "AI 服务支持说明" },
    { key: "streamingSupport", label: "流媒体解锁说明" },
    { key: "advantages", label: "主要优点" },
    { key: "disadvantages", label: "缺点与注意事项" }
  ];

  function renderChips() {
    chipsEl.innerHTML = "";
    data.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "compare-chip" + (selectedIds.indexOf(item.id) !== -1 ? " is-selected" : "");
      btn.textContent = (selectedIds.indexOf(item.id) !== -1 ? "✓ " : "+ ") + item.name;
      btn.setAttribute("aria-pressed", selectedIds.indexOf(item.id) !== -1 ? "true" : "false");
      btn.addEventListener("click", function () {
        toggleItem(item.id);
      });
      chipsEl.appendChild(btn);
    });
  }

  function toggleItem(id) {
    var idx = selectedIds.indexOf(id);
    if (idx !== -1) {
      selectedIds.splice(idx, 1);
    } else {
      if (selectedIds.length >= 4) {
        alert("最多同时比较 4 家机场，请先取消一家已选品牌。");
        return;
      }
      selectedIds.push(id);
    }
    render();
  }

  function renderTable() {
    var selected = data.filter(function (d) {
      return selectedIds.indexOf(d.id) !== -1;
    });

    if (selected.length < 2) {
      tableArea.innerHTML =
        '<div class="empty-state">' +
        "<p><strong>请至少选择 2 家机场进行横向比较（当前已选 " +
        selected.length +
        " 家）</strong></p>" +
        "<p>点击上方品牌标签即可添加或移除候选品牌，最多支持同时比较 4 家。</p>" +
        "</div>";
      return;
    }

    var html = '<div class="table-wrap"><table><thead><tr><th>对比维度</th>';
    selected.forEach(function (item) {
      html +=
        '<th><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
        "<span>" + item.name + "</span>" +
        '<button type="button" class="btn btn-secondary btn-sm" data-remove-id="' + item.id + '" aria-label="移除 ' + item.name + '">移除</button>' +
        "</div></th>";
    });
    html += "</tr></thead><tbody>";

    rows.forEach(function (r) {
      html += "<tr><th>" + r.label + "</th>";
      selected.forEach(function (item) {
        html += "<td>" + (item[r.key] || "尚未核实") + "</td>";
      });
      html += "</tr>";
    });

    html += "<tr><th>详情与直达</th>";
    selected.forEach(function (item) {
      html +=
        "<td>" +
        '<a href="../' + item.reviewPath + '">独立评测</a> · ' +
        '<a href="../' + item.profilePath + '">资料档案</a> · ' +
        '<a href="' + item.affiliateUrl + '" target="_blank" rel="nofollow sponsored noopener noreferrer">官网注册</a>' +
        "</td>";
    });
    html += "</tr></tbody></table></div>";

    tableArea.innerHTML = html;

    var removeBtns = tableArea.querySelectorAll("[data-remove-id]");
    removeBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        toggleItem(b.getAttribute("data-remove-id"));
      });
    });
  }

  function render() {
    renderChips();
    renderTable();
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      selectedIds = [];
      render();
    });
  }

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var list = (btn.getAttribute("data-compare-preset") || "").split(",").filter(Boolean);
      selectedIds = list.slice(0, 4);
      render();
    });
  });

  render();
})();
