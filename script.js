(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const toggle = document.querySelector('.theme-toggle');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.top-nav');
  const header = document.querySelector('.topbar');
  const systemTheme = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let savedTheme;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch {}
  if (!['light', 'dark'].includes(savedTheme)) savedTheme = null;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    toggle.title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    if (themeColor) themeColor.content = theme === 'dark' ? '#191b19' : '#f5f4f0';
  }
  applyTheme(savedTheme || root.dataset.theme || (systemTheme?.matches ? 'dark' : 'light'));
  toggle.addEventListener('click', () => {
    savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(savedTheme);
    try { localStorage.setItem('portfolio-theme', savedTheme); } catch {}
  });
  function followSystem(event) {
    if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
  }
  if (systemTheme?.addEventListener) systemTheme.addEventListener('change', followSystem);
  else if (systemTheme?.addListener) systemTheme.addListener(followSystem);
  addEventListener('storage', event => {
    if (event.key !== 'portfolio-theme' && event.key !== null) return;
    savedTheme = ['light', 'dark'].includes(event.newValue) ? event.newValue : null;
    applyTheme(savedTheme || (systemTheme?.matches ? 'dark' : 'light'));
  });

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  const desktopMenu = window.matchMedia?.('(min-width: 768px)');
  if (desktopMenu?.addEventListener) desktopMenu.addEventListener('change', () => setMenu(false));
  else if (desktopMenu?.addListener) desktopMenu.addListener(() => setMenu(false));

  const copy = document.querySelector('.copy-email');
  let copyTimer;
  copy.addEventListener('click', async () => {
    const status = copy.querySelector('[role="status"]');
    const email = copy.dataset.copy;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      copy.focus();
    }
    if (!copied) {
      const address = document.querySelector('.contact-email');
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(copyTimer);
    status.textContent = copied ? 'Copied!' : 'Select and copy the email.';
    copyTimer = setTimeout(() => { status.textContent = ''; }, 2000);
  });

  document.querySelectorAll('.video-demo video').forEach(video => {
    const fallback = video.parentElement.querySelector('.video-fallback');
    function showFallback() {
      fallback.hidden = false;
      video.hidden = true;
    }
    video.addEventListener('error', showFallback);
    video.querySelectorAll('source').forEach(source => source.addEventListener('error', showFallback));
    if (video.error || !video.canPlayType('video/mp4')) showFallback();
  });

  const links = [...nav.querySelectorAll('a')];
  const destinations = links.map(link => document.querySelector(link.hash));
  let pending = false;
  function updateNavigation() {
    const threshold = header.getBoundingClientRect().height + 32;
    let active = -1;
    destinations.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= threshold) active = index;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = links.length - 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    header.classList.toggle('is-scrolled', window.scrollY > 0);
    pending = false;
  }
  function scheduleNavigation() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateNavigation);
    }
  }
  addEventListener('scroll', scheduleNavigation, { passive: true });
  addEventListener('resize', scheduleNavigation);
  updateNavigation();
})();
