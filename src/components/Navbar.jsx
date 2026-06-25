import { useState, useEffect } from 'react';
import './Navbar.css';

const LINKS = [
  { key: 'home',     label: 'Home' },
  { key: 'about',    label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'tracking', label: 'Track' },
  { key: 'contact',  label: 'Contact' },
];

export default function Navbar({ active, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (key) => { navigate(key); setOpen(false); };

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="container nav__row">

        {/* Logo */}
        <button className="nav__logo" onClick={() => go('home')}>
          <svg className="nav__logo-mark" viewBox="0 0 32 32" fill="none">
            <polygon points="16,3 30,28 2,28" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinejoin="round"/>
            <polygon points="16,10 25,26 7,26" fill="#F97316" opacity="0.18"/>
          </svg>
          <span>Klish<em>Logistics</em></span>
        </button>

        {/* Desktop links */}
        <nav className="nav__links">
          {LINKS.map(({ key, label }) => (
            <button
              key={key}
              className={`nav__link${active === key ? ' nav__link--active' : ''}`}
              onClick={() => go(key)}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <button className="nav__cta btn btn--primary" onClick={() => go('contact')}>
          Get a Quote
        </button>

        {/* Burger */}
        <button
          className={`nav__burger${open ? ' is-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav__drawer${open ? ' nav__drawer--open' : ''}`}>
        {LINKS.map(({ key, label }) => (
          <button
            key={key}
            className={`nav__drawer-link${active === key ? ' is-active' : ''}`}
            onClick={() => go(key)}
          >
            {label}
          </button>
        ))}
        <button className="btn btn--primary nav__drawer-cta" onClick={() => go('contact')}>
          Get a Quote
        </button>
      </div>
    </header>
  );
}
