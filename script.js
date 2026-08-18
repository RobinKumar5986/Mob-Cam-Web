/* ============================================================
   Mob Cam — landing page behaviour
   1. Mobile nav
   2. Theme toggle (light / dark, persisted)
   3. OS-aware download CTA
   4. Architecture tree: branch switching + looping packet animation
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. mobile nav ---------- */

  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const open = navMobile.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ---------- 2. theme ---------- */

  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    try {
      localStorage.setItem('mobcam-theme', theme);
    } catch (e) { /* storage unavailable — theme still applies for this visit */ }
  }

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', currentTheme() === 'dark' ? 'true' : 'false');
    themeToggle.addEventListener('click', () => {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }


  /* ---------- 3. OS-aware download CTA ---------- */

  function detectOS() {
    const ua = navigator.userAgent || navigator.platform || '';
    if (/Android/i.test(ua)) return null;              // phone visitors: leave generic
    if (/Mac/i.test(ua)) return 'mac';
    if (/Win/i.test(ua)) return 'windows';
    if (/Linux|X11/i.test(ua)) return 'linux';
    return null;
  }

  const osLabels = {
    mac: 'Download for macOS',
    linux: 'Download for Linux',
    windows: 'See download options'
  };

  const detected = detectOS();
  const primaryDownload = document.getElementById('primaryDownload');

  if (detected && primaryDownload) {
    if (osLabels[detected]) primaryDownload.textContent = osLabels[detected];

    primaryDownload.addEventListener('click', (e) => {
      e.preventDefault();
      const section = document.getElementById('download');
      if (section) section.scrollIntoView({ behavior: 'smooth' });

      const card = document.querySelector('.download-card[data-os="' + detected + '"]');
      if (card) {
        card.style.borderColor = 'var(--accent)';
        setTimeout(() => { card.style.borderColor = ''; }, 3000);
      }
    });
  }


  /* ---------- 4. architecture tree ---------- */

  const arch = document.getElementById('arch');
  const archSvg = document.getElementById('archSvg');
  const packet = document.getElementById('packet');
  const caption = document.getElementById('archCaption');

  if (arch && archSvg && packet) {

    const SVG_NS = 'http://www.w3.org/2000/svg';

    // Full end-to-end route for each branch, matching the drawn edges.
    const ROUTES = {
      phone:
        'M150 210 H 250 C 300 210, 300 96, 355 96 ' +
        'H 535 C 600 96, 600 210, 655 210 H 805',
      desktop:
        'M150 210 H 250 C 300 210, 300 324, 355 324 ' +
        'H 535 C 600 324, 600 210, 655 210 H 805'
    };

    const CAPTIONS = {
      phone: 'Phone handles the effects — lighter on your computer, great for older laptops.',
      desktop: 'Desktop handles the effects — raw frames are sent over, giving the best quality and the heaviest features.'
    };

    // Hidden measuring paths (never rendered).
    const measure = {};
    Object.keys(ROUTES).forEach((key) => {
      const p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', ROUTES[key]);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'none');
      archSvg.appendChild(p);
      measure[key] = p;
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let branch = 'phone';
    let autoMode = true;
    let running = false;
    let rafId = null;
    let startTime = null;

    const TRIP_MS = 3200;   // one pass end to end
    const PAUSE_MS = 500;   // pause before the next pass

    function setBranch(next, fromUser) {
      branch = next;
      arch.setAttribute('data-branch', next);
      if (caption) caption.textContent = CAPTIONS[next];

      arch.querySelectorAll('.arch-btn').forEach((b) => {
        const isAuto = b.dataset.branch === 'auto';
        const active = isAuto ? autoMode : (!autoMode && b.dataset.branch === next);
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (fromUser) startTime = null; // restart the packet on the new route
    }

    function frame(now) {
      if (!running) return;
      if (startTime === null) startTime = now;

      const elapsed = now - startTime;
      const cycle = TRIP_MS + PAUSE_MS;
      const t = elapsed % cycle;

      if (t > TRIP_MS) {
        packet.setAttribute('opacity', '0');
        // At the end of each full pass, auto mode flips to the other branch.
        if (autoMode && !frame.flipped) {
          frame.flipped = true;
          setBranch(branch === 'phone' ? 'desktop' : 'phone', false);
        }
      } else {
        frame.flipped = false;
        packet.setAttribute('opacity', '1');
        const path = measure[branch];
        const len = path.getTotalLength();
        const pt = path.getPointAtLength((t / TRIP_MS) * len);
        packet.setAttribute('cx', pt.x);
        packet.setAttribute('cy', pt.y);
      }

      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduceMotion) return;
      running = true;
      startTime = null;
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }

    arch.querySelectorAll('.arch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.branch;
        if (target === 'auto') {
          autoMode = true;
          setBranch(branch, true);
        } else {
          autoMode = false;
          setBranch(target, true);
        }
      });
    });

    setBranch('phone', false);

    // Only animate while the diagram is on screen.
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
      }, { threshold: 0.25 });
      io.observe(arch);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    if (reduceMotion) packet.setAttribute('opacity', '0');
  }

})();