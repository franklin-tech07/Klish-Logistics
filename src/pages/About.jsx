import { useReveal } from "../hooks/useReveal";
import "./About.css";

const VALUES = [
  {
    icon: "⚖️",
    title: "Compliance First",
    text: "We operate within the full bounds of Sierra Leone customs law and NRA regulations — no shortcuts, no exposure.",
  },
  {
    icon: "⚡",
    title: "Operational Speed",
    text: "Every hour saved at the port is money in your pocket. Our brokers act decisively from the moment documentation arrives.",
  },
  {
    icon: "🤝",
    title: "Unyielding Reliability",
    text: "Committed delivery windows, proactive updates, and accountability at every step of your shipment.",
  },
  {
    icon: "🌍",
    title: "Local Expertise",
    text: "Deep relationships with SLPA, NRA, and Freetown Port Authority give us a procedural edge no newcomer can replicate.",
  },
  {
    icon: "📊",
    title: "Full Transparency",
    text: "Itemised cost breakdowns, documentation summaries, and status updates at every major milestone.",
  },
  {
    icon: "🏗️",
    title: "Sector Versatility",
    text: "Mining equipment, consumer goods, construction materials, vehicles — we handle every commodity category.",
  },
];

const TEAM = [
  {
    initials: "AK",
    name: "Amara Koroma",
    role: "Managing Director",
    desc: "18 years navigating West African port operations and NRA compliance frameworks.",
  },
  {
    initials: "IB",
    name: "Isatu Bangura",
    role: "Head of Customs Clearing",
    desc: "Licensed customs broker with specialist expertise in complex tariff schedules and duty mitigation.",
  },
  {
    initials: "MS",
    name: "Mohamed Sesay",
    role: "Fleet & Logistics Manager",
    desc: "Oversees inland haulage operations across all 16 districts of Sierra Leone.",
  },
];

export default function About() {
  const s1 = useReveal();
  const s2 = useReveal();
  const s3 = useReveal();

  return (
    <div className="about">
      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="container about-hero__content">
          <p className="eyebrow reveal">Our Story</p>
          <h1 className="about-hero__title reveal reveal-delay-1">
            Built in Freetown.
            <br />
            <em>Trusted across West Africa.</em>
          </h1>
          <p className="about-hero__sub reveal reveal-delay-2">
            From a single office on Bathurst Street to Sierra Leone's most
            dependable clearing and forwarding partner.
          </p>
        </div>
      </section>

      {/* ── NARRATIVE ── */}
      <section className="section-pad narrative" ref={s1}>
        <div className="container narrative__grid">
          <div className="narrative__left">
            <p className="eyebrow reveal">Who We Are</p>
            <h2 className="section-title reveal reveal-delay-1">
              Efficiency. Compliance.
              <br />
              Reliability.
            </h2>
            <hr className="rule reveal reveal-delay-2" />
          </div>
          <div className="narrative__right">
            {[
              "Founded on the core principles of efficiency, compliance, and unyielding reliability, Klish Logistics has grown into one of Freetown's most dependable clearing and forwarding partners. Navigating the complexities of West African maritime logistics requires deep local footprint and rigorous procedural knowledge. We eliminate the red tape for international suppliers and local businesses alike, guaranteeing that your supply chain never stops moving.",
              "Operating from our office at 67 Bathurst Street on Pa Demba Road, our team of licensed customs brokers, logistics coordinators, and heavy-fleet operators manages the full lifecycle of your shipment — from the moment your vessel enters the Queen Elizabeth II Quay to the moment your goods are unloaded at your warehouse door anywhere across Sierra Leone.",
              "We serve commercial enterprises, NGOs, mining operations, construction firms, and retail importers. Our compliance-first methodology protects your business from avoidable demurrage penalties, regulatory infractions, and supply chain disruptions that cost far more than the freight itself.",
            ].map((p, i) => (
              <p
                key={i}
                className={`narrative__body reveal reveal-delay-${i + 1}`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION / VISION ── */}
      <section className="mv-section" ref={s2}>
        <div className="container mv-section__grid">
          <div className="mv-card mv-card--dark reveal">
            <div className="mv-card__eyebrow">Mission</div>
            <h3 className="mv-card__title">
              "To deliver end-to-end logistics with unmatched compliance
              standards and operational speed."
            </h3>
            <p className="mv-card__body">
              Empowering Sierra Leonean businesses and international partners to
              trade without friction — from origin to doorstep.
            </p>
          </div>
          <div className="mv-card reveal reveal-delay-2">
            <div
              className="mv-card__eyebrow"
              style={{ color: "var(--orange)" }}
            >
              Vision
            </div>
            <h3 className="mv-card__title" style={{ color: "var(--ink)" }}>
              "To become the premier logistics gateway of West Africa."
            </h3>
            <p className="mv-card__body" style={{ color: "var(--steel)" }}>
              A name synonymous with integrity, efficiency, and the seamless
              movement of goods across borders and territories.
            </p>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="section-pad values-section" ref={s3}>
        <div className="container">
          <div className="values-section__header">
            <p className="eyebrow reveal">Core Values</p>
            <h2 className="section-title reveal reveal-delay-1">
              What we stand for
            </h2>
            <hr className="rule reveal reveal-delay-2" />
          </div>
          <div className="values-grid">
            {VALUES.map(({ icon, title, text }, i) => (
              <div
                key={title}
                className={`value-card reveal reveal-delay-${(i % 3) + 1}`}
              >
                <span className="value-card__icon">{icon}</span>
                <h4 className="value-card__title">{title}</h4>
                <p className="value-card__text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section
        className="section-pad team-section"
        style={{ background: "var(--cream)" }}
      >
        <div className="container">
          <div className="values-section__header">
            <p className="eyebrow reveal">Leadership</p>
            <h2 className="section-title reveal reveal-delay-1">
              The team behind the operation
            </h2>
            <hr className="rule reveal reveal-delay-2" />
          </div>
          <div className="team-grid">
            {TEAM.map(({ initials, name, role, desc }, i) => (
              <div
                key={name}
                className={`team-card reveal reveal-delay-${i + 1}`}
              >
                <div className="team-card__avatar">{initials}</div>
                <div className="team-card__info">
                  <h4 className="team-card__name">{name}</h4>
                  <span className="team-card__role">{role}</span>
                  <p className="team-card__desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
