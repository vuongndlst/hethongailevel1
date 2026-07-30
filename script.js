(() => {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');
  const tooltip = document.getElementById('global-tooltip');

  const syncScrollState = () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 650);
  };

  syncScrollState();
  window.addEventListener('scroll', syncScrollState, { passive: true });

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13 });

  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

  const tabs = document.querySelectorAll('.semester-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.semester-panel').forEach((panel) => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(tab.dataset.target);
      panel.hidden = false;
      panel.classList.add('active');
    });
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const navAnchors = [...document.querySelectorAll('.nav-links a')];
  const activeNavObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((anchor) => {
          anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach((section) => activeNavObserver.observe(section));

  const systemButtons = [...document.querySelectorAll('.orbit-node')];
  const systemTitle = document.getElementById('system-focus-title');
  const systemText = document.getElementById('system-focus-text');
  systemButtons.forEach((button) => {
    button.addEventListener('click', () => {
      systemButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      systemTitle.textContent = button.dataset.systemTitle;
      systemText.textContent = button.dataset.systemText;
    });
  });

  const checkinButtons = [...document.querySelectorAll('[data-checkin]')];
  const checkinMessage = document.getElementById('checkin-message');
  checkinButtons.forEach((button) => {
    button.addEventListener('click', () => {
      checkinButtons.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      checkinMessage.textContent = button.dataset.checkin;
      checkinMessage.classList.remove('updated');
      requestAnimationFrame(() => checkinMessage.classList.add('updated'));
    });
  });

  document.querySelectorAll('.interactive-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  let activeTooltipTarget = null;

  const positionTooltip = (target) => {
    const rect = target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const margin = 12;
    let left = rect.left + (rect.width - tooltipRect.width) / 2;
    let top = rect.top - tooltipRect.height - margin;

    left = Math.max(14, Math.min(left, window.innerWidth - tooltipRect.width - 14));
    if (top < 12) top = rect.bottom + margin;

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  };

  const showTooltip = (target) => {
    const text = target.dataset.tooltip;
    if (!text) return;
    activeTooltipTarget = target;
    tooltip.textContent = text;
    tooltip.setAttribute('aria-hidden', 'false');
    tooltip.classList.add('visible');
    requestAnimationFrame(() => positionTooltip(target));
  };

  const hideTooltip = (target) => {
    if (target && activeTooltipTarget !== target) return;
    activeTooltipTarget = null;
    tooltip.classList.remove('visible');
    tooltip.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-tooltip]').forEach((target) => {
    target.addEventListener('mouseenter', () => showTooltip(target));
    target.addEventListener('mouseleave', () => hideTooltip(target));
    target.addEventListener('focus', () => showTooltip(target));
    target.addEventListener('blur', () => hideTooltip(target));
  });

  window.addEventListener('scroll', () => {
    if (activeTooltipTarget) positionTooltip(activeTooltipTarget);
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (activeTooltipTarget) positionTooltip(activeTooltipTarget);
  });
})();
