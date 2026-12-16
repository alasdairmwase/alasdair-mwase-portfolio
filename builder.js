/* Services & Pricing builder: pick services, see an estimate, send to Ronn on WhatsApp + email */
(function () {
  "use strict";
  var WA = "265994517222";
  var EMAIL = "alasdairmwase@gmail.com";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;

  // price: number (MWK) or null = quote. from: true = "from" price. qty: allow quantity.
  var CATALOGUE = [
    { id: "design", title: "Graphic design", sub: "Mix any designs and the bundle price applies automatically", bundleTable: true, type: "multi", items: [
      { id: "flyer", bundle: true, name: "Flyer or poster", price: 15000, from: true, qty: true },
      { id: "social", bundle: true, name: "Social media graphic", price: 8000, from: true, qty: true },
      { id: "banner", bundle: true, name: "Banner design", price: 20000, from: true, qty: true },
      { id: "bcard", bundle: true, name: "Business card", price: 15000, from: true, qty: true },
      { id: "cv", name: "CV / resume", price: 10000 },
      { id: "linkedin", name: "LinkedIn profile optimisation", price: 15000 }
    ]},
    { id: "brand", title: "Brand identity", sub: "Look like the business you want to become", type: "multi", items: [
      { id: "logo", name: "Logo", price: 40000, from: true },
      { id: "guidelines", name: "Brand guidelines", price: 60000 },
      { id: "kit", name: "Startup brand kit", price: 80000 },
      { id: "system", name: "Brand identity system", price: 120000, from: true },
      { id: "complete", name: "Complete brand development", price: 150000, from: true }
    ]},
    { id: "social", title: "Monthly social media", sub: "Consistent, branded content every month. Pick one", type: "single", monthly: true, items: [
      { id: "starter", name: "Starter", price: 45000, desc: "8 branded designs · consistent branding · 2 revisions · 48-hour turnaround" },
      { id: "growth", name: "Growth", price: 80000, desc: "12 designs · content planning & captions · monthly creative direction · priority support", tag: "Most popular" },
      { id: "premium", name: "Premium", price: 150000, desc: "25+ designs & campaign creatives · full content planning · ongoing consultation · dedicated support" }
    ]},
    { id: "print", title: "Print & marketing", sub: "Material people can hold", type: "multi", items: [
      { id: "menu", name: "Menu", price: 25000, from: true },
      { id: "labels", name: "Product labels", price: 35000, from: true },
      { id: "brochure", name: "Brochure", price: 40000, from: true },
      { id: "profile", name: "Company profile", price: 100000, from: true },
      { id: "magazine", name: "Magazine design", price: null }
    ]},
    { id: "digital", title: "Digital & documents", sub: "Decks, reports and content that gets read", type: "multi", items: [
      { id: "report", name: "Report design", price: 30000, from: true },
      { id: "carousel", name: "Carousel", price: 30000, from: true, qty: true },
      { id: "infographic", name: "Proposal or infographic", price: 35000, from: true },
      { id: "video", name: "Video ad creative", price: 45000, from: true },
      { id: "deck", name: "Pitch deck", price: 50000, from: true },
      { id: "research", name: "Research assistance", price: null }
    ]},
    { id: "photo", title: "Photography & marketing support", sub: "Quoted to your brief", type: "multi", items: [
      { id: "photo-product", name: "Product photography", price: null },
      { id: "photo-event", name: "Event photography", price: null },
      { id: "photo-portrait", name: "Portraits & team photos", price: null },
      { id: "mk-research", name: "Market research", price: null },
      { id: "mk-plan", name: "Communication / marketing plan", price: null },
      { id: "mk-campaign", name: "Campaign coordination", price: null }
    ]},
    { id: "partner", title: "Strategic partnerships", sub: "For businesses, NGOs, universities and government. Pick one", type: "single", monthly: true, items: [
      { id: "p-essential", name: "Essential Partner", price: 100000, desc: "Unlimited consultations & monthly planning · 10 designs · priority turnaround · direct WhatsApp support" },
      { id: "p-growth", name: "Growth Partner", price: 180000, desc: "20+ designs · campaign planning & content writing · brand consultation · monthly strategy session" },
      { id: "p-enterprise", name: "Enterprise Partner", price: null, desc: "Dedicated brand management · full campaigns · bespoke reports and presentations" }
    ]},
    { id: "industry", title: "Industry packages", sub: "Ready-made bundles, quoted per project", type: "multi", items: [
      { id: "i-ngo", name: "NGO communications", price: null },
      { id: "i-school", name: "School admissions campaign", price: null },
      { id: "i-restaurant", name: "Restaurant growth", price: null },
      { id: "i-sme", name: "SME growth", price: null },
      { id: "i-startup", name: "Startup launch kit", price: null },
      { id: "i-church", name: "Church media", price: null },
      { id: "i-career", name: "Career launch", price: null }
    ]},
    { id: "speed", title: "Turnaround", sub: "Applies to one-off work", type: "single", required: true, items: [
      { id: "standard", name: "Standard · 3–5 days", pct: 0 },
      { id: "priority", name: "Priority · 24–48 hours", pct: 40 },
      { id: "express", name: "Express · same day", pct: 40 }
    ]}
  ];
  var ANCHOR = { design: "cat-design", brand: "cat-brand", social: "cat-social", photo: "cat-photo", partner: "cat-partner" };

  var PACKS = [[1, 15000], [2, 28000], [3, 40000], [5, 60000], [10, 110000]];
  function bundlePrice(n) { // cheapest mix of packs covering exactly n designs
    var best = [0];
    for (var i = 1; i <= n; i++) { best[i] = Infinity; PACKS.forEach(function (p) { if (p[0] <= i) best[i] = Math.min(best[i], best[i - p[0]] + p[1]); }); }
    return best[n];
  }
  function bundleSplit(n) { var out = [], i = n; var best = [0], pick = [0];
    for (var k = 1; k <= n; k++) { best[k] = Infinity; PACKS.forEach(function (p) { if (p[0] <= k && best[k - p[0]] + p[1] < best[k]) { best[k] = best[k - p[0]] + p[1]; pick[k] = p[0]; } }); }
    while (i > 0) { out.push(pick[i]); i -= pick[i]; } return out; }
  var state = { picked: {}, single: { speed: "standard" }, weekend: false };
  var fmt = function (n) { return "MWK " + Math.round(n).toLocaleString("en-US"); };
  var $ = function (id) { return document.getElementById(id); };
  var root = $("catalogue");
  if (!root) return;

  // ---------- render ----------
  var html = "";
  CATALOGUE.forEach(function (cat, ci) {
    html += '<section class="cat" id="' + (ANCHOR[cat.id] || "cat-" + cat.id) + '"><div class="cat-head"><span class="cat-no">' + String(ci + 1).padStart(2, "0") + '</span><div><h2>' + cat.title + '</h2><p>' + cat.sub + '</p></div></div><div class="opt-grid' + (cat.type === "single" && cat.items[0].desc ? " opt-plans" : "") + '">';
    cat.items.forEach(function (it) {
      var price = it.pct !== undefined ? (it.pct ? "+" + it.pct + "%" : "Included")
        : it.price === null ? "Quote" : (it.from ? "from " : "") + it.price.toLocaleString("en-US") + (cat.monthly ? "<small>/month</small>" : "");
      var input = cat.type === "single" ? '<input type="radio" name="' + cat.id + '" value="' + it.id + '"' + (state.single[cat.id] === it.id ? " checked" : "") + '>' : '<input type="checkbox" value="' + it.id + '">';
      html += '<label class="opt" data-cat="' + cat.id + '" data-id="' + it.id + '">' + input +
        (it.tag ? '<em class="opt-tag">' + it.tag + '</em>' : "") +
        '<span class="opt-name">' + it.name + '</span>' + (it.desc ? '<span class="opt-desc">' + it.desc + '</span>' : "") +
        '<span class="opt-price">' + price + '</span>' +
        (it.qty ? '<span class="qty" hidden><button type="button" data-q="-1" aria-label="Fewer">−</button><output>1</output><button type="button" data-q="1" aria-label="More">+</button></span>' : "") +
        '<span class="opt-tick" aria-hidden="true">✓</span></label>';
    });
    if (cat.id === "speed") html += '<label class="opt opt-weekend"><input type="checkbox" id="weekend"><span class="opt-name">Weekend or holiday delivery</span><span class="opt-price">+50%</span><span class="opt-tick" aria-hidden="true">✓</span></label>';
    html += "</div>";
    if (cat.bundleTable) html += '<div class="bundle-box"><div class="bundle-tiers">' + PACKS.map(function (p) { return '<span data-n="' + p[0] + '"><b>' + p[0] + (p[0] > 1 ? " designs" : " design") + "</b>MWK " + p[1].toLocaleString("en-US") + "</span>"; }).join("") + '</div><p class="bundle-hint" id="bundleHint">Pick flyers, posters, banners, business cards or social graphics. Bundle discounts apply automatically.</p></div>';
    html += "</section>";
  });
  root.innerHTML = html;

  var find = function (catId, id) {
    var c = CATALOGUE.filter(function (x) { return x.id === catId; })[0];
    return { cat: c, it: c.items.filter(function (x) { return x.id === id; })[0] };
  };

  // ---------- interactions ----------
  root.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "weekend") { state.weekend = t.checked; return update(); }
    var opt = t.closest(".opt"); if (!opt) return;
    var cat = opt.dataset.cat, id = opt.dataset.id;
    if (t.type === "radio") { state.single[cat] = id; }
    else if (t.checked) { state.picked[cat + ":" + id] = 1; var q = opt.querySelector(".qty"); if (q) { q.hidden = false; q.querySelector("output").textContent = "1"; } }
    else { delete state.picked[cat + ":" + id]; var q2 = opt.querySelector(".qty"); if (q2) q2.hidden = true; }
    update();
  });
  // allow un-selecting a radio plan by clicking it again
  root.addEventListener("click", function (e) {
    var b = e.target.closest(".qty button");
    if (b) {
      e.preventDefault();
      var opt = b.closest(".opt"), key = opt.dataset.cat + ":" + opt.dataset.id;
      var n = Math.max(1, Math.min(50, (state.picked[key] || 1) + Number(b.dataset.q)));
      state.picked[key] = n; opt.querySelector("output").textContent = n; return update();
    }
    var lab = e.target.closest(".opt");
    if (lab && e.target.tagName !== "INPUT") {
      var r = lab.querySelector('input[type="radio"]'); var c = find(lab.dataset.cat, lab.dataset.id).cat;
      if (r && r.checked && !c.required) { e.preventDefault(); r.checked = false; delete state.single[lab.dataset.cat]; update(); }
    }
  });

  // ---------- totals + message ----------
  function lines() {
    var out = [];
    var bNames = [], bCount = 0, bIndiv = 0;
    Object.keys(state.picked).forEach(function (k) {
      var p = k.split(":"), f = find(p[0], p[1]), n = state.picked[k];
      if (f.it.bundle) { bNames.push(f.it.name + (n > 1 ? " ×" + n : "")); bCount += n; bIndiv += f.it.price * n; return; }
      out.push({ name: f.it.name + (n > 1 ? " ×" + n : ""), price: f.it.price === null ? null : f.it.price * n, from: f.it.from, monthly: false });
    });
    if (bCount) {
      var bp = bundlePrice(bCount), use = Math.min(bp, bIndiv), saved = bIndiv - use;
      out.unshift({ name: (bCount > 1 ? "Design bundle: " + bCount + " designs" : "1 design") + " (" + bNames.join(", ") + ")" + (saved > 0 ? " — you save " + fmt(saved) : ""), price: use, from: true, monthly: false, bundle: true, count: bCount, saved: saved });
    }
    ["social", "partner"].forEach(function (c) {
      if (state.single[c]) { var f = find(c, state.single[c]); out.push({ name: (c === "social" ? "Social media — " : "") + f.it.name + " package", price: f.it.price, monthly: true }); }
    });
    return out;
  }
  function totals() {
    var L = lines(), once = 0, monthly = 0, quotes = 0, from = false;
    L.forEach(function (l) { if (l.price === null) quotes++; else if (l.monthly) monthly += l.price; else { once += l.price; if (l.from) from = true; } });
    var sp = find("speed", state.single.speed).it.pct + (state.weekend ? 50 : 0);
    var surcharge = once * sp / 100;
    return { L: L, once: once + surcharge, base: once, monthly: monthly, quotes: quotes, from: from, sp: sp };
  }
  function update() {
    var T = totals(), list = $("sumList");
    list.innerHTML = T.L.length ? T.L.map(function (l) {
      return "<li><span>" + l.name + "</span><b>" + (l.price === null ? "Quote" : (l.from ? "from " : "") + fmt(l.price) + (l.monthly ? "/mo" : "")) + "</b></li>";
    }).join("") + (T.sp && T.base ? '<li class="sum-sur"><span>Rush / weekend +' + T.sp + "%</span><b>" + fmt(T.base * T.sp / 100) + "</b></li>" : "")
      : '<li class="sum-empty">Nothing selected yet. Tap any service to add it.</li>';
    $("sumOnce").textContent = (T.from ? "from " : "") + fmt(T.once);
    $("sumMonthly").textContent = T.monthly ? fmt(T.monthly) + " / month" : "—";
    $("sumNote").textContent = T.quotes ? T.quotes + " item" + (T.quotes > 1 ? "s" : "") + " quoted after a quick chat. Final price confirmed by Ronn." : "Final price confirmed by Ronn after a quick chat.";
    $("barTotal").textContent = T.monthly && !T.base ? fmt(T.monthly) + "/mo" : (T.from ? "from " : "") + fmt(T.once);
    $("barCount").textContent = T.L.length;
    var bl = T.L.filter(function (l) { return l.bundle; })[0], n = bl ? bl.count : 0, hint = $("bundleHint");
    if (hint) {
      var next = PACKS.filter(function (p) { return p[0] > n; })[0];
      hint.innerHTML = !n ? "Pick flyers, posters, banners, business cards or social graphics. Bundle discounts apply automatically."
        : "<b>" + n + " design" + (n > 1 ? "s" : "") + " selected: " + fmt(bl.price) + "</b>" + (bl.saved > 0 ? " · saving " + fmt(bl.saved) : "") + (next ? " · add " + (next[0] - n) + " more for the " + next[0] + "-design price (" + fmt(next[1]) + ")" : "") + (n > 10 ? " · priced as " + bundleSplit(n).join(" + ") + " packs" : "");
      root.querySelectorAll(".bundle-tiers span").forEach(function (sp) { sp.classList.toggle("on", Number(sp.dataset.n) <= n); });
    }
    document.body.classList.toggle("has-picks", T.L.length > 0);
    root.querySelectorAll(".opt").forEach(function (o) { var i = o.querySelector("input"); o.classList.toggle("on", !!(i && i.checked)); });
  }

  function message(d) {
    var T = totals(), m = [];
    m.push("Hi Ronn 👋 I'd like to work with Better Call Ronn.", "");
    m.push("*Name:* " + d.name);
    if (d.business) m.push("*Business:* " + d.business);
    if (d.phone) m.push("*Phone:* " + d.phone);
    if (d.email) m.push("*Email:* " + d.email);
    m.push("", "*Services I want:*");
    T.L.forEach(function (l) { m.push("• " + l.name + " — " + (l.price === null ? "quote" : (l.from ? "from " : "") + fmt(l.price) + (l.monthly ? "/month" : ""))); });
    m.push("", "*Turnaround:* " + find("speed", state.single.speed).it.name + (state.weekend ? " + weekend/holiday" : ""));
    var est = [];
    if (T.base) est.push((T.from ? "from " : "") + fmt(T.once) + " one-off");
    if (T.monthly) est.push(fmt(T.monthly) + "/month");
    if (est.length) m.push("*Estimate:* " + est.join(" + ") + (T.quotes ? " (+ quoted items)" : ""));
    if (d.deadline) m.push("*Needed by:* " + d.deadline);
    if (d.notes) m.push("", "*Notes:* " + d.notes);
    m.push("", "— sent from alasdairmwase.github.io");
    return m.join("\n");
  }

  var form = $("reqForm");
  function data() { var f = new FormData(form), o = {}; f.forEach(function (v, k) { o[k] = String(v).trim(); }); return o; }
  function valid(d) {
    var err = "";
    if (!lines().length) err = "Pick at least one service first.";
    else if (!d.name) err = "Add your name so Ronn knows who's asking.";
    else if (!d.phone && !d.email) err = "Add a phone number or email so Ronn can reply.";
    $("formError").textContent = err;
    if (err) {
      if (!lines().length) root.scrollIntoView({ behavior: "smooth" });
      else form.querySelector(d.name ? '[name="phone"]' : '[name="name"]').focus();
    }
    return !err;
  }
  var waUrl = function (txt) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt); };
  var mailUrl = function (d, txt) { return "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Service request — " + d.name) + "&body=" + encodeURIComponent(txt.replace(/\*/g, "")); };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = data(); if (d._honey) return; if (!valid(d)) return;
    var txt = message(d);
    window.open(waUrl(txt), "_blank", "noopener"); // must happen inside the click
    var btn = $("sendBtn"); btn.disabled = true; btn.querySelector("span").textContent = "Sending…";
    var payload = { _subject: "New service request — " + d.name + (d.business ? " (" + d.business + ")" : ""), _template: "box", _captcha: "false",
      Name: d.name, Business: d.business || "-", Phone: d.phone || "-", Email: d.email || "-", "Needed by": d.deadline || "-", Request: txt.replace(/\*/g, "") };
    if (d.email) payload._replyto = d.email;
    fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var ok = j && (j.success === true || j.success === "true");
        done(ok ? "Sent to Ronn's email ✓ and WhatsApp is open with your message — just tap send there." :
          "WhatsApp is open with your message — tap send there. (Email didn't go through; use “Email only” if you'd like a copy sent too.)");
      })
      .catch(function () { done("WhatsApp is open with your message — tap send there. (Email didn't go through; use “Email only” to send it by email.)"); });
  });
  function done(msg) { var b = $("sendBtn"); b.disabled = false; b.querySelector("span").textContent = "Send to Ronn"; var ok = $("sentOk"); ok.textContent = msg; ok.hidden = false; }

  $("waOnly").addEventListener("click", function (e) { e.preventDefault(); var d = data(); if (valid(d)) window.open(waUrl(message(d)), "_blank", "noopener"); });
  $("mailOnly").addEventListener("click", function (e) { e.preventDefault(); var d = data(); if (valid(d)) location.href = mailUrl(d, message(d)); });
  $("copyMsg").addEventListener("click", function (e) {
    e.preventDefault(); var d = data(); if (!valid(d)) return;
    var t = message(d).replace(/\*/g, "");
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { e.target.textContent = "Copied ✓"; setTimeout(function () { e.target.textContent = "Copy message"; }, 2000); })
      .catch(function () { window.prompt("Copy your message:", t); });
  });

  // preselect via ?pick=growth,logo or #cat-brand
  try {
    var pick = new URLSearchParams(location.search).get("pick");
    if (pick) pick.split(",").forEach(function (id) {
      var o = root.querySelector('.opt[data-id="' + id + '"] input'); if (o && !o.checked) { o.checked = true; o.dispatchEvent(new Event("change", { bubbles: true })); }
    });
  } catch (e) {}
  update();
})();
