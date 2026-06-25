import { useState, useEffect, useRef } from "react";
import { useReveal } from "../hooks/useReveal";
import "./Home.css";
import Video from "../assets/13996856_3840_2160_30fps.mp4";

/* Cycling morph words for the hero */
const MORPH_WORDS = ["Clearing.", "Forwarding.", "Hauling.", "Delivering."];

function MorphText() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("in"); // 'in' | 'hold' | 'out'

  useEffect(() => {
    let t;
    if (phase === "in") t = setTimeout(() => setPhase("hold"), 600);
    if (phase === "hold") t = setTimeout(() => setPhase("out"), 2200);
    if (phase === "out") {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % MORPH_WORDS.length);
        setPhase("in");
      }, 500);
    }
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <span className={`hero__morph hero__morph--${phase}`}>
      {MORPH_WORDS[index]}
    </span>
  );
}

const PILLARS = [
  {
    icon: "🛃",
    label: "Customs Clearing",
    desc: "Fast-track declarations, duty assessments, and compliance at Freetown Port.",
  },
  {
    icon: "🌐",
    label: "Global Forwarding",
    desc: "Sea freight, air freight, and container consolidation from origin to clearance.",
  },
  {
    icon: "🚛",
    label: "Inland Haulage",
    desc: "Dedicated fleet delivering containerized cargo direct to your site, nationwide.",
  },
];

const NUMBERS = [
  { val: "500+", label: "Shipments Cleared" },
  { val: "98%", label: "On-Time Delivery" },
  { val: "12+", label: "Years in Freetown" },
  { val: "40+", label: "Corporate Clients" },
];

export default function Home({ navigate }) {
  const sec1 = useReveal();
  const sec2 = useReveal();
  const sec3 = useReveal();

  return (
    <div className="home">
      {/* ══ HERO ══ */}
      <section className="hero">
        {/* Video background */}
        <div className="hero__video-wrap">
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1595872234935-758c5bfc1f6e?w=1600&q=60"
          >
            {/* Publicly embeddable ambient port/cargo footage */}
            <source src={Video} type="video/mp4" />
            <source src={Video} type="video/mp4" />
          </video>
          <div className="hero__scrim" />
        </div>

        {/* Ambient orb */}
        <div className="hero__orb" />

        {/* Content */}
        <div className="container hero__content">
          <div className="chip hero__chip">
            <span
              className="chip__dot"
              style={{ animation: "pulseDot 2s infinite" }}
            />
            Queen Elizabeth II Quay · Freetown
          </div>

          <h1 className="hero__headline">
            Sierra Leone's Premier
            <br />
            <MorphText />
          </h1>

          <p className="hero__sub">
            Klish Logistics bridges the gap between global supply chains and
            local delivery — from port gate to warehouse door, with absolute
            compliance and speed.
          </p>

          <div className="hero__actions">
            <button
              className="btn btn--primary"
              onClick={() => navigate("contact")}
            >
              Request a Quote
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="btn btn--ghost"
              onClick={() => navigate("tracking")}
            >
              Track Cargo
            </button>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hero__scroll">
          <span className="hero__scroll-line" />
          <span className="hero__scroll-label">Scroll</span>
        </div>
      </section>

      {/* ══ NUMBERS BAND ══ */}
      <section className="numbers-band">
        <div className="container numbers-band__grid">
          {NUMBERS.map(({ val, label }) => (
            <div className="numbers-band__item" key={label}>
              <span className="numbers-band__val">{val}</span>
              <span className="numbers-band__label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ PILLARS ══ */}
      <section className="section-pad pillars" ref={sec1}>
        <div className="container">
          <div className="pillars__header">
            <div>
              <p className="eyebrow reveal">Core Capabilities</p>
              <h2 className="section-title reveal reveal-delay-1">
                Three services.
                <br />
                One seamless operation.
              </h2>
              <hr className="rule reveal reveal-delay-2" />
            </div>
            <p className="section-body pillars__body reveal reveal-delay-2">
              From the moment your cargo leaves its origin port to the moment it
              arrives at your Sierra Leone facility — Klish manages every link
              in the chain.
            </p>
          </div>

          <div className="pillars__grid">
            {PILLARS.map(({ icon, label, desc }, i) => (
              <div
                className={`pillar-card reveal reveal-delay-${i + 1}`}
                key={label}
              >
                <div className="pillar-card__icon">{icon}</div>
                <h3 className="pillar-card__title">{label}</h3>
                <p className="pillar-card__desc">{desc}</p>
                <button
                  className="pillar-card__link"
                  onClick={() => navigate("services")}
                >
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2 7h10M8 3l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ABOUT SPLIT ══ */}
      <section className="section-pad about-split" ref={sec2}>
        <div className="container about-split__grid">
          <div className="about-split__visual reveal">
            <div className="about-split__img-wrap">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80"
                alt="Port operations Freetown"
                className="about-split__img"
              />
              <div className="about-split__badge">
                <span className="about-split__badge-val">12+</span>
                <span className="about-split__badge-lbl">
                  Years of Port Expertise
                </span>
              </div>
            </div>
          </div>

          <div className="about-split__text">
            <p className="eyebrow reveal">Who We Are</p>
            <h2 className="section-title reveal reveal-delay-1">
              Rooted in Freetown.
              <br />
              Connected globally.
            </h2>
            <hr className="rule reveal reveal-delay-2" />
            <p className="section-body reveal reveal-delay-2">
              Founded on the core principles of efficiency, compliance, and
              unyielding reliability, Klish Logistics has grown into one of
              Freetown's most dependable clearing and forwarding partners. We
              eliminate the red tape for international suppliers and local
              businesses alike.
            </p>
            <ul className="about-split__bullets reveal reveal-delay-3">
              {[
                "Licensed Customs Brokers with NRA accreditation",
                "Deep relationships with SLPA & Freetown Port Authority",
                "Dedicated fleet for upcountry and remote site delivery",
                "Proactive demurrage prevention methodology",
              ].map((b) => (
                <li key={b} className="about-split__bullet">
                  <span className="about-split__bullet-dot" />
                  {b}
                </li>
              ))}
            </ul>
            <button
              className="btn btn--outline reveal reveal-delay-4"
              onClick={() => navigate("about")}
            >
              Our Full Story
            </button>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="cta-band" ref={sec3}>
        <div className="container cta-band__inner">
          <div className="cta-band__text reveal">
            <p className="eyebrow" style={{ color: "rgba(249,115,22,0.9)" }}>
              Ready to Ship?
            </p>
            <h2 className="section-title section-title--light reveal reveal-delay-1">
              Move your cargo with confidence.
            </h2>
          </div>
          <div className="cta-band__actions reveal reveal-delay-2">
            <button
              className="btn btn--primary"
              onClick={() => navigate("contact")}
            >
              Start a Shipment →
            </button>
            <button
              className="btn btn--ghost"
              onClick={() => navigate("tracking")}
            >
              Track Existing Cargo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
