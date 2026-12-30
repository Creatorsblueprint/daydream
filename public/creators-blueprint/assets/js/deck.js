/**
 * CREATORS BLUEPRINT — BEYOND THE BRAND DEAL
 * Interactive 26-Slide Engine + P-Key Teleprompter + Dual-Window Sync
 */
(() => {
  const isPresenterWindow = new URLSearchParams(window.location.search).get('presenter') === '1';
  if (isPresenterWindow) {
    document.body.classList.add('presenter-only');
  }

  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;
  const scriptData = window.DECK_SCRIPT || [];

  const state = {
    slideIdx: 0,
    stepIdx: 0,
    tpOpen: isPresenterWindow,
    tpPos: localStorage.getItem('cb_tp_pos') || 'bottom',
    tpSize: Number(localStorage.getItem('cb_tp_size') || 17),
    overviewOpen: false,
    dockPinnedHidden: false,
    idleTimer: null,
    // Masterclass elapsed timer
    elapsedSec: 0,
    timerRunning: false,
    timerHandle: null,
    // Slide 15 two-minute exercise countdown
    exSec: 120,
    exRunning: false,
    exHandle: null,
  };

  const els = {
    stage: document.getElementById('deckStage'),
    progress: document.getElementById('stageProgress'),
    dock: document.getElementById('deckDock'),
    dockCounter: document.getElementById('dockCounter'),
    dockStepBadge: document.getElementById('dockStepBadge'),
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    btnTp: document.getElementById('btnTp'),
    btnOverview: document.getElementById('btnOverview'),
    btnFs: document.getElementById('btnFs'),
    // Teleprompter
    tp: document.getElementById('teleprompter'),
    tpSlideTag: document.getElementById('tpSlideTag'),
    tpSlideName: document.getElementById('tpSlideName'),
    tpTimeTarget: document.getElementById('tpTimeTarget'),
    tpBody: document.getElementById('tpBody'),
    tpNextPreview: document.getElementById('tpNextPreview'),
    tpTimer: document.getElementById('tpTimer'),
    tpFontMinus: document.getElementById('tpFontMinus'),
    tpFontPlus: document.getElementById('tpFontPlus'),
    tpPosBtns: Array.from(document.querySelectorAll('[data-tp-pos]')),
    tpPopout: document.getElementById('tpPopout'),
    tpClose: document.getElementById('tpClose'),
    // Overview
    overviewModal: document.getElementById('overviewModal'),
    overviewGrid: document.getElementById('overviewGrid'),
    overviewClose: document.getElementById('overviewClose'),
  };

  // Cross-window sync (supports both HTTP & file://)
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('cb-beyond-brand-deal') : null;
  function broadcastState() {
    const payload = { slideIdx: state.slideIdx, stepIdx: state.stepIdx, ts: Date.now() };
    try { channel?.postMessage(payload); } catch (_) {}
    try { localStorage.setItem('cb_deck_sync', JSON.stringify(payload)); } catch (_) {}
  }

  function handleSyncMessage(data) {
    if (!data || typeof data.slideIdx !== 'number') return;
    if (data.slideIdx !== state.slideIdx || data.stepIdx !== state.stepIdx) {
      goTo(data.slideIdx, data.stepIdx || 0, true);
    }
  }

  if (channel) {
    channel.onmessage = (e) => handleSyncMessage(e.data);
  }
  window.addEventListener('storage', (e) => {
    if (e.key === 'cb_deck_sync' && e.newValue) {
      try { handleSyncMessage(JSON.parse(e.newValue)); } catch (_) {}
    }
  });

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${pad2(m)}:${pad2(s)}`;
  }

  function getMaxSteps(slideEl) {
    return Math.max(1, Number(slideEl?.dataset.steps || 1));
  }

  function updateStageScale() {
    if (isPresenterWindow) return;
    const isFull = Boolean(document.fullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFull);
    const padW = isFull ? 0 : 28;
    const padH = isFull ? 0 : 28;
    const sx = (window.innerWidth - padW) / 1440;
    const sy = (window.innerHeight - padH) / 768;
    const scale = Math.max(0.2, Math.min(sx, sy));
    document.documentElement.style.setProperty('--stage-scale', scale.toFixed(4));
  }

  function renderTeleprompter() {
    const info = scriptData[state.slideIdx] || {
      slide: state.slideIdx + 1,
      title: `Slide ${state.slideIdx + 1}`,
      time: '',
      cues: [],
    };
    const nextInfo = scriptData[state.slideIdx + 1];

    els.tpSlideTag.textContent = `SLIDE ${pad2(info.slide)} / ${pad2(totalSlides)}`;
    els.tpSlideName.textContent = info.title;
    els.tpTimeTarget.textContent = info.time || '';

    const frag = document.createDocumentFragment();
    info.cues.forEach((cue) => {
      const row = document.createElement('div');
      row.className = `tp-cue tp-cue--${cue.type}`;
      const badge = document.createElement('span');
      badge.className = 'tp-badge';
      badge.textContent = cue.label || cue.type.toUpperCase();
      const txt = document.createElement('div');
      txt.className = 'tp-text';
      txt.textContent = cue.text;
      row.appendChild(badge);
      row.appendChild(txt);
      frag.appendChild(row);
    });

    if (info.hasExerciseTimer) {
      const bar = document.createElement('div');
      bar.className = 'tp-exercise-bar';
      bar.innerHTML = `
        <div><strong>2-Minute Chat Exercise Timer</strong> <span style="opacity:0.75;margin-left:8px;">Give them the full 2:00 with music</span></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span id="exClock" style="font-variant-numeric:tabular-nums;font-size:18px;font-weight:800;color:var(--butter);">${fmtTime(state.exSec)}</span>
          <button type="button" class="tp-btn" id="exToggle">${state.exRunning ? 'Pause' : 'Start 2:00'}</button>
          <button type="button" class="tp-btn" id="exReset">Reset</button>
        </div>
      `;
      frag.appendChild(bar);
    }

    els.tpBody.innerHTML = '';
    els.tpBody.appendChild(frag);
    els.tpBody.scrollTop = 0;

    if (info.hasExerciseTimer) {
      document.getElementById('exToggle')?.addEventListener('click', toggleExerciseTimer);
      document.getElementById('exReset')?.addEventListener('click', resetExerciseTimer);
    }

    if (nextInfo) {
      els.tpNextPreview.innerHTML = `Next: <strong>${pad2(nextInfo.slide)}. ${nextInfo.title}</strong> (${nextInfo.time})`;
    } else {
      els.tpNextPreview.innerHTML = `<strong>Final Slide</strong> — Leave up during Q&amp;A`;
    }
  }

  function toggleExerciseTimer() {
    if (state.exRunning) {
      clearInterval(state.exHandle);
      state.exRunning = false;
    } else {
      if (state.exSec <= 0) state.exSec = 120;
      state.exRunning = true;
      state.exHandle = setInterval(() => {
        state.exSec = Math.max(0, state.exSec - 1);
        const clk = document.getElementById('exClock');
        if (clk) clk.textContent = fmtTime(state.exSec);
        if (state.exSec === 0) {
          clearInterval(state.exHandle);
          state.exRunning = false;
          const btn = document.getElementById('exToggle');
          if (btn) btn.textContent = 'Done!';
        }
      }, 1000);
    }
    const btn = document.getElementById('exToggle');
    if (btn) btn.textContent = state.exRunning ? 'Pause' : 'Start 2:00';
  }

  function resetExerciseTimer() {
    clearInterval(state.exHandle);
    state.exRunning = false;
    state.exSec = 120;
    const clk = document.getElementById('exClock');
    if (clk) clk.textContent = fmtTime(state.exSec);
    const btn = document.getElementById('exToggle');
    if (btn) btn.textContent = 'Start 2:00';
  }

  function toggleMasterTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerHandle = setInterval(() => {
        state.elapsedSec += 1;
        els.tpTimer.textContent = `⏱ ${fmtTime(state.elapsedSec)}`;
      }, 1000);
    }
    els.tpTimer.title = state.timerRunning ? 'Running (click to pause, double-click to reset)' : 'Paused (click to start, double-click to reset)';
  }

  function applyTeleprompterState() {
    els.tp.classList.toggle('is-open', state.tpOpen);
    els.tp.dataset.pos = state.tpPos;
    els.tpBody.style.setProperty('--tp-size', `${state.tpSize}px`);
    els.btnTp?.classList.toggle('is-on', state.tpOpen);
    els.tpPosBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tpPos === state.tpPos));
    try {
      localStorage.setItem('cb_tp_pos', state.tpPos);
      localStorage.setItem('cb_tp_size', String(state.tpSize));
    } catch (_) {}
  }

  function toggleTeleprompter(forceVal) {
    if (isPresenterWindow) return;
    state.tpOpen = typeof forceVal === 'boolean' ? forceVal : !state.tpOpen;
    applyTeleprompterState();
  }

  function applySlideDOM() {
    const activeSlide = slides[state.slideIdx];
    const maxSteps = getMaxSteps(activeSlide);

    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === state.slideIdx);
      s.classList.toggle('is-past', i < state.slideIdx);
      s.setAttribute('aria-hidden', i === state.slideIdx ? 'false' : 'true');
    });

    // Apply click-reveal steps inside active slide
    activeSlide.querySelectorAll('.step-reveal').forEach((el) => {
      const req = Number(el.dataset.revealStep || 1);
      el.classList.toggle('is-shown', state.stepIdx >= req);
    });

    // Special Slide 19 winner ring on reveal
    if (activeSlide.dataset.slide === '19') {
      const opt1 = activeSlide.querySelector('[data-hook-opt="1"]');
      opt1?.classList.toggle('is-winner', state.stepIdx >= 1);
    }

    // Update counter, progress hairline, step indicator
    const pct = ((state.slideIdx + 1) / totalSlides) * 100;
    if (els.progress) els.progress.style.width = `${pct.toFixed(2)}%`;
    if (els.dockCounter) els.dockCounter.textContent = `${pad2(state.slideIdx + 1)} / ${pad2(totalSlides)}`;

    if (els.dockStepBadge) {
      if (maxSteps > 1) {
        els.dockStepBadge.textContent = state.stepIdx === 0 ? 'Click to reveal' : 'Revealed';
        els.dockStepBadge.classList.add('is-visible');
      } else {
        els.dockStepBadge.classList.remove('is-visible');
      }
    }

    // Update URL hash softly
    if (!isPresenterWindow) {
      const targetHash = `#${state.slideIdx + 1}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, '', targetHash);
      }
    }

    syncOverviewActive();
    renderTeleprompter();
  }

  function goTo(slideIdx, stepIdx = 0, fromSync = false) {
    const clampedSlide = Math.max(0, Math.min(totalSlides - 1, slideIdx));
    const maxSteps = getMaxSteps(slides[clampedSlide]);
    const clampedStep = Math.max(0, Math.min(maxSteps - 1, stepIdx));
    state.slideIdx = clampedSlide;
    state.stepIdx = clampedStep;
    applySlideDOM();
    if (!fromSync) broadcastState();
  }

  function next() {
    const maxSteps = getMaxSteps(slides[state.slideIdx]);
    if (state.stepIdx < maxSteps - 1) {
      goTo(state.slideIdx, state.stepIdx + 1);
    } else if (state.slideIdx < totalSlides - 1) {
      goTo(state.slideIdx + 1, 0);
    }
  }

  function prev() {
    if (state.stepIdx > 0) {
      goTo(state.slideIdx, state.stepIdx - 1);
    } else if (state.slideIdx > 0) {
      const prevMax = getMaxSteps(slides[state.slideIdx - 1]);
      goTo(state.slideIdx - 1, prevMax - 1);
    }
  }

  // Overview Grid
  function buildOverview() {
    const frag = document.createDocumentFragment();
    scriptData.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'overview-item';
      btn.dataset.idx = idx;
      btn.innerHTML = `
        <div class="overview-num"><span>SLIDE ${pad2(item.slide)}</span><span>${item.time}</span></div>
        <div class="overview-title">${item.title}</div>
      `;
      btn.addEventListener('click', () => {
        goTo(idx, 0);
        toggleOverview(false);
      });
      frag.appendChild(btn);
    });
    els.overviewGrid.appendChild(frag);
  }

  function syncOverviewActive() {
    els.overviewGrid?.querySelectorAll('.overview-item').forEach((el) => {
      el.classList.toggle('is-current', Number(el.dataset.idx) === state.slideIdx);
    });
  }

  function toggleOverview(forceVal) {
    state.overviewOpen = typeof forceVal === 'boolean' ? forceVal : !state.overviewOpen;
    els.overviewModal.classList.toggle('is-open', state.overviewOpen);
  }

  // Auto-hide bottom dock so screen share is completely clean
  function wakeDock() {
    if (state.dockPinnedHidden || isPresenterWindow) return;
    els.dock?.classList.remove('is-hidden');
    clearTimeout(state.idleTimer);
    state.idleTimer = setTimeout(() => {
      if (!els.dock?.matches(':hover')) {
        els.dock?.classList.add('is-hidden');
      }
    }, 2400);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // Bind UI Controls
  els.btnPrev?.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
  els.btnNext?.addEventListener('click', (e) => { e.stopPropagation(); next(); });
  els.btnTp?.addEventListener('click', (e) => { e.stopPropagation(); toggleTeleprompter(); });
  els.btnOverview?.addEventListener('click', (e) => { e.stopPropagation(); toggleOverview(); });
  els.btnFs?.addEventListener('click', (e) => { e.stopPropagation(); toggleFullscreen(); });
  els.overviewClose?.addEventListener('click', () => toggleOverview(false));

  els.tpClose?.addEventListener('click', () => toggleTeleprompter(false));
  els.tpFontMinus?.addEventListener('click', () => {
    state.tpSize = Math.max(13, state.tpSize - 2);
    applyTeleprompterState();
  });
  els.tpFontPlus?.addEventListener('click', () => {
    state.tpSize = Math.min(28, state.tpSize + 2);
    applyTeleprompterState();
  });
  els.tpPosBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tpPos = btn.dataset.tpPos;
      applyTeleprompterState();
    });
  });
  els.tpTimer?.addEventListener('click', toggleMasterTimer);
  els.tpTimer?.addEventListener('dblclick', () => {
    clearInterval(state.timerHandle);
    state.timerRunning = false;
    state.elapsedSec = 0;
    els.tpTimer.textContent = '⏱ 00:00';
  });
  els.tpPopout?.addEventListener('click', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('presenter', '1');
    window.open(url.toString(), 'cb-teleprompter', 'width=520,height=740,menubar=no,toolbar=no,location=no');
    toggleTeleprompter(false);
  });

  // Clicking the slide canvas advances smoothly
  els.stage?.addEventListener('click', (e) => {
    if (e.target.closest('button, a, .teleprompter, .deck-dock')) return;
    next();
  });

  // Keyboard Controls
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key;
    const lower = key.toLowerCase();

    if (lower === 'p') {
      e.preventDefault();
      toggleTeleprompter();
      return;
    }
    if (key === 'Escape') {
      if (state.overviewOpen) { toggleOverview(false); return; }
      if (state.tpOpen && !isPresenterWindow) { toggleTeleprompter(false); return; }
      return;
    }
    if (lower === 'g') {
      e.preventDefault();
      toggleOverview();
      return;
    }
    if (lower === 'f') {
      e.preventDefault();
      toggleFullscreen();
      return;
    }
    if (lower === 'h') {
      e.preventDefault();
      state.dockPinnedHidden = !state.dockPinnedHidden;
      els.dock?.classList.toggle('is-hidden', state.dockPinnedHidden);
      return;
    }
    if (lower === 't' && state.tpOpen) {
      e.preventDefault();
      toggleMasterTimer();
      return;
    }

    if (state.overviewOpen) return;

    if (key === 'ArrowRight' || key === ' ' || key === 'Enter') {
      e.preventDefault();
      next();
    } else if (key === 'ArrowLeft' || key === 'Backspace') {
      e.preventDefault();
      prev();
    } else if (key === 'PageDown' || key === 'ArrowDown') {
      e.preventDefault();
      goTo(state.slideIdx + 1, 0);
    } else if (key === 'PageUp' || key === 'ArrowUp') {
      e.preventDefault();
      goTo(state.slideIdx - 1, 0);
    } else if (key === 'Home') {
      e.preventDefault();
      goTo(0, 0);
    } else if (key === 'End') {
      e.preventDefault();
      goTo(totalSlides - 1, 0);
    }
  });

  // Touch swipe support
  let touchX = null;
  window.addEventListener('touchstart', (e) => {
    if (e.target.closest('.teleprompter, .overview-modal')) return;
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) next();
      else prev();
    }
  }, { passive: true });

  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', updateStageScale);
  window.addEventListener('mousemove', wakeDock, { passive: true });
  window.addEventListener('hashchange', () => {
    const h = Number((window.location.hash || '').replace('#', ''));
    if (h >= 1 && h <= totalSlides && h - 1 !== state.slideIdx) {
      goTo(h - 1, 0, true);
    }
  });

  // Init
  buildOverview();
  updateStageScale();
  applyTeleprompterState();

  const initialHash = Number((window.location.hash || '').replace('#', ''));
  const startIdx = initialHash >= 1 && initialHash <= totalSlides ? initialHash - 1 : 0;
  goTo(startIdx, 0, true);
  wakeDock();
})();
