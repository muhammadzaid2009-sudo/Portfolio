import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@base-ui/react/button';
import { Collapsible } from '@base-ui/react/collapsible';
import '../script.js';

const destinations = [
  ['about', 'About'], ['now', 'Now'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['lab', 'Lab'], ['case-study', 'Case studies'], ['stack', 'Skills'],
  ['certifications', 'Certifications'], ['writing', 'Writing'], ['contact', 'Contact'],
];

// Featured work belongs to Projects in the navigation.
const sectionMap = [
  ['about', 'about'], ['now', 'now'], ['experience', 'experience'],
  ['projects', 'projects'], ['featured', 'projects'], ['lab', 'lab'],
  ['case-study', 'case-study'], ['stack', 'stack'], ['certifications', 'certifications'],
  ['writing', 'writing'], ['contact', 'contact'],
];

function ThemeIcon({ dark }) {
  return dark ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.1A8.7 8.7 0 0 1 9.9 3.5a8.7 8.7 0 1 0 10.6 10.6Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </svg>
  );
}

function SiteHeader() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef(null);
  const menuTrigger = useRef(null);
  const savedTheme = useRef(null);
  const pendingTarget = useRef(null);
  const pendingTimer = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add('base-ui-ready');
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = (header.current?.offsetHeight || 72) + 32;
      let current = '';
      for (const [id, navId] of sectionMap) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) current = navId;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
      if (!pendingTarget.current || pendingTarget.current === current) {
        pendingTarget.current = null;
        clearTimeout(pendingTimer.current);
        setActive(current);
      }
      header.current?.parentElement?.classList.toggle('is-scrolled', window.scrollY > 0);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function cancelPending() {
      pendingTarget.current = null;
      clearTimeout(pendingTimer.current);
      schedule();
    }
    function key(event) {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) cancelPending();
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('wheel', cancelPending, { passive: true });
    window.addEventListener('touchstart', cancelPending, { passive: true });
    window.addEventListener('keydown', key);
    window.addEventListener('popstate', cancelPending);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', cancelPending);
      window.removeEventListener('touchstart', cancelPending);
      window.removeEventListener('keydown', key);
      window.removeEventListener('popstate', cancelPending);
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(pendingTimer.current);
    };
  }, []);

  useEffect(() => {
    function outside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menuTrigger.current?.focus();
      }
    }
    const desktop = matchMedia('(min-width: 1200px)');
    function resize(event) { if (event.matches) setOpen(false); }
    document.addEventListener('click', outside);
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', resize);
    return () => {
      document.removeEventListener('click', outside);
      document.removeEventListener('keydown', escape);
      desktop.removeEventListener('change', resize);
    };
  }, [open]);

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    try { savedTheme.current = localStorage.getItem('portfolio-theme'); } catch {}
    function system(event) {
      if (!['light', 'dark'].includes(savedTheme.current)) setTheme(event.matches ? 'dark' : 'light');
    }
    function storage(event) {
      if (event.key !== 'portfolio-theme' && event.key !== null) return;
      savedTheme.current = event.newValue;
      setTheme(['light', 'dark'].includes(event.newValue) ? event.newValue : media.matches ? 'dark' : 'light');
    }
    media.addEventListener('change', system);
    window.addEventListener('storage', storage);
    return () => {
      media.removeEventListener('change', system);
      window.removeEventListener('storage', storage);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#191b19' : '#f5f4f0';
  }, [theme]);

  function changeTheme(next) {
    savedTheme.current = next;
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  }

  function navigate(id) {
    pendingTarget.current = id;
    setActive(id);
    setOpen(false);
    clearTimeout(pendingTimer.current);
    pendingTimer.current = setTimeout(() => { pendingTarget.current = null; }, 1200);
  }

  function links() {
    return destinations.map(([id, label]) => (
      <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => navigate(id)}>{label}</a>
    ));
  }

  return (
    <div className="topbar-inner base-header" ref={header}>
      <a className="wordmark" href="#top" aria-label="Muhammad Zaid, home" onClick={() => { pendingTarget.current = null; clearTimeout(pendingTimer.current); setOpen(false); setActive(''); }}>MZ<span>.</span></a>
      <nav className="base-desktop-nav" aria-label="Main navigation">{links()}</nav>
      <div className="base-header-actions">
        <Collapsible.Root className="base-mobile-menu" open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger ref={menuTrigger} className="base-menu-trigger">Menu <span aria-hidden="true">{open ? '−' : '+'}</span></Collapsible.Trigger>
          <Collapsible.Panel className="base-menu-panel">
            <nav aria-label="Mobile navigation">{links()}</nav>
          </Collapsible.Panel>
        </Collapsible.Root>
        <div className="base-theme-picker" role="group" aria-label="Color theme">
          {['light', 'dark'].map(mode => (
            <Button key={mode} className="base-theme-option" aria-pressed={theme === mode}
              aria-label={`Use ${mode} theme`} onClick={() => changeTheme(mode)}>
              <ThemeIcon dark={mode === 'dark'} /><span>{mode === 'light' ? 'Light' : 'Dark'}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CopyEmail({ email }) {
  const [message, setMessage] = useState('');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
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
      field.readOnly = true;
      field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      document.querySelector('#copy-control button')?.focus();
    }
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact-email'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(timer.current);
    setMessage(copied ? 'Copied!' : 'Select and copy the email.');
    timer.current = setTimeout(() => setMessage(''), 2000);
  }
  return <Button className="copy-email base-copy" onClick={copy}>Copy email <span role="status" aria-live="polite">{message}</span></Button>;
}

createRoot(document.querySelector('.topbar')).render(<SiteHeader />);
const copyHost = document.getElementById('copy-control');
if (copyHost) createRoot(copyHost).render(<CopyEmail email={copyHost.dataset.email} />);
