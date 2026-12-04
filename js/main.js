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

  // Interactive header contact popover (Gmail & Telegram)
  var contactWidget = document.querySelector("[data-contact-widget]");
  var contactToggle = document.querySelector("[data-contact-toggle]");
  var contactPopover = document.querySelector("[data-contact-popover]");
  var contactClose = document.querySelector("[data-contact-close]");

  if (contactWidget && contactToggle && contactPopover) {
    function setContactOpen(open) {
      contactToggle.setAttribute("aria-expanded", String(open));
      contactPopover.hidden = !open;
    }

    contactToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setContactOpen(contactPopover.hidden);
    });

    if (contactClose) {
      contactClose.addEventListener("click", function () {
        setContactOpen(false);
      });
    }

    document.addEventListener("click", function (e) {
      if (!contactPopover.hidden && !contactWidget.contains(e.target)) {
        setContactOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !contactPopover.hidden) {
        setContactOpen(false);
      }
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email") || "";
      if (!email) return;
      var orig = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          btn.textContent = "已复制邮箱 ✓";
          setTimeout(function () { btn.textContent = orig; }, 2200);
        }).catch(function () {
          btn.textContent = email;
        });
      } else {
        btn.textContent = email;
      }
    });
  });

  // Make multi-button .card-hover cards clickable anywhere outside explicit buttons/links
  document.querySelectorAll(".card-hover").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) return;
      var sel = window.getSelection ? window.getSelection().toString() : "";
      if (sel) return;
      var primary = card.querySelector("h2 a, h3 a, .card-footer a");
      if (primary && primary.getAttribute("href")) {
        window.location.href = primary.getAttribute("href");
      }
    });
  });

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
