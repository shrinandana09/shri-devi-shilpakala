import React from 'react';
import { BUSINESS, CATEGORIES, NAV_ITEMS } from '../data/siteData.js';
import { Ic, Lotus } from './Icons.jsx';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fg">
          <div className="f-brand">
            <button
              type="button"
              className="logo"
              onClick={() => onNavigate('home')}
              aria-label={`${BUSINESS.name} home`}
            >
              <Lotus dark />
              <span>
                <b>{BUSINESS.name}</b>
                <small>{BUSINESS.subtitle}</small>
              </span>
            </button>
            <p>
              Traditional Karkala stone sculptors crafting hand-carved deities,
              Shivalingas, Nandi sculptures and temple peethas in black Krishna
              shila and granite.
            </p>
            <div className="f-actions">
              <a className="f-chip" href={`tel:+91${BUSINESS.phone}`}>
                <Ic n="phone" />
                <span>+91 {BUSINESS.phone}</span>
              </a>
              <a
                className="f-chip f-chip-wa"
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ic n="wa" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul>
              {NAV_ITEMS.map(({ key, label }) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(key);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Sculptures</h4>
            <ul>
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <li key={cat}>
                  <a
                    href="#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('gallery', cat);
                    }}
                  >
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Workshop &amp; Contact</h4>
            <p className="f-owner">{BUSINESS.owner}</p>
            <p>{BUSINESS.address}</p>
            <p style={{ marginTop: 12 }}>
              <a
                className="f-map"
                href={BUSINESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ic n="pin" />
                <span>Open in Google Maps</span>
              </a>
            </p>
          </div>
        </div>

        <div className="fb">
          <span>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </span>
          <span>Karkala, Karnataka</span>
        </div>
      </div>
    </footer>
  );
}
