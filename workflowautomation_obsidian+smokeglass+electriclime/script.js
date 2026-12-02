(() => {
  const header = document.getElementById('site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sticky header scroll state
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // 2. Scroll reveal observer
  const revealEls = [...document.querySelectorAll('.reveal')];
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    requestAnimationFrame(() => {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        }
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) io.observe(el);
    });
  }

  // 3. DAG Toolbar Zoom Controls
  const toolBtns = [...document.querySelectorAll('.tool-btn')];
  const dagCanvas = document.getElementById('dag-canvas');
  const zoomBadge = document.getElementById('dag-zoom-badge');

  toolBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const zoom = Number(btn.dataset.zoom || 100);
      toolBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (zoomBadge) zoomBadge.textContent = `${zoom}%`;
      if (dagCanvas && window.innerWidth > 640) {
        dagCanvas.style.transform = zoom === 100 ? '' : `scale(${zoom / 100})`;
      }
    });
  });

  // 4. Interactive DAG Test Trace Runner
  const runTestBtn = document.getElementById('run-test-btn');
  const dagRunState = document.getElementById('dag-run-state');
  const runsList = document.getElementById('dag-runs-list');
  const nodeTrigger = document.getElementById('node-trigger');
  const nodeCond = document.getElementById('node-cond');
  const nodeLog = document.getElementById('node-log');
  const nodeAsk = document.getElementById('node-ask');
  const branchTrue = document.getElementById('branch-true');
  const branchElse = document.getElementById('branch-else');
  const wires = {
    in: document.getElementById('wire-in'),
    true: document.getElementById('wire-true'),
    else: document.getElementById('wire-else'),
    condOut: document.getElementById('wire-cond-out'),
    logOut: document.getElementById('wire-log-out'),
    askIn: document.getElementById('wire-ask-in'),
  };

  let traceTimers = [];
  function clearDagHighlights() {
    [nodeTrigger, nodeCond, nodeLog, nodeAsk, branchTrue, branchElse].forEach((el) =>
      el?.classList.remove('is-active')
    );
    Object.values(wires).forEach((w) => w?.classList.remove('is-traced'));
  }

  function formatNowTime() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  if (runTestBtn) {
    runTestBtn.addEventListener('click', () => {
      traceTimers.forEach(clearTimeout);
      traceTimers = [];
      clearDagHighlights();

      runTestBtn.disabled = true;
      const stepDelay = reducedMotion ? 120 : 480;

      const steps = [
        () => {
          if (dagRunState) dagRunState.textContent = 'step 1/4 · stripe';
          nodeTrigger?.classList.add('is-active');
          wires.in?.classList.add('is-traced');
        },
        () => {
          if (dagRunState) dagRunState.textContent = 'step 2/4 · condition';
          branchTrue?.classList.add('is-active');
          wires.true?.classList.add('is-traced');
          nodeCond?.classList.add('is-active');
        },
        () => {
          if (dagRunState) dagRunState.textContent = 'step 3/4 · audit log';
          branchElse?.classList.add('is-active');
          wires.else?.classList.add('is-traced');
          nodeLog?.classList.add('is-active');
          wires.condOut?.classList.add('is-traced');
          wires.logOut?.classList.add('is-traced');
        },
        () => {
          if (dagRunState) dagRunState.textContent = 'step 4/4 · finance gate';
          wires.askIn?.classList.add('is-traced');
          nodeAsk?.classList.add('is-active');
        },
        () => {
          if (dagRunState) dagRunState.textContent = 'running';
          runTestBtn.disabled = false;
          if (runsList) {
            const ms = 118 + Math.floor(Math.random() * 24);
            const li = document.createElement('li');
            li.innerHTML = `
              <span class="run-dot" aria-hidden="true"></span>
              <span class="run-time">${formatNowTime()}</span>
              <span class="run-name">refunds over 5000 (test)</span>
              <span class="run-dur">${ms} ms</span>
            `;
            runsList.prepend(li);
            while (runsList.children.length > 3) {
              runsList.lastElementChild?.remove();
            }
          }
          setTimeout(clearDagHighlights, reducedMotion ? 200 : 1200);
        },
      ];

      steps.forEach((fn, idx) => {
        traceTimers.push(setTimeout(fn, idx * stepDelay));
      });
    });
  }

  // 5. Template Switcher (Section 01)
  const TEMPLATES = {
    refunds: {
      title: 'Refund escalation',
      source: 'stripe.charge.refunded',
      step1Title: 'Refund created',
      step1Sub: 'stripe webhook · verified signature',
      branchATag: 'if true',
      step2Title: 'Amount over 5000',
      step2Sub: 'pause & ping #finance-ops',
      branchBTag: 'else',
      step3Title: 'Log to warehouse',
      step3Sub: 'postgres.audit_refunds',
      step4Title: 'Ask finance',
      step4Sub: 'thread locked · 26 min median SLA',
      sla: 'Idempotency key: event_id + step_hash',
    },
    onboarding: {
      title: 'Customer onboarding',
      source: 'hubspot.deal.closed_won',
      step1Title: 'Contract signed',
      step1Sub: 'hubspot webhook · deal payload',
      branchATag: 'if enterprise',
      step2Title: 'Assign solutions lead',
      step2Sub: 'slack #enterprise-handoffs',
      branchBTag: 'else',
      step3Title: 'Provision workspace',
      step3Sub: 'linear.create_team + postgres',
      step4Title: 'Confirm kickoff ready',
      step4Sub: 'calendar invite sent on approval',
      sla: 'Idempotency key: deal_id + contract_rev',
    },
    payout: {
      title: 'Failed payout recovery',
      source: 'stripe.payout.failed',
      step1Title: 'Payout rejected',
      step1Sub: 'bank return code · ACH_R01',
      branchATag: 'if transient',
      step2Title: 'Schedule 2x retry',
      step2Sub: 'exponential backoff · 4h / 24h',
      branchBTag: 'else',
      step3Title: 'Freeze vendor ledger',
      step3Sub: 'postgres.payout_holds',
      step4Title: 'Page treasury on-call',
      step4Sub: 'pagerduty incident with JSON diff',
      sla: 'Idempotency key: payout_id + attempt_no',
    },
  };

  const tabs = [...document.querySelectorAll('.blueprint-tab')];
  function selectTemplate(key) {
    const data = TEMPLATES[key];
    if (!data) return;

    tabs.forEach((t) => {
      const active = t.dataset.template === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    const map = {
      'preview-title': data.title,
      'preview-trigger-source': data.source,
      'preview-step-1-title': data.step1Title,
      'preview-step-1-sub': data.step1Sub,
      'preview-branch-a-tag': data.branchATag,
      'preview-step-2-title': data.step2Title,
      'preview-step-2-sub': data.step2Sub,
      'preview-branch-b-tag': data.branchBTag,
      'preview-step-3-title': data.step3Title,
      'preview-step-3-sub': data.step3Sub,
      'preview-step-4-title': data.step4Title,
      'preview-step-4-sub': data.step4Sub,
      'preview-sla': data.sla,
    };

    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTemplate(tab.dataset.template));
    tab.addEventListener('keydown', (e) => {
      let next = index;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[next].focus();
      selectTemplate(tabs[next].dataset.template);
    });
  });

  // 6. Billing Interval Toggle & Plan Selection
  const billingBtns = [...document.querySelectorAll('.toggle-btn')];
  const priceAmounts = [...document.querySelectorAll('.price-amount')];
  const planSelectLinks = [...document.querySelectorAll('[data-select-plan]')];
  const selectedPlanNote = document.getElementById('selected-plan-note');

  let currentBilling = 'monthly';
  let currentPlan = 'Team';

  function updatePlanNote() {
    if (!selectedPlanNote) return;
    selectedPlanNote.textContent = `Plan: ${currentPlan} (${currentBilling} billing, 14-day trial)`;
  }

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBilling = btn.dataset.billing || 'monthly';
      billingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      priceAmounts.forEach((el) => {
        const val = currentBilling === 'annual' ? el.dataset.annual : el.dataset.monthly;
        el.textContent = `$${val}`;
      });
      updatePlanNote();
    });
  });

  planSelectLinks.forEach((link) => {
    link.addEventListener('click', () => {
      currentPlan = link.dataset.selectPlan || 'Team';
      updatePlanNote();
    });
  });

  // 7. Sandbox Form Validation & localStorage Persistence
  const STORAGE_KEY = 'relay_sandbox_workspace_v1';
  const sandboxForm = document.getElementById('sandbox-form');
  const emailInput = document.getElementById('work-email');
  const workspaceInput = document.getElementById('workspace-name');
  const sourceSelect = document.getElementById('primary-source');
  const emailError = document.getElementById('email-error');
  const workspaceError = document.getElementById('workspace-error');
  const confirmationEl = document.getElementById('sandbox-confirmation');
  const confirmTitle = document.getElementById('confirm-title');
  const confirmBody = document.getElementById('confirm-body');
  const resetSandboxBtn = document.getElementById('reset-sandbox-btn');

  function showConfirmation(data) {
    if (!sandboxForm || !confirmationEl) return;
    sandboxForm.hidden = true;
    confirmationEl.hidden = false;
    if (confirmTitle) confirmTitle.textContent = `${data.workspace}.relay.run is ready`;
    if (confirmBody) {
      confirmBody.textContent = `Provisioned on ${data.plan} (${data.billing}) with ${data.source} mock fixtures for ${data.email}.`;
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.email && parsed?.workspace) {
        showConfirmation(parsed);
      }
    }
  } catch {
    // Ignore storage restriction errors
  }

  if (sandboxForm) {
    sandboxForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const emailVal = (emailInput?.value || '').trim();
      const wsVal = (workspaceInput?.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (emailError) emailError.textContent = 'Enter a valid work email address.';
        emailInput?.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (emailError) emailError.textContent = '';
        emailInput?.removeAttribute('aria-invalid');
      }

      if (wsVal.length < 3) {
        if (workspaceError) workspaceError.textContent = 'Use at least 3 characters for your slug.';
        workspaceInput?.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (workspaceError) workspaceError.textContent = '';
        workspaceInput?.removeAttribute('aria-invalid');
      }

      if (!valid) return;

      const payload = {
        email: emailVal,
        workspace: wsVal,
        source: sourceSelect?.value || 'stripe',
        plan: currentPlan,
        billing: currentBilling,
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage write restriction errors
      }

      showConfirmation(payload);
    });
  }

  if (resetSandboxBtn) {
    resetSandboxBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      if (confirmationEl) confirmationEl.hidden = true;
      if (sandboxForm) {
        sandboxForm.hidden = false;
        sandboxForm.reset();
        emailInput?.focus();
      }
    });
  }

  // 8. 2-Minute Walkthrough Modal Player
  const openModalBtn = document.getElementById('open-walkthrough-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalBackdrop = document.getElementById('build-modal');
  const playerTag = document.getElementById('player-chapter-tag');
  const playerClock = document.getElementById('player-clock');
  const playerCaption = document.getElementById('player-caption');
  const playerFill = document.getElementById('player-progress-fill');
  const playerToggleBtn = document.getElementById('player-toggle-btn');
  const chapterBtns = [...document.querySelectorAll('.chapter-btn')];

  const CHAPTERS = [
    {
      timeSec: 0,
      clock: '00:00 / 02:00',
      tag: '00:00 · Stripe trigger',
      caption: 'Connect a signed Stripe webhook listener and inspect the live JSON payload schema in 18 seconds.',
      pct: 12,
    },
    {
      timeSec: 34,
      clock: '00:34 / 02:00',
      tag: '00:34 · Branch condition',
      caption: 'Split traffic deterministically: refunds over 5000 enter approval while routine charges write straight to Postgres.',
      pct: 42,
    },
    {
      timeSec: 72,
      clock: '01:12 / 02:00',
      tag: '01:12 · Human approval gate',
      caption: 'Pause graph execution cleanly and post a one-click Slack confirmation card to #finance-ops.',
      pct: 74,
    },
    {
      timeSec: 108,
      clock: '01:48 / 02:00',
      tag: '01:48 · Production deploy',
      caption: 'Publish with schema validation, dead-letter retries, and live millisecond traces in the execution ledger.',
      pct: 96,
    },
  ];

  let activeChapter = 0;
  let playTimer = 0;
  let lastTriggerEl = null;

  function renderChapter(idx) {
    activeChapter = idx;
    const ch = CHAPTERS[idx];
    if (!ch) return;
    if (playerTag) playerTag.textContent = ch.tag;
    if (playerClock) playerClock.textContent = ch.clock;
    if (playerCaption) playerCaption.textContent = ch.caption;
    if (playerFill) playerFill.style.width = `${ch.pct}%`;
    chapterBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
  }

  function stopWalkthrough() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = 0;
    }
    if (playerToggleBtn) playerToggleBtn.textContent = 'Play preview';
  }

  function openModal() {
    if (!modalBackdrop) return;
    lastTriggerEl = document.activeElement;
    modalBackdrop.hidden = false;
    renderChapter(0);
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    stopWalkthrough();
    modalBackdrop.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  openModalBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopWalkthrough();
      renderChapter(Number(btn.dataset.chapter || 0));
    });
  });

  playerToggleBtn?.addEventListener('click', () => {
    if (playTimer) {
      stopWalkthrough();
      return;
    }
    playerToggleBtn.textContent = 'Pause preview';
    playTimer = setInterval(() => {
      const next = (activeChapter + 1) % CHAPTERS.length;
      renderChapter(next);
    }, 2400);
  });
})();
