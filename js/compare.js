(function () {
  "use strict";

  var data = window.FASTVPN_AIRPORTS || [];
  var rootPrefix = document.body.getAttribute("data-root") || "../";
  var selectEl = document.getElementById("compare-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableWrapEl = document.getElementById("compare-table-wrap");
  var statusEl = document.getElementById("compare-status");

  if (!selectEl || !chipsEl || !tableWrapEl) return;

  var selectedIds = ["breezenet", "muguang", "feimaoyun"];

  function getById(id) {
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) return data[i];
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSelect() {
    selectEl.innerHTML = "";
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "选择要添加的机场品牌（最多 4 家）...";
    selectEl.appendChild(placeholder);

    data.forEach(function (item) {
      if (selectedIds.indexOf(item.id) === -1) {
        var opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.name + "（" + item.startingPriceText + " · " + item.category + "）";
        selectEl.appendChild(opt);
      }
    });

    var full = selectedIds.length >= 4 || selectEl.options.length <= 1;
    selectEl.disabled = full;
    if (addBtn) addBtn.disabled = full;
  }

  function renderChips() {
    chipsEl.innerHTML = "";
    selectedIds.forEach(function (id) {
      var item = getById(id);
      if (!item) return;
      var chip = document.createElement("span");
      chip.className = "chip";
      chip.innerHTML =
        escapeHtml(item.name) +
        ' <button type="button" aria-label="移除 ' +
        escapeHtml(item.name) +
        '" data-remove-id="' +
        escapeHtml(item.id) +
        '">&times;</button>';
      chipsEl.appendChild(chip);
    });

    chipsEl.querySelectorAll("[data-remove-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var removeId = btn.getAttribute("data-remove-id");
        selectedIds = selectedIds.filter(function (x) {
          return x !== removeId;
        });
        renderAll();
      });
    });
  }

  function renderTable() {
    if (selectedIds.length < 2) {
      tableWrapEl.innerHTML =
        '<div class="empty-state">' +
        '<p class="mb-0"><strong>请至少选择 2 家机场进行横向比较</strong></p>' +
        '<p class="text-muted mt-1 mb-0">当前已选 ' +
        selectedIds.length +
        " 家。请从上方下拉菜单添加品牌，或点击“恢复默认 3 项对比”。</p>" +
        "</div>";
      if (statusEl) statusEl.textContent = "需要至少 2 家品牌才能生成对比表格（最多 4 家）。";
      return;
    }

    var items = selectedIds.map(getById).filter(Boolean);
    if (statusEl) statusEl.textContent = "当前正在横向对比 " + items.length + " 家机场（共收录 14 家，支持自由增删）。";

    var rows = [
      {
        label: "线路类型",
        render: function (a) {
          return '<span class="badge badge-blue">' + escapeHtml(a.category) + "</span>";
        }
      },
      {
        label: "起步价格",
        render: function (a) {
          return "<strong>" + escapeHtml(a.startingPriceText) + "</strong>";
        }
      },
      {
        label: "套餐流量",
        render: function (a) {
          return escapeHtml(a.dataLimitText);
        }
      },
      {
        label: "每 GB 成本核算",
        render: function (a) {
          return escapeHtml(a.perGbCostText);
        }
      },
      {
        label: "节点地区",
        render: function (a) {
          return escapeHtml(a.regions.join("、"));
        }
      },
      {
        label: "支持协议",
        render: function (a) {
          return escapeHtml(a.protocols.join(" / "));
        }
      },
      {
        label: "设备限制",
        render: function (a) {
          return escapeHtml(a.deviceLimit);
        }
      },
      {
        label: "AI 工具支持",
        render: function (a) {
          return escapeHtml(a.aiSupport);
        }
      },
      {
        label: "流媒体支持",
        render: function (a) {
          return escapeHtml(a.streamingSupport);
        }
      },
      {
        label: "主要优点",
        render: function (a) {
          return "<ul>" + a.advantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "注意事项 / 缺点",
        render: function (a) {
          return "<ul>" + a.disadvantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "详情与直达入口",
        render: function (a) {
          return (
            '<a class="btn btn-secondary btn-sm" href="' +
            rootPrefix +
            "airport/" +
            escapeHtml(a.slug) +
            '/index.html">资料</a> ' +
            '<a class="btn btn-secondary btn-sm" href="' +
            rootPrefix +
            "review/" +
            escapeHtml(a.slug) +
            '/index.html">评测</a> ' +
            '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer nofollow" href="' +
            escapeHtml(a.affiliateUrl) +
            '">直达官网</a>'
          );
        }
      }
    ];

    var html = '<div class="table-scroll"><table><thead><tr><th>对比维度</th>';
    items.forEach(function (a) {
      html += "<th>" + escapeHtml(a.name) + "</th>";
    });
    html += "</tr></thead><tbody>";

    rows.forEach(function (r) {
      html += "<tr><th>" + escapeHtml(r.label) + "</th>";
      items.forEach(function (a) {
        html += "<td>" + r.render(a) + "</td>";
      });
      html += "</tr>";
    });

    html += "</tbody></table></div>";
    tableWrapEl.innerHTML = html;
  }

  function renderAll() {
    renderSelect();
    renderChips();
    renderTable();
  }

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val || selectedIds.indexOf(val) !== -1 || selectedIds.length >= 4) return;
      selectedIds.push(val);
      renderAll();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = ["breezenet", "muguang", "feimaoyun"];
      renderAll();
    });
  }

  renderAll();
})();
