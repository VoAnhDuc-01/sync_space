'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');

const ROOT = path.resolve(__dirname, '..');
const { createServer } = require(path.join(ROOT, 'scripts', 'serve-local.cjs'));

function createBrowserSandbox() {
  const storage = new Map();
  const localStorage = {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => { storage.set(String(k), String(v)); },
    removeItem: k => { storage.delete(k); },
    clear: () => { storage.clear(); }
  };
  const listeners = new Map();
  const win = {
    isSecureContext: true,
    localStorage,
    document: { documentElement: { lang: 'vi' }, querySelectorAll: () => [] },
    CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    dispatchEvent: evt => { (listeners.get(evt.type) || []).forEach(fn => fn(evt)); },
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    }
  };
  const sandbox = {
    window: win,
    document: win.document,
    localStorage,
    CustomEvent: win.CustomEvent,
    crypto: globalThis.crypto,
    TextEncoder: globalThis.TextEncoder,
    URLSearchParams: globalThis.URLSearchParams,
    Intl: globalThis.Intl,
    console
  };
  vm.createContext(sandbox);
  for (const file of ['js/i18n.js', 'js/data.js', 'js/state.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), sandbox, { filename: file });
  }
  return sandbox.window;
}

test('1. All 7 audio files and all tour/banner/history images exist inside du_an/assets', () => {
  const win = createBrowserSandbox();
  const { AUDIO_TRACKS, REGIONS, TOURS, HISTORY_TIMELINE } = win.TOUR_DATA;

  assert.equal(Object.keys(AUDIO_TRACKS).length, 7);
  for (const [key, track] of Object.entries(AUDIO_TRACKS)) {
    assert.ok(track.file.startsWith('assets/audio/'), `Audio ${key} must be in assets/audio/`);
    const abs = path.join(ROOT, track.file);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 10000, `Missing or empty audio: ${track.file}`);
  }

  for (const reg of Object.values(REGIONS)) {
    assert.ok(fs.existsSync(path.join(ROOT, reg.banner)), `Missing region banner: ${reg.banner}`);
  }

  for (const item of HISTORY_TIMELINE) {
    assert.ok(fs.existsSync(path.join(ROOT, item.image)), `Missing history image: ${item.image}`);
  }

  assert.equal(TOURS.length, 15, 'Must have exactly 15 tours');
  for (const tour of TOURS) {
    assert.ok(fs.existsSync(path.join(ROOT, tour.image)), `Missing cover: ${tour.image}`);
    assert.ok(fs.existsSync(path.join(ROOT, tour.pageUrl)), `Missing tour HTML page: ${tour.pageUrl}`);
    for (const g of tour.gallery) {
      assert.ok(fs.existsSync(path.join(ROOT, g)), `Missing gallery image: ${g}`);
    }
  }

  // Extra static images referenced in HTML
  for (const img of ['assets/images/banner-home.jpg', 'assets/images/banner-lich-su.jpg', 'assets/images/auth-cover.jpg', 'assets/images/favicon.svg', 'assets/images/placeholder.svg']) {
    assert.ok(fs.existsSync(path.join(ROOT, img)), `Missing static image: ${img}`);
  }
});

test('2. 15 tours span North/Central/South evenly with custom softer child pricing per tour', () => {
  const win = createBrowserSandbox();
  const { TOURS, childPercent } = win.TOUR_DATA;

  assert.equal(TOURS.filter(t => t.region === 'bac').length, 5);
  assert.equal(TOURS.filter(t => t.region === 'trung').length, 5);
  assert.equal(TOURS.filter(t => t.region === 'nam').length, 5);

  const uniquePercents = new Set();
  for (const tour of TOURS) {
    assert.ok(tour.childPriceVnd > 0 && tour.childPriceVnd < tour.adultPriceVnd,
      `Child price must be softer than adult price for ${tour.id}`);
    const pct = childPercent(tour);
    assert.ok(pct >= 50 && pct <= 75, `Child ratio ${pct}% out of expected softer range for ${tour.id}`);
    uniquePercents.add(pct);

    for (const lang of ['vi', 'en', 'zh']) {
      assert.ok(tour.name[lang] && tour.summary[lang] && tour.location[lang], `Missing ${lang} metadata on ${tour.id}`);
      assert.ok(Array.isArray(tour.itinerary[lang]) && tour.itinerary[lang].length >= 2, `Missing ${lang} itinerary on ${tour.id}`);
    }
  }
  assert.ok(uniquePercents.size >= 10, `Expected custom varied child rates per tour, got only ${uniquePercents.size} distinct %`);
});

test('3. Multilingual currency conversion (VND, USD, CNY) is unified and accurate', () => {
  const win = createBrowserSandbox();
  const { I18n } = win;

  I18n.setLang('vi');
  assert.equal(I18n.getCurrency().code, 'VND');
  assert.equal(I18n.fromVnd(2500000), 2500000);
  assert.match(I18n.formatMoney(2500000), /2[.,]500[.,]000\s*₫/);

  I18n.setLang('en');
  assert.equal(I18n.getCurrency().code, 'USD');
  assert.equal(I18n.fromVnd(2500000), 100);
  assert.equal(I18n.toVnd(100), 2500000);
  assert.equal(I18n.formatMoney(2500000), '$100.00');

  I18n.setLang('zh');
  assert.equal(I18n.getCurrency().code, 'CNY');
  assert.equal(I18n.fromVnd(3500000), 1000);
  assert.equal(I18n.toVnd(1000), 3500000);
  assert.equal(I18n.formatMoney(3500000), '¥1,000.00');
});

test('4. Cart, adult/child pricing, integrated vouchers, checkout & order history', async () => {
  const win = createBrowserSandbox();
  const { Store, TOUR_DATA } = win;

  const hanoi = TOUR_DATA.findTour('tour-bac-01'); // adult 3,850,000 | child 2,490,000
  const saigon = TOUR_DATA.findTour('tour-nam-01'); // adult 2,290,000 | child 1,190,000

  // Guest adds 2 adults + 0 children of Hanoi
  Store.addToCart(hanoi.id, '2026-12-20', 2, 0);
  let chosen = Store.selectedRows();
  assert.equal(chosen.length, 1);

  // GIAODINH300 requires >= 1 child ticket -> should fail
  let res = Store.evaluateVoucher('GIAODINH300', chosen);
  assert.equal(res.applied, false);
  assert.equal(res.errorKey, 'voucherErrChild');

  // VIETNAM10 gives 10% (770,000 VND <= 1,000,000 cap)
  res = Store.evaluateVoucher('VIETNAM10', chosen);
  assert.equal(res.applied, true);
  assert.equal(res.subtotalVnd, 7700000);
  assert.equal(res.discountVnd, 770000);
  assert.equal(res.totalVnd, 6930000);

  // Add Saigon with 1 adult + 2 children
  Store.addToCart(saigon.id, '2026-12-26', 1, 2);
  chosen = Store.selectedRows();
  assert.equal(chosen.length, 2);

  // Now GIAODINH300 works!
  res = Store.evaluateVoucher('GIAODINH300', chosen);
  assert.equal(res.applied, true);
  assert.equal(res.discountVnd, 300000);

  // Register user -> guest cart merges automatically
  await Store.registerUser({ name: 'Nguyễn Văn A', email: 'test@lacviet.vn', password: 'Password123!' });
  assert.equal(Store.user().email, 'test@lacviet.vn');
  assert.equal(Store.cart().length, 2);

  // Apply BAMIEN15 (15% capped at 1,800,000 VND) and place order
  Store.setVoucherCode('BAMIEN15');
  const order = Store.placeOrder({
    name: 'Nguyễn Văn A',
    phone: '0901234567',
    email: 'test@lacviet.vn',
    pickupCity: 'TP. Hồ Chí Minh',
    payment: 'bank',
    note: 'Ghế gần cửa sổ'
  });

  assert.ok(order.code.startsWith('LV-'));
  assert.equal(order.voucherCode, 'BAMIEN15');
  assert.equal(order.itemsDetail.length, 2);
  assert.equal(order.subtotalVnd, 2 * 3850000 + 2290000 + 2 * 1190000);
  assert.equal(order.discountVnd, 1800000); // 15% of 12,370,000 = 1,855,500 -> capped at 1,800,000
  assert.equal(order.totalVnd, order.subtotalVnd - 1800000);

  // Cart cleared & order saved in Order History
  assert.equal(Store.cart().length, 0);
  assert.equal(Store.userOrders().length, 1);

  // Cancel order updates status in history
  assert.equal(Store.cancelOrder(order.id), true);
  assert.equal(Store.userOrders()[0].status, 'cancelled');
});

test('5. All HTML pages and media assets serve 200 OK over HTTP (including Range for audio)', async () => {
  const srv = createServer();
  await new Promise(resolve => srv.listen(0, '127.0.0.1', resolve));
  const { port } = srv.address();

  const req = (urlPath, headers = {}) => new Promise((resolve, reject) => {
    const r = http.get({ hostname: '127.0.0.1', port, path: urlPath, headers }, res => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers }));
    });
    r.on('error', reject);
  });

  try {
    const pages = [
      '/index.html', '/tours.html', '/mien-bac.html', '/mien-trung.html', '/mien-nam.html',
      '/lich-su.html', '/cart.html', '/checkout.html', '/order-success.html',
      '/account.html', '/login.html', '/register.html',
      '/tours/tour-01-ha-noi.html', '/tours/tour-06-quang-binh.html', '/tours/tour-15-an-giang-bac-lieu.html'
    ];
    for (const p of pages) {
      const r = await req(p);
      assert.equal(r.status, 200, `Expected 200 for ${p}, got ${r.status}`);
    }

    const audio = await req('/assets/audio/bgm-bac.m4a', { Range: 'bytes=0-1023' });
    assert.equal(audio.status, 206);
    assert.equal(audio.headers['content-type'], 'audio/mp4');

    const img = await req('/assets/images/banner-home.jpg');
    assert.equal(img.status, 200);
    assert.equal(img.headers['content-type'], 'image/jpeg');
  } finally {
    await new Promise(resolve => srv.close(resolve));
  }
});
