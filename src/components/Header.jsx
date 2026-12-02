import React, { useState, useEffect } from 'react';
import { BUSINESS, NAV_ITEMS } from '../data/siteData.js';
import { Ic, Lotus } from './Icons.jsx';

export default function Header({ route, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight || 1;
      setProgress(Math.min(1, Math.max(0, el.scrollTop / max)));
      setScrolled(el.scrollTop > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNav = (key) => {
    onNavigate(key);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <i
        className="prog"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="wrap nav">
        <button
          type="button"
          className="logo"
          onClick={() => handleNav('home')}
          aria-label={`${BUSINESS.name} home`}
        >
          <Lotus dark />
          <span>
            <b>{BUSINESS.name}</b>
            <small>{BUSINESS.subtitle}</small>
          </span>
        </button>

        <button
          type="button"
          className="burger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <Ic n={menuOpen ? 'x' : 'menu'} style={{ width: 22, height: 22 }} />
        </button>

        <nav
          id="main-nav"
          aria-label="Primary navigation"
          className={`links${menuOpen ? ' open' : ''}`}
        >
          <div className="nav-list">
            {NAV_ITEMS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className={`nl${route === key ? ' on' : ''}`}
                aria-current={route === key ? 'page' : undefined}
                onClick={() => handleNav(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <a
              className="nav-wa"
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp enquiry"
            >
              <Ic n="wa" />
              <span>WhatsApp</span>
            </a>
            <a className="call" href={`tel:+91${BUSINESS.phone}`}>
              <Ic n="phone" />
              <span>{BUSINESS.phone}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
