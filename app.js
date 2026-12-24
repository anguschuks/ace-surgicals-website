/* ACE Surgicals — site behaviour. Product data lives in products.js. */
(function () {
  "use strict";
  var WHATSAPP = "2349077600522";          // sales desk, international format without +
  var EMAIL = "sales@acesurgicals.com";
  var IMG = "img/products/";
  var TINTS = ["#cfe6fb", "#d7e1ff", "#ffe1ea", "#d2f3ea", "#e6e0fb", "#d9eefe", "#fde7cf", "#dcefff", "#e3ecf5", "#d8f0ff"];

  function slug(p) {
    return String(p.img || p.name || "").replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  var products = (window.PRODUCTS || []).map(function (p) { p.id = p.id || slug(p); return p; });
  var cats = window.CATEGORIES || [];
  var packs = window.PACKAGES || [];
  var byId = {}, byName = {};
  products.forEach(function (p) { byId[p.id] = p; byName[p.name] = p; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = { cat: "All", q: "", all: false };
  var PREVIEW = 16; // items shown before "Show all"
  var MAX_QTY = 999;
  var list = load();

  // Only accept real product slugs and whole-number quantities from storage (auto-migrates legacy numeric keys)
  function load() {
    var out = {}, migrated = false;
    try {
      var raw = JSON.parse(localStorage.getItem("ace-quote") || "{}");
      Object.keys(raw || {}).forEach(function (k) {
        var q = Math.floor(Number(raw[k]));
        if (!(q > 0)) return;
        q = Math.min(q, MAX_QTY);
        if (byId[k]) { out[k] = q; }
        else if (/^\d+$/.test(k) && products[+k]) { out[products[+k].id] = q; migrated = true; }
      });
    } catch (e) {}
    if (migrated) { try { localStorage.setItem("ace-quote", JSON.stringify(out)); } catch (e) {} }
    return out;
  }
  function save() { try { localStorage.setItem("ace-quote", JSON.stringify(list)); } catch (e) {} }
  function wa(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }

  /* ---------- header glass on scroll ---------- */
  var top = $("[data-top]");
  function onScroll() { top.classList.toggle("scrolled", window.scrollY > 10); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- menu (small screens) ---------- */
  var nav = $("[data-nav]"), menu = $("[data-menu]");
  function setMenu(open) { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); }
  menu.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Order Desk figures (set in products.js) ---------- */
  var app = window.ORDER_APP || {};
  function fmtNaira(v) {
    var n = Math.round(Number(v) || 0);
    return "\u20A6" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var p = function (x) { return (x < 10 ? "0" : "") + x; };
    return ", updated " + p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function showDeskFigures(total, cats) {
    if (total) {
      $("[data-products]").textContent = Math.floor(total / 10) * 10 + "+";
      $$("[data-products-n]").forEach(function (el) { el.textContent = total; });
    }
    if (cats && cats.length) {
      $("[data-cats]").textContent = cats.length;
      $("[data-desk-cats]").innerHTML = cats.map(function (c) { return "<span>" + esc(c[0]) + " <small>" + c[1] + "</small></span>"; }).join("");
      var pmChips = $("[data-pm-chips]");
      if (pmChips) {
        pmChips.innerHTML = '<span class="pm-chip on">All <b>' + esc(total || "") + "</b></span>" +
          cats.slice(0, 2).map(function (c) { return '<span class="pm-chip">' + esc(c[0]) + " <b>" + c[1] + "</b></span>"; }).join("");
      }
    }
  }
  function showDeskPreview(j) {
    var pmDate = $("[data-pm-date]");
    if (pmDate && j.updated) pmDate.textContent = fmtDate(j.updated);
    var pmItems = $("[data-pm-items]");
    if (pmItems && j.items && j.items.length) {
      pmItems.innerHTML = j.items.slice(0, 4).map(function (it) {
        return '<div class="pm-card"><span class="pm-no">No. ' + esc(it[0]) + "</span>" +
          "<strong>" + esc(it[2] || "") + "</strong>" +
          "<p>" + esc(it[3] || "") + "</p>" +
          '<div class="pm-price">' + fmtNaira(it[4]) + "<small>per unit</small></div></div>";
      }).join("");
    }
  }
  showDeskFigures(app.products, app.categories);
  /* live figures from the same price list the Order Desk uses (cached 10 min in sessionStorage to save mobile data) */
  function applyCatalog(j) {
    if (!j || !j.items || !j.items.length || !j.cats) return;
    var n = {}; j.items.forEach(function (it) { var c = j.cats[it[1]]; n[c] = (n[c] || 0) + 1; });
    var cats = Object.keys(n).map(function (c) { return [c, n[c]]; }).sort(function (a, b) { return b[1] - a[1]; });
    showDeskFigures(j.items.length, cats);
    showDeskPreview(j);
  }
  if (app.catalog && window.fetch) {
    var cachedCatalog = null;
    try {
      var rawCat = JSON.parse(sessionStorage.getItem("ace-desk-cache") || "null");
      if (rawCat && Date.now() - rawCat.at < 600000 && rawCat.data) cachedCatalog = rawCat.data;
    } catch (e) {}
    if (cachedCatalog) {
      applyCatalog(cachedCatalog);
    } else {
      fetch(app.catalog, { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (doc) {
        var j = JSON.parse(((doc.fields || {}).json || {}).stringValue || "null");
        applyCatalog(j);
        try { sessionStorage.setItem("ace-desk-cache", JSON.stringify({ at: Date.now(), data: j })); } catch (e) {}
      }).catch(function () {});
    }
  }
  if (app.url) $$("[data-app-link]").forEach(function (a) { a.href = app.url; });

  /* ---------- hero stage: rotating featured products ---------- */
  var featured = products.filter(function (p) { return p.featured; });
  var shots = $("[data-shots]"), dots = $("[data-stage-dots]"), cur = 0, timer;
  shots.innerHTML = featured.map(function (p, i) {
    // only the first photo loads up front; the rest load as they rotate in
    var src = IMG + esc(p.slide || p.img);
    return '<figure class="shot' + (i === 0 ? " on" : "") + '"><img ' + (i === 0 ? 'src="' + src + '" fetchpriority="high"' : 'data-src="' + src + '"') + ' alt="' + esc(p.slideAlt || p.name) + '" width="640" height="640"></figure>';
  }).join("");
  dots.innerHTML = featured.map(function (p, i) {
    return '<button type="button" aria-label="Show ' + esc(p.slideAlt || p.name) + '" aria-pressed="' + (i === 0) + '" data-dot="' + i + '"></button>';
  }).join("");
  function show(i) {
    cur = (i + featured.length) % featured.length;
    $$(".shot", shots).forEach(function (s, k) { s.classList.toggle("on", k === cur); });
    $$("button", dots).forEach(function (d, k) { d.setAttribute("aria-pressed", k === cur); });
    [cur, (cur + 1) % featured.length].forEach(function (k) {   // load this photo and the next
      var img = $$(".shot img", shots)[k];
      if (img && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
    });
  }
  function play() { if (calm || featured.length < 2) return; clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 3800); }
  dots.addEventListener("click", function (e) { var d = e.target.closest("[data-dot]"); if (d) { show(+d.dataset.dot); play(); } });
  $(".stage").addEventListener("mouseenter", function () { clearInterval(timer); });
  $(".stage").addEventListener("mouseleave", play);
  if (featured.length) { show(0); play(); }

  /* ---------- ticker ---------- */
  var tick = products.filter(function (p, i) { return i % 3 === 0; }).map(function (p) { return "<span>" + esc(p.name) + "</span>"; }).join("");
  $("[data-ticker]").innerHTML = '<div class="tk">' + tick + '</div><div class="tk" aria-hidden="true">' + tick + "</div>";

  /* ---------- departments ---------- */
  $("[data-depts]").innerHTML = cats.map(function (c, i) {
    var items = products.filter(function (p) { return p.cat === c; });
    var photo = (window.CATEGORY_PHOTOS || {})[c] || (items[0] && items[0].img);
    return '<li class="reveal" style="--i:' + (i % 5) + '"><a class="dept" href="#equipment" data-dept="' + esc(c) + '" style="--tint:' + TINTS[i % TINTS.length] + '">' +
      "<div><h3>" + esc(c) + "</h3><small>" + items.length + " items</small></div>" +
      '<span class="go" aria-hidden="true">+</span>' +
      (photo ? '<img src="' + IMG + esc(photo) + '" alt="" loading="lazy" width="640" height="640">' : "") + "</a></li>";
  }).join("");
  $("[data-depts]").addEventListener("click", function (e) {
    var a = e.target.closest("[data-dept]"); if (!a) return;
    e.preventDefault(); state.cat = a.dataset.dept; state.q = ""; search.value = "";
    renderChips(); renderGrid(); goTo("#equipment");
  });

  /* ---------- category chips ---------- */
  var chips = $("[data-chips]");
  function renderChips() {
    chips.innerHTML = ["All"].concat(cats).map(function (c) {
      var n = c === "All" ? products.length : products.filter(function (p) { return p.cat === c; }).length;
      return '<button type="button" class="chip" aria-pressed="' + (state.cat === c) + '" data-cat="' + esc(c) + '">' + esc(c) + " <small>" + n + "</small></button>";
    }).join("");
  }
  chips.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.getAttribute("data-cat"); renderChips(); renderGrid();
  });

  /* ---------- grid ---------- */
  var grid = $("[data-grid]"), status = $("[data-status]"), empty = $("[data-empty]"), more = $("[data-more]");
  function matches(p) {
    if (state.cat !== "All" && p.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = (p.name + " " + p.cat + " " + (p.brand || "") + " " + (p.note || "")).toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
  }
  function renderGrid() {
    if (!products.length) {   // products.js failed to load: say so instead of showing an empty list
      more.hidden = true; empty.hidden = true; status.textContent = "";
      grid.innerHTML = '<li class="noscript">Our equipment list didn\'t load. Please refresh the page, ' +
        '<a href="' + wa("Hello ACE Surgicals, I'd like a quote for some equipment.") + '" target="_blank" rel="noopener noreferrer">ask us on WhatsApp</a>' +
        ' or see the full price list in the <a href="https://order.acesurgicals.com/" target="_blank" rel="noopener noreferrer">Order Desk</a>.</li>';
      return;
    }
    var rows = products.filter(matches);
    var limited = state.cat === "All" && !state.q && !state.all && rows.length > PREVIEW;
    more.hidden = !limited;
    more.firstElementChild.textContent = "Show all " + rows.length + " items";
    grid.innerHTML = (limited ? rows.slice(0, PREVIEW) : rows).map(function (p) {
      var inList = !!list[p.id];
      return '<li class="card"><div class="tile"><img loading="lazy" decoding="async" src="' + IMG + esc(p.img) + '" alt="' + esc(p.name) + '" width="640" height="640"></div>' +
        '<div class="bd"><span class="meta">' + esc(p.brand ? p.brand + ", " + p.cat : p.cat) + "</span>" +
        "<h3>" + esc(p.name) + "</h3><p>" + esc(p.note || "") + "</p>" +
        '<button type="button" class="add" data-add="' + esc(p.id) + '" data-in="' + inList + '">' + (inList ? "Added to quote ✓" : "Add to quote") + "</button></div></li>";
    }).join("");
    var label = state.cat === "All" ? "items" : state.cat.toLowerCase() + " items";
    status.textContent = rows.length + " " + (rows.length === 1 ? "item" : label) + (state.q ? ' matching "' + state.q + '"' : "");
    empty.hidden = rows.length > 0;
    $("[data-ask]").href = wa("Hello ACE Surgicals, do you supply: " + (state.q || "") + "?");
  }
  more.addEventListener("click", function () { state.all = true; renderGrid(); });
  var lastTap = { id: null, at: 0 };   // a quick double-tap counts as one tap
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    var id = b.getAttribute("data-add"), now = Date.now();
    if (id === lastTap.id && now - lastTap.at < 600) return;
    lastTap = { id: id, at: now };
    toggle(id);
  });

  function syncCardButtons() {
    $$("[data-add]", grid).forEach(function (b) {
      var inList = !!list[b.getAttribute("data-add")];
      b.setAttribute("data-in", inList);
      b.textContent = inList ? "Added to quote ✓" : "Add to quote";
    });
  }
  function toggle(id) {
    if (!byId[id]) return;
    if (list[id]) { delete list[id]; toast("Removed from quote list"); }
    else { list[id] = 1; toast("Added: " + byId[id].name); bump(); }
    save(); refresh();
  }
  function refresh() { syncCardButtons(); renderList(); if (undoBox && count() > 0) { undoBox.hidden = true; undoList = null; } }
  // another open tab changed the quote list: pick up its version
  addEventListener("storage", function (e) { if (e.key === "ace-quote") { list = load(); refresh(); } });

  /* ---------- packages ---------- */
  $("[data-packages]").innerHTML = packs.map(function (k, i) {
    var items = k.items.filter(function (n) { return byName[n]; });
    return '<li class="pkg reveal" style="--i:' + i + '"><span class="tag">' + items.length + ' items</span><div class="pimg"><img src="' + IMG + esc(k.img) + '" alt="" loading="lazy"></div>' +
      '<div class="pbd"><h3>' + esc(k.name) + "</h3><p>" + esc(k.note) + "</p><ul>" +
      items.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") +
      '</ul><button type="button" data-pack="' + i + '">Add all to quote</button></div></li>';
  }).join("");
  $("[data-packages]").addEventListener("click", function (e) {
    var b = e.target.closest("[data-pack]"); if (!b) return;
    var k = packs[b.dataset.pack];
    k.items.forEach(function (n) { var p = byName[n]; if (p) list[p.id] = list[p.id] || 1; });
    save(); refresh(); bump(); toast(k.name + " added to your quote list");
  });

  /* ---------- search ---------- */
  var search = $("[data-search]"), heroQ = $("#q");
  function goTo(sel) { $(sel).scrollIntoView({ behavior: calm ? "auto" : "smooth" }); }
  function setQuery(q) { state.q = q.trim(); state.cat = "All"; search.value = state.q; renderChips(); renderGrid(); goTo("#equipment"); }
  search.addEventListener("input", function () { state.q = search.value.trim(); renderGrid(); });
  $("[data-finder]").addEventListener("submit", function (e) { e.preventDefault(); setQuery(heroQ.value); });

  /* ---------- quote list drawer ---------- */
  var drawer = $("[data-drawer]"), scrim = $("[data-scrim]"), items = $("[data-items]"), clearBtn = $("[data-clear]"), formErr = $("[data-form-error]"), lastFocus;
  function count() { return Object.keys(list).reduce(function (n, k) { return byId[k] ? n + list[k] : n; }, 0); }
  function renderList() {
    var ids = Object.keys(list).filter(function (k) { return byId[k]; });
    $("[data-count]").textContent = count();
    $("[data-dl-empty]").hidden = ids.length > 0;
    if (clearBtn) clearBtn.hidden = ids.length === 0;
    if (ids.length > 0 && formErr) formErr.hidden = true;
    items.innerHTML = ids.map(function (k) {
      var p = byId[k];
      return '<li><img src="' + IMG + esc(p.img) + '" alt=""><div><div class="nm">' + esc(p.name) + '</div><button type="button" class="rm" data-rm="' + esc(k) + '">Remove</button></div>' +
        '<div class="qty" aria-label="Quantity"><button type="button" data-dec="' + esc(k) + '" aria-label="Fewer">−</button><span>' + list[k] + '</span><button type="button" data-inc="' + esc(k) + '" aria-label="More">+</button></div></li>';
    }).join("");
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      undoList = list; list = {}; save(); refresh();
      undoBox.hidden = false; $("[data-undo-btn]").focus();   // one tap brings the list back
    });
  }
  var undoList = null, undoBox = $("[data-undo]");
  $("[data-undo-btn]").addEventListener("click", function () {
    if (undoList) { list = undoList; save(); refresh(); }
    undoList = null; undoBox.hidden = true; toast("Quote list restored");
    $("[data-close]").focus();
  });
  items.addEventListener("click", function (e) {
    var t = e.target, k;
    if ((k = t.getAttribute("data-inc"))) list[k] = Math.min(list[k] + 1, MAX_QTY);
    else if ((k = t.getAttribute("data-dec"))) { list[k]--; if (list[k] < 1) delete list[k]; }
    else if ((k = t.getAttribute("data-rm"))) delete list[k];
    else return;
    save(); refresh();
  });
  function openList() { lastFocus = document.activeElement; drawer.hidden = false; scrim.hidden = false; document.body.classList.add("list-open"); document.body.style.overflow = "hidden"; $("[data-close]").focus(); }
  function closeList() { drawer.hidden = true; scrim.hidden = true; document.body.classList.remove("list-open"); if (undoBox) { undoBox.hidden = true; undoList = null; } document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $$("[data-open-list]").forEach(function (b) { b.addEventListener("click", openList); });
  $("[data-close]").addEventListener("click", closeList);
  scrim.addEventListener("click", closeList);
  document.addEventListener("keydown", function (e) {
    if (drawer.hidden) return;
    if (e.key === "Escape") return closeList();
    if (e.key === "Tab") {   // keep keyboard focus inside the open quote list
      var f = $$("button, input, textarea, a[href]", drawer), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function message(form) {
    var f = form.elements, lines = ["Hello ACE Surgicals, please send me a pro-forma quotation for:", ""], n = 0;
    Object.keys(list).forEach(function (k) { if (byId[k]) lines.push(++n + ". " + byId[k].name + " × " + list[k]); });
    if (!n) lines.push("(I'll describe what I need below)");
    lines.push("");
    // tidy stray spaces; notes keep their line breaks
    var clean = function (v) { return v.replace(/[ \t]+/g, " ").trim(); };
    var name = clean(f.name.value), org = clean(f.org.value), city = clean(f.city.value);
    var notes = f.msg.value.split("\n").map(clean).join("\n").trim();
    if (name) lines.push("Name: " + name);
    if (org) lines.push("Facility: " + org);
    if (city) lines.push("Location: " + city);
    if (notes) lines.push("Notes: " + notes);
    lines.push("", "Sent from the ACE Surgicals website");
    return lines.join("\n");
  }
  var form = $("[data-send]");
  function hasQuoteContent() {
    return count() > 0 || form.elements.msg.value.trim().length > 0;
  }
  function showFormError(msg) {
    if (!formErr) return;
    formErr.textContent = msg;
    formErr.hidden = false;
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return false; });
    }
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Promise.resolve(ok);
    } catch (e) { return Promise.resolve(false); }
  }
  form.addEventListener("input", function () { if (formErr) formErr.hidden = true; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!hasQuoteContent()) {
      showFormError("Add at least one item or describe what you need below.");
      form.elements.msg.focus();
      return;
    }
    var text = message(form), url = wa(text);
    if (url.length > 1800) {
      copyText(text).then(function (ok) { if (ok) toast("Long list copied — paste into WhatsApp if needed"); });
    }
    // Open WhatsApp once. Without the "noopener" feature window.open reports the new tab,
    // so the same-tab fallback only runs when a popup blocker really stopped it.
    var win = window.open(url, "_blank");
    if (win) { try { win.opener = null; } catch (err) {} }
    else location.href = url;
  });
  var copyBtn = $("[data-copy]");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!hasQuoteContent()) {
        showFormError("Add at least one item or describe what you need first.");
        form.elements.msg.focus();
        return;
      }
      copyText(message(form)).then(function (ok) {
        toast(ok ? "Quote text copied to clipboard" : "Could not copy — please select and copy manually");
      });
    });
  }
  $("[data-mail]").addEventListener("click", function (e) {
    e.preventDefault();
    if (!hasQuoteContent()) {
      showFormError("Add at least one item or describe what you need below.");
      form.elements.msg.focus();
      return;
    }
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Quotation request") + "&body=" + encodeURIComponent(message(form));
  });

  /* ---------- floating WhatsApp FAB: hide while hero CTA is visible ---------- */
  var fab = $(".fab"), hero = $(".hero");
  if (fab && hero && "IntersectionObserver" in window) {
    fab.classList.add("is-hidden");
    new IntersectionObserver(function (entries) {
      fab.classList.toggle("is-hidden", entries[0].isIntersecting);
    }, { threshold: 0.12 }).observe(hero);
  }

  /* ---------- scroll reveals ---------- */
  function observe() {
    var targets = $$(".reveal:not(.in), .how-track:not(.in)");
    if (!("IntersectionObserver" in window) || calm) { targets.forEach(function (t) { t.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
  }
  $$(".steps .reveal, .svc-list .reveal, .serve-grid .reveal, .facts .reveal").forEach(function (el, i, arr) {
    el.style.setProperty("--i", Array.prototype.indexOf.call(el.parentNode.children, el));
  });

  /* ---------- map: load Google Maps only on request ---------- */
  $("[data-map-load]").addEventListener("click", function () {
    $("[data-map]").innerHTML = '<iframe title="Map to ACE Surgicals, Post Office Road, Kano" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" src="https://www.google.com/maps?q=Post+Office+Road,+Fagge,+Kano,+Nigeria&amp;output=embed"></iframe>';
  });

  /* ---------- small helpers ---------- */
  var toastEl = $("[data-toast]"), tt;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 1900); }
  function bump() { var b = $(".list-btn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  $("[data-year]").textContent = new Date().getFullYear();

  renderChips(); renderGrid(); renderList(); observe();
})();
