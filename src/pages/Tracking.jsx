import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import './Tracking.css';

const DB = {
  'KLSH902183': { type: 'FCL — 40ft Dry', cargo: 'Industrial Equipment',    origin: 'Shanghai, China',       vessel: 'MSC Agatha R.',   eta: 'June 28, 2025', step: 2 },
  'KLSH774421': { type: 'LCL Consolidated', cargo: 'Commercial Goods',       origin: 'Rotterdam, Netherlands', vessel: 'CMA CGM Volta',   eta: 'July 4, 2025',  step: 1 },
  'KLSH310982': { type: 'FCL — 20ft Dry', cargo: 'Construction Materials',  origin: 'Dubai, UAE',             vessel: 'APL Lion City',   eta: 'June 19, 2025', step: 3 },
};

const STEPS = [
  { label: 'Origin Port',                       icon: '🏭', done: '📦 Loaded & Departed' },
  { label: 'At Sea — In Transit',               icon: '🚢', done: '🌊 Voyage Complete' },
  { label: 'Customs Clearance · Freetown',      icon: '🛃', done: '✅ Cleared by Klish' },
  { label: 'Out for Delivery via Klish Fleet',  icon: '🚛', done: '🏁 Delivered' },
];

export default function Tracking() {
  const [query, setQuery]   = useState('');
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const infoRef = useReveal();

  const track = () => {
    const key = query.trim().toUpperCase();
    if (!key) { setError('Enter a container or B/L number.'); return; }
    setError(''); setResult(null); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const found = DB[key];
      if (found) setResult({ ref: key, ...found });
      else setError(`No shipment found for "${key}". Try: KLSH902183, KLSH774421, or KLSH310982.`);
    }, 1000);
  };

  const pct = result ? Math.round((result.step / (STEPS.length - 1)) * 100) : 0;

  return (
    <div className="tracking">

      {/* ── HERO ── */}
      <section className="tracking-hero">
        <div className="container tracking-hero__content">
          <p className="eyebrow">Live Shipment Tracker</p>
          <h1 className="tracking-hero__title">Track Your Cargo</h1>
          <p className="tracking-hero__sub">
            Enter your container number or Bill of Lading reference to view
            real-time milestone status managed by Klish Logistics.
          </p>

          {/* Search */}
          <div className="track-box">
            <div className="track-box__input-wrap">
              <span className="track-box__icon">◎</span>
              <input
                className="track-box__input"
                type="text"
                placeholder="e.g. KLSH902183"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && track()}
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <button
              className="btn btn--primary track-box__btn"
              onClick={track}
              disabled={loading}
            >
              {loading
                ? <><span className="track-box__spinner" /> Searching…</>
                : 'Track Shipment'}
            </button>
          </div>

          {error && (
            <div className="track-error">
              <span>⚠</span> {error}
            </div>
          )}
        </div>
      </section>

      {/* ── RESULT ── */}
      {result && (
        <section className="section-pad tracking-result">
          <div className="container">

            {/* Meta card */}
            <div className="tr-meta">
              <div className="tr-meta__head">
                <div className="tr-meta__ref">
                  <span className="tr-meta__ref-label">Reference</span>
                  <span className="tr-meta__ref-val">{result.ref}</span>
                </div>
                <div className="chip" style={{ background: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.3)', color: '#16A34A' }}>
                  <span style={{ background: '#22C55E', animation: 'pulseDot 2s infinite' }} className="chip__dot" />
                  Active Shipment
                </div>
              </div>
              <div className="tr-meta__grid">
                {[
                  ['Container Type', result.type],
                  ['Cargo',          result.cargo],
                  ['Origin Port',    result.origin],
                  ['Vessel',         result.vessel],
                  ['Destination',    'Freetown, Sierra Leone'],
                  ['Estimated Arrival', result.eta],
                ].map(([label, val]) => (
                  <div key={label} className="tr-meta__cell">
                    <span className="tr-meta__cell-label">{label}</span>
                    <span className="tr-meta__cell-val">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="tr-progress">
              <div className="tr-progress__head">
                <span className="tr-progress__label">Journey Progress</span>
                <span className="tr-progress__pct">{pct}%</span>
              </div>
              <div className="tr-progress__track">
                <div className="tr-progress__fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            {/* Steps */}
            <div className="tr-steps">
              {STEPS.map((step, i) => {
                const isDone   = i < result.step;
                const isActive = i === result.step;
                return (
                  <div
                    key={i}
                    className={`tr-step${isDone ? ' tr-step--done' : ''}${isActive ? ' tr-step--active' : ' tr-step--pending'}`}
                  >
                    <div className="tr-step__marker">
                      <div className="tr-step__circle">
                        {isDone ? '✓' : step.icon}
                      </div>
                      {i < STEPS.length - 1 && (
                        <div className={`tr-step__line${isDone ? ' tr-step__line--done' : ''}`} />
                      )}
                    </div>
                    <div className="tr-step__content">
                      <span className="tr-step__label">{step.label}</span>
                      {isActive && <span className="tr-step__badge tr-step__badge--active">● In Progress</span>}
                      {isDone   && <span className="tr-step__badge tr-step__badge--done">{step.done}</span>}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* ── INFO ── */}
      <section className="section-pad" style={{ background: 'var(--cream)' }} ref={infoRef}>
        <div className="container tracking-info">
          {[
            { icon: '📞', title: 'Can\'t find your shipment?', body: 'Call +232 79 000 000 or email ops@klishlogistics.sl with your reference. We respond within 30 minutes during operating hours.' },
            { icon: '🔄', title: 'Update frequency',           body: 'Milestone statuses update in real-time as events occur at port or in transit. Customs steps sync directly with NRA processing.' },
            { icon: '🔐', title: 'Data security',              body: 'Shipment data is accessible by reference number only. Contact your account manager for full document access.' },
          ].map(({ icon, title, body }, i) => (
            <div key={title} className={`info-card reveal reveal-delay-${i + 1}`}>
              <span className="info-card__icon">{icon}</span>
              <h4 className="info-card__title">{title}</h4>
              <p className="info-card__body">{body}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
