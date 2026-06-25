import { useReveal } from '../hooks/useReveal';
import './Services.css';

const SERVICES = [
  {
    num: '01',
    icon: '🛃',
    title: 'Customs Clearing & Forwarding',
    tagline: 'Fast-track clearance at Freetown Port',
    highlights: [
      'Customs Entry Declaration Filing',
      'Duty & Levy Assessment',
      'NRA Compliance & Audit Support',
      'Demurrage Penalty Prevention',
      'Form M Processing',
      'ECOWAS TLS Documentation',
    ],
    body: [
      'Comprehensive management of customs entry declarations, duty assessments, and fast-track clearance protocols at the Freetown Port (Water Quay). Our licensed customs brokers are embedded within the port ecosystem, maintaining real-time awareness of regulatory updates, tariff schedule amendments, and NRA processing priorities.',
      'Expert handling of complex tariffs and regulatory documentation minimises demurrage penalties — one of the most costly and avoidable risks in West African trade. We prepare, file, and track every customs document with precision: Bills of Entry, C-Forms, Consular Invoices, Certificates of Origin, and all applicable ECOWAS Trade Liberalisation Scheme forms.',
      'Our pre-arrival documentation review protocol flags potential classification disputes, valuation issues, and prohibited commodity risks before your vessel reaches the quay — ensuring clearance begins the moment your goods dock.',
    ],
  },
  {
    num: '02',
    icon: '🌐',
    title: 'Import & Export Management',
    tagline: 'Global trade lanes, locally executed',
    highlights: [
      'Sea Freight Coordination',
      'Air Freight Arrangements',
      'LCL & FCL Consolidation',
      'Freight Insurance Facilitation',
      'International Supplier Liaison',
      'Letter of Credit Documentation',
    ],
    body: [
      'Facilitating seamless global trade lanes, Klish Logistics coordinates sea freight, air freight, and container consolidation for commercial enterprises across Sierra Leone. We handle everything from international origin documentation to final local clearance — a true single-point-of-contact service.',
      'Our import management service begins at origin: liaising with international freight forwarders, confirming Shipper\'s Export Declarations, verifying Packing Lists and Commercial Invoices, and ensuring all documentation is aligned with Sierra Leone\'s import requirements before your cargo leaves its country of origin.',
      'For exporters, we manage the outbound documentation chain with equal rigour: export permits, fumigation certificates, phytosanitary documentation, and liaison with receiving country customs authorities — whatever your commodity requires.',
    ],
  },
  {
    num: '03',
    icon: '🚛',
    title: 'Inland Haulage & Heavy Trucking',
    tagline: 'Port release to your site — anywhere in Sierra Leone',
    highlights: [
      'Heavy Flatbed Fleet',
      'Containerized Cargo Transport',
      'Bulk & Break-Bulk Handling',
      'Mining Site Deliveries',
      'Construction Project Logistics',
      'Upcountry Routing Expertise',
    ],
    body: [
      'Last-mile delivery you can rely on. Immediately after customs release at Freetown Port, our dedicated fleet of flatbeds and heavy cargo trucks is mobilised to transport containerized or bulk goods directly to your warehouse, mine, commercial site, or distribution point — anywhere across Sierra Leone\'s 16 districts.',
      'Our fleet operators are experienced navigating Sierra Leone\'s varied road conditions: coastal routes, upcountry laterite roads, and remote mining access tracks. We conduct pre-haulage route assessments for oversized or exceptionally heavy loads, coordinating with the Sierra Leone Roads Authority for abnormal load permits and escort requirements where necessary.',
      'Every inland haulage job is tracked from port gate to point of delivery. Clients receive real-time updates on truck location, estimated arrival windows, and delivery confirmation with photographic proof of receipt.',
    ],
  },
];

export default function Services() {
  const refs = [useReveal(), useReveal(), useReveal()];

  return (
    <div className="services">

      {/* ── HERO ── */}
      <section className="services-hero">
        <div className="services-hero__bg" />
        <div className="container services-hero__content">
          <p className="eyebrow reveal">What We Do</p>
          <h1 className="services-hero__title reveal reveal-delay-1">
            Comprehensive logistics<br />
            <em>from port to delivery.</em>
          </h1>
          <p className="services-hero__sub reveal reveal-delay-2">
            Three core services. One seamless operation.
            Klish Logistics manages every link in your Sierra Leone supply chain.
          </p>
        </div>
      </section>

      {/* ── SERVICES ── */}
      {SERVICES.map((svc, i) => (
        <section
          key={svc.num}
          className={`svc-block${i % 2 !== 0 ? ' svc-block--alt' : ''}`}
          ref={refs[i]}
        >
          <div className="container svc-block__inner">

            <div className="svc-block__header reveal">
              <span className="svc-block__num">{svc.num}</span>
              <span className="svc-block__icon">{svc.icon}</span>
              <div>
                <p className="eyebrow">{svc.tagline}</p>
                <h2 className="svc-block__title">{svc.title}</h2>
              </div>
            </div>

            <div className="svc-block__body">
              <div className="svc-block__text">
                {svc.body.map((p, j) => (
                  <p key={j} className={`svc-block__para reveal reveal-delay-${j + 1}`}>{p}</p>
                ))}
              </div>
              <div className={`svc-sidebar reveal reveal-delay-2${i % 2 !== 0 ? ' svc-sidebar--light' : ''}`}>
                <p className="svc-sidebar__title">Key Capabilities</p>
                <ul className="svc-sidebar__list">
                  {svc.highlights.map((h) => (
                    <li key={h} className="svc-sidebar__item">
                      <span className="svc-sidebar__dot" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>
      ))}

    </div>
  );
}
