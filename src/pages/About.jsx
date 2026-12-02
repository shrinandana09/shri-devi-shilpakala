import React from 'react';
import { ABOUT_VALUES, BUSINESS, IMAGES } from '../data/siteData.js';
import { Ic, Mandala, SectionHead } from '../components/Icons.jsx';

export default function About({ onNavigate }) {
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
            <span>About</span>
          </div>
          <h1>About {BUSINESS.name}</h1>
          <p>
            Traditional stone sculptors in Karkala, led by {BUSINESS.owner},
            hand-carving deities, Shivalingas, Nandi and temple peethas.
          </p>
        </div>
      </section>

      <section className="sec sec-ivory">
        <div className="wrap ab">
          <div className="ab-media">
            <div className="own">
              <img
                src={IMAGES.owner}
                alt={`${BUSINESS.owner}, owner of ${BUSINESS.name}`}
              />
              <div className="cap">
                <b>{BUSINESS.owner}</b>
                <span>Proprietor · {BUSINESS.name}</span>
              </div>
            </div>
            <div className="ab-sculp">
              <img
                src={IMAGES.vishnu}
                alt="Sri Vishnu with prabhavali"
                loading="lazy"
              />
            </div>
          </div>

          <div className="ab-copy">
            <div className="kick">Our Story</div>
            <h2>Carving from the Town of Sculptors</h2>
            <p>
              Karkala is known across Karnataka for its stone temples and
              monolithic sculpture. {BUSINESS.name} carries that traditional
              shilpa craft forward from our workshop at Jodukatte, creating
              idols and temple pieces for devotees, trusts and homes.
            </p>
            <p>
              Under the guidance of {BUSINESS.owner}, each commission begins
              with a direct discussion about the deity, dimensions and stone,
              and is completed only when every ornament, proportion and finish
              meets traditional standards.
            </p>

            <div className="ab-facts">
              <div>
                <small>Workshop</small>
                <strong>Jodukatte, Karkala</strong>
              </div>
              <div>
                <small>Primary Stones</small>
                <strong>Krishna Shila &amp; Granite</strong>
              </div>
              <div>
                <small>Direct Contact</small>
                <strong>{BUSINESS.owner} · {BUSINESS.phone}</strong>
              </div>
            </div>

            <div className="cta" style={{ marginTop: 28 }}>
              <a className="btn btn-gold" href={`tel:+91${BUSINESS.phone}`}>
                <Ic n="phone" />
                <span>Talk to {BUSINESS.owner}</span>
              </a>
              <button
                type="button"
                className="btn btn-charcoal"
                onClick={() => onNavigate('gallery')}
              >
                <span>Explore Sculptures</span>
                <Ic n="arr" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <SectionHead
            centered
            k="What We Stand For"
            t="Craft Anchored in Integrity"
            p="Every commission is shaped by patience, traditional proportions and honest material selection."
          />

          <div className="vals">
            {ABOUT_VALUES.map((val) => (
              <div className="val" key={val.title}>
                <span className="val-ico">
                  <Ic n={val.icon} />
                </span>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-dark">
        <div className="wrap stone">
          <div className="stone-media">
            <img
              src={IMAGES.nandiRough}
              alt="Nandi – carving in progress"
              loading="lazy"
            />
            <span className="stone-tag">Nandi – carving in progress</span>
          </div>

          <div>
            <div className="kick">Material &amp; Technique</div>
            <h2 className="stone-title">Slow Work, Lasting Results</h2>
            <p className="stone-p">
              A rough block is first shaped to its primary outline, then carved
              layer by layer by hand. Detailed finishing and polishing create
              the even, dark sheen visible in our completed pieces.
            </p>
            <p className="stone-p">
              We work in both <strong>Krishna shila (black stone)</strong> and{' '}
              <strong>granite</strong>, advising you on the stone best suited to
              your size, placement and budget.
            </p>

            <div className="stone-cards">
              <div className="stone-mini">
                <h4>Krishna Shila</h4>
                <p>
                  Fine-grained black stone suited for delicate deity features,
                  ornaments and indoor sanctums.
                </p>
              </div>
              <div className="stone-mini">
                <h4>Granite</h4>
                <p>
                  Dense, weather-resilient stone suited for tulsi peethas,
                  pedestals and outdoor installations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-ivory band-wrap">
        <div className="wrap">
          <div className="band">
            <div>
              <div className="kick">Visit Us</div>
              <h2>Visit the Workshop in Karkala</h2>
              <p>{BUSINESS.address}</p>
            </div>
            <div className="cta">
              <a
                className="btn btn-gold"
                href={BUSINESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ic n="pin" />
                <span>Open in Maps</span>
              </a>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onNavigate('contact')}
              >
                <span>Contact Details</span>
                <Ic n="arr" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
