import './Footer.css';

const COLS = [
  {
    title: 'Navigate',
    links: [
      { label: 'Home',      key: 'home' },
      { label: 'About Us',  key: 'about' },
      { label: 'Services',  key: 'services' },
      { label: 'Track Cargo', key: 'tracking' },
      { label: 'Contact',   key: 'contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Customs Clearing & Forwarding', key: 'services' },
      { label: 'Import & Export Management',    key: 'services' },
      { label: 'Inland Haulage & Trucking',     key: 'services' },
      { label: 'Container Consolidation',       key: 'services' },
      { label: 'Port Demurrage Management',     key: 'services' },
    ],
  },
];

export default function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* Brand */}
        <div className="footer__brand">
          <button className="footer__logo" onClick={() => navigate('home')}>
            <svg viewBox="0 0 32 32" fill="none" width="24" height="24">
              <polygon points="16,3 30,28 2,28" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinejoin="round"/>
              <polygon points="16,10 25,26 7,26" fill="#F97316" opacity="0.18"/>
            </svg>
            <span>Klish<em>Logistics</em></span>
          </button>
          <p className="footer__tagline">Your Trusted Gate to Global Trade.</p>
          <p className="footer__desc">
            Freetown's premier clearing, forwarding, and haulage agency.
            From the Queen Elizabeth II Quay to your door, across Sierra Leone.
          </p>
          <div className="footer__contact-block">
            <a href="tel:+23279000000" className="footer__contact-line">+232 79 000 000</a>
            <a href="mailto:ops@klishlogistics.sl" className="footer__contact-line">ops@klishlogistics.sl</a>
            <span className="footer__contact-line footer__contact-line--muted">
              67 Bathurst Street, Pa Demba Road, Freetown
            </span>
          </div>
        </div>

        {/* Columns */}
        {COLS.map(({ title, links }) => (
          <div className="footer__col" key={title}>
            <p className="footer__col-title">{title}</p>
            <ul className="footer__col-list">
              {links.map(({ label, key }) => (
                <li key={label}>
                  <button className="footer__col-link" onClick={() => navigate(key)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Hours */}
        <div className="footer__col">
          <p className="footer__col-title">Hours</p>
          <div className="footer__hours">
            <div className="footer__hours-row">
              <span>Mon – Fri</span>
              <span className="footer__hours-time">8:00 – 17:30</span>
            </div>
            <div className="footer__hours-row">
              <span>Saturday</span>
              <span className="footer__hours-time">9:00 – 13:00</span>
            </div>
            <div className="footer__hours-row footer__hours-row--closed">
              <span>Sunday</span>
              <span>Closed</span>
            </div>
          </div>
        </div>

      </div>

      <div className="footer__base">
        <div className="container footer__base-inner">
          <span>© {new Date().getFullYear()} Klish Logistics · Freetown, Sierra Leone</span>
          <span className="footer__base-sep" />
          <span>Clearing · Forwarding · Haulage</span>
        </div>
      </div>
    </footer>
  );
}
