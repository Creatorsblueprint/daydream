/**
 * DAYDREAM × ADAM GLOBAL — Presentation State Engine
 * Handles responsive 16:9 canvas scaling, multi-state storytelling progression,
 * presenter-controlled media playback, keyboard shortcuts, and offline fallbacks.
 */
(() => {
  const state = {
    slideIdx: 0,
    subIdx: 0,
    slides: [],
    indexOpen: false,
    idleTimer: null,
  };

  const els = {
    stage: document.getElementById('deck-stage'),
    chrome: document.getElementById('deck-chrome'),
    progressFill: document.getElementById('deck-progress-fill'),
    counterLabel: document.getElementById('chrome-slide-label'),
    stateLabel: document.getElementById('chrome-state-label'),
    pipsWrap: document.getElementById('chrome-state-pips'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnPlayPause: document.getElementById('btn-play-pause'),
    btnReplay: document.getElementById('btn-replay'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnIndex: document.getElementById('btn-index'),
    indexModal: document.getElementById('slide-index-modal'),
    indexGrid: document.getElementById('slide-index-grid'),
    indexClose: document.getElementById('index-close'),
  };

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatAed(val) {
    return `AED ${val.toLocaleString('en-US')}`;
  }

  function updateStageScale() {
    if (!els.stage) return;
    const isFull = Boolean(document.fullscreenElement);
    const padW = isFull ? 24 : 36;
    const padH = isFull ? 76 : 92;
    const scaleX = (window.innerWidth - padW) / 1600;
    const scaleY = (window.innerHeight - padH) / 900;
    const scale = Math.max(0.25, Math.min(scaleX, scaleY));
    document.documentElement.style.setProperty('--stage-scale', scale.toFixed(4));
  }

  function getMaxStatesForSlide(slideEl) {
    const raw = slideEl.dataset.states;
    return Math.max(1, Number(raw || 1));
  }

  function getActiveVideosInSlide(slideEl, activeSubIdx) {
    const candidates = Array.from(slideEl.querySelectorAll('video[data-src]'));
    return candidates.filter((v) => {
      const stateOwner = v.closest('[data-state]');
      if (stateOwner) {
        const list = stateOwner.dataset.state.split(',').map((s) => Number(s.trim()));
        if (!list.includes(activeSubIdx)) return false;
      }
      const modeOwner = v.closest('[data-mode-panel]');
      if (modeOwner && !modeOwner.classList.contains('is-active')) {
        return false;
      }
      const tabOwner = v.closest('.existing-panel, .pathway-subpane');
      if (tabOwner && !tabOwner.classList.contains('is-active')) {
        return false;
      }
      return true;
    });
  }

  function hydrateVideo(video) {
    if (!video.getAttribute('src') && video.dataset.src) {
      video.setAttribute('src', video.dataset.src);
      video.load();
    }
  }

  function pauseAndResetVideo(video) {
    try {
      if (!video.paused) video.pause();
      video.closest('.device-screen-media')?.classList.add('is-paused');
    } catch (_) {
      // Ignore uninitialized media element pause
    }
  }

  function syncMediaPlayback() {
    const allVideos = Array.from(document.querySelectorAll('video[data-src]'));
    const activeSlide = state.slides[state.slideIdx];
    const activeSet = new Set(getActiveVideosInSlide(activeSlide, state.subIdx));

    // Pause everything not active right now
    allVideos.forEach((v) => {
      if (!activeSet.has(v)) {
        pauseAndResetVideo(v);
      }
    });

    // Hydrate & play active slide/state video(s)
    activeSet.forEach((v) => {
      hydrateVideo(v);
      const wrap = v.closest('.device-screen-media');
      wrap?.classList.remove('is-paused');
      v.currentTime = 0;
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          wrap?.classList.add('is-paused');
        });
      }
    });

    // Gently pre-warm next state video on current slide for instant transitions
    const nextSub = state.subIdx + 1;
    if (nextSub < getMaxStatesForSlide(activeSlide)) {
      getActiveVideosInSlide(activeSlide, nextSub).forEach((v) => {
        if (!v.getAttribute('src') && v.dataset.src) {
          v.preload = 'metadata';
          hydrateVideo(v);
        }
      });
    }

    updatePlayPauseIcon();
  }

  function updatePlayPauseIcon() {
    const activeSlide = state.slides[state.slideIdx];
    const vids = getActiveVideosInSlide(activeSlide, state.subIdx);
    const hasVideo = vids.length > 0;
    els.btnPlayPause.disabled = !hasVideo;
    els.btnReplay.disabled = !hasVideo;

    if (!hasVideo) {
      els.btnPlayPause.dataset.playing = 'false';
      els.btnPlayPause.title = 'No active demonstration video';
    } else {
      const isPlaying = vids.some((v) => !v.paused && !v.ended);
      els.btnPlayPause.dataset.playing = isPlaying ? 'true' : 'false';
      els.btnPlayPause.title = isPlaying ? 'Pause video (Space)' : 'Play video (Space)';
      els.btnPlayPause.innerHTML = isPlaying
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7,5 19,12 7,19"/></svg>';
    }
  }

  function applySlideStateDOM() {
    const activeSlide = state.slides[state.slideIdx];
    const totalStates = getMaxStatesForSlide(activeSlide);

    // Update main slide visibility
    state.slides.forEach((s, idx) => {
      s.classList.toggle('is-active', idx === state.slideIdx);
      s.classList.toggle('is-past', idx < state.slideIdx);
      s.setAttribute('aria-hidden', idx === state.slideIdx ? 'false' : 'true');
    });

    // Sync [data-state] panes and buttons inside active slide
    activeSlide.querySelectorAll('[data-state]').forEach((node) => {
      const list = node.dataset.state.split(',').map((s) => Number(s.trim()));
      node.classList.toggle('is-active', list.includes(state.subIdx));
    });

    activeSlide.querySelectorAll('[data-state-trigger]').forEach((btn) => {
      const target = Number(btn.dataset.stateTrigger);
      btn.classList.toggle('is-active', target === state.subIdx);
      btn.setAttribute('aria-selected', target === state.subIdx ? 'true' : 'false');
    });

    // Special Slide 03 journey highlight cue
    if (activeSlide.dataset.slide === '3') {
      const before = activeSlide.querySelector('.journey-track--before');
      const after = activeSlide.querySelector('.journey-track--after');
      if (before && after) {
        before.classList.toggle('is-dimmed', state.subIdx === 1);
        after.classList.toggle('is-dimmed', state.subIdx === 0);
        after.classList.toggle('is-highlighted', state.subIdx === 1);
      }
    }

    // Special Slide 12 numerical tween & standard-price strike on state 2 (90,000 -> 81,000)
    if (activeSlide.dataset.slide === '12') {
      const stdPrice = activeSlide.querySelector('#standard-price-display');
      stdPrice?.classList.toggle('offer-tier__num--struck', state.subIdx >= 2);
      if (state.subIdx === 2) {
        animateInvestmentNumber(activeSlide.querySelector('#final-offer-amount'), 90000, 81000, 720);
      }
    }

    // Update top-right slide counter & bottom progress hairline
    const pct = ((state.slideIdx + 1) / state.slides.length) * 100;
    els.progressFill.style.width = `${pct}%`;
    els.counterLabel.textContent = `${pad2(state.slideIdx + 1)} / ${pad2(state.slides.length)}`;
    els.stateLabel.textContent =
      totalStates > 1 ? `Step ${state.subIdx + 1}/${totalStates}` : 'Single view';

    // Update internal state pips
    els.pipsWrap.innerHTML = '';
    for (let i = 0; i < totalStates; i++) {
      const pip = document.createElement('button');
      pip.type = 'button';
      pip.className = `chrome-pip ${
        i === state.subIdx ? 'is-active' : i < state.subIdx ? 'is-done' : ''
      }`;
      pip.title = `Step ${i + 1} of ${totalStates}`;
      pip.addEventListener('click', () => goTo(state.slideIdx, i));
      els.pipsWrap.appendChild(pip);
    }

    els.btnPrev.disabled = state.slideIdx === 0 && state.subIdx === 0;
    els.btnNext.disabled =
      state.slideIdx === state.slides.length - 1 && state.subIdx === totalStates - 1;

    syncIndexCards();
    syncMediaPlayback();
  }

  function animateInvestmentNumber(el, from, to, dur) {
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = to.toLocaleString('en-US');
      return;
    }
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const current = Math.round(from + (to - from) * ease);
      el.textContent = current.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = to.toLocaleString('en-US');
    };
    requestAnimationFrame(tick);
  }

  function goTo(targetSlideIdx, targetSubIdx = 0) {
    const clampedSlide = Math.max(0, Math.min(state.slides.length - 1, targetSlideIdx));
    const maxSub = getMaxStatesForSlide(state.slides[clampedSlide]);
    const clampedSub = Math.max(0, Math.min(maxSub - 1, targetSubIdx));
    state.slideIdx = clampedSlide;
    state.subIdx = clampedSub;
    applySlideStateDOM();
  }

  function stepNext() {
    const maxSub = getMaxStatesForSlide(state.slides[state.slideIdx]);
    if (state.subIdx < maxSub - 1) {
      goTo(state.slideIdx, state.subIdx + 1);
    } else if (state.slideIdx < state.slides.length - 1) {
      goTo(state.slideIdx + 1, 0);
    }
  }

  function stepPrev() {
    if (state.subIdx > 0) {
      goTo(state.slideIdx, state.subIdx - 1);
    } else if (state.slideIdx > 0) {
      const prevSlide = state.slides[state.slideIdx - 1];
      goTo(state.slideIdx - 1, getMaxStatesForSlide(prevSlide) - 1);
    }
  }

  function nextMainSlide() {
    if (state.slideIdx < state.slides.length - 1) {
      goTo(state.slideIdx + 1, 0);
    }
  }

  function prevMainSlide() {
    if (state.slideIdx > 0) {
      goTo(state.slideIdx - 1, 0);
    }
  }

  function togglePlayPause() {
    const activeSlide = state.slides[state.slideIdx];
    const vids = getActiveVideosInSlide(activeSlide, state.subIdx);
    if (vids.length === 0) return;

    const anyPlaying = vids.some((v) => !v.paused && !v.ended);
    vids.forEach((v) => {
      hydrateVideo(v);
      const wrap = v.closest('.device-screen-media');
      if (anyPlaying) {
        v.pause();
        wrap?.classList.add('is-paused');
      } else {
        if (v.ended) v.currentTime = 0;
        wrap?.classList.remove('is-paused');
        v.play().catch(() => {});
      }
    });
    updatePlayPauseIcon();
  }

  function replayActiveVideo() {
    const activeSlide = state.slides[state.slideIdx];
    const vids = getActiveVideosInSlide(activeSlide, state.subIdx);
    vids.forEach((v) => {
      hydrateVideo(v);
      v.closest('.device-screen-media')?.classList.remove('is-paused');
      v.currentTime = 0;
      v.play().catch(() => {});
    });
    updatePlayPauseIcon();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function toggleIndexModal(forceState) {
    state.indexOpen = typeof forceState === 'boolean' ? forceState : !state.indexOpen;
    els.indexModal.classList.toggle('is-open', state.indexOpen);
  }

  function syncIndexCards() {
    if (!els.indexGrid) return;
    els.indexGrid.querySelectorAll('.slide-index-card').forEach((card, idx) => {
      card.classList.toggle('is-current', idx === state.slideIdx);
    });
  }

  function buildSlideIndexGrid() {
    if (!els.indexGrid || !window.PROPOSAL_DATA) return;
    els.indexGrid.innerHTML = '';
    window.PROPOSAL_DATA.slides.forEach((s, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'slide-index-card';
      card.innerHTML = `<span>SLIDE ${pad2(s.id)}</span><strong>${s.title}</strong>`;
      card.addEventListener('click', () => {
        toggleIndexModal(false);
        goTo(idx, 0);
      });
      els.indexGrid.appendChild(card);
    });
  }

  function renderScopeDeliverables() {
    const tbody = document.getElementById('scope-table-body');
    const detailWrap = document.getElementById('deliverable-detail-panel');
    if (!tbody || !detailWrap || !window.PROPOSAL_DATA) return;

    const { deliverables } = window.PROPOSAL_DATA.commercial;
    let selectedIndex = 0;

    const renderDetail = (idx) => {
      selectedIndex = idx;
      const d = deliverables[idx];
      tbody.querySelectorAll('.scope-row').forEach((row, rIdx) => {
        row.classList.toggle('is-selected', rIdx === idx);
      });
      detailWrap.innerHTML = `
        <span class="deliverable-detail-panel__num">Deliverable ${d.num}</span>
        <h3 class="deliverable-detail-panel__title">${d.title}</h3>
        <div class="deliverable-detail-panel__price">${formatAed(d.amount)}</div>
        <ul class="deliverable-detail-panel__list">
          ${d.includes.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <p class="deliverable-detail-panel__note">${d.note}</p>
      `;
    };

    tbody.innerHTML = '';
    deliverables.forEach((d, idx) => {
      const tr = document.createElement('tr');
      tr.className = `scope-row ${idx === 0 ? 'is-selected' : ''}`;
      tr.tabIndex = 0;
      tr.innerHTML = `
        <td class="scope-row__num">${d.num}</td>
        <td>
          <span class="scope-row__title">${d.title}</span>
          <span class="scope-row__summary">${d.shortSummary}</span>
        </td>
        <td class="scope-row__amount">${formatAed(d.amount)}</td>
      `;
      tr.addEventListener('click', () => renderDetail(idx));
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          renderDetail(idx);
        }
      });
      tbody.appendChild(tr);
    });

    renderDetail(selectedIndex);
  }

  function wireInternalInteractions() {
    // State trigger buttons inside slides
    document.querySelectorAll('[data-state-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slideEl = btn.closest('.slide');
        const sIdx = state.slides.indexOf(slideEl);
        if (sIdx !== -1) {
          goTo(sIdx, Number(btn.dataset.stateTrigger));
        }
      });
    });

    // Desktop / Mobile toggle pills inside slides
    document.querySelectorAll('[data-mode-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scope = btn.closest('[data-mode-scope]') || btn.closest('.slide');
        if (!scope) return;
        const targetMode = btn.dataset.modeSwitch;
        scope.querySelectorAll('[data-mode-switch]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.modeSwitch === targetMode);
        });
        scope.querySelectorAll('[data-mode-panel]').forEach((panel) => {
          panel.classList.toggle('is-active', panel.dataset.modePanel === targetMode);
        });
        syncMediaPlayback();
      });
    });

    // Existing screenshot sub-tabs on Slide 02
    document.querySelectorAll('[data-existing-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slideEl = btn.closest('.slide');
        const target = btn.dataset.existingTab;
        slideEl.querySelectorAll('[data-existing-tab]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.existingTab === target);
        });
        slideEl.querySelectorAll('[data-existing-panel]').forEach((p) => {
          p.classList.toggle('is-active', p.dataset.existingPanel === target);
        });
      });
    });

    // Pathway sub-clips switcher inside Mobile Hero (Slide 04 State 5)
    document.querySelectorAll('[data-mob-clip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slideEl = btn.closest('.slide');
        const vid = slideEl.querySelector('#slide04-mobile-video');
        if (!vid) return;
        slideEl.querySelectorAll('[data-mob-clip]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        vid.setAttribute('src', btn.dataset.mobClip);
        vid.load();
        vid.play().catch(() => {});
      });
    });

    // Per-video Replay chip & Video ended event UI sync
    document.querySelectorAll('.video-replay-chip').forEach((chip) => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const vid = chip.closest('.device-screen-media')?.querySelector('video');
        if (!vid) return;
        hydrateVideo(vid);
        vid.currentTime = 0;
        vid.closest('.device-screen-media')?.classList.remove('is-paused');
        vid.play().catch(() => {});
        updatePlayPauseIcon();
      });
    });

    document.querySelectorAll('video[data-src]').forEach((vid) => {
      vid.addEventListener('play', updatePlayPauseIcon);
      vid.addEventListener('pause', updatePlayPauseIcon);
      vid.addEventListener('ended', () => {
        vid.closest('.device-screen-media')?.classList.add('is-paused');
        updatePlayPauseIcon();
      });
      vid.addEventListener('error', () => {
        vid.closest('.device-screen-media')?.classList.add('is-paused');
        updatePlayPauseIcon();
      });
    });
  }

  function handleKeydown(e) {
    // Prevent shortcuts from firing when user types inside interactive form controls
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) {
      return;
    }

    if (e.key === 'Escape') {
      if (state.indexOpen) { toggleIndexModal(false); return; }
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        stepNext();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        stepPrev();
        break;
      case 'PageDown':
        e.preventDefault();
        nextMainSlide();
        break;
      case 'PageUp':
        e.preventDefault();
        prevMainSlide();
        break;
      case ' ':
        // Allow Space inside table rows or interactive buttons if focused explicitly unless not focused on a video control
        if (tag === 'BUTTON' || tag === 'TR') return;
        e.preventDefault();
        togglePlayPause();
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        replayActiveVideo();
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      case 'g':
      case 'G':
        e.preventDefault();
        toggleIndexModal();
        break;
    }
  }

  function init() {
    state.slides = Array.from(document.querySelectorAll('.slide[data-slide]'));
    updateStageScale();
    window.addEventListener('resize', updateStageScale);
    document.addEventListener('fullscreenchange', updateStageScale);
    document.addEventListener('keydown', handleKeydown);

    els.btnPrev?.addEventListener('click', stepPrev);
    els.btnNext?.addEventListener('click', stepNext);

    // Touch swipe navigation for mobile
    if (els.stage) {
      let touchStartX = 0;
      let touchStartY = 0;
      els.stage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      els.stage.addEventListener('touchend', (e) => {
        if (e.changedTouches.length !== 1 || state.indexOpen) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) stepNext();
          else stepPrev();
        }
      }, { passive: true });
    }
    els.btnPlayPause?.addEventListener('click', togglePlayPause);
    els.btnReplay?.addEventListener('click', replayActiveVideo);
    els.btnFullscreen?.addEventListener('click', toggleFullscreen);
    els.btnIndex?.addEventListener('click', () => toggleIndexModal());
    els.indexClose?.addEventListener('click', () => toggleIndexModal(false));

    buildSlideIndexGrid();
    renderScopeDeliverables();
    wireInternalInteractions();
    goTo(0, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
