/* LẠC VIỆT TRAVEL — Hệ thống nhạc nền thông minh theo Ngôn ngữ & Vùng miền
   - Trang thường: tự động đổi theo ngôn ngữ (vi/en/zh -> bgm-vi/en/zh.m4a)
   - Trang vùng miền (Bắc/Trung/Nam) & Lịch sử: tự động phát nhạc dân ca riêng khi vào trang,
     đồng thời đổi mượt khi người dùng chuyển ngôn ngữ hoặc bấm nút đổi chế độ nhạc.
   - Xử lý an toàn chính sách chặn autoplay của trình duyệt khi người dùng tương tác. */
'use strict';

window.AudioManager = (() => {
  const PREF_KEY = 'lacviet:audio-prefs';
  let audioEl = null;
  let dockEl = null;
  let currentKey = 'vi';
  let pageDedicatedKey = null; // 'bac' | 'trung' | 'nam' | 'history' | null
  let usingDedicated = false;
  let waitingForGesture = false;
  let gestureBound = false;

  const prefs = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
      return {
        enabled: saved.enabled !== false,
        muted: Boolean(saved.muted),
        volume: typeof saved.volume === 'number' && saved.volume >= 0 && saved.volume <= 1 ? saved.volume : 0.35
      };
    } catch {
      return { enabled: true, muted: false, volume: 0.35 };
    }
  })();

  function savePrefs() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {}
  }

  function assetPrefix() {
    const base = document.body?.dataset.base || '';
    return base ? base.replace(/\/$/, '') + '/' : '';
  }

  function resolvePageDedicatedKey() {
    const page = document.body?.dataset.page || '';
    if (page === 'region-bac') return 'bac';
    if (page === 'region-trung') return 'trung';
    if (page === 'region-nam') return 'nam';
    if (page === 'history') return 'history';
    return null;
  }

  function getTrack(key) {
    return window.TOUR_DATA?.AUDIO_TRACKS?.[key] || window.TOUR_DATA?.AUDIO_TRACKS?.vi;
  }

  function loadTrack(key, { autoPlay = prefs.enabled } = {}) {
    if (!audioEl) return;
    const track = getTrack(key);
    if (!track) return;
    const src = assetPrefix() + track.file;
    const changed = currentKey !== key || !audioEl.getAttribute('src');
    currentKey = key;
    if (changed) {
      audioEl.src = src;
      audioEl.load();
    }
    audioEl.volume = prefs.muted ? 0 : prefs.volume;
    audioEl.muted = prefs.muted;
    if (autoPlay && prefs.enabled) {
      attemptPlay();
    } else {
      audioEl.pause();
      waitingForGesture = false;
    }
    renderDock();
  }

  function attemptPlay() {
    if (!audioEl) return;
    const p = audioEl.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        waitingForGesture = false;
        renderDock();
      }).catch(() => {
        // Trình duyệt chặn autoplay trước khi người dùng tương tác
        waitingForGesture = true;
        bindFirstGesture();
        renderDock();
      });
    }
  }

  function bindFirstGesture() {
    if (gestureBound) return;
    gestureBound = true;
    const unlock = (evt) => {
      // Không ép phát nếu người dùng vừa bấm chính nút dừng nhạc
      if (evt.target && evt.target.closest && evt.target.closest('[data-bgm-toggle]')) return;
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
      gestureBound = false;
      if (prefs.enabled && waitingForGesture) {
        attemptPlay();
      }
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
  }

  function togglePlay() {
    if (!audioEl) return;
    if (!audioEl.paused) {
      prefs.enabled = false;
      waitingForGesture = false;
      audioEl.pause();
    } else {
      prefs.enabled = true;
      if (prefs.muted) prefs.muted = false;
      audioEl.muted = false;
      audioEl.volume = prefs.volume;
      attemptPlay();
    }
    savePrefs();
    renderDock();
  }

  function toggleMute() {
    if (!audioEl) return;
    prefs.muted = !prefs.muted;
    audioEl.muted = prefs.muted;
    audioEl.volume = prefs.muted ? 0 : prefs.volume;
    savePrefs();
    renderDock();
  }

  function setVolume(val) {
    const v = Math.max(0, Math.min(1, Number(val)));
    prefs.volume = v;
    if (v > 0 && prefs.muted) prefs.muted = false;
    if (audioEl) {
      audioEl.muted = prefs.muted;
      audioEl.volume = prefs.muted ? 0 : v;
    }
    savePrefs();
    renderDock();
  }

  function toggleRegionLangMode() {
    if (!pageDedicatedKey) return;
    usingDedicated = !usingDedicated;
    const targetKey = usingDedicated ? pageDedicatedKey : window.I18n.getLang();
    prefs.enabled = true;
    savePrefs();
    loadTrack(targetKey, { autoPlay: true });
  }

  function renderDock() {
    if (!dockEl || !window.I18n) return;
    const track = getTrack(currentKey);
    const isPlaying = audioEl && !audioEl.paused;
    dockEl.classList.toggle('is-playing', Boolean(isPlaying));

    const playBtn = dockEl.querySelector('[data-bgm-toggle]');
    const muteBtn = dockEl.querySelector('[data-bgm-mute]');
    const volInput = dockEl.querySelector('[data-bgm-volume]');
    const titleEl = dockEl.querySelector('[data-bgm-title]');
    const subEl = dockEl.querySelector('[data-bgm-sub]');
    const modeBtn = dockEl.querySelector('[data-bgm-mode]');

    if (playBtn) {
      playBtn.textContent = isPlaying ? '⏸' : '▶';
      playBtn.setAttribute('aria-label', isPlaying ? window.I18n.t('bgmPaused') : window.I18n.t('bgmPlaying'));
    }
    if (muteBtn) {
      muteBtn.textContent = prefs.muted || prefs.volume === 0 ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-label', prefs.muted ? 'Unmute' : 'Mute');
    }
    if (volInput && document.activeElement !== volInput) {
      volInput.value = String(Math.round((prefs.muted ? 0 : prefs.volume) * 100));
    }
    if (titleEl && track) {
      titleEl.textContent = window.I18n.pick(track.title);
    }
    if (subEl) {
      const modeLabel = usingDedicated
        ? (pageDedicatedKey === 'history' ? window.I18n.t('bgmHistoryMode') : window.I18n.t('bgmRegionMode'))
        : window.I18n.t('bgmLangMode');
      const stateLabel = isPlaying
        ? window.I18n.t('bgmPlaying')
        : (waitingForGesture ? window.I18n.t('bgmClickToPlay') : window.I18n.t('bgmPaused'));
      subEl.textContent = `${modeLabel} · ${stateLabel}`;
    }
    if (modeBtn) {
      if (pageDedicatedKey) {
        modeBtn.hidden = false;
        modeBtn.textContent = usingDedicated
          ? window.I18n.t('bgmSwitchToLang', { lang: window.I18n.getLang().toUpperCase() })
          : window.I18n.t('bgmSwitchToRegion');
      } else {
        modeBtn.hidden = true;
      }
    }
  }

  function init() {
    if (audioEl) return;
    audioEl = document.createElement('audio');
    audioEl.loop = true;
    audioEl.preload = 'metadata';
    audioEl.setAttribute('aria-hidden', 'true');
    document.body.appendChild(audioEl);

    dockEl = document.createElement('aside');
    dockEl.className = 'bgm-dock';
    dockEl.id = 'bgm-dock';
    dockEl.setAttribute('aria-label', 'Background Music Player');
    dockEl.innerHTML = `
      <button type="button" class="bgm-btn" data-bgm-toggle aria-label="Play / Pause">▶</button>
      <span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <div class="bgm-info">
        <span class="bgm-track" data-bgm-title></span>
        <span class="bgm-sub" data-bgm-sub></span>
      </div>
      <button type="button" class="bgm-mode-btn" data-bgm-mode hidden></button>
      <button type="button" class="bgm-btn" data-bgm-mute aria-label="Mute / Unmute">🔊</button>
      <input type="range" class="bgm-volume" data-bgm-volume min="0" max="100" value="35" aria-label="Volume">
      <button type="button" class="bgm-btn bgm-collapse-btn" data-bgm-collapse aria-label="Collapse / Expand">−</button>
    `;
    document.body.appendChild(dockEl);

    dockEl.querySelector('[data-bgm-toggle]').addEventListener('click', togglePlay);
    dockEl.querySelector('[data-bgm-mute]').addEventListener('click', toggleMute);
    dockEl.querySelector('[data-bgm-mode]').addEventListener('click', toggleRegionLangMode);
    dockEl.querySelector('[data-bgm-volume]').addEventListener('input', e => setVolume(Number(e.target.value) / 100));
    dockEl.querySelector('[data-bgm-collapse]').addEventListener('click', () => {
      const collapsed = dockEl.classList.toggle('is-collapsed');
      dockEl.querySelector('[data-bgm-collapse]').textContent = collapsed ? '🎵' : '−';
    });

    audioEl.addEventListener('play', renderDock);
    audioEl.addEventListener('pause', renderDock);

    pageDedicatedKey = resolvePageDedicatedKey();
    usingDedicated = Boolean(pageDedicatedKey);
    const initialKey = usingDedicated ? pageDedicatedKey : window.I18n.getLang();
    loadTrack(initialKey, { autoPlay: prefs.enabled });

    // Tự động đổi nhạc nền khi người dùng chuyển ngôn ngữ (vi -> bgm-vi, en -> bgm-en, zh -> bgm-zh)
    window.addEventListener('lacviet:langchange', e => {
      const { lang, userInitiated } = e.detail || {};
      if (userInitiated) {
        usingDedicated = false;
        loadTrack(lang, { autoPlay: prefs.enabled });
      } else {
        renderDock();
      }
    });
  }

  return { init, loadTrack, togglePlay, toggleMute, setVolume, getCurrentKey: () => currentKey };
})();
