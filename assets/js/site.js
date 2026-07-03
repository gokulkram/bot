/* =========================================================================
   Block of Time — shared site behaviour
   Injects the header + footer (single source of truth), then wires up
   scroll effects, mobile menu, Lucide icons, scroll-reveal, forms, and the
   product-marketplace data + filtering.
   ========================================================================= */
(function () {
  'use strict';

  var NAV = [
    { href: 'index.html',      label: 'Home' },
    { href: 'services.html',   label: 'Services' },
    { href: 'pricing.html',    label: 'Pricing' },
    { href: 'faqs.html',       label: 'FAQs' },
    { href: 'contact.html',    label: 'Contact Us' },
  ];

  // Inline brand SVGs — Lucide removed brand icons, so we ship our own.
  var BRAND_SVG = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>',
    twitter:  '<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.24 2.25H8.07l4.71 6.23 5.46-6.23zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.44c-3.14 0-3.51.01-4.75.07-1.15.05-1.77.24-2.19.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.42-.35 1.04-.4 2.19-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.05 1.15.24 1.77.4 2.19.21.55.47.94.88 1.35.41.41.8.67 1.35.88.42.16 1.04.35 2.19.4 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c1.15-.05 1.77-.24 2.19-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.42.35-1.04.4-2.19.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.05-1.15-.24-1.77-.4-2.19-.21-.55-.47-.94-.88-1.35-.41-.41-.8-.67-1.35-.88-.42-.16-1.04-.35-2.19-.4-1.24-.06-1.61-.07-4.75-.07zm0 2.45a5.95 5.95 0 110 11.9 5.95 5.95 0 010-11.9zm0 9.82a3.87 3.87 0 100-7.74 3.87 3.87 0 000 7.74zm7.58-10.06a1.39 1.39 0 11-2.78 0 1.39 1.39 0 012.78 0z"/></svg>',
  };
  var SOCIAL = [
    { icon: 'facebook', href: 'https://www.facebook.com/BlockOfTime', label: 'Facebook' },
    { icon: 'twitter',  href: 'https://twitter.com/BlockOfTime',      label: 'Twitter / X' },
    { icon: 'instagram',href: 'https://www.instagram.com/blockoftime/',label: 'Instagram' },
  ];

  var page = (document.body.getAttribute('data-page') || '').toLowerCase();

  /* ---- Logo mark: the real Block of Time logo (assets/img/logo-web.png) -- */
  function logoMark(size, dark) {
    var h = size || 30;               // rendered logo height in px
    var color = dark ? '#fff' : 'var(--ink)';
    var tagColor = dark ? 'rgba(255,255,255,.6)' : 'var(--faint)';
    var invert = dark ? 'filter:invert(1);' : '';   // black logo -> white on dark backgrounds
    return '<a href="index.html" aria-label="Block of Time — home" class="inline-flex items-center group">' +
      '<img src="assets/img/logo-web.png" alt="Block of Time" width="386" height="140" style="height:' + h + 'px;width:auto;' + invert + '" />' +
      '</a>';
  }

  /* ---- Header ----------------------------------------------------------- */
  function buildHeader() {
    var links = NAV.map(function (n) {
      var cur = n.href === (page + '.html') || (page === 'home' && n.href === 'index.html') ?
        ' aria-current="page"' : '';
      return '<a class="navlink"' + cur + ' href="' + n.href + '">' + n.label + '</a>';
    }).join('');

    var mobileLinks = NAV.map(function (n) {
      return '<a class="block py-3 text-2xl font-display font-semibold border-b border-line" href="' + n.href + '">' + n.label + '</a>';
    }).join('');

    return '' +
    '<a class="skip-link" href="#main">Skip to content</a>' +
    '<header class="site-header fixed top-0 inset-x-0 z-50">' +
      '<div class="mx-auto max-w-content px-5 lg:px-8 h-[72px] flex items-center justify-between">' +
        logoMark(52, false) +
        '<nav class="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">' + links + '</nav>' +
        '<div class="hidden lg:flex items-center gap-4">' +
          '<a href="tel:+18885551234" class="hidden xl:flex text-sm font-medium text-ink hover:text-emerald items-center gap-1.5 whitespace-nowrap"><i data-lucide="phone" class="w-4 h-4"></i>(888)&nbsp;555-1234</a>' +
          '<a href="contact.html" class="btn btn-accent whitespace-nowrap">Request a quote</a>' +
        '</div>' +
        '<button id="menuBtn" class="lg:hidden bot-tile" style="width:44px;height:44px" aria-label="Open menu" aria-expanded="false"><i data-lucide="menu" class="w-5 h-5"></i></button>' +
      '</div>' +
    '</header>' +
    '<div id="mobileMenu" class="fixed inset-0 z-[60] bg-paper hidden flex-col p-6" role="dialog" aria-modal="true">' +
      '<div class="flex items-center justify-between mb-6">' + logoMark(44, false) +
        '<button id="menuClose" class="bot-tile" style="width:44px;height:44px" aria-label="Close menu"><i data-lucide="x" class="w-5 h-5"></i></button></div>' +
      '<nav class="flex-1" aria-label="Mobile">' + mobileLinks + '</nav>' +
      '<a href="contact.html" class="btn btn-accent w-full mt-4">Request a quote</a>' +
    '</div>';
  }

  /* ---- Footer ----------------------------------------------------------- */
  function buildFooter() {
    var col = function (title, items) {
      return '<div><h4 class="font-mono text-xs tracking-[.18em] uppercase text-white/45 mb-4">' + title + '</h4>' +
        '<ul class="space-y-2.5">' + items.map(function (i) {
          return '<li><a class="text-white/70 hover:text-white text-sm transition" href="' + i.href + '">' + i.label + '</a></li>';
        }).join('') + '</ul></div>';
    };
    var social = SOCIAL.map(function (s) {
      return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.label +
        '" class="bot-tile" style="width:40px;height:40px;background:transparent;border-color:rgba(255,255,255,.25);color:#fff">' + (BRAND_SVG[s.icon] || '') + '</a>';
    }).join('');

    return '<footer class="bg-ink text-white grid-paper">' +
      '<div class="mx-auto max-w-content px-5 lg:px-8 pt-16 pb-10">' +
        '<div class="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">' +
          '<div>' + logoMark(52, true) +
            '<p class="text-white/60 text-sm mt-5 max-w-xs">Branded merchandise, corporate gifting and print — sourced, decorated and delivered by one team you can actually reach. Serving brands since 2010.</p>' +
            '<div class="flex gap-2.5 mt-6">' + social + '</div>' +
          '</div>' +
          col('Explore', [
            { href: 'index.html', label: 'Home' },
            { href: 'services.html', label: 'Services' },
            { href: 'pricing.html', label: 'Pricing' },
            { href: 'faqs.html', label: 'FAQs' },
          ]) +
          col('Plans', [
            { href: 'pricing.html#bronze', label: 'Bronze plan' },
            { href: 'pricing.html#silver', label: 'Silver plan' },
            { href: 'pricing.html#gold', label: 'Gold plan' },
            { href: 'pricing.html#platinum', label: 'Platinum plan' },
          ]) +
          '<div><h4 class="font-mono text-xs tracking-[.18em] uppercase text-white/45 mb-4">Get in touch</h4>' +
            '<ul class="space-y-3 text-sm text-white/70">' +
              '<li class="flex gap-2.5"><i data-lucide="phone" class="w-4 h-4 mt-0.5 text-emerald-bright"></i><a href="tel:+18885551234" class="hover:text-white">(888) 555-1234</a></li>' +
              '<li class="flex gap-2.5"><i data-lucide="mail" class="w-4 h-4 mt-0.5 text-emerald-bright"></i><a href="mailto:hello@blockoftime.com" class="hover:text-white">hello@blockoftime.com</a></li>' +
              '<li class="flex gap-2.5"><i data-lucide="map-pin" class="w-4 h-4 mt-0.5 text-emerald-bright"></i>19634 Ventura Blvd, Tarzana, CA 91356</li>' +
              '<li class="flex gap-2.5"><i data-lucide="clock" class="w-4 h-4 mt-0.5 text-emerald-bright"></i>Mon–Fri, 8am–6pm PT</li>' +
            '</ul></div>' +
        '</div>' +
        '<div class="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/45 text-xs">' +
          '<p>© ' + '2026' + ' Block of Time. All rights reserved.</p>' +
          '<p class="font-mono">Selected services at your fingertips</p>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  /* ---- Mount ------------------------------------------------------------ */
  var headerMount = document.getElementById('site-header');
  var footerMount = document.getElementById('site-footer');
  if (headerMount) headerMount.innerHTML = buildHeader();
  if (footerMount) footerMount.innerHTML = buildFooter();

  /* ---- Hero "wall of blocks" (modern take on the original cube wall) ----- */
  var heroWall = document.getElementById('heroWall');
  if (heroWall) {
    var wallIcons = ['shirt','coffee','gift','briefcase','pen-tool','printer','package','battery-charging',
      'shopping-bag','tag','award','sticker','cup-soda','mouse-pointer-click','box','pencil-ruler',
      'megaphone','id-card','shield-check','sparkles','mug','ribbon','store','palette','truck','stamp','layers','badge-check'];
    var cells = 28, html = '';
    for (var i = 0; i < cells; i++) {
      var ic = wallIcons[i % wallIcons.length];
      html += '<div class="bwt" style="animation-delay:' + ((i % 7) * 0.4).toFixed(1) + 's"><i data-lucide="' + ic + '" style="width:40%;height:40%"></i></div>';
    }
    heroWall.innerHTML = html;
  }

  /* ---- Lucide ----------------------------------------------------------- */
  function icons() { if (window.lucide) window.lucide.createIcons(); }
  icons();

  /* ---- Scrolled header -------------------------------------------------- */
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 12); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu ------------------------------------------------------ */
  var menu = document.getElementById('mobileMenu');
  var menuBtn = document.getElementById('menuBtn');
  var menuClose = document.getElementById('menuClose');
  function openMenu() { menu.style.display = 'flex'; document.body.style.overflow = 'hidden'; menuBtn.setAttribute('aria-expanded', 'true'); }
  function closeMenu() { menu.style.display = 'none'; document.body.style.overflow = ''; menuBtn.setAttribute('aria-expanded', 'false'); }
  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu && menu.style.display === 'flex') closeMenu(); });

  /* ---- Scroll reveal ---------------------------------------------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        if (el.hasAttribute('data-stagger')) {
          var kids = el.children, d = 0;
          for (var i = 0; i < kids.length; i++) { kids[i].style.transitionDelay = d + 'ms'; d += 70; }
        }
        el.classList.add('in');
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal, [data-stagger]').forEach(function (el) { io.observe(el); });

  /* ---- Count-up stats --------------------------------------------------- */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var seen = false;
    var so = new IntersectionObserver(function (ents) {
      ents.forEach(function (ent) {
        if (ent.isIntersecting && !seen) {
          seen = true;
          var start = null, dur = 1400;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = Math.floor(eased * target);
            el.textContent = val.toLocaleString() + suffix;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString() + suffix;
          }
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.5 });
    so.observe(el);
  });

  /* ---- Forms (client-side validation, no backend) ----------------------- */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var field = input.closest('.field');
        var err = field ? field.querySelector('.err') : null;
        var valid = input.value.trim() !== '';
        if (valid && input.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
        if (!valid) {
          ok = false;
          if (field) field.classList.add('invalid');
          if (err) err.textContent = input.type === 'email' && input.value.trim() ? 'Enter a valid email address.' : 'This field is required.';
        } else {
          if (field) field.classList.remove('invalid');
          if (err) err.textContent = '';
        }
      });
      if (ok) {
        var btn = form.querySelector('[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
        var done = form.querySelector('.form-success');
        setTimeout(function () {
          form.reset();
          if (btn) { btn.disabled = false; btn.textContent = btn.getAttribute('data-label') || 'Send'; }
          if (done) { done.style.display = 'flex'; done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        }, 800);
      } else {
        var firstBad = form.querySelector('.field.invalid input, .field.invalid textarea, .field.invalid select');
        if (firstBad) firstBad.focus();
      }
    });
    form.querySelectorAll('input,select,textarea').forEach(function (i) {
      i.addEventListener('input', function () {
        var f = i.closest('.field'); if (f) { f.classList.remove('invalid'); var er = f.querySelector('.err'); if (er) er.textContent = ''; }
      });
    });
  });

  /* ---- Products marketplace (data + render + filter + search) ----------- */
  window.BOT_PRODUCTS = [
    { id:'p01', name:'Recycled Insulated Tumbler', cat:'drinkware', price:14.5, moq:50, tags:['Eco','Best seller'], color:'#0E9E77' },
    { id:'p02', name:'Heavyweight Organic Tee',    cat:'apparel',   price:11.2, moq:48, tags:['Eco'],            color:'#23262F' },
    { id:'p03', name:'Wireless Charging Pad',      cat:'tech',      price:19.9, moq:25, tags:['Premium'],        color:'#C9822B' },
    { id:'p04', name:'Recycled Notebook + Pen Set',cat:'stationery',price:8.75, moq:100,tags:['Eco','Value'],    color:'#0A7A5C' },
    { id:'p05', name:'Canvas Weekender Bag',       cat:'bags',      price:27.0, moq:30, tags:['Premium'],        color:'#23262F' },
    { id:'p06', name:'New-Hire Welcome Kit',       cat:'kits',      price:64.0, moq:20, tags:['Bundle','Popular'],color:'#0E9E77' },
    { id:'p07', name:'Ceramic Reactive Mug',       cat:'drinkware', price:9.4,  moq:72, tags:['Best seller'],    color:'#C9822B' },
    { id:'p08', name:'Performance Zip Hoodie',     cat:'apparel',   price:34.5, moq:24, tags:['Premium'],        color:'#23262F' },
    { id:'p09', name:'20,000mAh Power Bank',       cat:'tech',      price:29.0, moq:25, tags:['Premium'],        color:'#0E9E77' },
    { id:'p10', name:'Bamboo Desk Organizer',      cat:'stationery',price:16.8, moq:50, tags:['Eco'],            color:'#0A7A5C' },
    { id:'p11', name:'Rope-Handle Tote',           cat:'bags',      price:6.9,  moq:100,tags:['Value'],          color:'#C9822B' },
    { id:'p12', name:'Client Appreciation Box',    cat:'kits',      price:48.0, moq:25, tags:['Bundle'],         color:'#23262F' },
    { id:'p13', name:'Vacuum Water Bottle',        cat:'drinkware', price:17.3, moq:48, tags:['Best seller'],    color:'#0E9E77' },
    { id:'p14', name:'Structured 6-Panel Cap',     cat:'apparel',   price:12.0, moq:48, tags:['Popular'],        color:'#23262F' },
    { id:'p15', name:'Bluetooth Speaker (Mini)',   cat:'tech',      price:22.5, moq:30, tags:['Premium'],        color:'#C9822B' },
    { id:'p16', name:'Event Lanyard + Badge',      cat:'stationery',price:3.4,  moq:200,tags:['Value','Events'], color:'#0A7A5C' },
  ];

  var CATS = [
    { id:'all', label:'All products' },
    { id:'drinkware', label:'Drinkware' },
    { id:'apparel', label:'Apparel' },
    { id:'tech', label:'Tech & power' },
    { id:'bags', label:'Bags' },
    { id:'stationery', label:'Stationery' },
    { id:'kits', label:'Gift kits' },
  ];

  var grid = document.getElementById('productGrid');
  if (grid) {
    var state = { cat: (location.hash || '').replace('#', '') || 'all', q: '', sort: 'featured' };
    if (!CATS.some(function (c) { return c.id === state.cat; })) state.cat = 'all';

    var filterBar = document.getElementById('filterBar');
    var searchInput = document.getElementById('productSearch');
    var sortSelect = document.getElementById('productSort');
    var countEl = document.getElementById('resultCount');

    if (filterBar) {
      filterBar.innerHTML = CATS.map(function (c) {
        return '<button class="filter-chip" data-cat="' + c.id + '">' + c.label + '</button>';
      }).join('');
    }

    function money(n) { return '$' + n.toFixed(2); }

    function render() {
      var items = window.BOT_PRODUCTS.filter(function (p) {
        var okCat = state.cat === 'all' || p.cat === state.cat;
        var okQ = !state.q || (p.name + ' ' + p.cat + ' ' + p.tags.join(' ')).toLowerCase().indexOf(state.q) > -1;
        return okCat && okQ;
      });
      if (state.sort === 'price-asc') items.sort(function (a, b) { return a.price - b.price; });
      if (state.sort === 'price-desc') items.sort(function (a, b) { return b.price - a.price; });

      if (countEl) countEl.textContent = items.length + (items.length === 1 ? ' product' : ' products');

      grid.innerHTML = items.length ? items.map(function (p) {
        var cat = CATS.find(function (c) { return c.id === p.cat; });
        var tags = p.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join(' ');
        return '<article class="card card-hover overflow-hidden flex flex-col">' +
          '<a href="product.html?id=' + p.id + '" class="block">' +
          '<div class="aspect-[4/3] relative grid place-items-center" style="background:' + p.color + '12">' +
            '<div class="bot-tile" style="width:74px;height:74px;font-size:30px;border-color:' + p.color + ';color:' + p.color + '">' + p.name.charAt(0) + '</div>' +
            '<span class="absolute top-3 left-3 tag" style="background:#fff">' + cat.label + '</span>' +
          '</div></a>' +
          '<div class="p-5 flex flex-col flex-1">' +
            '<div class="flex flex-wrap gap-1.5 mb-2">' + tags + '</div>' +
            '<h3 class="font-display font-semibold text-lg leading-tight mb-1"><a href="product.html?id=' + p.id + '" class="hover:text-emerald">' + p.name + '</a></h3>' +
            '<p class="text-sm text-ink-muted mb-4">From ' + money(p.price) + ' · MOQ ' + p.moq + '</p>' +
            '<div class="mt-auto flex items-center gap-2">' +
              '<a href="contact.html?product=' + encodeURIComponent(p.name) + '" class="btn btn-accent flex-1 text-sm py-2.5">Request quote</a>' +
              '<a href="product.html?id=' + p.id + '" class="btn btn-ghost text-sm py-2.5 px-3" aria-label="View ' + p.name + '"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>' +
            '</div>' +
          '</div></article>';
      }).join('') :
        '<div class="col-span-full text-center py-20"><div class="bot-tile mx-auto mb-4" style="width:64px;height:64px;font-size:26px">0</div>' +
        '<h3 class="font-display text-xl font-semibold">No products match that search</h3>' +
        '<p class="text-ink-muted mt-1">Try a different keyword or clear the filters — or just tell us what you need.</p>' +
        '<a href="contact.html" class="btn btn-accent mt-5">Describe your project</a></div>';

      if (filterBar) filterBar.querySelectorAll('.filter-chip').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-cat') === state.cat ? 'true' : 'false');
      });
      icons();
    }

    if (filterBar) filterBar.addEventListener('click', function (e) {
      var b = e.target.closest('.filter-chip'); if (!b) return;
      state.cat = b.getAttribute('data-cat');
      history.replaceState(null, '', state.cat === 'all' ? location.pathname : '#' + state.cat);
      render();
    });
    if (searchInput) searchInput.addEventListener('input', function () { state.q = this.value.trim().toLowerCase(); render(); });
    if (sortSelect) sortSelect.addEventListener('change', function () { state.sort = this.value; render(); });

    render();
  }

  /* ---- Product detail: hydrate from ?id= -------------------------------- */
  var detail = document.getElementById('productDetail');
  if (detail) {
    var qid = new URLSearchParams(location.search).get('id');
    var p = (window.BOT_PRODUCTS.find(function (x) { return x.id === qid; })) || window.BOT_PRODUCTS[0];
    var set = function (sel, val) { var el = detail.querySelector(sel); if (el) el.textContent = val; };
    set('[data-field="name"]', p.name);
    set('[data-field="price"]', '$' + p.price.toFixed(2));
    set('[data-field="moq"]', p.moq + ' units');
    set('[data-field="cat"]', p.cat.charAt(0).toUpperCase() + p.cat.slice(1));
    var mark = detail.querySelector('[data-field="mark"]');
    if (mark) { mark.textContent = p.name.charAt(0); mark.style.borderColor = p.color; mark.style.color = p.color; }
    var swatchWrap = detail.querySelector('[data-field="swatchbg"]');
    if (swatchWrap) swatchWrap.style.background = p.color + '12';
    var qlink = detail.querySelector('[data-field="quote-link"]');
    if (qlink) qlink.href = 'contact.html?product=' + encodeURIComponent(p.name);
    document.title = p.name + ' — Block of Time';
  }

  /* ---- Prefill contact form from ?product= ------------------------------ */
  var pf = new URLSearchParams(location.search).get('product');
  if (pf) {
    var msg = document.querySelector('#contactForm [name="message"]');
    if (msg && !msg.value) msg.value = 'I’d like a quote for: ' + pf + '\n\nQuantity needed:\nIn-hands date:\nBranding (logo/colors):';
    var subj = document.querySelector('#contactForm [name="interest"]');
    if (subj) { for (var o = 0; o < subj.options.length; o++) { if (subj.options[o].value === 'products') subj.selectedIndex = o; } }
  }
})();
