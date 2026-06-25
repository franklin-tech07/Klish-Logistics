import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const TYPES = [
  'Containerized Cargo (FCL)',
  'Containerized Cargo (LCL)',
  'Loose / Break-Bulk Cargo',
  'Vehicles & Rolling Stock',
  'Project Cargo / Heavy Lift',
  'Air Freight',
  'Other',
];

const INIT = { name: '', email: '', company: '', phone: '', type: '', message: '' };

export default function Contact() {
  const [form, setForm]     = useState(INIT);
  const [errs, setErrs]     = useState({});
  const [sent, setSent]     = useState(false);
  const s1 = useReveal();

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name    = 'Full name is required';
    if (!form.email.trim()) e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.type)         e.type    = 'Select a consignment type';
    if (!form.message.trim()) e.message = 'Please describe your inquiry';
    return e;
  };

  const change = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errs[name]) setErrs((p) => ({ ...p, [name]: '' }));
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }
    setSent(true);
  };

  return (
    <div className="contact">

      {/* ── HERO ── */}
      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow">Get in Touch</p>
          <h1 className="contact-hero__title">
            Let's move your<br /><em>cargo forward.</em>
          </h1>
          <p className="contact-hero__sub">
            Submit an inquiry and our team responds within 2 business hours
            with a tailored freight assessment.
          </p>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="section-pad contact-main" ref={s1}>
        <div className="container contact-main__grid">

          {/* Form */}
          <div className="contact-form-col reveal">
            <h2 className="contact-form-col__title">Freight Inquiry</h2>

            {sent ? (
              <div className="contact-success">
                <span className="contact-success__icon">✓</span>
                <h3 className="contact-success__head">Inquiry Received</h3>
                <p className="contact-success__body">
                  Thanks, <strong>{form.name}</strong>. We'll respond to <strong>{form.email}</strong> within 2 business hours regarding your <em>{form.type}</em> inquiry.
                </p>
                <button className="btn btn--outline contact-success__reset" onClick={() => { setForm(INIT); setSent(false); }}>
                  Submit Another
                </button>
              </div>
            ) : (
              <div className="c-form">
                <div className="c-form__row">
                  <div className="c-form__group">
                    <label className="c-form__label" htmlFor="f-name">Full Name *</label>
                    <input id="f-name" name="name" className={`c-form__input${errs.name ? ' err' : ''}`} placeholder="Amara Kamara" value={form.name} onChange={change} />
                    {errs.name && <span className="c-form__err">{errs.name}</span>}
                  </div>
                  <div className="c-form__group">
                    <label className="c-form__label" htmlFor="f-email">Corporate Email *</label>
                    <input id="f-email" name="email" type="email" className={`c-form__input${errs.email ? ' err' : ''}`} placeholder="you@company.com" value={form.email} onChange={change} />
                    {errs.email && <span className="c-form__err">{errs.email}</span>}
                  </div>
                </div>
                <div className="c-form__row">
                  <div className="c-form__group">
                    <label className="c-form__label" htmlFor="f-company">Company</label>
                    <input id="f-company" name="company" className="c-form__input" placeholder="Organisation (optional)" value={form.company} onChange={change} />
                  </div>
                  <div className="c-form__group">
                    <label className="c-form__label" htmlFor="f-phone">Phone / WhatsApp</label>
                    <input id="f-phone" name="phone" className="c-form__input" placeholder="+232 76 000 000" value={form.phone} onChange={change} />
                  </div>
                </div>
                <div className="c-form__group">
                  <label className="c-form__label" htmlFor="f-type">Consignment Type *</label>
                  <select id="f-type" name="type" className={`c-form__input c-form__select${errs.type ? ' err' : ''}`} value={form.type} onChange={change}>
                    <option value="">— Select type —</option>
                    {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errs.type && <span className="c-form__err">{errs.type}</span>}
                </div>
                <div className="c-form__group">
                  <label className="c-form__label" htmlFor="f-msg">Inquiry Details *</label>
                  <textarea id="f-msg" name="message" className={`c-form__input c-form__textarea${errs.message ? ' err' : ''}`} rows={5} placeholder="Describe your shipment: origin, destination, volume, any specific requirements..." value={form.message} onChange={change} />
                  {errs.message && <span className="c-form__err">{errs.message}</span>}
                </div>
                <button className="btn btn--primary c-form__submit" onClick={submit}>
                  Submit Inquiry →
                </button>
                <p className="c-form__note">We respond within 2 business hours. Your data is used only to respond to this inquiry.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="contact-aside reveal reveal-delay-2">

            <div className="contact-aside__card contact-aside__card--dark">
              <p className="contact-aside__card-label">Our Office</p>
              <address className="contact-aside__address">
                <div className="contact-aside__addr-row">
                  <span>📍</span>
                  <div>
                    <strong>67 Bathurst Street</strong><br />
                    Pa Demba Road<br />
                    Freetown, Sierra Leone
                  </div>
                </div>
                <div className="contact-aside__addr-row">
                  <span>📞</span>
                  <a href="tel:+23279000000" className="contact-aside__link">+232 79 000 000</a>
                </div>
                <div className="contact-aside__addr-row">
                  <span>✉</span>
                  <a href="mailto:ops@klishlogistics.sl" className="contact-aside__link">ops@klishlogistics.sl</a>
                </div>
              </address>
            </div>

            <div className="contact-aside__card">
              <p className="contact-aside__card-label" style={{ color: 'var(--steel)' }}>Operating Hours</p>
              <div className="contact-hours">
                <div className="contact-hours__row"><span>Mon – Fri</span><span className="open">8:00 – 17:30</span></div>
                <div className="contact-hours__row"><span>Saturday</span><span className="open">9:00 – 13:00</span></div>
                <div className="contact-hours__row contact-hours__row--off"><span>Sunday</span><span>Closed</span></div>
              </div>
            </div>

            <div className="contact-aside__card">
              <p className="contact-aside__card-label" style={{ color: 'var(--steel)' }}>Response Commitment</p>
              <div className="contact-sla">
                <div className="contact-sla__row"><span className="contact-sla__val">2 hrs</span><span>General inquiries (business hours)</span></div>
                <div className="contact-sla__row"><span className="contact-sla__val">30 min</span><span>Urgent clearance queries</span></div>
                <div className="contact-sla__row"><span className="contact-sla__val">24 hrs</span><span>Quote turnaround for new shipments</span></div>
              </div>
            </div>

          </aside>
        </div>
      </section>

    </div>
  );
}
