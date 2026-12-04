/* STAIR Lab - rendering script. Content lives in data.js. */
(function () {
  "use strict";

  var D = window.STAIR;
  var page = document.body.getAttribute("data-page") || "home";

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function initials(name) {
    var parts = name.split(/\s+/).filter(Boolean);
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  var ICON = {
    bug: '<path d="M8 2l1.9 1.9M16 2l-1.9 1.9M9 7.1V6a3 3 0 016 0v1.1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 014-4h4a4 4 0 014 4v3c0 3.3-2.7 6-6 6z"/><path d="M12 20v-9M6.5 13H3M21 13h-3.5M6 9.5L3.5 8M18 9.5L20.5 8M6 17l-2.5 1.5M18 17l2.5 1.5"/>',
    spec: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 15l2 2 4-4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 00-.9-2.6c3.1-.4 6.4-1.6 6.4-7A5.4 5.4 0 0020 4.8 5 5 0 0019.9 1S18.7.6 16 2.5a13.4 13.4 0 00-7 0C6.3.6 5.1 1 5.1 1A5 5 0 005 4.8a5.4 5.4 0 00-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 00-.9 2.6V22"/>',
    scholar: '<path d="M22 10L12 4 2 10l10 6 10-6z"/><path d="M6 12.4V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.6"/>',
    linkedin: '<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
    cv: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>',
    users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20V2H6.5A2.5 2.5 0 004 4.5v15z"/><path d="M6.5 17A2.5 2.5 0 004 19.5 2.5 2.5 0 006.5 22H20v-5"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>'
  };

  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || "") + "</svg>";
  }

  var TAGS = {
    award: { label: "Award", icon: "trophy" },
    paper: { label: "Paper", icon: "book" },
    talk: { label: "Talk", icon: "mic" },
    people: { label: "People", icon: "users" },
    service: { label: "Service", icon: "flag" }
  };

  var TYPE_LABEL = { conference: "Conference", journal: "Journal", workshop: "Workshop" };

  /* name -> person lookup (for highlighting lab members in author lists) */
  var byName = {};
  D.people.forEach(function (p) {
    p.id = slug(p.name);
    byName[p.name] = p;
    (p.aliases || []).forEach(function (a) { byName[a] = p; });
  });

  function personPapers(p) {
    return D.publications.filter(function (pub) {
      return pub.authors.some(function (a) { return byName[a] === p; });
    });
  }

  function authorsHtml(list) {
    return list.map(function (a) {
      var p = byName[a];
      if (!p) return esc(a);
      if (p.group === "pi") return '<a class="au au-pi" href="people.html#' + p.id + '">' + esc(a) + "</a>";
      return '<a class="au au-lab" href="people.html#' + p.id + '" title="STAIR Lab member">' + esc(a) + "</a>";
    }).join(", ");
  }

  function linkButtons(links) {
    var map = { pdf: "PDF", arxiv: "arXiv", doi: "DOI", code: "Code", slides: "Slides", video: "Video" };
    return Object.keys(links || {}).map(function (k) {
      return '<a class="chip-link" href="' + esc(links[k]) + '" target="_blank" rel="noopener">' + (map[k] || esc(k)) + "</a>";
    }).join("");
  }

  function pubHtml(p, opts) {
    opts = opts || {};
    return (
      '<article class="pub" data-year="' + p.year + '" data-type="' + p.type + '">' +
        '<div class="pub-venue"><span class="venue-tag venue-' + p.type + '">' + esc(p.venue) + "</span></div>" +
        '<div class="pub-body">' +
          '<h3 class="pub-title">' + esc(p.title) + "</h3>" +
          '<p class="pub-authors">' + authorsHtml(p.authors) + "</p>" +
          (opts.compact ? "" : '<p class="pub-where">' + esc(p.venueFull) + "</p>") +
          '<div class="pub-meta">' +
            (p.award ? '<span class="award">' + icon("trophy") + esc(p.award) + "</span>" : "") +
            linkButtons(p.links) +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function newsHtml(n) {
    var t = TAGS[n.tag] || TAGS.paper;
    return (
      '<li class="news-item tag-' + n.tag + '" data-tag="' + n.tag + '">' +
        '<span class="news-icon">' + icon(t.icon) + "</span>" +
        '<div><div class="news-date">' + esc(n.date) + ' <span class="news-tag">' + t.label + "</span></div>" +
        '<p class="news-text">' + n.text + "</p></div>" +
      "</li>"
    );
  }

  function avatar(p, size) {
    if (p.photo) {
      return '<img class="avatar ' + (size || "") + '" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">';
    }
    return '<div class="avatar avatar-initials ' + (size || "") + '" aria-hidden="true">' + initials(p.name) + "</div>";
  }

  function socialLinks(links) {
    var order = [["website", "globe", "Website"], ["scholar", "scholar", "Google Scholar"], ["github", "github", "GitHub"],
                 ["linkedin", "linkedin", "LinkedIn"], ["email", "email", "Email"], ["cv", "cv", "CV"]];
    return order.filter(function (o) { return links && links[o[0]]; }).map(function (o) {
      var href = o[0] === "email" ? "mailto:" + links.email : links[o[0]];
      return '<a class="social" href="' + esc(href) + '"' + (o[0] === "email" ? "" : ' target="_blank" rel="noopener"') +
        ' aria-label="' + o[2] + '" title="' + o[2] + '">' + icon(o[1]) + "</a>";
    }).join("");
  }

  function $(sel) { return document.querySelector(sel); }
  function setHtml(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }

  /* ---------- header & footer ---------- */

  var NAV = [
    ["home", "index.html", "Home"],
    ["research", "research.html", "Research"],
    ["people", "people.html", "People"],
    ["publications", "publications.html", "Publications"],
    ["news", "news.html", "News"]
  ];

  setHtml("#site-header",
    '<div class="wrap nav-bar">' +
      '<a class="brand" href="index.html" aria-label="STAIR Lab home">' +
        '<img src="assets/img/stair-mark.png" alt="" width="60" height="29">' +
        '<span class="brand-text"><span class="brand-name"><b>STAIR</b> Lab</span><span class="brand-sub">Texas State University</span></span>' +
      "</a>" +
      '<button class="nav-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<nav class="nav-links" aria-label="Main">' +
        NAV.map(function (n) {
          return '<a href="' + n[1] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : "") + ">" + n[2] + "</a>";
        }).join("") +
        '<a class="nav-cta" href="people.html#join">Join us</a>' +
      "</nav>" +
    "</div>"
  );

  var toggle = $(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var hdr = $("#site-header");
  function onScroll() { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  setHtml("#site-footer",
    '<div class="wrap footer-grid">' +
      '<div class="footer-brand">' +
        '<img src="assets/img/stair-mark.png" alt="STAIR Lab" width="96" height="46">' +
        "<p><b>STAIR Lab</b><br>" + esc(D.lab.tagline) + "</p>" +
      "</div>" +
      "<div><h4>Visit</h4><p>" + D.lab.address.map(esc).join("<br>") + "</p></div>" +
      "<div><h4>Contact</h4><p>Dr. Shibbir Ahmed<br><a href=\"mailto:" + esc(D.lab.email) + "\">" + esc(D.lab.email) + "</a></p>" +
        '<p><a href="' + esc(D.lab.departmentUrl) + '" target="_blank" rel="noopener">Department of Computer Science</a><br>' +
        '<a href="' + esc(D.lab.universityUrl) + '" target="_blank" rel="noopener">Texas State University</a></p></div>' +
      "<div><h4>Explore</h4><p>" + NAV.slice(1).map(function (n) { return '<a href="' + n[1] + '">' + n[2] + "</a>"; }).join("<br>") + "</p></div>" +
    "</div>" +
    '<div class="wrap footer-bottom">&copy; ' + new Date().getFullYear() + " STAIR Lab &middot; Texas State University</div>"
  );

  /* ---------- page: home ---------- */

  if (page === "home") {
    var current = D.people.filter(function (p) { return p.group !== "alumni"; });

    setHtml("#thrust-cards", D.thrusts.map(function (t, i) {
      var n = D.publications.filter(function (p) { return p.thrust === t.id; }).length;
      return '<a class="thrust-card" href="research.html#' + t.id + '">' +
        '<span class="thrust-icon t' + i + '">' + icon(t.icon) + "</span>" +
        "<h3>" + esc(t.title) + "</h3><p>" + esc(t.short) + "</p>" +
        '<span class="thrust-foot">' + n + " papers " + icon("arrow") + "</span></a>";
    }).join(""));

    setHtml("#home-news", D.news.slice(0, 5).map(newsHtml).join(""));
    setHtml("#home-pubs", D.publications.slice(0, 4).map(function (p) { return pubHtml(p, { compact: true }); }).join(""));

    setHtml("#home-people", current.map(function (p) {
      return '<a class="mini-person" href="people.html#' + p.id + '">' + avatar(p, "sm") +
        '<span class="mini-name">' + esc(p.name) + '</span><span class="mini-role">' + esc(p.role.replace(" & Lab Director", "")) + "</span></a>";
    }).join(""));

  }

  /* ---------- page: research ---------- */

  if (page === "research") {
    setHtml("#thrust-detail", D.thrusts.map(function (t, i) {
      var pubs = D.publications.filter(function (p) { return p.thrust === t.id; });
      return '<section class="thrust-detail" id="' + t.id + '">' +
        '<div class="thrust-head"><span class="thrust-icon t' + i + '">' + icon(t.icon) + '</span>' +
        '<div><span class="eyebrow">Research thrust ' + (i + 1) + "</span><h2>" + esc(t.title) + "</h2></div></div>" +
        '<p class="lead">' + esc(t.long) + "</p>" +
        '<h4 class="mini-heading">Related publications (' + pubs.length + ")</h4>" +
        '<div class="pub-list">' + pubs.map(function (p) { return pubHtml(p, { compact: true }); }).join("") + "</div>" +
        "</section>";
    }).join(""));

    setHtml("#tools", D.tools.map(function (t) {
      return '<a class="tool-card" href="' + esc(t.url) + '" target="_blank" rel="noopener">' +
        '<span class="tool-top">' + icon("code") + '<span class="venue-tag venue-conference">' + esc(t.venue) + "</span></span>" +
        "<h3>" + esc(t.name) + "</h3><p>" + esc(t.desc) + '</p><span class="tool-link">' + icon("github") + " View on GitHub</span></a>";
    }).join(""));
  }

  /* ---------- page: people ---------- */

  if (page === "people") {
    var pi = D.people.filter(function (p) { return p.group === "pi"; })[0];
    if (pi) {
      setHtml("#pi",
        '<div class="pi-card" id="' + pi.id + '">' +
          '<div class="pi-photo">' + avatar(pi, "xl") + "</div>" +
          '<div class="pi-body">' +
            '<span class="eyebrow">Principal Investigator</span>' +
            "<h2>Dr. " + esc(pi.name) + "</h2>" +
            '<p class="pi-role">' + esc(pi.role) + " &middot; " + esc(D.lab.department) + "</p>" +
            "<p>" + esc(pi.bio) + "</p>" +
            (pi.teaching ? '<p class="pi-teaching"><b>Teaching:</b> ' + pi.teaching.map(esc).join(" &middot; ") + "</p>" : "") +
            '<div class="socials">' + socialLinks(pi.links) + "</div>" +
          "</div>" +
        "</div>");
    }

    var groups = [
      ["phd", "Ph.D. Students"],
      ["ms", "M.S. Students"],
      ["ug", "Undergraduate Researchers"],
      ["alumni", "Alumni"]
    ];
    setHtml("#groups", groups.map(function (g) {
      var members = D.people.filter(function (p) { return p.group === g[0]; });
      if (!members.length) return "";
      return '<div class="people-group"><h3 class="group-title">' + g[1] + '</h3><div class="people-grid">' +
        members.map(function (p) {
          var papers = personPapers(p);
          return '<article class="person" id="' + p.id + '">' +
            avatar(p, "md") +
            '<h4 class="person-name">' + esc(p.name) + "</h4>" +
            '<p class="person-role">' + esc(p.role) + (p.since ? " &middot; since " + esc(p.since) : "") + "</p>" +
            (p.interests ? '<p class="person-interests">' + esc(p.interests) + "</p>" : "") +
            (papers.length ? '<p class="person-papers">' + icon("book") + papers.length + " lab paper" + (papers.length > 1 ? "s" : "") +
              ": " + papers.map(function (x) { return esc(x.venue); }).join(", ") + "</p>" : "") +
            '<div class="socials">' + socialLinks(p.links) + "</div>" +
          "</article>";
        }).join("") + "</div></div>";
    }).join(""));
  }

  /* ---------- page: publications ---------- */

  if (page === "publications") {
    var years = D.publications.map(function (p) { return p.year; })
      .filter(function (y, i, a) { return a.indexOf(y) === i; }).sort(function (a, b) { return b - a; });
    var types = ["conference", "journal", "workshop"].filter(function (t) {
      return D.publications.some(function (p) { return p.type === t; });
    });
    var state = { year: "all", type: "all", q: "" };

    setHtml("#pub-filters",
      '<div class="filter-row"><span class="filter-label">Year</span>' +
        '<button class="pill active" data-f="year" data-v="all">All</button>' +
        years.map(function (y) { return '<button class="pill" data-f="year" data-v="' + y + '">' + y + "</button>"; }).join("") +
      "</div>" +
      '<div class="filter-row"><span class="filter-label">Type</span>' +
        '<button class="pill active" data-f="type" data-v="all">All</button>' +
        types.map(function (t) { return '<button class="pill" data-f="type" data-v="' + t + '">' + TYPE_LABEL[t] + "</button>"; }).join("") +
      "</div>" +
      '<label class="search">' + icon("search") + '<input type="search" id="pub-q" placeholder="Search titles, authors, venues" aria-label="Search publications"></label>');

    function renderPubs() {
      var q = state.q.toLowerCase();
      var list = D.publications.filter(function (p) {
        if (state.year !== "all" && String(p.year) !== state.year) return false;
        if (state.type !== "all" && p.type !== state.type) return false;
        if (q && (p.title + " " + p.authors.join(" ") + " " + p.venue + " " + p.venueFull).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var html = years.map(function (y) {
        var inYear = list.filter(function (p) { return p.year === y; });
        if (!inYear.length) return "";
        return '<div class="year-block"><h2 class="year">' + y + '<span class="year-count">' + inYear.length + "</span></h2>" +
          '<div class="pub-list">' + inYear.map(function (p) { return pubHtml(p); }).join("") + "</div></div>";
      }).join("");
      setHtml("#pub-results", html || '<p class="empty">No publications match these filters.</p>');
      setHtml("#pub-count", list.length + " of " + D.publications.length + " publications");
    }

    document.getElementById("pub-filters").addEventListener("click", function (e) {
      var b = e.target.closest(".pill");
      if (!b) return;
      state[b.dataset.f] = b.dataset.v;
      document.querySelectorAll('.pill[data-f="' + b.dataset.f + '"]').forEach(function (x) { x.classList.toggle("active", x === b); });
      renderPubs();
    });
    document.getElementById("pub-q").addEventListener("input", function (e) { state.q = e.target.value; renderPubs(); });
    renderPubs();
  }

  /* ---------- page: news ---------- */

  if (page === "news") {
    var tagsUsed = Object.keys(TAGS).filter(function (t) { return D.news.some(function (n) { return n.tag === t; }); });
    var cur = "all";
    setHtml("#news-filters",
      '<button class="pill active" data-v="all">All</button>' +
      tagsUsed.map(function (t) { return '<button class="pill" data-v="' + t + '">' + TAGS[t].label + "</button>"; }).join(""));

    function yearOf(n) { var m = n.date.match(/\d{4}/); return m ? m[0] : ""; }

    function renderNews() {
      var list = D.news.filter(function (n) { return cur === "all" || n.tag === cur; });
      var ys = list.map(yearOf).filter(function (y, i, a) { return a.indexOf(y) === i; });
      setHtml("#news-list", ys.map(function (y) {
        return '<div class="year-block"><h2 class="year">' + y + "</h2>" +
          '<ul class="news-list timeline">' + list.filter(function (n) { return yearOf(n) === y; }).map(newsHtml).join("") + "</ul></div>";
      }).join(""));
    }
    document.getElementById("news-filters").addEventListener("click", function (e) {
      var b = e.target.closest(".pill");
      if (!b) return;
      cur = b.dataset.v;
      document.querySelectorAll("#news-filters .pill").forEach(function (x) { x.classList.toggle("active", x === b); });
      renderNews();
    });
    renderNews();
  }

  /* jump to #anchor after content renders */
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); target.classList.add("flash"); }, 50);
  }
})();
