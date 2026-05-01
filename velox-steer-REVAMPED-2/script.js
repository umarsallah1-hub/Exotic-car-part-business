(function () {
  /* A–Z makes with vehicle lines / families */
  var BRAND_MODELS = {
    "Alfa Romeo":    ["Giulia", "Stelvio", "Tonale", "4C"],
    "Aston Martin":  ["DB11", "DB12", "DBS Superleggera", "Vantage", "DBX"],
    "Audi":          ["A1 / A2", "A3 / S3 / RS3", "A4 / S4 / RS4", "A5 / S5 / RS5", "A6 / S6 / RS6", "A7 / S7 / RS7", "A8", "Q2 / Q3", "Q5 / Q7 / Q8", "R8", "TT / TTS", "e-tron / Q8 e-tron"],
    "Bentley":       ["Continental GT / GTC", "Flying Spur", "Bentayga"],
    "BMW":           ["1 Series", "2 Series / M2", "3 Series / M3", "4 Series / M4", "5 Series / M5", "7 Series", "8 Series / M8", "X1 / X2 / X3 / X4", "X5 / X6 / X7", "i4 / i5 / i7 / iX", "Z4"],
    "Bugatti":       ["Chiron", "Veyron", "Divo", "Tourbillon"],
    "Citroën":       ["C1 / C2", "C3 / C3 Aircross", "C4 / C5 / C5 X", "Berlingo / SpaceTourer"],
    "Dacia":         ["Sandero / Logan", "Duster", "Jogger", "Spring EV"],
    "DS":            ["DS 3", "DS 4", "DS 7", "DS 9"],
    "Ferrari":       ["296 GTB / GTS", "488 / F8 Tributo", "Roma / Roma Spider", "SF90 Stradale", "812 / 812 GTS", "Purosangue", "GTC4Lusso"],
    "Fiat / Abarth": ["500 / 500C / Abarth 500", "Panda", "Tipo / Egea", "500X / 500L"],
    "Ford (EU)":     ["Fiesta / Fiesta ST", "Focus / Focus ST / RS", "Puma / Puma ST", "Kuga", "Mustang / Mach-E", "Mondeo"],
    "Honda":         ["Civic / Civic Type R", "CR-V", "HR-V", "Jazz / Fit", "e / e:Ny1"],
    "Hyundai":       ["i20 / i20 N", "i30 / i30 N", "Elantra N", "Tucson", "Santa Fe", "IONIQ 5 / 6"],
    "Infiniti":      ["Q30 / Q50 / Q60", "QX50 / QX55 / QX70"],
    "Jaguar":        ["F-Type", "XE / XF", "F-Pace / E-Pace / I-Pace"],
    "Kia":           ["Stinger", "Ceed / ProCeed", "Sportage", "EV6 / EV9"],
    "Lamborghini":   ["Huracán / Sterrato", "Urus / Urus S", "Revuelto"],
    "Lancia":        ["Ypsilon", "Delta (new)"],
    "Land Rover":    ["Defender 90 / 110", "Discovery / Discovery Sport", "Range Rover", "Range Rover Sport", "Range Rover Evoque / Velar"],
    "Lexus":         ["IS / GS", "RC / LC", "UX / NX / RX", "ES / LS"],
    "Lotus":         ["Emira", "Eletre", "Evija", "Exige / Elise"],
    "Maserati":      ["GranTurismo / GranCabrio", "Ghibli / Quattroporte", "Levante", "Grecale"],
    "McLaren":       ["570S / 570GT", "720S / 720S Spider", "Artura", "750S", "GT"],
    "Mercedes-Benz": ["A / B / CLA Class", "C / E / S Class", "GLA / GLB / GLC", "GLE / GLS / G-Class", "AMG GT / SL / SLK", "EQ / EQS / EQE"],
    "MINI":          ["Cooper / S / JCW", "Clubman", "Countryman", "Convertible", "Electric / Aceman"],
    "Nissan":        ["GT-R", "370Z / 400Z", "Juke / Qashqai / X-Trail"],
    "Opel / Vauxhall": ["Corsa / Corsa-e", "Astra / Astra-e", "Mokka / Mokka-e", "Insignia / Crossland"],
    "Peugeot":       ["108 / 208 / e-208", "308 / 408", "508 / 508 SW", "2008 / 3008 / 5008"],
    "Porsche":       ["718 Boxster / Cayman", "911 (991 / 992)", "Macan / Macan EV", "Cayenne / Cayenne Coupé", "Panamera", "Taycan / Taycan Cross Turismo"],
    "Renault":       ["Clio / Clio RS", "Mégane / Mégane RS", "Arkana / Kadjar / Austral", "Zoe / R5 / Mégane E-Tech"],
    "Rolls-Royce":   ["Ghost / Ghost Extended", "Wraith / Dawn", "Phantom / Phantom Extended", "Cullinan", "Spectre"],
    "SEAT / Cupra":  ["Ibiza / Arona", "Leon / Leon ST", "Ateca", "Formentor", "Born / Terramar"],
    "Škoda":         ["Fabia / Scala", "Octavia / Superb", "Kamiq / Karoq / Kodiaq", "Enyaq"],
    "Smart":         ["#1 / #3", "ForTwo / ForFour"],
    "Toyota":        ["GR86 / GR Supra", "GR Yaris", "Corolla / Corolla GR Sport", "C-HR"],
    "Volkswagen":    ["Polo / Polo GTI", "Golf / GTI / Golf R", "Jetta / Passat / Arteon", "Tiguan / T-Roc / T-Cross", "ID.3 / ID.4 / ID.5"],
    "Volvo":         ["S60 / S90", "V60 / V90 / V90 Cross Country", "XC40 / XC60 / XC90", "C40 / EX30 / EX90"],
  };

  /* Slugs that match product data-make attributes in shop.html */
  var SHOP_SLUG = {
    "Audi":          "audi",
    "BMW":           "bmw",
    "Mercedes-Benz": "mercedes",
    "Porsche":       "porsche",
    "Volkswagen":    "vw",
  };

  function brandSlug(brand) {
    return SHOP_SLUG[brand] || brand.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function brandHref(brand) {
    return "shop.html?make=" + encodeURIComponent(brandSlug(brand));
  }

  function lineHref(brand) {
    return brandHref(brand);
  }

  /* ── Active nav ── */
  function markActiveNav() {
    var page = document.body.getAttribute("data-page");
    if (!page) return;
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-nav") === page);
    });
  }

  /* ── Pagination ── */
  var PAGE_SIZE = 24;

  function updateLoadMoreBtn() {
    var wrap = document.getElementById("load-more-wrap");
    if (!wrap) return;
    var remaining = document.querySelectorAll(".product.page-hidden:not(.hidden)").length;
    wrap.style.display = remaining > 0 ? "block" : "none";
    var btn = document.getElementById("load-more-btn");
    if (btn) btn.textContent = "Load More  (" + remaining + " remaining)";
  }

  function setupLoadMore() {
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    var wrap = document.createElement("div");
    wrap.id        = "load-more-wrap";
    wrap.className = "load-more-wrap";
    wrap.style.display = "none";
    var btn = document.createElement("button");
    btn.type      = "button";
    btn.id        = "load-more-btn";
    btn.className = "btn";
    btn.addEventListener("click", function () {
      var hidden = document.querySelectorAll(".product.page-hidden:not(.hidden)");
      var shown = 0;
      hidden.forEach(function (card) {
        if (shown < PAGE_SIZE) { card.classList.remove("page-hidden"); shown++; }
      });
      updateLoadMoreBtn();
    });
    wrap.appendChild(btn);
    grid.parentNode.insertBefore(wrap, grid.nextSibling);
  }

  /* ── Product filters ── */
  var filterState = { cat: "all", make: "all" };

  function applyProductFilters() {
    var cards = document.querySelectorAll(".product");
    if (!cards.length) return;
    var visible = 0;

    /* Clear pagination first */
    cards.forEach(function (card) { card.classList.remove("page-hidden"); });

    cards.forEach(function (card) {
      var cardCat  = card.getAttribute("data-cat");
      var cardMake = (card.getAttribute("data-make") || "").toLowerCase();
      var hideCat  = filterState.cat  !== "all" && cardCat  !== filterState.cat;
      var hideMake = filterState.make !== "all" && cardMake !== filterState.make.toLowerCase();
      var hidden   = hideCat || hideMake;
      card.classList.toggle("hidden", hidden);
      if (!hidden) visible++;
    });

    /* Empty state */
    var noResults = document.getElementById("no-results");
    if (noResults) noResults.style.display = visible === 0 ? "block" : "none";

    /* Paginate only when showing "all" (unfiltered) */
    var isFiltered = filterState.cat !== "all" || filterState.make !== "all";
    if (!isFiltered && visible > PAGE_SIZE) {
      var shown = 0;
      cards.forEach(function (card) {
        if (!card.classList.contains("hidden")) {
          shown++;
          if (shown > PAGE_SIZE) card.classList.add("page-hidden");
        }
      });
    }

    updateLoadMoreBtn();
  }

  function setupProductFilters() {
    var pills = document.querySelectorAll(".pill");
    if (!pills.length) return;
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        filterState.cat = pill.getAttribute("data-cat") || "all";
        pills.forEach(function (p) { p.classList.remove("on"); });
        pill.classList.add("on");
        applyProductFilters();
      });
    });
  }

  function syncShopMakeUrl(make) {
    if (document.body.getAttribute("data-page") !== "shop") return;
    var next = make === "all" ? "shop.html" : "shop.html?make=" + encodeURIComponent(make);
    try { history.replaceState(null, "", next); } catch (e) { /* file:// */ }
  }

  function setupMakeFilters() {
    var chips    = document.querySelectorAll("[data-make-filter]");
    var products = document.querySelectorAll(".product");
    if (!chips.length || !products.length) return;
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        filterState.make = chip.getAttribute("data-make-filter") || "all";
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        syncShopMakeUrl(filterState.make);
        applyProductFilters();
      });
    });
  }

  /* ── Mobile nav ── */
  function setupMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav    = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    }

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });

    document.addEventListener("mousedown", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    }, true);
  }

  /* ── Shop: auto-generate all-brand make filter ── */
  function setupShopMakeChips() {
    var root = document.getElementById("shop-make-grid");
    if (!root) return;

    var brands = Object.keys(BRAND_MODELS).sort(function (a, b) { return a.localeCompare(b); });

    /* "All" chip */
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "make-chip is-active";
    allBtn.setAttribute("data-make-filter", "all");
    allBtn.textContent = "All";
    root.appendChild(allBtn);

    brands.forEach(function (brand) {
      var slug = brandSlug(brand);
      var btn  = document.createElement("button");
      btn.type = "button";
      btn.className = "make-chip";
      btn.setAttribute("data-make-filter", slug);
      btn.textContent = brand;
      root.appendChild(btn);
    });
  }

  /* ── Per-brand service catalog (shown in mega menu right panel) ── */
  var BRAND_SERVICES = {
    "BMW": [
      { cat: "Steering",    name: "M Sport Flat-Bottom Wheel", sub: "G20 / G22",              price: "$640",   href: "shop.html?cat=steering&make=bmw" },
      { cat: "Wheels",      name: "19\" M Performance Set",    sub: "G20 / G42 / G87",         price: "$2,800", href: "shop.html?cat=rims&make=bmw" },
      { cat: "Exterior",    name: "Carbon Front Lip",          sub: "F30 / F31 M-Sport",       price: "$680",   href: "shop.html?cat=exterior&make=bmw" },
      { cat: "Performance", name: "Cold Air Intake Kit",       sub: "B48 / B58 · G-Chassis",   price: "$680",   href: "shop.html?cat=performance&make=bmw" },
    ],
    "Mercedes-Benz": [
      { cat: "Steering",    name: "AMG Alcantara Wheel",        sub: "W205 C-Class",           price: "$890",   href: "shop.html?cat=steering&make=mercedes" },
      { cat: "Wheels",      name: "20\" Forged Set",            sub: "C / E · AMG",            price: "$3,200", href: "shop.html?cat=rims&make=mercedes" },
      { cat: "Exterior",    name: "AMG-Line Front Splitter",    sub: "W205 / W213",            price: "$590",   href: "shop.html?cat=exterior&make=mercedes" },
      { cat: "Performance", name: "Valved Stainless Exhaust",   sub: "W205 C43 / C450",        price: "$1,850", href: "shop.html?cat=performance&make=mercedes" },
    ],
    "Audi": [
      { cat: "Steering",    name: "RS Flat-Bottom Wheel",       sub: "B9 / C8",                price: "$720",   href: "shop.html?cat=steering&make=audi" },
      { cat: "Wheels",      name: "21\" RS SUV Set",            sub: "Q7 / Q8 / RS Q8",        price: "$3,050", href: "shop.html?cat=rims&make=audi" },
      { cat: "Exterior",    name: "Rear Diffuser & Valance",    sub: "A5 / S5 B9",             price: "$950",   href: "shop.html?cat=exterior&make=audi" },
      { cat: "Performance", name: "Resonated Cat-Back",         sub: "B9 RS4 Avant",           price: "$2,450", href: "shop.html?cat=performance&make=audi" },
    ],
    "Volkswagen": [
      { cat: "Steering",    name: "GTI / R Leather Wheel",      sub: "Mk7 / Mk8",              price: "$410",   href: "shop.html?cat=steering&make=vw" },
      { cat: "Wheels",      name: "18\" Rotary Forged Set",     sub: "Golf GTI / R · Mk8",     price: "$2,150", href: "shop.html?cat=rims&make=vw" },
      { cat: "Exterior",    name: "Roof Spoiler & Side Skirts", sub: "Golf Mk8",               price: "$520",   href: "shop.html?cat=exterior&make=vw" },
      { cat: "Performance", name: "Intake & Charge Pipes",      sub: "Golf R / GTI · MQB",     price: "$540",   href: "shop.html?cat=performance&make=vw" },
    ],
    "Porsche": [
      { cat: "Steering",    name: "GT Sport Wheel",             sub: "911 / Macan / Cayenne",  price: "$1,290", href: "shop.html?cat=steering&make=porsche" },
      { cat: "Wheels",      name: "20\" Macan S Style",         sub: "Macan II",               price: "$3,450", href: "shop.html?cat=rims&make=porsche" },
      { cat: "Exterior",    name: "SportDesign Side Skirts",    sub: "Macan / Cayenne",        price: "$1,650", href: "shop.html?cat=exterior&make=porsche" },
      { cat: "Performance", name: "Valved Sport Exhaust",       sub: "911 / Macan · PSE",      price: "$2,990", href: "shop.html?cat=performance&make=porsche" },
    ],
  };

  /* ── Nav mega-menu (Make / Model) ── */
  function setupNavMegaMenu() {
    var btn    = document.getElementById("nav-makes-btn");
    var mega   = document.getElementById("nav-mega");
    var brandCol = document.getElementById("mega-brand-col");
    var modelCol = document.getElementById("mega-model-col");
    if (!btn || !mega || !brandCol || !modelCol) return;

    var brands = Object.keys(BRAND_MODELS).sort(function (a, b) {
      return a.localeCompare(b);
    });

    /* Build brand list */
    brands.forEach(function (brand) {
      var b = document.createElement("a");
      b.className = "mega-brand-btn";
      b.href = brandHref(brand);
      b.textContent = brand;

      b.addEventListener("mouseenter", function () {
        brandCol.querySelectorAll(".mega-brand-btn").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        showModels(brand);
      });

      b.addEventListener("click", function (e) {
        /* allow navigation on click */
      });

      brandCol.appendChild(b);
    });

    function showModels(brand) {
      modelCol.innerHTML = "";

      /* Brand heading */
      var label = document.createElement("div");
      label.className = "mega-model-label";
      label.textContent = brand;
      modelCol.appendChild(label);

      var services = BRAND_SERVICES[brand];

      if (services) {
        /* ── Stocked brand: show detailed service cards ── */
        var grid = document.createElement("div");
        grid.className = "mega-service-grid";

        services.forEach(function (svc) {
          var a = document.createElement("a");
          a.className = "mega-service-card";
          a.href = svc.href;
          a.innerHTML =
            '<div class="mega-svc-cat">' + svc.cat + '</div>' +
            '<div class="mega-svc-name">' + svc.name + '</div>' +
            '<div class="mega-svc-sub">'  + svc.sub  + '</div>' +
            '<div class="mega-svc-price">' + svc.price + '</div>';
          grid.appendChild(a);
        });

        modelCol.appendChild(grid);

        /* "See all" link */
        var seeAll = document.createElement("a");
        seeAll.href = "shop.html?make=" + encodeURIComponent(brandSlug(brand));
        seeAll.className = "mega-contact-cta";
        seeAll.style.marginTop = "14px";
        seeAll.textContent = "View all " + brand + " parts \u2192";
        modelCol.appendChild(seeAll);

      } else {
        /* ── Non-stocked brand: show model list + contact CTA ── */
        var modelList = document.createElement("div");
        modelList.className = "mega-model-list";

        (BRAND_MODELS[brand] || []).forEach(function (model) {
          var a = document.createElement("a");
          a.className = "mega-model-link";
          a.href = "contact.html";
          a.textContent = model;
          modelList.appendChild(a);
        });

        modelCol.appendChild(modelList);

        var cta = document.createElement("a");
        cta.href = "contact.html";
        cta.className = "mega-contact-cta";
        cta.textContent = "Request custom order \u2192";
        modelCol.appendChild(cta);
      }
    }

    var closeTimer;

    function openMega() {
      clearTimeout(closeTimer);
      mega.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }

    function closeMega() {
      mega.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    function scheduledClose() {
      closeTimer = setTimeout(closeMega, 120);
    }

    /* Toggle on click */
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (mega.classList.contains("is-open")) closeMega();
      else openMega();
    });

    /* Hover: open on trigger, keep open while over panel */
    btn.addEventListener("mouseenter", openMega);
    btn.addEventListener("mouseleave", scheduledClose);
    mega.addEventListener("mouseenter", function () { clearTimeout(closeTimer); });
    mega.addEventListener("mouseleave", scheduledClose);

    /* Close on outside click */
    document.addEventListener("click", function (e) {
      if (!mega.contains(e.target) && e.target !== btn) closeMega();
    });

    /* Close on Escape */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMega();
    });
  }

  /* ── Fitment brand menus (hover/tap dropdowns) ── */
  function setupBrandMenus() {
    var root = document.getElementById("brand-menu-root");
    if (!root) return;

    var brands = Object.keys(BRAND_MODELS).sort(function (a, b) {
      return a.localeCompare(b);
    });

    brands.forEach(function (brand) {
      var item = document.createElement("div");
      item.className = "brand-menu-item";

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "brand-menu-trigger";
      trigger.textContent = brand;
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-haspopup", "true");

      var panel = document.createElement("div");
      panel.className = "brand-menu-panel";
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", brand + " vehicle lines");

      BRAND_MODELS[brand].forEach(function (line) {
        var a = document.createElement("a");
        a.className = "brand-menu-line";
        a.href = lineHref(brand);
        a.textContent = line;
        panel.appendChild(a);
      });

      function closePanel() {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }

      function openPanel() {
        document.querySelectorAll(".brand-menu-item.is-open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("is-open");
            var t = other.querySelector(".brand-menu-trigger");
            if (t) t.setAttribute("aria-expanded", "false");
          }
        });
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }

      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        if (item.classList.contains("is-open")) closePanel();
        else openPanel();
      });

      trigger.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        if (item.classList.contains("is-open")) closePanel();
        else openPanel();
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      root.appendChild(item);
    });

    document.addEventListener("click", function (e) {
      if (root.contains(e.target)) return;
      document.querySelectorAll(".brand-menu-item.is-open").forEach(function (el) {
        el.classList.remove("is-open");
        var t = el.querySelector(".brand-menu-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ── Contact form ── */
  function fillVehicleDatalist() {
    var dl = document.getElementById("vehicle-datalist");
    if (!dl) return;
    Object.keys(BRAND_MODELS).sort().forEach(function (brand) {
      var opt = document.createElement("option");
      opt.value = brand;
      dl.appendChild(opt);
    });
  }

  function setupContactForm() {
    var form = document.getElementById("contact-form");
    var note = document.getElementById("form-note");
    if (!form || !note) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.textContent = "Received. We reply within a day.";
      form.reset();
    });
  }

  /* ── Shop: init make + cat from URL ── */
  function initShopFromQuery() {
    var params = new URLSearchParams(window.location.search);

    /* Make filter */
    var mk = (params.get("make") || "").toLowerCase();
    if (mk) {
      var chip = document.querySelector('[data-make-filter="' + mk + '"]');
      if (chip) {
        filterState.make = mk;
        document.querySelectorAll("[data-make-filter]").forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
      }
    }

    /* Category filter */
    var cat = (params.get("cat") || "").toLowerCase();
    if (cat) {
      var pill = document.querySelector('.pill[data-cat="' + cat + '"]');
      if (pill) {
        filterState.cat = cat;
        document.querySelectorAll(".pill").forEach(function (p) {
          p.classList.toggle("on", p === pill);
        });
      }
    }

    applyProductFilters();
  }

  /* ── Product image system — per-make verified Unsplash IDs ── */
  var _BASE = "https://images.unsplash.com/photo-";
  var _P    = "?w=900&auto=format&fit=crop&q=80";
  function imgUrl(id) { return _BASE + id + _P; }

  /* Fallback pools by category (no visible brand markings) */
  var IMG_POOL = {
    steering:    ["1617531653332-bd46c24f2068","1625690180114-5530b1304127","1614445486962-daa60c96bba4","1550861748-db39dee4b657","1633348570573-2c70fe9129de"],
    rims:        ["1555215695-3004980ad54e","1748172215389-cc4691924dbd","1769641156725-f60e0264a0ce","1572811298797-9eecadf6cb24","1748214312050-4905dd659bc9","1558618666-fcd25c85cd64"],
    exterior:    ["1551836989-b4622a17a792","1660209514955-032388bc33f7","1775222931380-eedbe5f8c6c4","1492144534655-ae79c964c9d7","1503736334956-4c8f8e92946d"],
    performance: ["1760137157471-7a8a435d8846","1644761152591-4ae6dd643850","1553440569-bcc63803a83d","1564988190258-6814018f66ea","1526706538690-5cbf956ae2fd","1517524206127-48bbd363f3d7"]
  };

  /* Per-make image map. Keys: ext=exterior, sw=steering wheel, rim=wheels, perf=performance */
  var MAKE_IMG = {
    "bmw":          { ext:"1558486137-0634dd211be0", sw:"1617531653332-bd46c24f2068",    rim:"1555215695-3004980ad54e",    perf:"1644761152591-4ae6dd643850" },
    "mercedes":     { ext:"1492144534655-ae79c964c9d7", sw:"1625690180114-5530b1304127", rim:"1748172215389-cc4691924dbd", perf:"1760137157471-7a8a435d8846" },
    "audi":         { ext:"1607853202751-c2f67466ba34", sw:"1614445486962-daa60c96bba4", rim:"1769641156725-f60e0264a0ce", perf:"1553440569-bcc63803a83d"    },
    "vw":           { ext:"1564988190342-4976fa6445c9", sw:"1550861748-db39dee4b657",    rim:"1572811298797-9eecadf6cb24", perf:"1564988190258-6814018f66ea"  },
    "porsche":      { ext:"1503736334956-4c8f8e92946d", sw:"1633348570573-2c70fe9129de", rim:"1748214312050-4905dd659bc9", perf:"1526706538690-5cbf956ae2fd"  },
    /* Exotic / hypercar tier */
    "ferrari":      { ext:"1583121274602-3e2563c63e21", sw:"1617531653332-bd46c24f2068", rim:"1748214312050-4905dd659bc9", perf:"1553440569-bcc63803a83d"    },
    "lamborghini":  { ext:"1511919884226-fd3cad34687c", sw:"1614445486962-daa60c96bba4", rim:"1555215695-3004980ad54e",    perf:"1760137157471-7a8a435d8846" },
    "mclaren":      { ext:"1558618666-fcd25c85cd64",    sw:"1625690180114-5530b1304127", rim:"1769641156725-f60e0264a0ce", perf:"1517524206127-48bbd363f3d7"  },
    "bugatti":      { ext:"1583121274602-3e2563c63e21", sw:"1617531653332-bd46c24f2068", rim:"1555215695-3004980ad54e",    perf:"1644761152591-4ae6dd643850" },
    "rolls-royce":  { ext:"1492144534655-ae79c964c9d7", sw:"1625690180114-5530b1304127", rim:"1748172215389-cc4691924dbd", perf:"1517524206127-48bbd363f3d7"  },
    "bentley":      { ext:"1492144534655-ae79c964c9d7", sw:"1625690180114-5530b1304127", rim:"1769641156725-f60e0264a0ce", perf:"1644761152591-4ae6dd643850"  },
    /* Premium sport brands */
    "aston-martin": { ext:"1503736334956-4c8f8e92946d", sw:"1633348570573-2c70fe9129de", rim:"1748214312050-4905dd659bc9", perf:"1553440569-bcc63803a83d"    },
    "jaguar":       { ext:"1551836989-b4622a17a792",    sw:"1614445486962-daa60c96bba4", rim:"1748172215389-cc4691924dbd", perf:"1760137157471-7a8a435d8846" },
    "land-rover":   { ext:"1660209514955-032388bc33f7", sw:"1625690180114-5530b1304127", rim:"1769641156725-f60e0264a0ce", perf:"1526706538690-5cbf956ae2fd"  },
    "maserati":     { ext:"1583121274602-3e2563c63e21", sw:"1633348570573-2c70fe9129de", rim:"1572811298797-9eecadf6cb24", perf:"1553440569-bcc63803a83d"    },
    "lotus":        { ext:"1503736334956-4c8f8e92946d", sw:"1617531653332-bd46c24f2068", rim:"1555215695-3004980ad54e",    perf:"1760137157471-7a8a435d8846" },
    "alfa-romeo":   { ext:"1551836989-b4622a17a792",    sw:"1614445486962-daa60c96bba4", rim:"1748214312050-4905dd659bc9", perf:"1564988190258-6814018f66ea"  },
    /* Mainstream sport */
    "mini":         { ext:"1660209514955-032388bc33f7", sw:"1550861748-db39dee4b657",    rim:"1558618666-fcd25c85cd64",    perf:"1644761152591-4ae6dd643850" },
    "toyota":       { ext:"1607853202751-c2f67466ba34", sw:"1625690180114-5530b1304127", rim:"1769641156725-f60e0264a0ce", perf:"1526706538690-5cbf956ae2fd"  },
    "nissan":       { ext:"1564988190342-4976fa6445c9", sw:"1617531653332-bd46c24f2068", rim:"1555215695-3004980ad54e",    perf:"1553440569-bcc63803a83d"    },
    "honda":        { ext:"1660209514955-032388bc33f7", sw:"1614445486962-daa60c96bba4", rim:"1572811298797-9eecadf6cb24", perf:"1760137157471-7a8a435d8846" },
    "hyundai":      { ext:"1564988190342-4976fa6445c9", sw:"1550861748-db39dee4b657",    rim:"1748172215389-cc4691924dbd", perf:"1517524206127-48bbd363f3d7"  },
    "kia":          { ext:"1551836989-b4622a17a792",    sw:"1625690180114-5530b1304127", rim:"1769641156725-f60e0264a0ce", perf:"1644761152591-4ae6dd643850" },
    "ford-eu":      { ext:"1607853202751-c2f67466ba34", sw:"1617531653332-bd46c24f2068", rim:"1558618666-fcd25c85cd64",    perf:"1564988190258-6814018f66ea"  },
    "renault":      { ext:"1660209514955-032388bc33f7", sw:"1614445486962-daa60c96bba4", rim:"1748214312050-4905dd659bc9", perf:"1526706538690-5cbf956ae2fd"  },
    "peugeot":      { ext:"1564988190342-4976fa6445c9", sw:"1550861748-db39dee4b657",    rim:"1572811298797-9eecadf6cb24", perf:"1553440569-bcc63803a83d"    },
    "seat-cupra":   { ext:"1607853202751-c2f67466ba34", sw:"1625690180114-5530b1304127", rim:"1555215695-3004980ad54e",    perf:"1760137157471-7a8a435d8846" },
    "koda":         { ext:"1564988190342-4976fa6445c9", sw:"1617531653332-bd46c24f2068", rim:"1769641156725-f60e0264a0ce", perf:"1644761152591-4ae6dd643850" },
    "opel-vauxhall":{ ext:"1551836989-b4622a17a792",    sw:"1614445486962-daa60c96bba4", rim:"1748172215389-cc4691924dbd", perf:"1517524206127-48bbd363f3d7"  },
    "volvo":        { ext:"1660209514955-032388bc33f7", sw:"1633348570573-2c70fe9129de", rim:"1572811298797-9eecadf6cb24", perf:"1526706538690-5cbf956ae2fd"  },
    "lexus":        { ext:"1607853202751-c2f67466ba34", sw:"1625690180114-5530b1304127", rim:"1555215695-3004980ad54e",    perf:"1553440569-bcc63803a83d"    },
    "infiniti":     { ext:"1492144534655-ae79c964c9d7", sw:"1617531653332-bd46c24f2068", rim:"1748214312050-4905dd659bc9", perf:"1760137157471-7a8a435d8846" },
    "citro-n":      { ext:"1564988190342-4976fa6445c9", sw:"1550861748-db39dee4b657",    rim:"1769641156725-f60e0264a0ce", perf:"1644761152591-4ae6dd643850" },
    "dacia":        { ext:"1660209514955-032388bc33f7", sw:"1614445486962-daa60c96bba4", rim:"1558618666-fcd25c85cd64",    perf:"1517524206127-48bbd363f3d7"  },
    "ds":           { ext:"1492144534655-ae79c964c9d7", sw:"1625690180114-5530b1304127", rim:"1572811298797-9eecadf6cb24", perf:"1564988190258-6814018f66ea"  },
    "fiat-abarth":  { ext:"1551836989-b4622a17a792",    sw:"1617531653332-bd46c24f2068", rim:"1555215695-3004980ad54e",    perf:"1526706538690-5cbf956ae2fd"  },
    "lancia":       { ext:"1607853202751-c2f67466ba34", sw:"1614445486962-daa60c96bba4", rim:"1748172215389-cc4691924dbd", perf:"1553440569-bcc63803a83d"    },
    "smart":        { ext:"1564988190342-4976fa6445c9", sw:"1550861748-db39dee4b657",    rim:"1769641156725-f60e0264a0ce", perf:"1644761152591-4ae6dd643850" },
  };

  /* Resolve image: check MAKE_IMG per-make slot first, fallback to category pool */
  function getProductImg(cat, makeSlug, idx) {
    var m = MAKE_IMG[makeSlug];
    if (m) {
      var key = cat === "steering" ? "sw" : cat === "rims" ? "rim" : cat === "exterior" ? "ext" : "perf";
      if (m[key]) return imgUrl(m[key]);
      if (m.ext)  return imgUrl(m.ext);
    }
    var pool = IMG_POOL[cat] || IMG_POOL.steering;
    return imgUrl(pool[idx % pool.length]);
  }

  /* ── Complete product catalog — all 38 makes, 4 categories each ── */
  // Format: [make, cat, name, sub, price, status]
  var PRODUCT_DATA = [
    // ── BMW ──────────────────────────────────────────────────────────
    ["BMW","steering","M Sport Flat-Bottom Wheel","G20 / G22 3 Series","$640","In stock"],
    ["BMW","steering","M Performance Alcantara Wheel","F90 M5 / F92 M8","$890","In stock"],
    ["BMW","rims","19\" M Performance Cross-Spoke Set","G20 / G42 / G87","$2,800","In stock"],
    ["BMW","rims","20\" M Performance Orbit Grey","G05 X5 / G06 X6","$3,200","Pre-order"],
    ["BMW","exterior","Carbon Fibre Front Lip","F30 / F31 M-Sport","$680","In stock"],
    ["BMW","exterior","M Performance Rear Diffuser","G20 330i / M340i","$820","In stock"],
    ["BMW","performance","Cold Air Intake Kit","B48 / B58 · G-Chassis","$680","In stock"],
    ["BMW","performance","Valved Cat-Back Exhaust","G80 M3 / G82 M4","$2,450","Pre-order"],
    // ── Mercedes-Benz ────────────────────────────────────────────────
    ["Mercedes-Benz","steering","AMG Alcantara Steering Wheel","W205 C-Class","$890","In stock"],
    ["Mercedes-Benz","steering","AMG Performance Wheel Red Stitching","C63 / E63 / GT S","$1,150","In stock"],
    ["Mercedes-Benz","rims","20\" AMG Twin 5-Spoke Forged Set","C / E AMG","$3,200","Pre-order"],
    ["Mercedes-Benz","rims","21\" AMG Spoke Alloy","W222 S-Class","$3,800","Pre-order"],
    ["Mercedes-Benz","exterior","AMG-Line Front Splitter","W205 C-Class / W213 E-Class","$590","In stock"],
    ["Mercedes-Benz","exterior","Carbon Rear Diffuser","W205 C63 AMG","$970","In stock"],
    ["Mercedes-Benz","performance","Valved Stainless Exhaust","W205 C43 / C450 AMG","$1,850","In stock"],
    ["Mercedes-Benz","performance","Stage 1 ECU Remap","C200 / C300 / E300","$650","In stock"],
    // ── Audi ─────────────────────────────────────────────────────────
    ["Audi","steering","RS Flat-Bottom Steering Wheel","B9 / C8","$720","In stock"],
    ["Audi","steering","S-Line Carbon Trim Wheel","B9 A4 / A5 / Q5","$580","In stock"],
    ["Audi","rims","21\" RS SUV Forged Set","Q7 / Q8 / RS Q8","$3,050","Pre-order"],
    ["Audi","rims","20\" RS6 / RS7 Style Alloy","A6 / S6 / RS6 C8","$2,750","In stock"],
    ["Audi","exterior","Rear Diffuser & Valance","A5 / S5 B9","$950","In stock"],
    ["Audi","exterior","Carbon Splitter Package","B9 RS5 / S5","$1,100","Pre-order"],
    ["Audi","performance","Resonated Cat-Back Exhaust","B9 RS4 Avant","$2,450","Pre-order"],
    ["Audi","performance","Stage 1 Remap","B9 A4 / A5 2.0 TFSI","$550","In stock"],
    // ── Volkswagen ───────────────────────────────────────────────────
    ["Volkswagen","steering","GTI / R Leather Flat-Bottom Wheel","Mk7 / Mk8","$410","In stock"],
    ["Volkswagen","steering","GTI Club Sport Alcantara Wheel","Mk8 GTI","$520","In stock"],
    ["Volkswagen","rims","18\" Rotary Forged Set","Golf GTI / R · Mk8","$2,150","In stock"],
    ["Volkswagen","rims","19\" Pretoria-Style Alloy","Golf R / Arteon","$2,400","Pre-order"],
    ["Volkswagen","exterior","Roof Spoiler & Side Skirt Kit","Golf Mk8","$520","In stock"],
    ["Volkswagen","performance","Intake & Charge Pipe Kit","Golf R / GTI · MQB Evo","$540","In stock"],
    // ── Porsche ──────────────────────────────────────────────────────
    ["Porsche","steering","GT Sport Steering Wheel","911 / Macan / Cayenne","$1,290","In stock"],
    ["Porsche","steering","Sport Design Alcantara Wheel","Cayenne / Panamera","$1,050","In stock"],
    ["Porsche","rims","20\" Macan S Style Forged","Macan II / Macan EV","$3,450","Pre-order"],
    ["Porsche","rims","21\" Turbo Design Alloy","Cayenne / Cayenne Coupé","$4,100","Pre-order"],
    ["Porsche","exterior","SportDesign Side Skirts","Macan / Cayenne","$1,650","Pre-order"],
    ["Porsche","exterior","GT3 Aero Front Lip Kit","992 Carrera · Base / S","$2,200","Pre-order"],
    ["Porsche","performance","Valved Sport Exhaust (PSE)","911 / Macan · PSE delete","$2,990","Pre-order"],
    ["Porsche","performance","Intercooler Upgrade","992 Carrera S / 4S","$1,850","Pre-order"],
    // ── Alfa Romeo ───────────────────────────────────────────────────
    ["Alfa Romeo","steering","Quadrifoglio Alcantara Wheel","Giulia / Stelvio","$780","In stock"],
    ["Alfa Romeo","steering","Sport Leather Wheel","Tonale / 4C","$520","In stock"],
    ["Alfa Romeo","rims","19\" Forged Set","Giulia / Stelvio QF","$2,600","Pre-order"],
    ["Alfa Romeo","exterior","Front Splitter & Side Skirts","Giulia Quadrifoglio","$890","In stock"],
    ["Alfa Romeo","performance","Sport Cat-Back Exhaust","Giulia 2.0 / QF","$1,950","Pre-order"],
    // ── Aston Martin ─────────────────────────────────────────────────
    ["Aston Martin","steering","Sport Alcantara Wheel","DB11 / Vantage","$1,450","Pre-order"],
    ["Aston Martin","rims","20\" Forged Spoke Set","DB11 / DBS / Vantage","$5,200","Pre-order"],
    ["Aston Martin","exterior","Carbon Fibre Front Splitter","Vantage V8 / V12","$2,800","Pre-order"],
    ["Aston Martin","performance","Sport Exhaust System","DB11 V8 4.0TT","$4,500","Pre-order"],
    // ── Bentley ──────────────────────────────────────────────────────
    ["Bentley","steering","Quilted Diamond Leather Wheel","Continental GT / Flying Spur","$1,800","Pre-order"],
    ["Bentley","rims","22\" Forged Multi-Spoke Set","Bentayga S","$7,200","Pre-order"],
    ["Bentley","exterior","Carbon Bonnet & Sill Trim","Continental GT / GTC","$3,500","Pre-order"],
    ["Bentley","performance","Stainless Exhaust Tips Upgrade","Continental GT V8 / W12","$1,200","Pre-order"],
    // ── Bugatti ──────────────────────────────────────────────────────
    ["Bugatti","steering","Carbon Fibre Sport Wheel","Chiron / Divo","$4,500","Pre-order"],
    ["Bugatti","rims","Bespoke Forged Magnesium Set","Chiron / Veyron","$18,000","Pre-order"],
    // ── Citroën ──────────────────────────────────────────────────────
    ["Citroën","steering","Sport Leather Wheel","C3 / C4 / C5 X","$280","In stock"],
    ["Citroën","rims","17\" Alloy Set","C4 / C5 X","$1,200","In stock"],
    ["Citroën","exterior","WRC-Style Front Splitter","C3 / C4","$320","In stock"],
    // ── Dacia ────────────────────────────────────────────────────────
    ["Dacia","steering","Sport Grip Leather Wheel","Sandero / Duster","$190","In stock"],
    ["Dacia","rims","17\" Alloy Set","Duster / Jogger","$980","In stock"],
    ["Dacia","exterior","Side Skirts & Bumper Trim","Sandero Stepway","$290","In stock"],
    // ── DS ───────────────────────────────────────────────────────────
    ["DS","steering","Performance Leather Wheel","DS 7 / DS 9","$450","In stock"],
    ["DS","rims","19\" Alloy Set","DS 7 / DS 9","$1,650","In stock"],
    ["DS","exterior","Carbon Splitter","DS 7 Crossback","$580","In stock"],
    // ── Ferrari ──────────────────────────────────────────────────────
    ["Ferrari","steering","Carbon Alcantara Sport Wheel","488 / F8 / SF90","$2,800","Pre-order"],
    ["Ferrari","steering","Race-Spec Flat-Bottom Wheel","296 GTB / GTS","$3,200","Pre-order"],
    ["Ferrari","rims","20\" Forged Racing Set","488 / F8 Tributo","$8,500","Pre-order"],
    ["Ferrari","exterior","Carbon Side Sill Covers","Roma / 296 GTB","$3,200","Pre-order"],
    ["Ferrari","performance","Titanium Sport Exhaust Tips","296 / SF90 Stradale","$2,100","Pre-order"],
    // ── Fiat / Abarth ────────────────────────────────────────────────
    ["Fiat / Abarth","steering","Abarth Sport Alcantara Wheel","500 Abarth / Tipo","$310","In stock"],
    ["Fiat / Abarth","rims","17\" Abarth Alloy Set","500 / 595 Abarth","$1,100","In stock"],
    ["Fiat / Abarth","exterior","Scorpion Splitter & Side Stripes","Abarth 595 / 695","$290","In stock"],
    // ── Ford (EU) ────────────────────────────────────────────────────
    ["Ford (EU)","steering","ST / RS Alcantara Flat-Bottom","Focus ST-3 / RS Mk3","$490","In stock"],
    ["Ford (EU)","rims","18\" ST-Line Alloy Set","Focus / Puma ST","$1,450","In stock"],
    ["Ford (EU)","exterior","RS-Style Front Splitter Kit","Focus ST Mk4","$420","In stock"],
    ["Ford (EU)","performance","Mountune Intake & Stage 1 Map","Focus ST 2.3 EcoBoost","$890","In stock"],
    // ── Honda ────────────────────────────────────────────────────────
    ["Honda","steering","Type R Flat-Bottom Wheel","FK8 / FL5 Civic","$550","In stock"],
    ["Honda","rims","19\" OEM-Rep Alloy Set","Civic Type R FL5","$1,950","In stock"],
    ["Honda","exterior","Type R-Style Front Splitter","Civic Mk10 / Mk11","$380","In stock"],
    ["Honda","performance","Induction Kit","Civic Type R FK8 / FL5","$420","In stock"],
    // ── Hyundai ──────────────────────────────────────────────────────
    ["Hyundai","steering","N Performance Alcantara Wheel","i20 N / i30 N","$440","In stock"],
    ["Hyundai","rims","19\" N-Line Alloy Set","i30 N / Elantra N","$1,600","In stock"],
    ["Hyundai","exterior","N Front Lip & Side Skirts","i30 N Fastback","$460","In stock"],
    ["Hyundai","performance","Cat-Back Exhaust","i30 N / i20 N","$1,350","Pre-order"],
    // ── Infiniti ─────────────────────────────────────────────────────
    ["Infiniti","steering","Red-Stitch Sport Leather Wheel","Q50 / Q60","$520","In stock"],
    ["Infiniti","rims","19\" Sport Alloy Set","Q50 / Q60 Red Sport","$1,850","In stock"],
    ["Infiniti","exterior","Front Splitter & Rear Diffuser","Q50 / QX70","$620","In stock"],
    // ── Jaguar ───────────────────────────────────────────────────────
    ["Jaguar","steering","SVR Alcantara Flat-Bottom Wheel","F-Type / F-Pace SVR","$1,100","In stock"],
    ["Jaguar","rims","20\" Gloss Black Forged Set","F-Type / XE / XF","$2,900","Pre-order"],
    ["Jaguar","exterior","Sport Lip & Diffuser Kit","F-Pace / E-Pace","$1,050","In stock"],
    ["Jaguar","performance","Cat-Back Exhaust System","F-Type 2.0 / V6","$2,100","Pre-order"],
    // ── Kia ──────────────────────────────────────────────────────────
    ["Kia","steering","Stinger GT Suede Sport Wheel","CK · Stinger GT / GT2","$480","In stock"],
    ["Kia","rims","19\" Stinger Sport Alloy Set","Stinger GT / GT-Line","$1,750","In stock"],
    ["Kia","exterior","Sport Front Lip & Rear Spoiler","Stinger / Ceed GT","$390","In stock"],
    // ── Lamborghini ──────────────────────────────────────────────────
    ["Lamborghini","steering","Performante Carbon Sport Wheel","Huracán / Urus S","$2,600","Pre-order"],
    ["Lamborghini","rims","21\" Forged Gloss Black Set","Urus / Urus S / Performante","$9,800","Pre-order"],
    ["Lamborghini","exterior","Carbon Fibre Side Sills","Huracán EVO","$4,500","Pre-order"],
    ["Lamborghini","performance","Valved Exhaust System","Huracán LP580 / LP610-4","$5,800","Pre-order"],
    // ── Lancia ───────────────────────────────────────────────────────
    ["Lancia","steering","Sport Leather Wheel","Ypsilon / Delta new","$270","In stock"],
    ["Lancia","rims","17\" Alloy Set","Ypsilon","$980","In stock"],
    ["Lancia","exterior","Sport Front Bumper Trim","Ypsilon Sport","$240","In stock"],
    // ── Land Rover ───────────────────────────────────────────────────
    ["Land Rover","steering","Sport Heated Leather Wheel","Defender / Range Rover","$920","In stock"],
    ["Land Rover","rims","22\" Gloss Black Forged Set","Range Rover / RR Sport","$5,600","Pre-order"],
    ["Land Rover","exterior","Body Cladding & Skid Plate Kit","Defender 90 / 110","$1,400","In stock"],
    ["Land Rover","performance","Sport Exhaust System","Range Rover Sport SVR","$2,900","Pre-order"],
    // ── Lexus ────────────────────────────────────────────────────────
    ["Lexus","steering","F Sport Carbon Accent Wheel","IS / RC / LC500","$750","In stock"],
    ["Lexus","rims","19\" F Sport Alloy Set","IS / RC / NX","$2,100","In stock"],
    ["Lexus","exterior","F Sport Full Aero Kit","IS300 / IS350","$1,100","In stock"],
    ["Lexus","performance","Cat-Back Exhaust System","LC500 / RC F","$2,400","Pre-order"],
    // ── Lotus ────────────────────────────────────────────────────────
    ["Lotus","steering","Carbon GT Flat-Bottom Wheel","Emira / Elise / Exige","$1,650","Pre-order"],
    ["Lotus","rims","19\" Forged Lightweight Set","Emira / Evija","$4,800","Pre-order"],
    ["Lotus","exterior","Carbon Splitter & Winglets","Exige / Emira","$2,100","Pre-order"],
    ["Lotus","performance","Sport Exhaust System","Elise / Exige 1.8 / 3.5","$1,900","Pre-order"],
    // ── Maserati ─────────────────────────────────────────────────────
    ["Maserati","steering","GranTurismo Alcantara Wheel","Ghibli / Quattroporte","$1,350","Pre-order"],
    ["Maserati","rims","20\" Forged Spoke Set","Levante / Ghibli","$4,100","Pre-order"],
    ["Maserati","exterior","Front Splitter & Side Skirts","Ghibli / Quattroporte","$1,600","Pre-order"],
    ["Maserati","performance","Sport Exhaust","Ghibli Q4 / SQ4","$3,200","Pre-order"],
    // ── McLaren ──────────────────────────────────────────────────────
    ["McLaren","steering","Carbon Alcantara Sport Wheel","570S / 720S / Artura","$2,400","Pre-order"],
    ["McLaren","rims","20\" Forged Ultra-Lightweight Set","720S / 750S","$8,900","Pre-order"],
    ["McLaren","exterior","Carbon Fibre Side Intakes","570S / 600LT","$3,800","Pre-order"],
    ["McLaren","performance","Titanium Cat-Back Exhaust","720S / 765LT","$7,500","Pre-order"],
    // ── MINI ─────────────────────────────────────────────────────────
    ["MINI","steering","JCW Sport Leather Wheel","Cooper JCW / Clubman JCW","$480","In stock"],
    ["MINI","rims","18\" JCW Style Alloy Set","Cooper S / JCW F56 / F60","$1,550","In stock"],
    ["MINI","exterior","JCW Full Aero Body Kit","Cooper / Clubman JCW","$690","In stock"],
    // ── Nissan ───────────────────────────────────────────────────────
    ["Nissan","steering","NISMO Suede Sport Wheel","GT-R R35 / 370Z","$640","In stock"],
    ["Nissan","rims","19\" RAYS Forged Set","GT-R R35","$3,100","Pre-order"],
    ["Nissan","exterior","NISMO Front Bumper & Side Skirts","370Z / 400Z","$1,100","In stock"],
    ["Nissan","performance","Cat-Back Exhaust","GT-R R35 / 370Z","$2,600","Pre-order"],
    // ── Opel / Vauxhall ──────────────────────────────────────────────
    ["Opel / Vauxhall","steering","OPC Sport Leather Wheel","Astra / Corsa OPC / VXR","$340","In stock"],
    ["Opel / Vauxhall","rims","18\" OPC Alloy Set","Astra / Insignia","$1,300","In stock"],
    ["Opel / Vauxhall","exterior","OPC-Style Full Aero Kit","Astra OPC / VXR Mk6","$590","In stock"],
    // ── Peugeot ──────────────────────────────────────────────────────
    ["Peugeot","steering","Sport Compact Wheel","208 / 308 / 508 PSE","$310","In stock"],
    ["Peugeot","rims","18\" PSE-Style Alloy Set","308 / 508 PSE","$1,400","In stock"],
    ["Peugeot","exterior","GTi-Style Lip & Skirt Kit","208 GTi / 308 GTi","$490","In stock"],
    // ── Renault ──────────────────────────────────────────────────────
    ["Renault","steering","RS Trophy Flat-Bottom Wheel","Mégane RS / Clio RS","$420","In stock"],
    ["Renault","rims","18\" RS Alloy Set","Mégane RS 280 / 300","$1,500","In stock"],
    ["Renault","exterior","RS Trophy Aero Kit","Mégane RS Trophy-R","$680","In stock"],
    ["Renault","performance","Akrapovic-Style Exhaust","Mégane RS 280 / 300","$1,750","Pre-order"],
    // ── Rolls-Royce ──────────────────────────────────────────────────
    ["Rolls-Royce","steering","Bespoke Quilted Leather Wheel","Ghost / Phantom / Cullinan","$3,400","Pre-order"],
    ["Rolls-Royce","rims","22\" Forged Bespoke Set","Cullinan / Ghost","$12,000","Pre-order"],
    ["Rolls-Royce","exterior","Carbon Fibre Body Trim Package","Wraith / Dawn","$4,800","Pre-order"],
    // ── SEAT / Cupra ─────────────────────────────────────────────────
    ["SEAT / Cupra","steering","Cupra Carbon-Look Sport Wheel","Formentor / Ateca","$580","In stock"],
    ["SEAT / Cupra","rims","19\" Cupra Forged Alloy Set","Formentor / Born EV","$1,900","In stock"],
    ["SEAT / Cupra","exterior","Cupra Body Lip Kit","Leon / Formentor","$550","In stock"],
    ["SEAT / Cupra","performance","Cat-Back Exhaust","Formentor 2.0 TSI","$1,400","Pre-order"],
    // ── Škoda ────────────────────────────────────────────────────────
    ["Škoda","steering","vRS Sport Flat-Bottom Wheel","Octavia vRS / Superb","$360","In stock"],
    ["Škoda","rims","18\" Sport Alloy Set","Octavia / Kodiaq","$1,250","In stock"],
    ["Škoda","exterior","vRS Aero Front Splitter","Octavia vRS Mk4","$390","In stock"],
    // ── Smart ────────────────────────────────────────────────────────
    ["Smart","steering","Sport Leather Wheel","Smart #1 / #3","$240","In stock"],
    ["Smart","rims","18\" Alloy Set","Smart #1 / #3","$1,100","In stock"],
    ["Smart","exterior","Brabus-Style Body Kit","ForTwo / ForFour","$380","In stock"],
    // ── Toyota ───────────────────────────────────────────────────────
    ["Toyota","steering","GR Sport Alcantara Wheel","GR86 / GR Yaris / GR Supra","$620","In stock"],
    ["Toyota","rims","18\" TRD Forged Set","GR86 / GR Supra A90","$2,400","Pre-order"],
    ["Toyota","exterior","GR Aero Lip & Wing Kit","GR Yaris / GR86","$780","In stock"],
    ["Toyota","performance","Sport Cat-Back Exhaust","GR86 / GR Supra","$1,750","Pre-order"],
    // ── Volvo ────────────────────────────────────────────────────────
    ["Volvo","steering","R-Design Sport Leather Wheel","S60 / V60 / XC40","$560","In stock"],
    ["Volvo","rims","20\" R-Design Alloy Set","XC60 / XC90","$2,200","Pre-order"],
    ["Volvo","exterior","R-Design Aero Body Kit","S60 / V60 Polestar","$1,100","Pre-order"],
    ["Volvo","performance","Performance Exhaust System","S60 / V60 T6 / T8","$1,650","Pre-order"],
  ];

  /* ── Render product grid from PRODUCT_DATA ── */
  function renderProductGrid() {
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    PRODUCT_DATA.forEach(function (row, idx) {
      var make = row[0], cat = row[1], name = row[2], sub = row[3], price = row[4], status = row[5];
      var slug = brandSlug(make);
      var img  = getProductImg(cat, slug, idx);

      var a = document.createElement("a");
      a.className  = "product";
      a.href       = "contact.html";
      a.setAttribute("data-cat",  cat);
      a.setAttribute("data-make", slug);

      a.innerHTML =
        '<img src="' + img + '" alt="' + make + ' ' + name + '" loading="lazy">' +
        '<div class="product-body">' +
          '<div class="brand-label">' + make + ' · ' + cap(cat) + '</div>' +
          '<div class="product-name">' + name + '</div>' +
          '<div class="muted">' + sub + '</div>' +
          '<div class="price-row">' +
            '<span class="price">' + price + '</span>' +
            '<span class="muted">' + status + '</span>' +
          '</div>' +
        '</div>';

      grid.appendChild(a);
    });
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ── Homepage: A–Z brand grid ── */
  function setupHomeBrandGrid() {
    var root = document.getElementById("home-brand-grid");
    if (!root) return;
    var brands = Object.keys(BRAND_MODELS).sort(function (a, b) { return a.localeCompare(b); });
    brands.forEach(function (brand) {
      var a = document.createElement("a");
      a.className = "brand-az-item";
      a.setAttribute("role", "listitem");
      a.href = brandHref(brand);
      a.textContent = brand;
      root.appendChild(a);
    });
  }

  /* ── Boot ── */
  document.addEventListener("DOMContentLoaded", function () {
    markActiveNav();
    setupMobileNav();
    setupNavMegaMenu();
    setupHomeBrandGrid();
    renderProductGrid();
    setupShopMakeChips();
    setupLoadMore();          // inject Load More button before first filter pass
    setupProductFilters();
    setupMakeFilters();
    initShopFromQuery();
    setupBrandMenus();
    fillVehicleDatalist();
    setupContactForm();
    applyProductFilters();    // applies pagination on first render
  });
})();
