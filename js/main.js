(function () {
  "use strict";

  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mainNav = document.querySelector("[data-main-nav]");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open", !expanded);
    });
  }

  // Interactive ranking matrix filter on homepage
  var filterBtns = document.querySelectorAll("[data-rank-filter]");
  var rankSearch = document.getElementById("rank-quick-filter");
  var rankRows = document.querySelectorAll("[data-rank-row]");
  var rankCount = document.getElementById("rank-filter-count");

  if (rankRows.length > 0) {
    var activeFilter = "all";

    function applyRankFilter() {
      var q = rankSearch ? rankSearch.value.trim().toLowerCase() : "";
      var visible = 0;

      rankRows.forEach(function (row) {
        var tags = (row.getAttribute("data-tags") || "").toLowerCase();
        var text = row.textContent.toLowerCase();
        var matchTab = activeFilter === "all" || tags.indexOf(activeFilter) !== -1;
        var matchQuery = !q || text.indexOf(q) !== -1;
        var show = matchTab && matchQuery;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });

      if (rankCount) {
        rankCount.textContent = "当前显示 " + visible + " / " + rankRows.length + " 家机场";
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-rank-filter") || "all";
        filterBtns.forEach(function (b) {
          b.classList.toggle("btn-primary", b === btn);
          b.classList.toggle("btn-secondary", b !== btn);
        });
        applyRankFilter();
      });
    });

    if (rankSearch) {
      rankSearch.addEventListener("input", applyRankFilter);
    }

    applyRankFilter();
  }
})();
