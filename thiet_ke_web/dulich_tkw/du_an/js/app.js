/* LẠC VIỆT TRAVEL — Giao diện dùng chung & Bộ điều khiển toàn bộ trang */
'use strict';

window.App = (() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const normalizeSearch = value => String(value || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd').toLowerCase().trim();

  function basePrefix() {
    const b = document.body?.dataset.base || '';
    return b ? b.replace(/\/$/, '') + '/' : '';
  }

  function url(path) {
    return basePrefix() + path;
  }

  // Fallback ảnh an toàn
  document.addEventListener('error', e => {
    if (e.target && e.target.tagName === 'IMG' && !e.target.dataset.fb) {
      e.target.dataset.fb = '1';
      e.target.src = url('assets/images/placeholder.svg');
    }
  }, true);

  let toastTimer = null;
  function toast(msg) {
    let el = $('#status-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'status-toast';
      el.className = 'status-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
  }

  // ===== Header / Footer / Mobile Nav =====
  function renderChrome() {
    const t = I18n.t;
    const lang = I18n.getLang();
    const page = document.body.dataset.page || 'index';
    const u = Store.user();
    const cartCount = Store.cart().reduce((s, r) => s + r.adultQty + r.childQty, 0);

    const header = $('#site-header');
    if (header) {
      header.className = 'site-header';
      header.innerHTML = `
        <div class="topbar">
          <div class="topbar-inner">
            <div class="rate-ticker">
              <span>${esc(t('rateLabel'))}</span>
              <span class="rate-pill">1 USD = 25.000 ₫</span>
              <span class="rate-pill">1 CNY = 3.500 ₫</span>
            </div>
            <div class="lang-switcher" role="group" aria-label="Language & Currency">
              <button type="button" class="lang-btn" data-lang-btn="vi" aria-pressed="${lang === 'vi'}">VN · VNĐ</button>
              <button type="button" class="lang-btn" data-lang-btn="en" aria-pressed="${lang === 'en'}">EN · USD ($)</button>
              <button type="button" class="lang-btn" data-lang-btn="zh" aria-pressed="${lang === 'zh'}">中文 · CNY (¥)</button>
            </div>
          </div>
        </div>
        <div class="header-main">
          <a class="brand-link" href="${url('index.html')}">
            <span class="brand-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 64 64"><path d="M12 46 L27 18 L37 36 L44 25 L54 46 Z" fill="#FAF7F2"/><circle cx="45" cy="17" r="5" fill="#D9943E"/></svg>
            </span>
            <span class="brand-text">
              <strong>${esc(t('brandName'))}</strong>
              <small>${esc(t('brandTagline'))}</small>
            </span>
          </a>

          <div class="header-search-wrap" data-live-search>
            <form class="header-search-form" action="${url('tours.html')}" method="get">
              <input type="search" name="q" autocomplete="off" aria-label="${esc(t('searchPlaceholder'))}" placeholder="${esc(t('searchPlaceholder'))}">
              <button type="submit" class="btn">${esc(t('searchBtn'))}</button>
            </form>
            <div class="search-dropdown" hidden></div>
          </div>

          <div class="header-actions">
            <a class="header-pill" href="${url(u ? 'account.html' : 'login.html')}">
              <span aria-hidden="true">👤</span>
              <span>${u ? esc(t('helloUser', { name: u.name })) : esc(t('navLogin'))}</span>
            </a>
            <a class="header-pill" href="${url('cart.html')}">
              <span aria-hidden="true">🧳</span>
              <span>${esc(t('navCart'))}</span>
              <span class="cart-badge" data-cart-badge>${cartCount}</span>
            </a>
          </div>
        </div>
        <div class="nav-bar">
          <nav class="main-nav" aria-label="Main navigation">
            <a href="${url('index.html')}" ${page === 'index' ? 'aria-current="page"' : ''}>${esc(t('navHome'))}</a>
            <a href="${url('tours.html')}" ${page === 'tours' || page === 'tour-detail' ? 'aria-current="page"' : ''}>${esc(t('navTours'))}</a>
            <a href="${url('mien-bac.html')}" ${page === 'region-bac' ? 'aria-current="page"' : ''}>${esc(t('navBac'))}</a>
            <a href="${url('mien-trung.html')}" ${page === 'region-trung' ? 'aria-current="page"' : ''}>${esc(t('navTrung'))}</a>
            <a href="${url('mien-nam.html')}" ${page === 'region-nam' ? 'aria-current="page"' : ''}>${esc(t('navNam'))}</a>
            <a href="${url('lich-su.html')}" ${page === 'history' ? 'aria-current="page"' : ''}>${esc(t('navHistory'))}</a>
            <a href="${url('account.html')}" ${page === 'account' ? 'aria-current="page"' : ''}>${esc(t('navAccount'))}</a>
          </nav>
        </div>
      `;

      header.querySelectorAll('[data-lang-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          I18n.setLang(btn.dataset.langBtn, { userInitiated: true });
        });
      });
      initLiveSearch(header.querySelector('[data-live-search]'));
    }

    const footer = $('#site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <h3>${esc(t('brandName'))}</h3>
              <p class="muted" style="color:#c5d7cf;font-size:0.88rem">${esc(t('footerAbout'))}</p>
            </div>
            <div>
              <h3>${esc(t('footerExplore'))}</h3>
              <ul>
                <li><a href="${url('tours.html')}">${esc(t('navTours'))}</a></li>
                <li><a href="${url('mien-bac.html')}">${esc(t('navBac'))}</a></li>
                <li><a href="${url('mien-trung.html')}">${esc(t('navTrung'))}</a></li>
                <li><a href="${url('mien-nam.html')}">${esc(t('navNam'))}</a></li>
                <li><a href="${url('lich-su.html')}">${esc(t('navHistory'))}</a></li>
              </ul>
            </div>
            <div>
              <h3>${esc(t('footerSupport'))}</h3>
              <ul>
                <li><a href="${url('cart.html')}">${esc(t('navCart'))}</a></li>
                <li><a href="${url('account.html')}">${esc(t('navAccount'))}</a></li>
                <li><a href="${url('login.html')}">${esc(t('navLogin'))}</a></li>
                <li><a href="${url('register.html')}">${esc(t('registerLink'))}</a></li>
                <li><a href="${url('index.html')}#contact-feedback">${esc(t('contactTitle'))}</a></li>
              </ul>
            </div>
            <div>
              <h3>${esc(t('footerContact'))}</h3>
              <ul>
                <li>Hotline: <strong>1900 6886</strong> · (+84) 28 3835 2020</li>
                <li>Email: hotro@lacviettravel.vn</li>
                <li>${esc(t('contactAddressVal'))}</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${esc(t('footerRights'))}</span>
            <span>VI (VNĐ) · EN (USD) · ZH (CNY)</span>
          </div>
        </div>
      `;
    }

    let bottomNav = $('#bottom-nav');
    if (!bottomNav) {
      bottomNav = document.createElement('nav');
      bottomNav.id = 'bottom-nav';
      bottomNav.className = 'bottom-nav';
      bottomNav.setAttribute('aria-label', 'Mobile navigation');
      document.body.appendChild(bottomNav);
    }
    bottomNav.innerHTML = `
      <a href="${url('index.html')}" ${page === 'index' ? 'aria-current="page"' : ''}><span>🏠</span>${esc(t('navHome'))}</a>
      <a href="${url('tours.html')}" ${page === 'tours' ? 'aria-current="page"' : ''}><span>🗺️</span>${esc(t('navTours'))}</a>
      <a href="${url('cart.html')}" ${page === 'cart' ? 'aria-current="page"' : ''}><span>🧳</span>${esc(t('navCart'))} (${cartCount})</a>
      <a href="${url(u ? 'account.html' : 'login.html')}" ${page === 'account' ? 'aria-current="page"' : ''}><span>👤</span>${esc(t('navAccount'))}</a>
    `;
  }

  function updateCartBadges() {
    const count = Store.cart().reduce((s, r) => s + r.adultQty + r.childQty, 0);
    $$('[data-cart-badge]').forEach(el => { el.textContent = String(count); });
    const bn = $('#bottom-nav a[href$="cart.html"]');
    if (bn) bn.innerHTML = `<span>🧳</span>${esc(I18n.t('navCart'))} (${count})`;
  }

  // ===== Live Search Suggestions (adapted from comp1802-nongsan-main) =====
  function matchesTourKeyword(tour, query) {
    const q = normalizeSearch(query);
    if (!q) return true;
    const region = TOUR_DATA.REGIONS[tour.region];
    const haystack = [
      tour.name.vi, tour.name.en, tour.name.zh,
      tour.location.vi, tour.location.en, tour.location.zh,
      tour.summary.vi, tour.summary.en, tour.summary.zh,
      region?.name.vi, region?.name.en, region?.name.zh,
      tour.departureHub.vi, tour.departureHub.en, tour.departureHub.zh
    ].join(' ');
    return normalizeSearch(haystack).includes(q);
  }

  function initLiveSearch(wrap) {
    if (!wrap) return;
    const input = wrap.querySelector('input[type="search"]');
    const dropdown = wrap.querySelector('.search-dropdown');
    if (!input || !dropdown) return;

    const renderList = (kw = '') => {
      const q = kw.trim();
      const matched = q ? TOUR_DATA.TOURS.filter(tr => matchesTourKeyword(tr, q)).slice(0, 6)
        : TOUR_DATA.TOURS.filter(tr => tr.featured || ['tour-bac-02', 'tour-trung-03', 'tour-nam-04'].includes(tr.id)).slice(0, 6);
      const quickTags = [
        { label: 'Hà Giang', q: 'Hà Giang' },
        { label: 'Sa Pa', q: 'Sa Pa' },
        { label: 'Ninh Bình', q: 'Ninh Bình' },
        { label: 'Quảng Bình', q: 'Quảng Bình' },
        { label: 'Nha Trang', q: 'Nha Trang' },
        { label: 'Đà Lạt', q: 'Đà Lạt' },
        { label: 'Cần Thơ', q: 'Cần Thơ' }
      ];
      dropdown.innerHTML = `
        <div class="sugg-head">
          <strong>${esc(I18n.t('suggTitle'))}</strong>
          <span>${q ? esc(I18n.t('suggHintQuery', { q })) : esc(I18n.t('suggHintDefault'))}</span>
        </div>
        <div>
          ${matched.length ? matched.map(tr => `
            <a class="sugg-item" href="${url(tr.pageUrl)}">
              <img src="${url(tr.image)}" alt="${esc(I18n.pick(tr.name))}" loading="lazy">
              <div>
                <strong>${esc(I18n.pick(tr.name))}</strong>
                <small>${esc(I18n.pick(tr.location))} · ${esc(I18n.pick(tr.durationLabel))}</small>
              </div>
              <span class="sugg-price">${esc(I18n.formatMoney(tr.adultPriceVnd))}</span>
            </a>
          `).join('') : `<p class="muted" style="font-size:0.86rem;margin:8px 0">${esc(I18n.t('suggEmpty'))}</p>`}
        </div>
        <div class="sugg-tags">
          <span class="muted" style="font-size:0.76rem;align-self:center">${esc(I18n.t('suggQuickTags'))}</span>
          ${quickTags.map(tg => `<button type="button" class="sugg-tag" data-sugg-tag="${esc(tg.q)}">${esc(tg.label)}</button>`).join('')}
        </div>
      `;
    };

    input.addEventListener('focus', () => { renderList(input.value); dropdown.hidden = false; });
    input.addEventListener('input', () => { renderList(input.value); dropdown.hidden = false; });
    wrap.addEventListener('keydown', e => { if (e.key === 'Escape') { dropdown.hidden = true; input.blur(); } });
    dropdown.addEventListener('click', e => {
      const btn = e.target.closest('[data-sugg-tag]');
      if (!btn) return;
      location.href = url('tours.html?q=' + encodeURIComponent(btn.dataset.suggTag));
    });
    document.addEventListener('click', e => {
      if (!wrap.contains(e.target)) dropdown.hidden = true;
    });
  }

  // ===== Shared Tour Card Markup =====
  function tourCardMarkup(tour) {
    const t = I18n.t;
    const regionName = I18n.pick(TOUR_DATA.REGIONS[tour.region].name);
    const pct = TOUR_DATA.childPercent(tour);
    const nextDep = I18n.formatDate(tour.departures[0]);

    return `
      <article class="tour-card">
        <a class="tour-card-media" href="${url(tour.pageUrl)}">
          <img src="${url(tour.image)}" alt="${esc(I18n.pick(tour.name))}" loading="lazy">
          <div class="tour-badges">
            <span class="badge badge-region">${esc(regionName)}</span>
            <span class="badge badge-duration">${esc(I18n.pick(tour.durationLabel))}</span>
          </div>
        </a>
        <div class="tour-card-body">
          <div class="tour-location">📍 ${esc(I18n.pick(tour.location))} · ★ ${tour.rating}</div>
          <h3><a href="${url(tour.pageUrl)}">${esc(I18n.pick(tour.name))}</a></h3>
          <p class="tour-summary">${esc(I18n.pick(tour.summary))}</p>
          <div class="tour-dates-line">📅 ${esc(t('nextDeparture', { date: nextDep }))}</div>
          <div class="tour-pricing">
            <div class="price-adult">
              <span>${esc(t('adultLabel'))}</span>
              <strong>${esc(I18n.formatMoney(tour.adultPriceVnd))}</strong>
            </div>
            <div class="price-child">
              <span>${esc(t('childRateNote', { pct }))}</span>
              <strong>${esc(I18n.formatMoney(tour.childPriceVnd))}</strong>
            </div>
          </div>
          <div class="tour-card-actions">
            <a class="btn btn-sm" href="${url(tour.pageUrl)}">${esc(t('viewDetail'))}</a>
            <button type="button" class="btn btn-outline btn-sm" data-quick-add="${esc(tour.id)}">${esc(t('quickAdd'))}</button>
          </div>
        </div>
      </article>
    `;
  }

  // ===== PAGE: HOME (index.html) =====
  function renderHome() {
    const t = I18n.t;
    // Budget options localized in current currency
    const budgetSel = $('#quick-budget');
    if (budgetSel) {
      const prev = budgetSel.value;
      const tiers = [2500000, 4000000, 5000000, 6000000];
      budgetSel.innerHTML = `<option value="">${esc(t('anyBudget'))}</option>` +
        tiers.map(v => `<option value="${v}">≤ ${esc(I18n.formatMoney(v))}</option>`).join('');
      budgetSel.value = prev;
    }

    // Region cards
    const regionHost = $('#home-regions');
    if (regionHost) {
      regionHost.innerHTML = Object.values(TOUR_DATA.REGIONS).map(reg => {
        const count = TOUR_DATA.toursByRegion(reg.id).length;
        return `
          <a class="region-card" href="${url(reg.page)}">
            <img src="${url(reg.banner)}" alt="${esc(I18n.pick(reg.name))}" loading="lazy">
            <div class="region-card-body">
              <span class="region-tag">${esc(t('toursCountLabel', { n: count }))}</span>
              <h3>${esc(I18n.pick(reg.name))}</h3>
              <p>${esc(I18n.pick(reg.tagline))}</p>
              <span class="region-meta">🎵 ${esc(I18n.pick(reg.musicTag))} · ${esc(t('exploreRegion'))}</span>
            </div>
          </a>
        `;
      }).join('');
    }

    // 3 Curated Featured Tours (1 per region -> keeps homepage clean & balanced)
    const featHost = $('#home-featured');
    if (featHost) {
      const featured = TOUR_DATA.TOURS.filter(tr => tr.featured);
      featHost.innerHTML = featured.map(tourCardMarkup).join('');
    }

    // Hero video toggle button label
    const ytBox = $('#hero-yt-box');
    const ytBtn = $('#hero-video-toggle');
    if (ytBox && ytBtn) {
      ytBtn.textContent = ytBox.classList.contains('is-paused') ? t('heroPlayVideo') : t('heroPauseVideo');
    }

    renderHomeFeedbacks();
  }

  function initHeroYouTube() {
    const ytBox = $('#hero-yt-box');
    const ytBtn = $('#hero-video-toggle');
    const iframe = $('#hero-yt-player');
    if (!ytBox || !iframe) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';

    if (reducedMotion || !isHttp) {
      ytBox.classList.remove('is-active');
      ytBox.classList.add('is-paused');
      if (ytBtn) ytBtn.hidden = true;
      iframe.remove();
      return;
    }

    // Tính chính xác kích thước 16:9 phủ kín + overscan top/bottom để:
    // 1) Xóa hoàn toàn viền đen 2 bên / trên dưới (đúng tỷ lệ 16:9 của video)
    // 2) Đẩy hoàn toàn thanh tên video, tên kênh/mô tả phía trên và biểu tượng chia sẻ/xem sau phía dưới ra ngoài vùng cắt
    const fitHeroVideo = () => {
      const rect = ytBox.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cropY = 105; // cắt ~105px mỗi cạnh trên/dưới để loại sạch header/footer của YouTube embed
      const minWForHeight = (rect.height + cropY * 2) * (16 / 9);
      const targetW = Math.ceil(Math.max(rect.width * 1.06, minWForHeight));
      const targetH = Math.ceil(targetW * (9 / 16));
      iframe.style.width = targetW + 'px';
      iframe.style.height = targetH + 'px';
    };
    fitHeroVideo();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(fitHeroVideo).observe(ytBox);
    } else {
      window.addEventListener('resize', fitHeroVideo);
    }

    // Gán src đúng 1 lần kèm tham số origin khớp nguồn trang hiện tại trước khi gắn YT.Player
    const baseSrc = iframe.dataset.ytSrc || iframe.getAttribute('src') || '';
    if (baseSrc) {
      try {
        const u = new URL(baseSrc);
        u.searchParams.set('origin', location.origin);
        u.searchParams.set('widget_referrer', location.href);
        iframe.src = u.toString();
      } catch {
        iframe.src = baseSrc;
      }
    }

    let player = null;
    let failed = false;
    let revealTimer = null;

    const fallbackToPoster = () => {
      failed = true;
      clearTimeout(revealTimer);
      ytBox.classList.remove('is-active');
      ytBox.classList.add('is-paused');
      if (ytBtn) ytBtn.hidden = true;
      try { player?.destroy?.(); } catch {}
      ytBox.innerHTML = '';
    };

    const mountPlayer = () => {
      if (failed || !window.YT || typeof window.YT.Player !== 'function') return;
      try {
        player = new window.YT.Player('hero-yt-player', {
          events: {
            onReady: evt => {
              if (failed) return;
              fitHeroVideo();
              try {
                evt.target.mute();
                // Chỉ gọi playVideo nếu autoplay chưa tự chạy để tránh kích hoạt lại biểu tượng Play/Pause giữa màn hình
                if (evt.target.getPlayerState?.() !== 1) {
                  evt.target.playVideo();
                }
              } catch {}
            },
            onStateChange: evt => {
              if (failed) return;
              if (evt.data === 1) { // PLAYING — chờ 3.2s để YouTube ẩn hẳn HUD giữa màn hình rồi mới cross-fade hiện video
                if (ytBox.classList.contains('is-active')) return;
                clearTimeout(revealTimer);
                revealTimer = setTimeout(() => {
                  if (failed || ytBox.classList.contains('is-paused')) return;
                  fitHeroVideo();
                  ytBox.classList.add('is-active');
                  if (ytBtn) {
                    ytBtn.hidden = false;
                    ytBtn.textContent = I18n.t('heroPauseVideo');
                  }
                }, 3200);
              } else if (evt.data === 0) { // ENDED -> ẩn nhanh để lặp lại từ giây 12 không lộ HUD
                clearTimeout(revealTimer);
                ytBox.classList.remove('is-active');
                try { evt.target.seekTo(12, true); evt.target.playVideo(); } catch {}
              } else if (evt.data === 2) { // PAUSED -> ẩn để không bao giờ lộ nút ▷ / ||
                clearTimeout(revealTimer);
                ytBox.classList.remove('is-active');
              }
            },
            onError: () => {
              fallbackToPoster();
            }
          }
        });
      } catch {
        fallbackToPoster();
      }
    };

    ytBtn?.addEventListener('click', () => {
      if (failed) return;
      const paused = ytBox.classList.toggle('is-paused');
      if (paused) {
        clearTimeout(revealTimer);
        ytBox.classList.remove('is-active');
      }
      try { if (paused) player?.pauseVideo?.(); else player?.playVideo?.(); } catch {}
      ytBtn.textContent = paused ? I18n.t('heroPlayVideo') : I18n.t('heroPauseVideo');
    });

    if (window.YT && typeof window.YT.Player === 'function') {
      mountPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        mountPlayer();
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => { fallbackToPoster(); };
      document.head.appendChild(tag);
    }
  }

  function bindHomeOnce() {
    initHeroYouTube();

    // Quick search form submits cleanly to tours.html with converted query params
    $('#quick-search-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const params = new URLSearchParams();
      const q = String(fd.get('q') || '').trim();
      const region = String(fd.get('region') || '').trim();
      const date = String(fd.get('date') || '').trim();
      const maxVnd = String(fd.get('maxVnd') || '').trim();
      if (q) params.set('q', q);
      if (region) params.set('region', region);
      if (date) params.set('date', date);
      if (maxVnd) params.set('maxVnd', maxVnd);
      location.href = url('tours.html' + (params.toString() ? '?' + params.toString() : ''));
    });

    // Star rating picker on home feedback form
    const starBtns = $$('[data-star-val]');
    const ratingInput = $('#fb-rating-input');
    starBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.starVal);
        if (ratingInput) ratingInput.value = String(val);
        starBtns.forEach(b => b.classList.toggle('is-active', Number(b.dataset.starVal) <= val));
      });
    });

    // Home feedback form submit with validation + confirmation
    $('#home-feedback-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const form = e.currentTarget;
      const alertEl = $('#feedback-alert');
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const rating = Number(fd.get('rating') || 5);
      const message = String(fd.get('message') || '').trim();

      const showAlert = (ok, text) => {
        if (!alertEl) return;
        alertEl.hidden = false;
        alertEl.className = 'inline-alert ' + (ok ? 'is-success' : 'is-error');
        alertEl.textContent = text;
      };

      if (!name || !email) { showAlert(false, I18n.t('errRequiredFields')); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAlert(false, I18n.t('errInvalidEmail')); return; }
      if (message.length < 10) { showAlert(false, I18n.t('errShortMessage')); return; }

      Store.addFeedback({ name, email, rating, message });
      form.reset();
      if (ratingInput) ratingInput.value = '5';
      starBtns.forEach(b => b.classList.toggle('is-active', Number(b.dataset.starVal) <= 5));
      showAlert(true, I18n.t('fbSuccess'));
      toast(I18n.t('fbSuccess'));
      renderHomeFeedbacks();
    });
  }

  function renderHomeFeedbacks() {
    const host = $('#home-feedback-list');
    if (!host) return;
    const list = Store.feedbacks().slice(0, 6);
    if (!list.length) {
      host.innerHTML = `<p class="muted">${esc(I18n.t('fbEmpty'))}</p>`;
      return;
    }
    host.innerHTML = list.map(fb => {
      const stars = '★'.repeat(fb.rating) + '☆'.repeat(5 - fb.rating);
      return `
        <article class="feedback-card">
          <div class="feedback-stars" aria-label="${fb.rating}/5">${stars}</div>
          <p class="feedback-msg">“${esc(fb.message)}”</p>
          <div class="feedback-meta">
            <strong>${esc(fb.name)}</strong>
            <time>${esc(I18n.formatDate(fb.date))}</time>
          </div>
        </article>
      `;
    }).join('');
  }

  // ===== PAGE: TOURS CATALOG & 3 REGIONAL PAGES =====
  let catalogState = { q: '', region: '', date: '', minVnd: '', maxVnd: '', sort: 'default' };
  let lockedRegion = '';

  function readCatalogParams() {
    const p = new URLSearchParams(location.search);
    catalogState = {
      q: p.get('q') || '',
      region: lockedRegion || p.get('region') || '',
      date: p.get('date') || '',
      minVnd: p.get('minVnd') || '',
      maxVnd: p.get('maxVnd') || '',
      sort: p.get('sort') || 'default'
    };
  }

  function syncCatalogUrl() {
    const params = new URLSearchParams();
    if (catalogState.q) params.set('q', catalogState.q);
    if (!lockedRegion && catalogState.region) params.set('region', catalogState.region);
    if (catalogState.date) params.set('date', catalogState.date);
    if (catalogState.minVnd) params.set('minVnd', catalogState.minVnd);
    if (catalogState.maxVnd) params.set('maxVnd', catalogState.maxVnd);
    if (catalogState.sort && catalogState.sort !== 'default') params.set('sort', catalogState.sort);
    const qs = params.toString();
    const nextUrl = location.pathname + (qs ? '?' + qs : '') + location.hash;
    try { history.replaceState(null, '', nextUrl); } catch {}
  }

  function filterTours() {
    const { q, region, date, minVnd, maxVnd, sort } = catalogState;
    const minN = minVnd !== '' ? Number(minVnd) : null;
    const maxN = maxVnd !== '' ? Number(maxVnd) : null;
    let list = TOUR_DATA.TOURS.filter(tr => {
      if (region && tr.region !== region) return false;
      if (q && !matchesTourKeyword(tr, q)) return false;
      if (date && !tr.departures.some(d => d >= date)) return false;
      if (minN !== null && Number.isFinite(minN) && tr.adultPriceVnd < minN) return false;
      if (maxN !== null && Number.isFinite(maxN) && tr.adultPriceVnd > maxN) return false;
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.adultPriceVnd - b.adultPriceVnd);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.adultPriceVnd - a.adultPriceVnd);
    else if (sort === 'duration-asc') list = [...list].sort((a, b) => a.durationDays - b.durationDays);
    else if (sort === 'rating-desc') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderRegionBanner() {
    if (!lockedRegion) return;
    const reg = TOUR_DATA.REGIONS[lockedRegion];
    const hero = $('#region-hero');
    if (!hero || !reg) return;
    const count = TOUR_DATA.toursByRegion(lockedRegion).length;
    hero.innerHTML = `
      <img src="${url(reg.banner)}" alt="${esc(I18n.pick(reg.name))}">
      <div class="container">
        <span class="eyebrow" style="color:#f6d39c">${esc(I18n.t('regionsEyebrow'))}</span>
        <h1>${esc(I18n.pick(reg.name))}</h1>
        <p>${esc(I18n.pick(reg.tagline))}</p>
        <div class="region-badges">
          <span class="region-badge">🗺️ ${esc(I18n.t('toursCountLabel', { n: count }))}</span>
          <span class="region-badge">🌤️ ${esc(I18n.pick(reg.climate))}</span>
          <span class="region-badge">🎵 ${esc(I18n.pick(reg.musicTag))}</span>
        </div>
      </div>
    `;
  }

  function renderCatalog() {
    const t = I18n.t;
    const cur = I18n.getCurrency();
    renderRegionBanner();

    // Sync labels with active currency
    const minLbl = $('#lbl-min-price');
    const maxLbl = $('#lbl-max-price');
    if (minLbl) minLbl.textContent = t('filterMinPrice', { cur: cur.label });
    if (maxLbl) maxLbl.textContent = t('filterMaxPrice', { cur: cur.label });

    const qInput = $('#filter-q');
    const regSel = $('#filter-region');
    const dateInput = $('#filter-date');
    const minInput = $('#filter-min');
    const maxInput = $('#filter-max');
    const sortSel = $('#filter-sort');

    if (qInput && document.activeElement !== qInput) qInput.value = catalogState.q;
    if (regSel && !lockedRegion) regSel.value = catalogState.region;
    if (dateInput) dateInput.value = catalogState.date;
    if (minInput && document.activeElement !== minInput) {
      minInput.step = cur.decimals === 0 ? '100000' : '5';
      minInput.value = catalogState.minVnd !== '' ? String(I18n.fromVnd(catalogState.minVnd)) : '';
    }
    if (maxInput && document.activeElement !== maxInput) {
      maxInput.step = cur.decimals === 0 ? '100000' : '5';
      maxInput.value = catalogState.maxVnd !== '' ? String(I18n.fromVnd(catalogState.maxVnd)) : '';
    }
    if (sortSel) sortSel.value = catalogState.sort;

    // Price presets automatically formatted in active currency
    const presetsHost = $('#price-presets');
    if (presetsHost) {
      const presets = [
        { min: '', max: '2500000', label: `≤ ${I18n.formatMoney(2500000)}` },
        { min: '2500000', max: '4500000', label: `${I18n.formatMoney(2500000)} – ${I18n.formatMoney(4500000)}` },
        { min: '4500000', max: '', label: `≥ ${I18n.formatMoney(4500000)}` }
      ];
      presetsHost.innerHTML = presets.map(pr => {
        const active = catalogState.minVnd === pr.min && catalogState.maxVnd === pr.max;
        return `<button type="button" class="preset-btn ${active ? 'is-active' : ''}" data-preset-min="${pr.min}" data-preset-max="${pr.max}">${esc(pr.label)}</button>`;
      }).join('');
    }

    const list = filterTours();
    const countEl = $('#result-count');
    if (countEl) countEl.textContent = t('resultsCount', { n: list.length });

    // Active filter chips
    const chipsHost = $('#active-chips');
    if (chipsHost) {
      const chips = [];
      if (catalogState.q) chips.push({ key: 'q', text: `"${catalogState.q}"` });
      if (!lockedRegion && catalogState.region) chips.push({ key: 'region', text: I18n.pick(TOUR_DATA.REGIONS[catalogState.region]?.name) });
      if (catalogState.date) chips.push({ key: 'date', text: `📅 ≥ ${I18n.formatDate(catalogState.date)}` });
      if (catalogState.minVnd !== '') chips.push({ key: 'minVnd', text: `≥ ${I18n.formatMoney(catalogState.minVnd)}` });
      if (catalogState.maxVnd !== '') chips.push({ key: 'maxVnd', text: `≤ ${I18n.formatMoney(catalogState.maxVnd)}` });
      chipsHost.innerHTML = chips.map(c =>
        `<button type="button" class="filter-chip" data-clear-chip="${c.key}">${esc(c.text)} ×</button>`
      ).join('');
    }

    const grid = $('#tour-catalog-grid');
    if (grid) {
      grid.innerHTML = list.length
        ? list.map(tourCardMarkup).join('')
        : `<div class="empty-state"><h3>${esc(t('noToursTitle'))}</h3><p class="muted">${esc(t('noToursDesc'))}</p><button type="button" class="btn btn-outline" data-clear-all-filters>${esc(t('clearFilters'))}</button></div>`;
    }
  }

  function bindCatalogOnce() {
    $('#filter-toggle-btn')?.addEventListener('click', e => {
      const panel = $('#catalog-filter-panel');
      if (!panel) return;
      const open = panel.classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', String(open));
    });

    $('#filter-q')?.addEventListener('input', e => {
      catalogState.q = e.target.value.trim();
      syncCatalogUrl(); renderCatalog();
    });
    $('#filter-region')?.addEventListener('change', e => {
      catalogState.region = e.target.value;
      syncCatalogUrl(); renderCatalog();
    });
    $('#filter-date')?.addEventListener('change', e => {
      catalogState.date = e.target.value;
      syncCatalogUrl(); renderCatalog();
    });
    $('#filter-min')?.addEventListener('input', e => {
      const v = e.target.value.trim();
      catalogState.minVnd = v === '' ? '' : String(I18n.toVnd(v));
      syncCatalogUrl(); renderCatalog();
    });
    $('#filter-max')?.addEventListener('input', e => {
      const v = e.target.value.trim();
      catalogState.maxVnd = v === '' ? '' : String(I18n.toVnd(v));
      syncCatalogUrl(); renderCatalog();
    });
    $('#filter-sort')?.addEventListener('change', e => {
      catalogState.sort = e.target.value;
      syncCatalogUrl(); renderCatalog();
    });

    document.addEventListener('click', e => {
      const preset = e.target.closest('[data-preset-min]');
      if (preset) {
        catalogState.minVnd = preset.dataset.presetMin;
        catalogState.maxVnd = preset.dataset.presetMax;
        syncCatalogUrl(); renderCatalog();
        return;
      }
      const chip = e.target.closest('[data-clear-chip]');
      if (chip) {
        catalogState[chip.dataset.clearChip] = '';
        syncCatalogUrl(); renderCatalog();
        return;
      }
      if (e.target.closest('#clear-filters-btn') || e.target.closest('[data-clear-all-filters]')) {
        catalogState = { q: '', region: lockedRegion, date: '', minVnd: '', maxVnd: '', sort: 'default' };
        syncCatalogUrl(); renderCatalog();
      }
    });
  }

  // ===== PAGE: HISTORY (lich-su.html) =====
  function renderHistory() {
    const host = $('#history-timeline');
    if (!host) return;
    host.innerHTML = TOUR_DATA.HISTORY_TIMELINE.map(item => `
      <article class="timeline-item">
        <div class="timeline-era">
          <span>${esc(I18n.pick(item.tag))}</span>
          <strong>${esc(item.era)}</strong>
        </div>
        <div>
          <h3>${esc(I18n.pick(item.title))}</h3>
          <p class="muted" style="margin-bottom:0">${esc(I18n.pick(item.desc))}</p>
        </div>
        <img src="${url(item.image)}" alt="${esc(I18n.pick(item.title))}" loading="lazy">
      </article>
    `).join('');
  }

  // ===== PAGE: TOUR DETAIL (15 dedicated pages tours/tour-*.html) =====
  let detailState = { imgIdx: 0, departureDate: '', adultQty: 2, childQty: 0 };

  function renderTourDetail() {
    const host = $('#tour-detail-root');
    if (!host) return;
    const tourId = document.body.dataset.tourId;
    const tour = TOUR_DATA.findTour(tourId);
    if (!tour) return;

    const t = I18n.t;
    const region = TOUR_DATA.REGIONS[tour.region];
    const pct = TOUR_DATA.childPercent(tour);
    if (!detailState.departureDate) detailState.departureDate = tour.departures[0];

    document.title = `${I18n.pick(tour.name)} · ${t('brandName')}`;
    const totalVnd = detailState.adultQty * tour.adultPriceVnd + detailState.childQty * tour.childPriceVnd;
    const activeImg = tour.gallery[detailState.imgIdx] || tour.image;

    const related = TOUR_DATA.toursByRegion(tour.region).filter(x => x.id !== tour.id).slice(0, 3);

    host.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${url('index.html')}">${esc(t('navHome'))}</a>
        <span><a href="${url(region.page)}">${esc(I18n.pick(region.name))}</a></span>
        <span>${esc(I18n.pick(tour.name))}</span>
      </nav>

      <div class="tour-detail-grid">
        <div>
          <div class="gallery-main">
            <img src="${url(activeImg)}" alt="${esc(I18n.pick(tour.name))}">
          </div>
          <div class="gallery-thumbs">
            ${tour.gallery.map((g, i) => `
              <button type="button" class="gallery-thumb ${i === detailState.imgIdx ? 'is-active' : ''}" data-thumb-idx="${i}" aria-label="Image ${i + 1}">
                <img src="${url(g)}" alt="">
              </button>
            `).join('')}
          </div>

          <span class="eyebrow">${esc(I18n.pick(region.name))}</span>
          <h1>${esc(I18n.pick(tour.name))}</h1>
          <div class="tour-meta-pills">
            <span class="meta-pill">📍 ${esc(I18n.pick(tour.location))}</span>
            <span class="meta-pill">⏱️ ${esc(I18n.pick(tour.durationLabel))}</span>
            <span class="meta-pill">🚌 ${esc(I18n.pick(tour.departureHub))}</span>
            <span class="meta-pill">★ ${tour.rating} (${tour.reviewsCount})</span>
          </div>
          <p style="font-size:1.05rem;margin-bottom:26px">${esc(I18n.pick(tour.summary))}</p>

          <h2>${esc(t('detailHighlights'))}</h2>
          <ul class="highlights-grid">
            ${I18n.pick(tour.highlights).map(h => `<li>✦ ${esc(h)}</li>`).join('')}
          </ul>

          <h2>${esc(t('detailItinerary'))}</h2>
          <div class="itinerary-list">
            ${I18n.pick(tour.itinerary).map(step => `
              <article class="itinerary-day">
                <h4>${esc(step.day)} — ${esc(step.title)}</h4>
                <p>${esc(step.desc)}</p>
              </article>
            `).join('')}
          </div>

          <h2>${esc(t('detailIncludes'))}</h2>
          <ul class="highlights-grid">
            ${I18n.pick(tour.includes).map(inc => `<li>✓ ${esc(inc)}</li>`).join('')}
          </ul>
        </div>

        <aside class="booking-card" aria-label="${esc(t('bookingTitle'))}">
          <h2 style="font-size:1.45rem;margin-bottom:14px">${esc(t('bookingTitle'))}</h2>

          <div class="price-tier-box">
            <div class="tier-row">
              <span>${esc(t('adultLabel'))}</span>
              <strong>${esc(I18n.formatMoney(tour.adultPriceVnd))}</strong>
            </div>
            <div class="tier-row child-tier">
              <span>${esc(t('childRateNote', { pct }))}</span>
              <strong>${esc(I18n.formatMoney(tour.childPriceVnd))}</strong>
            </div>
            <div class="child-policy-note">${esc(t('childPolicyFull', { pct }))}</div>
          </div>

          <label class="field">
            <span>${esc(t('scheduledDates'))}</span>
            <select id="detail-date-select">
              ${tour.departures.map(d => `<option value="${d}" ${d === detailState.departureDate ? 'selected' : ''}>${esc(I18n.formatDate(d))} (${d})</option>`).join('')}
            </select>
          </label>

          <label class="field">
            <span>${esc(t('customDate'))}</span>
            <input type="date" id="detail-date-custom" min="2026-12-01" value="${esc(detailState.departureDate)}">
          </label>

          <div class="stepper-row">
            <div>
              <strong>${esc(t('adultQtyLabel'))}</strong>
              <div class="field-hint">${esc(t('adultSubNote'))} · ${esc(I18n.formatMoney(tour.adultPriceVnd))}</div>
            </div>
            <div class="stepper">
              <button type="button" data-detail-adult="-1" ${detailState.adultQty <= 1 ? 'disabled' : ''} aria-label="Decrease adults">−</button>
              <output id="detail-adult-out">${detailState.adultQty}</output>
              <button type="button" data-detail-adult="1" ${detailState.adultQty >= 30 ? 'disabled' : ''} aria-label="Increase adults">+</button>
            </div>
          </div>

          <div class="stepper-row">
            <div>
              <strong>${esc(t('childQtyLabel'))}</strong>
              <div class="field-hint">${esc(t('childSubNote'))} · ${esc(I18n.formatMoney(tour.childPriceVnd))}</div>
            </div>
            <div class="stepper">
              <button type="button" data-detail-child="-1" ${detailState.childQty <= 0 ? 'disabled' : ''} aria-label="Decrease children">−</button>
              <output id="detail-child-out">${detailState.childQty}</output>
              <button type="button" data-detail-child="1" ${detailState.childQty >= 30 ? 'disabled' : ''} aria-label="Increase children">+</button>
            </div>
          </div>

          <div class="booking-total">
            <span>${esc(t('estimatedTotal'))}</span>
            <strong id="detail-total-out">${esc(I18n.formatMoney(totalVnd))}</strong>
          </div>

          <div class="booking-actions">
            <button type="button" class="btn btn-lg" id="detail-add-cart">${esc(t('addToCartBtn'))}</button>
            <button type="button" class="btn btn-accent btn-lg" id="detail-book-now">${esc(t('bookNowBtn'))}</button>
          </div>
        </aside>
      </div>

      <section class="section" style="padding-bottom:10px">
        <div class="section-head">
          <h2>${esc(t('detailRelated'))}</h2>
          <a class="btn btn-outline btn-sm" href="${url(region.page)}">${esc(t('exploreRegion'))}</a>
        </div>
        <div class="tour-grid">${related.map(tourCardMarkup).join('')}</div>
      </section>
    `;

    host.querySelectorAll('[data-thumb-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        detailState.imgIdx = Number(btn.dataset.thumbIdx);
        renderTourDetail();
      });
    });

    $('#detail-date-select', host)?.addEventListener('change', e => {
      detailState.departureDate = e.target.value;
      const custom = $('#detail-date-custom', host);
      if (custom) custom.value = e.target.value;
    });
    $('#detail-date-custom', host)?.addEventListener('change', e => {
      if (e.target.value) detailState.departureDate = e.target.value;
    });

    host.querySelectorAll('[data-detail-adult]').forEach(b => {
      b.addEventListener('click', () => {
        detailState.adultQty = Math.max(1, Math.min(30, detailState.adultQty + Number(b.dataset.detailAdult)));
        renderTourDetail();
      });
    });
    host.querySelectorAll('[data-detail-child]').forEach(b => {
      b.addEventListener('click', () => {
        detailState.childQty = Math.max(0, Math.min(30, detailState.childQty + Number(b.dataset.detailChild)));
        renderTourDetail();
      });
    });

    $('#detail-add-cart', host)?.addEventListener('click', () => {
      Store.addToCart(tour.id, detailState.departureDate, detailState.adultQty, detailState.childQty);
      updateCartBadges();
      toast(t('addedToCartMsg'));
    });

    $('#detail-book-now', host)?.addEventListener('click', () => {
      const res = Store.addToCart(tour.id, detailState.departureDate, detailState.adultQty, detailState.childQty);
      Store.setSelection([res.key]);
      updateCartBadges();
      location.href = url('cart.html');
    });
  }

  // ===== PAGE: CART + INTEGRATED VOUCHER (cart.html) =====
  let cartVoucherFeedback = { type: '', text: '' };

  function formatVoucherError(evalRes) {
    if (!evalRes || !evalRes.errorKey) return '';
    if (evalRes.errorKey === 'voucherErrMin') {
      return I18n.t('voucherErrMin', { code: evalRes.errorVars.code, min: I18n.formatMoney(evalRes.errorVars.minVnd) });
    }
    return I18n.t(evalRes.errorKey, evalRes.errorVars || {});
  }

  function renderCart() {
    const host = $('#cart-root');
    if (!host) return;
    const t = I18n.t;
    const rows = Store.cart();
    const chosen = Store.selectedRows(rows);
    const chosenKeys = new Set(chosen.map(r => r.key));

    if (!rows.length) {
      host.innerHTML = `
        <div class="empty-state">
          <h2>${esc(t('cartEmptyTitle'))}</h2>
          <p class="muted">${esc(t('cartEmptyDesc'))}</p>
          <a class="btn" href="${url('tours.html')}">${esc(t('cartExploreBtn'))}</a>
        </div>
      `;
      return;
    }

    const activeCode = Store.getVoucherCode();
    const evalRes = Store.evaluateVoucher(activeCode, chosen);
    const allChecked = chosen.length === rows.length;

    host.innerHTML = `
      <div class="cart-layout">
        <section aria-label="${esc(t('cartTitle'))}">
          <div class="cart-toolbar">
            <label class="check-field" style="margin:0;font-weight:700">
              <input type="checkbox" id="cart-pick-all" ${allChecked ? 'checked' : ''}>
              <span>${esc(t('selectAll', { n: rows.length }))}</span>
            </label>
            <button type="button" class="btn btn-danger-outline btn-sm" id="cart-remove-selected" ${chosen.length ? '' : 'disabled'}>
              ${esc(t('removeSelected'))}
            </button>
          </div>

          ${rows.map(row => {
            const tour = TOUR_DATA.findTour(row.tourId);
            const pct = TOUR_DATA.childPercent(tour);
            const lineVnd = Store.rowTotalVnd(row);
            return `
              <article class="cart-item">
                <input type="checkbox" data-cart-pick="${esc(row.key)}" ${chosenKeys.has(row.key) ? 'checked' : ''} aria-label="${esc(I18n.pick(tour.name))}" style="width:18px;height:18px;margin-top:6px;accent-color:var(--brand)">
                <a href="${url(tour.pageUrl)}">
                  <img class="cart-item-img" src="${url(tour.image)}" alt="${esc(I18n.pick(tour.name))}">
                </a>
                <div>
                  <div class="cart-item-top">
                    <div>
                      <span class="badge badge-region" style="margin-bottom:6px">${esc(I18n.pick(TOUR_DATA.REGIONS[tour.region].name))}</span>
                      <h3><a href="${url(tour.pageUrl)}">${esc(I18n.pick(tour.name))}</a></h3>
                      <div class="field-hint">${esc(I18n.pick(tour.durationLabel))} · ${esc(I18n.pick(tour.location))}</div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" data-cart-remove="${esc(row.key)}">${esc(t('removeBtn'))}</button>
                  </div>

                  <div class="cart-controls-grid">
                    <div class="cart-ticket-box">
                      <small>📅 ${esc(t('departureDateShort'))}</small>
                      <input type="date" min="2026-12-01" value="${esc(row.departureDate)}" data-cart-date="${esc(row.key)}" aria-label="${esc(t('departureDateShort'))}">
                    </div>

                    <div class="cart-ticket-box">
                      <small>${esc(t('adultLabel'))} · <strong>${esc(I18n.formatMoney(tour.adultPriceVnd))}</strong></small>
                      <div class="stepper">
                        <button type="button" data-cart-adult="${esc(row.key)}" data-delta="-1" ${row.adultQty <= 1 ? 'disabled' : ''}>−</button>
                        <output>${row.adultQty}</output>
                        <button type="button" data-cart-adult="${esc(row.key)}" data-delta="1" ${row.adultQty >= 30 ? 'disabled' : ''}>+</button>
                      </div>
                    </div>

                    <div class="cart-ticket-box">
                      <small>${esc(t('childRateNote', { pct }))} · <strong style="color:var(--accent-dark)">${esc(I18n.formatMoney(tour.childPriceVnd))}</strong></small>
                      <div class="stepper">
                        <button type="button" data-cart-child="${esc(row.key)}" data-delta="-1" ${row.childQty <= 0 ? 'disabled' : ''}>−</button>
                        <output>${row.childQty}</output>
                        <button type="button" data-cart-child="${esc(row.key)}" data-delta="1" ${row.childQty >= 30 ? 'disabled' : ''}>+</button>
                      </div>
                    </div>
                  </div>

                  <div class="cart-row-footer">
                    <span class="muted">${esc(t('lineSubtotal'))}</span>
                    <strong style="font-size:1.12rem;color:var(--brand)">${esc(I18n.formatMoney(lineVnd))}</strong>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </section>

        <aside>
          <div class="voucher-box">
            <h3>🎟️ ${esc(t('voucherTitle'))}</h3>
            <form id="voucher-form" class="voucher-input-row">
              <input type="text" id="voucher-input" value="${esc(activeCode)}" placeholder="${esc(t('voucherPlaceholder'))}" autocomplete="off">
              <button type="submit" class="btn btn-sm">${esc(t('voucherApply'))}</button>
            </form>

            ${evalRes.applied ? `
              <div class="voucher-applied">
                <span>✓ ${esc(t('voucherAppliedText', { code: evalRes.code, amount: I18n.formatMoney(evalRes.discountVnd) }))}</span>
                <button type="button" class="btn btn-ghost btn-sm" id="voucher-remove-btn">${esc(t('voucherRemove'))}</button>
              </div>
            ` : (activeCode && evalRes.errorKey ? `
              <div class="inline-alert is-error" style="margin-top:0;margin-bottom:10px">${esc(formatVoucherError(evalRes))}</div>
            ` : (cartVoucherFeedback.text ? `
              <div class="inline-alert ${cartVoucherFeedback.type === 'ok' ? 'is-success' : 'is-error'}" style="margin-top:0;margin-bottom:10px">${esc(cartVoucherFeedback.text)}</div>
            ` : ''))}

            <div class="field-hint">${esc(t('voucherPickHint'))}</div>
            <div class="voucher-list">
              ${TOUR_DATA.VOUCHERS.map(v => {
                const isSelected = evalRes.applied && evalRes.code === v.code;
                const condText = v.requireChild
                  ? t('voucherNeedChild')
                  : (v.minSubtotalVnd > 0 ? t('voucherMinOrder', { min: I18n.formatMoney(v.minSubtotalVnd) }) : t('voucherNoMin'));
                return `
                  <button type="button" class="voucher-card ${isSelected ? 'is-selected' : ''}" data-pick-voucher="${esc(v.code)}">
                    <div>
                      <span class="voucher-code">${esc(v.code)}</span>
                      <span class="voucher-desc">${esc(I18n.pick(v.title))} · ${esc(condText)}</span>
                    </div>
                    <span class="badge ${isSelected ? 'badge-region' : 'badge-child'}">${isSelected ? '✓' : t('voucherApply')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="summary-card">
            <h2 style="font-size:1.35rem;margin-bottom:4px">${esc(t('summaryTitle'))}</h2>
            <p class="field-hint" style="margin-bottom:12px">${esc(t('summarySelected', { n: chosen.length, adults: evalRes.totalAdults, children: evalRes.totalChildren }))}</p>
            <dl class="summary-dl">
              <div><dt>${esc(t('summarySubtotal'))}</dt><dd>${esc(I18n.formatMoney(evalRes.subtotalVnd))}</dd></div>
              <div class="discount-row"><dt>${esc(t('summaryDiscount'))}${evalRes.applied ? ` (${esc(evalRes.code)})` : ''}</dt><dd>− ${esc(I18n.formatMoney(evalRes.discountVnd))}</dd></div>
              <div class="total-row"><dt>${esc(t('summaryTotal'))}</dt><dd>${esc(I18n.formatMoney(evalRes.totalVnd))}</dd></div>
            </dl>
            <button type="button" class="btn btn-accent btn-lg" id="proceed-checkout-btn" style="width:100%" ${chosen.length ? '' : 'disabled'}>
              ${esc(t('checkoutBtn'))}
            </button>
          </div>
        </aside>
      </div>
    `;

    // Events inside Cart
    $('#cart-pick-all', host)?.addEventListener('change', e => {
      Store.setSelection(e.target.checked ? rows.map(r => r.key) : []);
      renderCart();
    });

    host.querySelectorAll('[data-cart-pick]').forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.cartPick;
        const next = new Set(Store.selectedRows().map(r => r.key));
        if (cb.checked) next.add(key); else next.delete(key);
        Store.setSelection(Array.from(next));
        renderCart();
      });
    });

    $('#cart-remove-selected', host)?.addEventListener('click', () => {
      const rem = new Set(Store.selectedRows().map(r => r.key));
      Store.setCart(Store.cart().filter(r => !rem.has(r.key)));
      updateCartBadges();
      renderCart();
    });

    host.querySelectorAll('[data-cart-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        Store.setCart(Store.cart().filter(r => r.key !== btn.dataset.cartRemove));
        updateCartBadges();
        renderCart();
      });
    });

    host.querySelectorAll('[data-cart-adult]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cartAdult;
        const delta = Number(btn.dataset.delta);
        Store.setCart(Store.cart().map(r => r.key === key ? { ...r, adultQty: Math.max(1, Math.min(30, r.adultQty + delta)) } : r));
        updateCartBadges();
        renderCart();
      });
    });

    host.querySelectorAll('[data-cart-child]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cartChild;
        const delta = Number(btn.dataset.delta);
        Store.setCart(Store.cart().map(r => r.key === key ? { ...r, childQty: Math.max(0, Math.min(30, r.childQty + delta)) } : r));
        updateCartBadges();
        renderCart();
      });
    });

    host.querySelectorAll('[data-cart-date]').forEach(inp => {
      inp.addEventListener('change', () => {
        const oldKey = inp.dataset.cartDate;
        const newDate = inp.value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) return;
        const sel = new Set(Store.selectedRows().map(r => r.key));
        let newKey = '';
        const updated = Store.cart().map(r => {
          if (r.key !== oldKey) return r;
          newKey = Store.rowKey(r.tourId, newDate);
          return { ...r, departureDate: newDate };
        });
        Store.setCart(updated);
        if (sel.has(oldKey) && newKey) {
          sel.delete(oldKey);
          sel.add(newKey);
          Store.setSelection(Array.from(sel));
        }
        renderCart();
      });
    });

    const applyCode = code => {
      const clean = String(code || '').trim().toUpperCase();
      Store.setVoucherCode(clean);
      const check = Store.evaluateVoucher(clean, Store.selectedRows());
      if (check.applied) {
        cartVoucherFeedback = { type: 'ok', text: t('voucherAppliedText', { code: check.code, amount: I18n.formatMoney(check.discountVnd) }) };
        toast(cartVoucherFeedback.text);
      } else if (clean) {
        cartVoucherFeedback = { type: 'err', text: formatVoucherError(check) };
      } else {
        cartVoucherFeedback = { type: '', text: '' };
      }
      renderCart();
    };

    $('#voucher-form', host)?.addEventListener('submit', e => {
      e.preventDefault();
      applyCode($('#voucher-input', host)?.value || '');
    });
    $('#voucher-remove-btn', host)?.addEventListener('click', () => {
      Store.setVoucherCode('');
      cartVoucherFeedback = { type: '', text: '' };
      renderCart();
    });
    host.querySelectorAll('[data-pick-voucher]').forEach(btn => {
      btn.addEventListener('click', () => applyCode(btn.dataset.pickVoucher));
    });

    $('#proceed-checkout-btn', host)?.addEventListener('click', () => {
      const sel = Store.selectedRows();
      if (!sel.length) return;
      Store.setSelection(sel.map(r => r.key));
      location.href = Store.user() ? url('checkout.html') : url('login.html?returnTo=checkout.html');
    });
  }

  // ===== PAGE: CHECKOUT (checkout.html) =====
  function renderCheckout() {
    const host = $('#checkout-root');
    if (!host) return;
    const t = I18n.t;
    const u = Store.user();
    if (!u) {
      host.innerHTML = `
        <div class="empty-state">
          <h2>${esc(t('navLogin'))}</h2>
          <p class="muted">${esc(t('checkoutNeedLogin'))}</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <a class="btn" href="${url('login.html?returnTo=checkout.html')}">${esc(t('navLogin'))}</a>
            <a class="btn btn-outline" href="${url('register.html?returnTo=checkout.html')}">${esc(t('registerLink'))}</a>
          </div>
        </div>
      `;
      return;
    }

    const chosen = Store.selectedRows();
    if (!chosen.length) {
      host.innerHTML = `
        <div class="empty-state">
          <h2>${esc(t('checkoutNoItems'))}</h2>
          <a class="btn" href="${url('cart.html')}">${esc(t('backToCart'))}</a>
        </div>
      `;
      return;
    }

    const evalRes = Store.evaluateVoucher(Store.getVoucherCode(), chosen);

    host.innerHTML = `
      <div class="cart-layout">
        <form id="checkout-form" class="card-panel">
          <h2>${esc(t('customerInfoTitle'))}</h2>
          <label class="field">
            <span>${esc(t('fullNameLabel'))}</span>
            <input name="name" type="text" required maxlength="100" value="${esc(u.name)}">
          </label>
          <label class="field">
            <span>${esc(t('phoneLabel'))}</span>
            <input name="phone" type="tel" required maxlength="20" placeholder="0901234567">
          </label>
          <label class="field">
            <span>${esc(t('emailLabel'))}</span>
            <input name="email" type="email" required maxlength="200" value="${esc(u.email)}">
          </label>
          <label class="field">
            <span>${esc(t('pickupCityLabel'))}</span>
            <input name="pickupCity" type="text" required maxlength="150" placeholder="TP. Hồ Chí Minh / Hà Nội / Đà Nẵng">
          </label>
          <label class="field">
            <span>${esc(t('paymentMethodLabel'))}</span>
            <select name="payment">
              <option value="bank">${esc(t('payBank'))}</option>
              <option value="office">${esc(t('payOffice'))}</option>
              <option value="card">${esc(t('payCard'))}</option>
            </select>
          </label>
          <label class="field">
            <span>${esc(t('noteLabel'))}</span>
            <textarea name="note" maxlength="1000"></textarea>
          </label>
          <label class="check-field">
            <input type="checkbox" name="confirm" required>
            <span>${esc(t('confirmCheck'))}</span>
          </label>
          <div id="checkout-alert" hidden></div>
          <button type="submit" class="btn btn-accent btn-lg" style="width:100%;margin-top:8px">${esc(t('placeOrderBtn'))}</button>
        </form>

        <aside class="summary-card">
          <h2 style="font-size:1.35rem">${esc(t('summaryTitle'))}</h2>
          <ul class="order-lines">
            ${chosen.map(r => {
              const tr = TOUR_DATA.findTour(r.tourId);
              const lineVnd = Store.rowTotalVnd(r);
              return `
                <li>
                  <div>
                    <strong>${esc(I18n.pick(tr.name))}</strong>
                    <div class="field-hint">📅 ${esc(I18n.formatDate(r.departureDate))} · ${r.adultQty} ${esc(t('adultLabel'))}${r.childQty ? `, ${r.childQty} ${esc(t('childLabel'))}` : ''}</div>
                  </div>
                  <strong>${esc(I18n.formatMoney(lineVnd))}</strong>
                </li>
              `;
            }).join('')}
          </ul>
          <dl class="summary-dl">
            <div><dt>${esc(t('summarySubtotal'))}</dt><dd>${esc(I18n.formatMoney(evalRes.subtotalVnd))}</dd></div>
            <div class="discount-row"><dt>${esc(t('summaryDiscount'))}${evalRes.applied ? ` (${esc(evalRes.code)})` : ''}</dt><dd>− ${esc(I18n.formatMoney(evalRes.discountVnd))}</dd></div>
            <div class="total-row"><dt>${esc(t('summaryTotal'))}</dt><dd>${esc(I18n.formatMoney(evalRes.totalVnd))}</dd></div>
          </dl>
          <a class="btn btn-outline btn-sm" href="${url('cart.html')}" style="width:100%">← ${esc(t('backToCart'))}</a>
        </aside>
      </div>
    `;

    $('#checkout-form', host)?.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const alertEl = $('#checkout-alert', host);
      const phone = String(fd.get('phone') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const err = msg => {
        if (!alertEl) return;
        alertEl.hidden = false;
        alertEl.className = 'inline-alert is-error';
        alertEl.textContent = msg;
      };
      if (!/^(?:0\d{9,10}|\+\d{9,14})$/.test(phone.replace(/[\s-]/g, ''))) { err(t('errInvalidPhone')); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err(t('errInvalidEmail')); return; }

      try {
        const order = Store.placeOrder({
          name: fd.get('name'),
          phone,
          email,
          pickupCity: fd.get('pickupCity'),
          payment: fd.get('payment'),
          note: fd.get('note')
        });
        location.assign(url('order-success.html?id=' + encodeURIComponent(order.id)));
      } catch (ex) {
        err(ex.message || 'Error');
      }
    });
  }

  // ===== PAGE: ORDER SUCCESS (order-success.html) =====
  function renderOrderSuccess() {
    const host = $('#order-success-root');
    if (!host) return;
    const t = I18n.t;
    const id = new URLSearchParams(location.search).get('id');
    const order = Store.userOrders().find(o => o.id === id);

    if (!order) {
      host.innerHTML = `
        <div class="empty-state">
          <h2>${esc(t('orderNotFound'))}</h2>
          <a class="btn" href="${url('account.html')}">${esc(t('viewOrderHistory'))}</a>
        </div>
      `;
      return;
    }

    host.innerHTML = `
      <div class="card-panel" style="max-width:780px;margin:0 auto">
        <span class="status-pill status-confirmed" style="margin-bottom:12px">✓ ${esc(t('orderStatusConfirmed'))}</span>
        <h1>${esc(t('orderSuccessTitle'))}</h1>
        <p class="muted">${esc(t('orderSuccessDesc'))}</p>
        <p><strong>${esc(t('orderCodeLabel'))}:</strong> <span style="font-family:monospace;font-size:1.1rem;color:var(--brand)">#${esc(order.code)}</span></p>
        <p class="field-hint">${esc(order.customerName)} · ${esc(order.customerPhone)} · ${esc(order.customerEmail)} · ${esc(order.pickupCity)}</p>
        <ul class="order-lines">
          ${order.itemsDetail.map(item => `
            <li>
              <div>
                <strong>${esc(I18n.pick(item.tourName))}</strong>
                <div class="field-hint">
                  📅 ${esc(I18n.formatDate(item.departureDate))} ·
                  ${item.adultQty} × ${esc(t('adultLabel'))} (${esc(I18n.formatMoney(item.adultPriceVnd))})
                  ${item.childQty ? ` + ${item.childQty} × ${esc(t('childLabel'))} (${esc(I18n.formatMoney(item.childPriceVnd))})` : ''}
                </div>
              </div>
              <strong>${esc(I18n.formatMoney(item.lineTotalVnd))}</strong>
            </li>
          `).join('')}
        </ul>
        <dl class="summary-dl">
          <div><dt>${esc(t('summarySubtotal'))}</dt><dd>${esc(I18n.formatMoney(order.subtotalVnd))}</dd></div>
          <div class="discount-row"><dt>${esc(t('orderVoucherUsed'))}: ${order.voucherCode ? esc(order.voucherCode) : esc(t('orderNoVoucher'))}</dt><dd>− ${esc(I18n.formatMoney(order.discountVnd))}</dd></div>
          <div class="total-row"><dt>${esc(t('summaryTotal'))}</dt><dd>${esc(I18n.formatMoney(order.totalVnd))}</dd></div>
        </dl>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn" href="${url('account.html')}">${esc(t('viewOrderHistory'))}</a>
          <a class="btn btn-outline" href="${url('tours.html')}">${esc(t('continueBrowsing'))}</a>
        </div>
      </div>
    `;
  }

  // ===== PAGE: ACCOUNT & ORDER HISTORY (account.html) =====
  let orderStatusFilter = 'all';

  function renderAccount() {
    const host = $('#account-root');
    if (!host) return;
    const t = I18n.t;
    const u = Store.user();
    if (!u) {
      location.replace(url('login.html?returnTo=account.html'));
      return;
    }

    const allOrders = Store.userOrders(u);
    const filteredOrders = orderStatusFilter === 'all'
      ? allOrders
      : allOrders.filter(o => o.status === orderStatusFilter);

    const paymentLabel = code => code === 'office' ? t('payOffice') : code === 'card' ? t('payCard') : t('payBank');

    host.innerHTML = `
      <div class="account-grid">
        <aside class="card-panel">
          <h2 style="font-size:1.35rem">${esc(t('profileTitle'))}</h2>
          <p class="field-hint" style="margin-bottom:16px">${esc(u.email)}</p>
          <form id="profile-form">
            <label class="field">
              <span>${esc(t('regNameLabel'))}</span>
              <input name="name" type="text" required maxlength="100" value="${esc(u.name)}">
            </label>
            <button type="submit" class="btn btn-sm" style="width:100%;margin-bottom:10px">${esc(t('saveProfileBtn'))}</button>
          </form>
          <button type="button" class="btn btn-danger-outline btn-sm" id="logout-btn" style="width:100%">${esc(t('logoutBtn'))}</button>
        </aside>

        <section aria-label="${esc(t('orderHistoryTitle'))}">
          <div class="section-head" style="margin-bottom:18px">
            <h2>${esc(t('orderHistoryTitle'))} (${allOrders.length})</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="preset-btn ${orderStatusFilter === 'all' ? 'is-active' : ''}" data-order-filter="all">${esc(t('filterStatusAll'))}</button>
              <button type="button" class="preset-btn ${orderStatusFilter === 'confirmed' ? 'is-active' : ''}" data-order-filter="confirmed">${esc(t('filterStatusConfirmed'))}</button>
              <button type="button" class="preset-btn ${orderStatusFilter === 'cancelled' ? 'is-active' : ''}" data-order-filter="cancelled">${esc(t('filterStatusCancelled'))}</button>
            </div>
          </div>

          ${filteredOrders.length ? filteredOrders.map(o => `
            <article class="order-card">
              <div class="order-head">
                <div>
                  <strong style="font-family:monospace;font-size:1.05rem;color:var(--brand)">#${esc(o.code)}</strong>
                  <div class="field-hint">${esc(t('orderDateBooked'))}: ${esc(I18n.formatDate(o.createdAt))} · ${esc(paymentLabel(o.payment))}</div>
                </div>
                <span class="status-pill ${o.status === 'cancelled' ? 'status-cancelled' : 'status-confirmed'}">
                  ${o.status === 'cancelled' ? esc(t('orderStatusCancelled')) : esc(t('orderStatusConfirmed'))}
                </span>
              </div>

              <div class="field-hint" style="margin-bottom:10px">
                👤 ${esc(o.customerName)} · 📞 ${esc(o.customerPhone)} · 📍 ${esc(o.pickupCity)}
              </div>

              <ul class="order-lines">
                ${(o.itemsDetail || []).map(item => `
                  <li>
                    <div>
                      <a href="${url(item.pageUrl || 'tours.html')}" style="font-weight:700;text-decoration:none">${esc(I18n.pick(item.tourName))}</a>
                      <div class="field-hint">
                        📅 ${esc(I18n.formatDate(item.departureDate))} ·
                        ${item.adultQty} ${esc(t('adultLabel'))} (${esc(I18n.formatMoney(item.adultPriceVnd))})
                        ${item.childQty ? ` + ${item.childQty} ${esc(t('childLabel'))} (${esc(I18n.formatMoney(item.childPriceVnd))})` : ''}
                      </div>
                    </div>
                    <strong>${esc(I18n.formatMoney(item.lineTotalVnd))}</strong>
                  </li>
                `).join('')}
              </ul>

              <div class="order-totals">
                <div class="field-hint">
                  ${esc(t('orderVoucherUsed'))}: <strong>${o.voucherCode ? esc(o.voucherCode) + ' (− ' + esc(I18n.formatMoney(o.discountVnd)) + ')' : esc(t('orderNoVoucher'))}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:14px">
                  <strong style="font-size:1.15rem;color:var(--brand)">${esc(t('summaryTotal'))}: ${esc(I18n.formatMoney(o.totalVnd))}</strong>
                  ${o.status === 'confirmed' ? `<button type="button" class="btn btn-danger-outline btn-sm" data-cancel-order="${esc(o.id)}">${esc(t('cancelOrderBtn'))}</button>` : ''}
                </div>
              </div>
            </article>
          `).join('') : `<div class="empty-state"><p class="muted">${esc(t('noOrdersYet'))}</p><a class="btn" href="${url('tours.html')}">${esc(t('cartExploreBtn'))}</a></div>`}
        </section>
      </div>
    `;

    $('#profile-form', host)?.addEventListener('submit', e => {
      e.preventDefault();
      const name = String(new FormData(e.currentTarget).get('name') || '').trim();
      if (!name) return;
      Store.updateProfileName(name);
      renderChrome();
      renderAccount();
      toast('✓ ' + t('saveProfileBtn'));
    });

    $('#logout-btn', host)?.addEventListener('click', () => {
      Store.logout();
      location.href = url('index.html');
    });

    host.querySelectorAll('[data-order-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        orderStatusFilter = btn.dataset.orderFilter;
        renderAccount();
      });
    });

    host.querySelectorAll('[data-cancel-order]').forEach(btn => {
      btn.addEventListener('click', () => {
        Store.cancelOrder(btn.dataset.cancelOrder);
        renderAccount();
      });
    });
  }

  // ===== PAGES: LOGIN & REGISTER WITH CAPTCHA =====
  function initAuthPages() {
    const page = document.body.dataset.page;
    if (page !== 'login' && page !== 'register') return;
    if (Store.user()) {
      const dest = Store.safeReturnTo(new URLSearchParams(location.search).get('returnTo'));
      location.replace(url(dest));
      return;
    }

    // Preserve returnTo link between login & register
    const returnTo = new URLSearchParams(location.search).get('returnTo');
    if (returnTo && Store.safeReturnTo(returnTo) === returnTo) {
      $$('a[href="login.html"], a[href="register.html"]').forEach(a => {
        a.href = a.getAttribute('href') + '?returnTo=' + encodeURIComponent(returnTo);
      });
    }

    window.CaptchaWidget?.mountAll();

    const authForm = $('#auth-form');
    const alertEl = $('#auth-alert');
    const showErr = msg => {
      if (!alertEl) return;
      alertEl.hidden = false;
      alertEl.className = 'inline-alert is-error';
      alertEl.textContent = msg;
    };

    authForm?.addEventListener('submit', async e => {
      e.preventDefault();
      if (alertEl) alertEl.hidden = true;
      // Bắt buộc xác minh CAPTCHA "Tôi không phải người máy" trước khi submit
      if (!window.CaptchaWidget.requireVerified(authForm)) return;

      const fd = new FormData(authForm);
      const t = I18n.t;
      try {
        if (page === 'login') {
          const identifier = String(fd.get('email') || '').trim();
          const password = String(fd.get('password') || '');
          if (!identifier || !password) { showErr(t('errRequiredFields')); return; }
          await Store.loginWithPassword({ identifier, password });
        } else {
          const name = String(fd.get('name') || '').trim();
          const email = String(fd.get('email') || '').trim();
          const password = String(fd.get('password') || '');
          const confirm = String(fd.get('confirm') || '');
          if (!name || !email) { showErr(t('errRequiredFields')); return; }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr(t('errInvalidEmail')); return; }
          if (password.length < 8 || password.length > 128) { showErr(t('errPasswordLen')); return; }
          if (password !== confirm) { showErr(t('errPasswordMatch')); return; }
          await Store.registerUser({ name, email, password });
        }
        const dest = Store.safeReturnTo(new URLSearchParams(location.search).get('returnTo'));
        location.assign(url(dest));
      } catch (err) {
        if (err.code === 'EMAIL_EXISTS') showErr(t('errEmailExists'));
        else if (err.code === 'WRONG_CREDENTIALS') showErr(t('errWrongCredentials'));
        else showErr(err.message || 'Error');
        window.CaptchaWidget.reset(authForm);
      }
    });
  }

  // ===== Global Quick Add Handler =====
  function bindGlobalActions() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const tour = TOUR_DATA.findTour(btn.dataset.quickAdd);
      if (!tour) return;
      Store.addToCart(tour.id, tour.departures[0], 1, 0);
      updateCartBadges();
      toast(`${I18n.t('addedToCartMsg')} (${I18n.pick(tour.name)})`);
    });

    window.addEventListener('storage', e => {
      if (e.key && !e.key.startsWith(Store.prefix)) return;
      renderChrome();
      renderCurrentPage();
    });
  }

  function renderCurrentPage() {
    I18n.applyStaticTranslations();
    const page = document.body.dataset.page || 'index';
    if (page === 'index') renderHome();
    else if (page === 'tours' || page.startsWith('region-')) renderCatalog();
    else if (page === 'history') renderHistory();
    else if (page === 'tour-detail') renderTourDetail();
    else if (page === 'cart') renderCart();
    else if (page === 'checkout') renderCheckout();
    else if (page === 'order-success') renderOrderSuccess();
    else if (page === 'account') renderAccount();
  }

  function boot() {
    const page = document.body.dataset.page || 'index';
    if (page === 'region-bac') lockedRegion = 'bac';
    else if (page === 'region-trung') lockedRegion = 'trung';
    else if (page === 'region-nam') lockedRegion = 'nam';

    renderChrome();
    bindGlobalActions();

    if (page === 'index') bindHomeOnce();
    if (page === 'tours' || page.startsWith('region-')) {
      readCatalogParams();
      bindCatalogOnce();
    }
    initAuthPages();
    renderCurrentPage();
    window.AudioManager?.init();

    window.addEventListener('lacviet:langchange', () => {
      renderChrome();
      renderCurrentPage();
    });
  }

  document.addEventListener('DOMContentLoaded', boot);

  return { renderCurrentPage, toast };
})();
