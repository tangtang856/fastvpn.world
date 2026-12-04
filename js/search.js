(function () {
  "use strict";

  var index = window.FASTVPN_SEARCH_INDEX || [];
  var input = document.getElementById("site-search-input");
  var resultsEl = document.getElementById("site-search-results");
  var countEl = document.getElementById("site-search-count");
  var rootPrefix = document.body.getAttribute("data-root") || "../";

  if (!input || !resultsEl) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render(query) {
    var q = (query || "").trim().toLowerCase();
    var matches = !q
      ? index
      : index.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.type.toLowerCase().indexOf(q) !== -1
          );
        });

    if (countEl) {
      countEl.textContent = q
        ? "共找到 " + matches.length + " 条与“" + query + "”相关的内容"
        : "全站共收录 " + matches.length + " 个公开页面，输入关键词即可实时筛选";
    }

    if (matches.length === 0) {
      resultsEl.innerHTML =
        '<div class="empty-state"><p class="mb-0"><strong>未找到匹配页面</strong></p><p class="text-muted mt-1 mb-0">建议尝试搜索：<code>机场推荐</code>、<code>性价比</code>、<code>CN2</code>、<code>WireGuard</code>、<code>iOS</code> 或品牌名称。</p></div>';
      return;
    }

    var html = '<div class="grid-2">';
    matches.forEach(function (item) {
      html +=
        '<article class="card card-hover">' +
        '<div class="card-meta"><span class="badge badge-blue">' +
        escapeHtml(item.type) +
        "</span></div>" +
        '<h3><a href="' +
        rootPrefix +
        escapeHtml(item.url) +
        '">' +
        escapeHtml(item.title) +
        "</a></h3>" +
        '<p class="text-muted text-small mb-0">关键词标签：' +
        escapeHtml(item.keywords) +
        "</p>" +
        "</article>";
    });
    html += "</div>";
    resultsEl.innerHTML = html;
  }

  var params = new URLSearchParams(window.location.search);
  var initialQ = params.get("q") || "";
  if (initialQ) input.value = initialQ;
  render(initialQ);

  input.addEventListener("input", function () {
    render(input.value);
  });
})();
