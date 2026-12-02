import React, { useState } from 'react';
import { BUSINESS } from '../data/siteData.js';
import { Ic, Mandala } from '../components/Icons.jsx';

const SCULPTURE_TYPES = [
  'Deity idol',
  'Shivalinga',
  'Nandi',
  'Peetha / pedestal',
  'Custom carving',
  'Other',
];

const STONE_OPTIONS = [
  'Black Krishna Shila',
  'Granite',
  'Not sure – need guidance',
];

export default function Contact({ onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    type: 'Deity idol',
    stone: 'Black Krishna Shila',
    message: '',
  });
  const [error, setError] = useState('');
  const [sentHint, setSentHint] = useState(false);

  const updateField = (key) => (ev) => {
    setForm((prev) => ({ ...prev, [key]: ev.target.value }));
    if (error) setError('');
    if (sentHint) setSentHint(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError('Please enter your name and a short message.');
      return;
    }
    setError('');
    const txt = `Namaste, I am ${form.name.trim()}${
      form.phone.trim() ? ` (${form.phone.trim()})` : ''
    }.\nI am interested in: ${form.type} (${form.stone}).\n${form.message.trim()}`;
    window.open(
      `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(txt)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSentHint(true);
  };

  return (
    <>
      <section className="ph-hero">
        <Mandala cls="mand2" />
        <div className="wrap">
          <div className="crumb">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </div>
          <h1>Contact Our Artisans</h1>
          <p>
            Call, message on WhatsApp, or visit our Karkala stone-carving
            workshop.
          </p>
        </div>
      </section>

      <section className="sec sec-ivory">
        <div className="wrap cg">
          <div className="cg-info">
            <div className="cc">
              <div className="i">
                <Ic n="phone" />
              </div>
              <div>
                <h3>Call {BUSINESS.owner}</h3>
                <p>Discuss sculpture sizes, stone selection and timelines directly.</p>
                <p className="cc-act">
                  <a href={`tel:+91${BUSINESS.phone}`}>+91 {BUSINESS.phone}</a>
                </p>
              </div>
            </div>

            <div className="cc">
              <div className="i">
                <Ic n="wa" />
              </div>
              <div>
                <h3>WhatsApp Enquiry</h3>
                <p>Send photos, temple drawings or approximate measurements.</p>
                <p className="cc-act">
                  <a
                    href={`https://wa.me/${BUSINESS.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp <Ic n="ext" />
                  </a>
                </p>
              </div>
            </div>

            <div className="cc">
              <div className="i">
                <Ic n="pin" />
              </div>
              <div>
                <h3>Workshop &amp; Office</h3>
                <p>{BUSINESS.address}</p>
                <p className="cc-act">
                  <a
                    href={BUSINESS.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions <Ic n="ext" />
                  </a>
                </p>
              </div>
            </div>

            <div className="c-guide">
              <h4>Helpful details for your enquiry</h4>
              <ul>
                <li>
                  <Ic n="chk" /> Deity form, Nandi, Shivalinga or peetha type
                </li>
                <li>
                  <Ic n="chk" /> Approximate height in inches or feet
                </li>
                <li>
                  <Ic n="chk" /> Indoor sanctum or outdoor placement
                </li>
              </ul>
            </div>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="kick">WhatsApp Enquiry</div>
            <h3>Request a Quote</h3>
            <p>
              Complete the form below to open WhatsApp with your message ready
              to send to {BUSINESS.owner}.
            </p>

            <div className="form-row">
              <div>
                <label htmlFor="c-name">Your name *</label>
                <input
                  id="c-name"
                  value={form.name}
                  onChange={updateField('name')}
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label htmlFor="c-phone">Phone (optional)</label>
                <input
                  id="c-phone"
                  type="tel"
                  value={form.phone}
                  onChange={updateField('phone')}
                  autoComplete="tel"
                  placeholder="+91 ..."
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="c-type">I need</label>
                <select
                  id="c-type"
                  value={form.type}
                  onChange={updateField('type')}
                >
                  {SCULPTURE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="c-stone">Preferred stone</label>
                <select
                  id="c-stone"
                  value={form.stone}
                  onChange={updateField('stone')}
                >
                  {STONE_OPTIONS.map((stone) => (
                    <option key={stone} value={stone}>
                      {stone}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label htmlFor="c-msg">Message *</label>
            <textarea
              id="c-msg"
              rows="4"
              value={form.message}
              onChange={updateField('message')}
              placeholder="Deity, approximate height, stone preference, and where it will be installed"
              required
            />

            {error && (
              <div className="err" role="alert">
                {error}
              </div>
            )}
            {sentHint && (
              <div className="ok-hint" role="status">
                WhatsApp opened in a new tab with your enquiry message ready to
                send.
              </div>
            )}

            <button type="submit" className="btn btn-gold">
              <Ic n="wa" />
              <span>Send on WhatsApp</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
