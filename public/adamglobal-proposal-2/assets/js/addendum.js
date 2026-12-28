/**
 * DAYDREAM × ADAM GLOBAL — Proposal 2 (Technical & Commercial Addendum)
 * Responsive 16:9 engine + Pricing Self-Check + Live-Synced Presenter Teleprompter.
 */
(() => {
  const SLIDE_TITLES = [
    'Technical & Commercial Addendum',
    'Architecture: Hybrid WordPress vs. Headless Next.js',
    'Security Architecture & Zoho Hardening',
    'Calculator Data Flow & Estimate Ranges',
    'All 6 Individual Calculators & Advisory Tools',
    '12 Core Templates Powering 100+ Pages',
    'Phase 1 Investment (AED 39K) & Optional Phase 2',
  ];

  const SPEAKER_SCRIPTS = [
    [
      '<strong>Quick opener:</strong> Thanks for jumping on. Since we already showed the design and prototype last call, we kept this short and straight to the technical side.',
      '<strong>Four things today:</strong> Why Hybrid WordPress over Next.js, how we secure the site and Zoho, how all six calculators work, and the revised AED 39K Phase 1 pricing.',
    ],
    [
      '<strong>Why not Headless Next.js:</strong> Running a separate Next.js frontend means two servers, losing WordPress live previews, breaking your Zoho and SEO plugins, and needing a React dev for basic edits.',
      '<strong>Why Hybrid WordPress wins:</strong> WordPress (PHP + MySQL) keeps your team in full control of the 12 templates and 100+ pages with zero retraining.',
      '<strong>Best of both worlds:</strong> Interactive pieces like the calculators run as clean, modern JS/React widgets inside WordPress. Fast, modern, zero lock-in.',
    ],
    [
      '<strong>1. WordPress core:</strong> Lightweight custom theme with minimal plugins, 2FA + role limits, firewall, staging, and daily backups. We disable <strong>XML-RPC</strong> (an old remote doorway bots brute-force) and <strong>file editing</strong> (stops raw code edits in wp-admin), plus add <strong>CSP/HSTS headers</strong> (forces HTTPS and blocks injected scripts).',
      '<strong>2. Calculators &amp; user data:</strong> Pricing stays server-side so nobody can inspect and scrape it. Nothing personal is saved until they opt in. Protected with <strong>CSRF Nonces</strong> (a one-time server ticket so fake outside sites can’t forge form submissions), spam checks, and rate limits.',
      '<strong>3. Zoho CRM &amp; Phase 2 AI:</strong> Week 1 audit of your existing Zoho plugin without breaking what works — keeping <strong>OAuth keys server-side</strong> over HTTPS. Phase 2 AI runs through a server proxy so API keys never touch the browser.',
    ],
    [
      '<strong>No fixed quotes upfront:</strong> We know UAE government and free-zone fees depend on exact activities and approvals.',
      '<strong>Easy team updates:</strong> Your team approves simple min–max AED ranges inside a protected WordPress admin table — editable in 2 minutes, no dev needed.',
      '<strong>How it converts:</strong> Visitor picks activity, visas, and setup type -> sees an indicative AED range with a disclaimer -> clicks <strong>Get Exact Setup Price</strong> straight to your advisors.',
    ],
    [
      '<strong>One shared engine, not 6 heavy plugins:</strong> All six tools run on one lightweight framework and one protected WP admin table.',
      '<strong>The 6 tools:</strong> 1) Setup Cost Estimator (AED range) · 2) Free Zone Recommender (top 2–3 zones) · 3) Activity &amp; Licence Finder · 4) Visa Cost Estimator (range + timeline) · 5) Mainland vs. Free Zone Assessment · 6) Corporate Tax &amp; Golden Visa eligibility checks.',
      '<strong>Zero risk:</strong> Every tool gives helpful guidance first, never a binding quote, and funnels warm leads straight to your team.',
    ],
    [
      '<strong>Fair call on the 100+ pages:</strong> Most pages share repeating structures, so we shouldn’t price 100 one-off custom builds.',
      '<strong>12 governed templates:</strong> Homepage, Pathways, Services, Free Zones, Calculators, Global Map, About, Insights, Contact, Legal — all bilingual EN/AR RTL.',
      '<strong>Result:</strong> Every existing SEO URL and 301 redirect stays safe, your team spins up new pages in minutes, and it drops the Phase 1 cost.',
    ],
    [
      '<strong>Phase 1 Final — AED 39,000:</strong> AED 44,000 revised standard minus AED 5,000 partnership credit. Covers full 12-template rebuild, EN/AR, security, Zoho audit, all 6 calculators, SEO, training, and 3 months care.',
      '<strong>Milestones (40 / 20 / 20 / 20):</strong> AED 15,600 kickoff, then three AED 7,800 payments (Design Sign-Off, Staging/UAT, Go-Live).',
      '<strong>Optional Phase 2 (+AED 12,500):</strong> ADAM AI (RAG) + deep page-contextual Zoho lead routing plugs straight in anytime later without reworking Phase 1.',
    ],
  ];

  // Expose scripts globally so standalone teleprompter.html can share them too
  window.ADAM_P2_SLIDES = SLIDE_TITLES;
  window.ADAM_P2_SCRIPTS = SPEAKER_SCRIPTS;

  const PRICING = {
    phase1Standard: 44000,
    partnershipCredit: 5000,
    phase1Final: 39000,
    phase2Standard: 14000,
    phase2Bundle: 12500,
    phase1Items: [
      { num: '01', name: 'Discovery, Technical & Security Audit (Zoho + 100+ Pages)', old: 7000, revised: 4000 },
      { num: '02', name: 'UI/UX Design System & Prototype Direction (~12 Templates)', old: 13000, revised: 7500 },
      { num: '03', name: 'WordPress Block Theme, EN/AR RTL & Security Hardening', old: 19000, revised: 11500 },
      { num: '04', name: 'Template-Mapped Content Migration & 301 Redirects', old: 11000, revised: 5500 },
      { num: '05', name: 'Range-Based Advisory Calculators (Server-Side Matrix)', old: 13000, revised: 7500 },
      { num: '06', name: 'Technical SEO, AEO, Schema & GA4 Conversion Setup', old: 6000, revised: 4500 },
      { num: '07', name: 'Security QA, Cross-Device UAT, Training & 3-Month Support', old: 5000, revised: 3500 },
    ],
    phase2Items: [
      { num: 'P2-A', name: 'ADAM AI Grounded RAG System (Server Proxy & Knowledge Base)', amount: 9000 },
      { num: 'P2-B', name: 'Page-Contextual Lead System & Deep Zoho CRM Routing', amount: 5000 },
    ],
  };

  // Commercial math self-check
  const sumPhase1 = PRICING.phase1Items.reduce((acc, i) => acc + i.revised, 0);
  if (sumPhase1 !== PRICING.phase1Standard || sumPhase1 - PRICING.partnershipCredit !== PRICING.phase1Final) {
    throw new Error(`Phase 1 pricing mismatch: sum=${sumPhase1}`);
  }
  const sumPhase2 = PRICING.phase2Items.reduce((acc, i) => acc + i.amount, 0);
  if (sumPhase2 !== PRICING.phase2Standard) {
    throw new Error(`Phase 2 pricing mismatch: sum=${sumPhase2}`);
  }

  // Only run deck controller on the main deck page
  const stage = document.getElementById('deck-stage');
  if (!stage) return;

  let currentSlide = 0;
  let teleprompterWin = null;
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressFill = document.getElementById('deck-progress-fill');
  const slideLabel = document.getElementById('chrome-slide-label');
  const pipsWrap = document.getElementById('chrome-pips');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnIndex = document.getElementById('btn-index');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnTeleprompter = document.getElementById('btn-teleprompter');
  const indexModal = document.getElementById('slide-index-modal');
  const indexGrid = document.getElementById('slide-index-grid');
  const indexClose = document.getElementById('index-close');

  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('adam-p2-teleprompter') : null;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function updateScale() {
    if (!stage || window.innerWidth <= 960) return;
    const isFull = Boolean(document.fullscreenElement);
    const padW = isFull ? 24 : 36;
    const padH = isFull ? 76 : 92;
    const scaleX = (window.innerWidth - padW) / 1600;
    const scaleY = (window.innerHeight - padH) / 900;
    const scale = Math.max(0.25, Math.min(scaleX, scaleY));
    document.documentElement.style.setProperty('--stage-scale', scale.toFixed(4));
  }

  function renderPricingTable() {
    const tbody = document.getElementById('revised-scope-body');
    if (tbody) {
      tbody.innerHTML =
        PRICING.phase1Items
          .map(
            (item) => `
      <tr>
        <td style="font-family:var(--font-display);font-weight:700;color:#6b99ff;">${item.num}</td>
        <td>${item.name}</td>
        <td class="old-price">AED ${item.old.toLocaleString('en-US')}</td>
        <td class="new-price">AED ${item.revised.toLocaleString('en-US')}</td>
      </tr>`
          )
          .join('') +
        `<tr class="total-row">
        <td></td>
        <td>Phase 1 Standard Subtotal (Before Partnership Credit)</td>
        <td class="old-price">AED 74,000</td>
        <td class="new-price">AED ${PRICING.phase1Standard.toLocaleString('en-US')}</td>
      </tr>`;
    }

    const p2Body = document.getElementById('phase2-scope-body');
    if (p2Body) {
      p2Body.innerHTML = PRICING.phase2Items
        .map(
          (item) => `
      <tr>
        <td style="font-family:var(--font-display);font-weight:700;color:#34d399;white-space:nowrap;">${item.num}</td>
        <td>${item.name}</td>
        <td class="new-price">AED ${item.amount.toLocaleString('en-US')}</td>
      </tr>`
        )
        .join('');
    }
  }

  function openTeleprompterPopup() {
    try {
      localStorage.setItem('adam-p2-slide', String(currentSlide));
    } catch {
      // Ignore storage restrictions
    }
    const w = 780;
    const h = 360;
    const dualLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
    const dualTop = window.screenTop !== undefined ? window.screenTop : window.screenY;
    const availW = window.screen.availWidth || window.innerWidth;
    const left = Math.max(0, Math.round(dualLeft + (availW - w) / 2));
    const top = Math.max(0, Math.round(dualTop + 4));

    if (teleprompterWin && !teleprompterWin.closed) {
      teleprompterWin.focus();
      return;
    }
    teleprompterWin = window.open(
      'teleprompter.html',
      'adamP2Teleprompter',
      `popup=yes,width=${w},height=${h},left=${left},top=${top},menubar=no,toolbar=no,location=no,status=no`
    );
  }

  function renderIndex() {
    if (!indexGrid) return;
    indexGrid.innerHTML = SLIDE_TITLES.map(
      (title, idx) => `
      <button type="button" class="index-card ${idx === currentSlide ? 'is-current' : ''}" data-jump="${idx}">
        <span>SLIDE ${pad2(idx + 1)}</span>
        <strong>${title}</strong>
      </button>`
    ).join('');
    indexGrid.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goTo(Number(btn.dataset.jump));
        toggleIndex(false);
      });
    });
  }

  function goTo(index, broadcast = true) {
    currentSlide = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === currentSlide);
      s.setAttribute('aria-hidden', i === currentSlide ? 'false' : 'true');
    });

    if (progressFill) {
      progressFill.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
    }
    if (slideLabel) {
      slideLabel.textContent = `${pad2(currentSlide + 1)} / ${pad2(slides.length)}`;
    }
    if (btnPrev) btnPrev.disabled = currentSlide === 0;
    if (btnNext) btnNext.disabled = currentSlide === slides.length - 1;

    if (pipsWrap) {
      pipsWrap.innerHTML = '';
      slides.forEach((_, idx) => {
        const pip = document.createElement('button');
        pip.type = 'button';
        pip.className = `chrome-pip ${idx === currentSlide ? 'is-active' : ''}`;
        pip.title = `Slide ${idx + 1}: ${SLIDE_TITLES[idx] || ''}`;
        pip.addEventListener('click', () => goTo(idx));
        pipsWrap.appendChild(pip);
      });
    }

    if (window.innerWidth <= 960) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    renderIndex();

    if (broadcast) {
      try {
        localStorage.setItem('adam-p2-slide', String(currentSlide));
        channel?.postMessage({ type: 'slide', index: currentSlide });
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  function toggleIndex(force) {
    if (!indexModal) return;
    const open = typeof force === 'boolean' ? force : !indexModal.classList.contains('is-open');
    indexModal.classList.toggle('is-open', open);
  }

  btnPrev?.addEventListener('click', () => goTo(currentSlide - 1));
  btnNext?.addEventListener('click', () => goTo(currentSlide + 1));
  btnIndex?.addEventListener('click', () => toggleIndex());
  indexClose?.addEventListener('click', () => toggleIndex(false));
  indexModal?.addEventListener('click', (e) => {
    if (e.target === indexModal) toggleIndex(false);
  });

  btnTeleprompter?.addEventListener('click', openTeleprompterPopup);

  btnFullscreen?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  channel?.addEventListener('message', (ev) => {
    if (ev.data?.type === 'slide' && typeof ev.data.index === 'number') {
      goTo(ev.data.index, false);
    }
  });

  window.addEventListener('storage', (ev) => {
    if (ev.key === 'adam-p2-slide' && ev.newValue !== null) {
      goTo(Number(ev.newValue), false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleIndex(false);
      return;
    }
    if (indexModal?.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(currentSlide - 1);
    } else if (e.key === 'g' || e.key === 'G') {
      toggleIndex();
    } else if (e.key === 'p' || e.key === 'P' || e.key === 't' || e.key === 'T') {
      openTeleprompterPopup();
    } else if (e.key === 'f' || e.key === 'F') {
      btnFullscreen?.click();
    }
  });

  window.addEventListener('resize', updateScale);
  document.addEventListener('fullscreenchange', updateScale);

  renderPricingTable();
  updateScale();
  goTo(0);
})();
