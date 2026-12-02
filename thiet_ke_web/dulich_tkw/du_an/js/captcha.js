/* LẠC VIỆT TRAVEL — Google reCAPTCHA v2 thật sự (Official Google reCAPTCHA API)
   - Sử dụng Site Key v2 Checkbox chính thức của Google (chạy được trên localhost, 127.0.0.1 và mọi domain)
   - Có thể thay bằng Site Key production riêng tại https://www.google.com/recaptcha/admin qua window.LACVIET_RECAPTCHA_SITE_KEY
   - Tự động đồng bộ ngôn ngữ widget theo ngôn ngữ web (vi / en / zh-CN) */
'use strict';

window.CaptchaWidget = (() => {
  // Google Official reCAPTCHA v2 Checkbox Site Key (dùng trực tiếp cho môi trường local/demo;
  // thay bằng key production của riêng bạn nếu triển khai lên domain thật)
  const SITE_KEY = window.LACVIET_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  const hostStates = new WeakMap();
  let loadedLang = '';
  let scriptPromise = null;

  function recaptchaHl() {
    const lang = window.I18n ? window.I18n.getLang() : 'vi';
    if (lang === 'en') return 'en';
    if (lang === 'zh') return 'zh-CN';
    return 'vi';
  }

  function loadGoogleRecaptchaScript(hl) {
    // Nếu Google script đã tải đúng ngôn ngữ hiện tại và sẵn sàng
    if (window.grecaptcha && typeof window.grecaptcha.render === 'function' && loadedLang === hl) {
      return Promise.resolve(window.grecaptcha);
    }

    // Gỡ script cũ khi người dùng chuyển ngôn ngữ để widget Google reCAPTCHA đổi đúng ngôn ngữ
    document.querySelectorAll('script[data-google-recaptcha-api]').forEach(s => s.remove());
    if (loadedLang && loadedLang !== hl) {
      try { delete window.grecaptcha; } catch { window.grecaptcha = undefined; }
    }

    scriptPromise = new Promise((resolve, reject) => {
      const cbName = '__lvRecaptchaReady_' + Date.now();
      window[cbName] = () => {
        delete window[cbName];
        loadedLang = hl;
        if (window.grecaptcha && typeof window.grecaptcha.ready === 'function') {
          window.grecaptcha.ready(() => resolve(window.grecaptcha));
        } else if (window.grecaptcha) {
          resolve(window.grecaptcha);
        } else {
          reject(new Error('grecaptcha unavailable'));
        }
      };

      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?onload=${cbName}&render=explicit&hl=${encodeURIComponent(hl)}`;
      script.async = true;
      script.defer = true;
      script.dataset.googleRecaptchaApi = 'true';
      script.onerror = () => {
        delete window[cbName];
        reject(new Error('Failed to load Google reCAPTCHA'));
      };
      document.head.appendChild(script);
    });

    return scriptPromise;
  }

  function setError(host, msg) {
    const st = hostStates.get(host);
    if (st) st.errorMsg = msg || '';
    host.classList.toggle('is-error', Boolean(msg));
    const msgEl = host.querySelector('[data-captcha-error]');
    if (msgEl) {
      msgEl.textContent = msg || '';
      msgEl.hidden = !msg;
    }
  }

  function renderIntoHost(host) {
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    const hl = recaptchaHl();

    host.className = 'captcha-google-wrap';
    host.innerHTML = `
      <div class="g-recaptcha-slot" data-recaptcha-slot>
        <p class="field-hint" style="margin:0">${
          hl === 'en' ? 'Loading Google reCAPTCHA…' :
          hl === 'zh-CN' ? '正在加载 Google reCAPTCHA…' :
          'Đang tải Google reCAPTCHA…'
        }</p>
      </div>
      <p class="captcha-msg" data-captcha-error role="alert" hidden></p>
    `;

    const state = { widgetId: null, token: '', errorMsg: '', ready: false };
    hostStates.set(host, state);

    if (!isHttp) {
      const slot = host.querySelector('[data-recaptcha-slot]');
      if (slot) {
        slot.innerHTML = `<p class="captcha-msg" style="margin:0">${
          hl === 'en'
            ? 'Google reCAPTCHA requires HTTP/HTTPS. Please open via http://localhost:8765 (run node scripts/serve-local.cjs).'
            : hl === 'zh-CN'
              ? 'Google reCAPTCHA 需要通过 HTTP/HTTPS 运行，请使用 http://localhost:8765 打开。'
              : 'Google reCAPTCHA yêu cầu chạy qua HTTP/HTTPS. Vui lòng mở qua http://localhost:8765 (chạy node scripts/serve-local.cjs).'
        }</p>`;
      }
      return;
    }

    loadGoogleRecaptchaScript(hl).then(grecaptcha => {
      const slot = host.querySelector('[data-recaptcha-slot]');
      if (!slot || !document.body.contains(host)) return;
      slot.innerHTML = '';
      const mountNode = document.createElement('div');
      slot.appendChild(mountNode);

      state.widgetId = grecaptcha.render(mountNode, {
        sitekey: SITE_KEY,
        theme: 'light',
        callback: responseToken => {
          state.token = responseToken || '';
          host.classList.add('is-verified');
          setError(host, '');
        },
        'expired-callback': () => {
          state.token = '';
          host.classList.remove('is-verified');
        },
        'error-callback': () => {
          state.token = '';
          host.classList.remove('is-verified');
        }
      });
      state.ready = true;
    }).catch(() => {
      const slot = host.querySelector('[data-recaptcha-slot]');
      if (slot) {
        slot.innerHTML = `<p class="captcha-msg" style="margin:0">${
          hl === 'en'
            ? 'Could not load Google reCAPTCHA. Please check your internet connection and reload.'
            : hl === 'zh-CN'
              ? '无法加载 Google reCAPTCHA，请检查网络连接后刷新页面。'
              : 'Không thể tải Google reCAPTCHA từ Google. Vui lòng kiểm tra kết nối mạng và tải lại trang.'
        }</p>`;
      }
    });
  }

  function mountAll() {
    document.querySelectorAll('[data-captcha]').forEach(host => renderIntoHost(host));
  }

  function getResponse(host) {
    const state = hostStates.get(host);
    if (!state) return '';
    if (window.grecaptcha && state.widgetId !== null && typeof window.grecaptcha.getResponse === 'function') {
      try {
        const live = window.grecaptcha.getResponse(state.widgetId);
        if (live) return live;
      } catch {}
    }
    return state.token || '';
  }

  function isVerified(form) {
    const host = form?.querySelector('[data-captcha]');
    if (!host) return true;
    return Boolean(getResponse(host));
  }

  function requireVerified(form) {
    const host = form?.querySelector('[data-captcha]');
    if (!host) return true;
    if (getResponse(host)) {
      setError(host, '');
      return true;
    }
    setError(host, window.I18n ? window.I18n.t('captchaErrRequired') : 'Vui lòng xác minh Google reCAPTCHA.');
    host.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }

  function reset(form) {
    const host = form?.querySelector('[data-captcha]');
    if (!host) return;
    const state = hostStates.get(host);
    if (state) {
      state.token = '';
      host.classList.remove('is-verified');
      if (window.grecaptcha && state.widgetId !== null && typeof window.grecaptcha.reset === 'function') {
        try { window.grecaptcha.reset(state.widgetId); } catch {}
      }
    }
  }

  window.addEventListener('lacviet:langchange', () => {
    if (document.querySelector('[data-captcha]')) {
      mountAll();
    }
  });

  return { SITE_KEY, mountAll, isVerified, requireVerified, reset };
})();
