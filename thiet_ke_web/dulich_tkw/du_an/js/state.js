/* LẠC VIỆT TRAVEL — Quản lý trạng thái Tài khoản, Giỏ hàng, Voucher & Lịch sử Đặt tour
   Tham khảo kiến trúc lưu trữ, đồng bộ phiên & lịch sử đơn hàng từ comp1802-nongsan-main */
'use strict';

window.Store = (() => {
  const prefix = 'lacviet:';

  function uuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
  }

  function read(name, fallback) {
    try {
      const raw = localStorage.getItem(prefix + name);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function write(name, value) {
    localStorage.setItem(prefix + name, JSON.stringify(value));
  }

  function array(name) {
    const v = read(name, []);
    return Array.isArray(v) ? v : [];
  }

  // ===== Users & Session =====
  function users() {
    return array('users').filter(u => u && typeof u.id === 'string' && typeof u.email === 'string');
  }

  function user() {
    const s = read('session', null);
    if (!s || !s.id) return null;
    return users().find(u => u.id === s.id && u.email === s.email) || null;
  }

  // PBKDF2 SHA-256 trên HTTPS/localhost, fallback hash nhẹ khi mở trực tiếp bằng file://
  async function digest(password, salt, version) {
    if (typeof crypto !== 'undefined' && crypto.subtle && (typeof window === 'undefined' || window.isSecureContext)) {
      const bytes = new TextEncoder();
      let result;
      if (version === 'pbkdf2-v1') {
        const key = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits']);
        result = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: bytes.encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
      } else {
        result = await crypto.subtle.digest('SHA-256', bytes.encode(salt + password));
      }
      return Array.from(new Uint8Array(result), n => n.toString(16).padStart(2, '0')).join('');
    }
    // Fallback deterministic salted hash cho file:// offline preview
    let h1 = 0xdeadbeef ^ salt.length;
    let h2 = 0x41c6ce57 ^ password.length;
    const str = salt + '::' + password + '::lacviet';
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    return 'local-' + ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0'));
  }

  async function setPassword(u, password) {
    u.salt = uuid();
    u.passwordVersion = (typeof crypto !== 'undefined' && crypto.subtle && (typeof window === 'undefined' || window.isSecureContext)) ? 'pbkdf2-v1' : 'local-v1';
    u.hash = await digest(password, u.salt, u.passwordVersion);
  }

  // ===== Cart (keyed by tourId + departureDate, tách riêng vé Người lớn & Trẻ em) =====
  const cartName = u => u ? 'cart:user:' + u.id : 'cart:guest';
  const selectionKey = (u = user()) => 'selection:' + cartName(u);

  function rowKey(tourId, departureDate) {
    return `${tourId}::${departureDate}`;
  }

  function normalizeCart(input) {
    if (!Array.isArray(input)) return [];
    const map = new Map();
    for (const row of input) {
      if (!row || typeof row.tourId !== 'string') continue;
      const tour = window.TOUR_DATA?.findTour(row.tourId);
      if (!tour) continue;
      const dep = (typeof row.departureDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.departureDate))
        ? row.departureDate
        : tour.departures[0];
      const adultQty = Math.max(1, Math.min(30, Math.trunc(Number(row.adultQty) || 1)));
      const childQty = Math.max(0, Math.min(30, Math.trunc(Number(row.childQty) || 0)));
      const key = rowKey(tour.id, dep);
      const prev = map.get(key);
      if (prev) {
        prev.adultQty = Math.min(30, prev.adultQty + adultQty);
        prev.childQty = Math.min(30, prev.childQty + childQty);
      } else {
        map.set(key, { key, tourId: tour.id, departureDate: dep, adultQty, childQty });
      }
    }
    return Array.from(map.values());
  }

  function recoverMerge() {
    const tx = read('merge-pending', null);
    if (!tx) return;
    write(tx.target, normalizeCart(tx.merged));
    write('cart:guest', []);
    write('merge-pending', null);
  }

  function recoverOrder(u) {
    if (!u) return;
    const allOrders = array('orders');
    const pending = allOrders.filter(o => o && o.userId === u.id && o.cartCleared === false);
    if (!pending.length) return;
    write(cartName(u), Array.isArray(pending[0].cartAfter) ? normalizeCart(pending[0].cartAfter) : []);
    pending.forEach(o => { o.cartCleared = true; });
    write('orders', allOrders);
  }

  function cart(u = user()) {
    recoverMerge();
    recoverOrder(u);
    return normalizeCart(read(cartName(u), []));
  }

  function setCart(value, u = user()) {
    recoverMerge();
    recoverOrder(u);
    const next = normalizeCart(value);
    write(cartName(u), next);
    // Clean selection keys no longer in cart
    const sel = read(selectionKey(u), null);
    if (Array.isArray(sel)) {
      const validKeys = new Set(next.map(r => r.key));
      write(selectionKey(u), sel.filter(k => validKeys.has(k)));
    }
    return next;
  }

  function addToCart(tourId, departureDate, adultQty = 1, childQty = 0) {
    const tour = window.TOUR_DATA?.findTour(tourId);
    if (!tour) throw Error('Tour không tồn tại.');
    const dep = (departureDate && /^\d{4}-\d{2}-\d{2}$/.test(departureDate)) ? departureDate : tour.departures[0];
    const current = cart();
    const key = rowKey(tour.id, dep);
    const next = setCart([...current, { tourId: tour.id, departureDate: dep, adultQty, childQty }]);
    // Đảm bảo mục mới thêm được tick chọn sẵn
    const sel = read(selectionKey(), null);
    if (Array.isArray(sel) && !sel.includes(key)) {
      write(selectionKey(), [...sel, key]);
    }
    return { cart: next, key };
  }

  function selectedRows(rows = cart(), u = user()) {
    const sel = read(selectionKey(u), null);
    if (sel === null) return rows;
    if (!Array.isArray(sel)) return [];
    const set = new Set(sel);
    return rows.filter(r => set.has(r.key));
  }

  function setSelection(keys, u = user()) {
    write(selectionKey(u), Array.isArray(keys) ? [...new Set(keys)] : []);
  }

  // ===== Voucher & Totals Engine =====
  function getVoucherCode() {
    return String(read('voucher', '') || '').trim().toUpperCase();
  }

  function setVoucherCode(code) {
    write('voucher', String(code || '').trim().toUpperCase());
  }

  function rowTotalVnd(row) {
    const tour = window.TOUR_DATA?.findTour(row.tourId);
    if (!tour) return 0;
    return row.adultQty * tour.adultPriceVnd + row.childQty * tour.childPriceVnd;
  }

  function evaluateVoucher(codeInput, rows) {
    const list = Array.isArray(rows) ? rows : [];
    const subtotalVnd = list.reduce((sum, r) => sum + rowTotalVnd(r), 0);
    const totalAdults = list.reduce((sum, r) => sum + r.adultQty, 0);
    const totalChildren = list.reduce((sum, r) => sum + r.childQty, 0);
    const code = String(codeInput || '').trim().toUpperCase();

    if (!code) {
      return { valid: true, applied: false, code: '', voucher: null, subtotalVnd, discountVnd: 0, totalVnd: subtotalVnd, totalAdults, totalChildren, errorKey: null };
    }
    if (!list.length) {
      return { valid: false, applied: false, code, voucher: null, subtotalVnd, discountVnd: 0, totalVnd: subtotalVnd, totalAdults, totalChildren, errorKey: 'voucherErrEmpty' };
    }
    const voucher = (window.TOUR_DATA?.VOUCHERS || []).find(v => v.code.toUpperCase() === code);
    if (!voucher) {
      return { valid: false, applied: false, code, voucher: null, subtotalVnd, discountVnd: 0, totalVnd: subtotalVnd, totalAdults, totalChildren, errorKey: 'voucherErrInvalid' };
    }
    if (subtotalVnd < voucher.minSubtotalVnd) {
      return {
        valid: false, applied: false, code: voucher.code, voucher, subtotalVnd, discountVnd: 0, totalVnd: subtotalVnd,
        totalAdults, totalChildren, errorKey: 'voucherErrMin',
        errorVars: { code: voucher.code, minVnd: voucher.minSubtotalVnd }
      };
    }
    if (voucher.requireChild && totalChildren < 1) {
      return {
        valid: false, applied: false, code: voucher.code, voucher, subtotalVnd, discountVnd: 0, totalVnd: subtotalVnd,
        totalAdults, totalChildren, errorKey: 'voucherErrChild',
        errorVars: { code: voucher.code }
      };
    }

    let discountVnd = 0;
    if (voucher.type === 'percent') {
      discountVnd = Math.round(subtotalVnd * (voucher.value / 100));
      if (voucher.maxDiscountVnd > 0) discountVnd = Math.min(discountVnd, voucher.maxDiscountVnd);
    } else {
      discountVnd = Math.min(subtotalVnd, voucher.value);
    }
    const totalVnd = Math.max(0, subtotalVnd - discountVnd);

    return {
      valid: true, applied: true, code: voucher.code, voucher,
      subtotalVnd, discountVnd, totalVnd, totalAdults, totalChildren, errorKey: null
    };
  }

  // ===== Auth Actions =====
  function login(u) {
    recoverMerge();
    recoverOrder(u);
    const guest = normalizeCart(read('cart:guest', []));
    if (guest.length) {
      const existing = normalizeCart(read(cartName(u), []));
      const merged = normalizeCart([...existing, ...guest]);
      const guestSel = read('selection:cart:guest', null);
      if (Array.isArray(guestSel)) {
        const userSel = read('selection:' + cartName(u), existing.map(r => r.key));
        write('selection:' + cartName(u), [...new Set([...(Array.isArray(userSel) ? userSel : []), ...guestSel])]);
      }
      write('merge-pending', { target: cartName(u), merged });
      recoverMerge();
    }
    write('session', { id: u.id, name: u.name, email: u.email });
  }

  async function registerUser({ name, email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();
    const all = users();
    if (all.some(u => u.email === cleanEmail)) {
      const err = new Error('EMAIL_EXISTS');
      err.code = 'EMAIL_EXISTS';
      throw err;
    }
    const u = { id: uuid(), name: cleanName, email: cleanEmail, createdAt: new Date().toISOString() };
    await setPassword(u, password);
    write('users', [...users(), u]);
    login(u);
    return u;
  }

  async function loginWithPassword({ identifier, password }) {
    const idClean = String(identifier || '').trim().toLowerCase();
    const all = users();
    const found = all.find(u => u.email === idClean);
    if (found) {
      if (found.hash) {
        const check = await digest(password, found.salt || '', found.passwordVersion || 'local-v1');
        if (check !== found.hash) {
          const err = new Error('WRONG_CREDENTIALS');
          err.code = 'WRONG_CREDENTIALS';
          throw err;
        }
      }
      login(found);
      return found;
    }
    // Hỗ trợ đăng nhập nhanh demo cho tài khoản chưa từng đăng ký (giống comp1802-nongsan-main)
    const demoUser = {
      id: uuid(),
      name: (idClean.split('@')[0] || idClean).slice(0, 80),
      email: idClean,
      demo: true,
      createdAt: new Date().toISOString()
    };
    await setPassword(demoUser, password);
    write('users', [...all, demoUser]);
    login(demoUser);
    return demoUser;
  }

  function logout() {
    recoverOrder(user());
    write('session', null);
  }

  function updateProfileName(newName) {
    const u = user();
    if (!u) return null;
    const clean = String(newName || '').trim().slice(0, 100);
    if (!clean) return null;
    write('users', users().map(x => x.id === u.id ? { ...x, name: clean } : x));
    write('session', { id: u.id, name: clean, email: u.email });
    return { ...u, name: clean };
  }

  // ===== Orders & History =====
  function placeOrder({ name, phone, email, pickupCity, payment, note }) {
    const u = user();
    if (!u) throw new Error('AUTH_REQUIRED');
    const current = cart(u);
    const chosen = selectedRows(current, u);
    if (!chosen.length) throw new Error('NO_ITEMS');

    const voucherCode = getVoucherCode();
    const evalRes = evaluateVoucher(voucherCode, chosen);
    const appliedCode = evalRes.applied ? evalRes.code : '';
    const discountVnd = evalRes.applied ? evalRes.discountVnd : 0;
    const totalVnd = evalRes.applied ? evalRes.totalVnd : evalRes.subtotalVnd;

    const chosenKeys = new Set(chosen.map(r => r.key));
    const itemsDetail = chosen.map(r => {
      const t = window.TOUR_DATA.findTour(r.tourId);
      return {
        tourId: t.id,
        slug: t.slug,
        pageUrl: t.pageUrl,
        region: t.region,
        tourName: t.name,
        image: t.image,
        departureDate: r.departureDate,
        adultQty: r.adultQty,
        childQty: r.childQty,
        adultPriceVnd: t.adultPriceVnd,
        childPriceVnd: t.childPriceVnd,
        childPct: window.TOUR_DATA.childPercent(t),
        lineTotalVnd: r.adultQty * t.adultPriceVnd + r.childQty * t.childPriceVnd
      };
    });

    const order = {
      id: uuid(),
      code: 'LV-' + uuid().replace(/-/g, '').slice(0, 10).toUpperCase(),
      userId: u.id,
      userEmail: u.email,
      customerName: String(name || '').trim(),
      customerPhone: String(phone || '').trim(),
      customerEmail: String(email || '').trim(),
      pickupCity: String(pickupCity || '').trim(),
      payment: String(payment || 'bank'),
      note: String(note || '').trim().slice(0, 1000),
      itemsDetail,
      cartAfter: current.filter(r => !chosenKeys.has(r.key)),
      subtotalVnd: evalRes.subtotalVnd,
      voucherCode: appliedCode,
      discountVnd,
      totalVnd,
      currencyAtBooking: window.I18n ? window.I18n.getCurrency().code : 'VND',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      cartCleared: false
    };

    write('orders', [order, ...array('orders')]);
    // Clear selected items via atomic recovery
    cart(u);
    setVoucherCode('');
    return order;
  }

  function userOrders(u = user()) {
    if (!u) return [];
    return array('orders').filter(o => o && o.userId === u.id);
  }

  function cancelOrder(orderId) {
    const u = user();
    if (!u) return false;
    const all = array('orders');
    let changed = false;
    const next = all.map(o => {
      if (o && o.id === orderId && o.userId === u.id && o.status === 'confirmed') {
        changed = true;
        return { ...o, status: 'cancelled', cancelledAt: new Date().toISOString() };
      }
      return o;
    });
    if (changed) write('orders', next);
    return changed;
  }

  // ===== Feedbacks (Home Page) =====
  const SEED_FEEDBACKS = [
    {
      id: 'seed-1',
      name: 'Trần Minh Quang',
      email: 'quang.tran@example.com',
      rating: 5,
      message: 'Gia đình mình đi tour Ninh Bình 2N1Đ, giá vé trẻ em mềm hơn hẳn và được áp thêm mã GIAODINH300 ngay trong giỏ hàng rất tiện!',
      date: '2026-11-24T09:15:00.000Z'
    },
    {
      id: 'seed-2',
      name: 'Clark Kent',
      email: 'clark.kent@example.com',
      rating: 5,
      message: 'Switching to English immediately updated all tour prices to USD and played Hello Vietnam in the background. Our Quang Binh cave trip was unforgettable!',
      date: '2026-11-27T14:30:00.000Z'
    },
    {
      id: 'seed-3',
      name: '习近平 (Xi Jinping)',
      email: 'xi.jinping@example.com',
      rating: 5,
      message: '切换中文后价格自动换成人民币，胡志明和美托芹苴的行程安排非常细致，音乐也很有越南风情！',
      date: '2026-11-29T11:05:00.000Z'
    }
  ];

  function feedbacks() {
    const saved = array('feedbacks').filter(f => f && typeof f.message === 'string');
    return [...saved, ...SEED_FEEDBACKS];
  }

  function addFeedback({ name, email, rating, message }) {
    const item = {
      id: uuid(),
      name: String(name || '').trim().slice(0, 100),
      email: String(email || '').trim().slice(0, 200),
      rating: Math.max(1, Math.min(5, Math.trunc(Number(rating) || 5))),
      message: String(message || '').trim().slice(0, 1500),
      date: new Date().toISOString()
    };
    write('feedbacks', [item, ...array('feedbacks')]);
    return item;
  }

  function safeReturnTo(value) {
    if (typeof value !== 'string') return 'account.html';
    if (/^(index|tours|mien-bac|mien-trung|mien-nam|lich-su|cart|checkout|account)\.html(?:[?#][^\\]*)?$/.test(value)) {
      return value;
    }
    return 'account.html';
  }

  return {
    prefix, uuid, read, write, array, users, user,
    cart, setCart, addToCart, rowKey, rowTotalVnd, selectedRows, setSelection,
    getVoucherCode, setVoucherCode, evaluateVoucher,
    login, registerUser, loginWithPassword, logout, updateProfileName,
    placeOrder, userOrders, cancelOrder,
    feedbacks, addFeedback, safeReturnTo
  };
})();
