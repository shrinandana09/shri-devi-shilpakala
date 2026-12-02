import React, { useState, useCallback, useEffect } from 'react';
import {
  BUSINESS,
  COLLECTION_CATEGORIES,
  CRAFTSMANSHIP_STAGES,
  GALLERY_ITEMS,
  IMAGES,
} from '../data/siteData.js';
import { Ic, Mandala, SectionHead } from '../components/Icons.jsx';
import Lightbox from '../components/Lightbox.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { setupReveal } from '../utils/reveal.js';

export default function Home({ onNavigate }) {
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) =>
      collectionFilter === 'All' ||
      (item.collections && item.collections.includes(collectionFilter))
  );

  const navigateLightbox = useCallback(
    (dir) => {
      setLightboxIdx((idx) =>
        idx === null
          ? null
          : (idx + dir + filteredItems.length) % filteredItems.length
      );
    },
    [filteredItems.length]
  );

  useEffect(() => {
    const id = setTimeout(setupReveal, 40);
    return () => clearTimeout(id);
  }, [collectionFilter]);

  return (
    <>
      {/* 1. CINEMATIC FULL-HEIGHT HERO */}
      <section className="hero">
        <div className="hero-bg-mandala" aria-hidden="true">
          <Mandala cls="mand" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">
              <Ic n="pin" />
              <span>{BUSINESS.locationShort}</span>
            </span>
            <h1>Crafting Divine Stories in Stone</h1>
            <p className="lead">
              Where traditional craftsmanship meets timeless devotion. Discover
              handcrafted stone sculptures, divine idols and architectural
              masterpieces from Shri Devi Shilpakala.
            </p>
            <div className="cta">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onNavigate('gallery')}
              >
                <span>Explore Our Sculptures</span>
                <Ic n="arr" />
              </button>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onNavigate('contact')}
              >
                <span>Contact Our Artisans</span>
              </button>
            </div>

            <div className="hero-pillars" aria-label="Workshop craft highlights">
              <div>
                <small>Stone</small>
                <strong>Krishna Shila &amp; Granite</strong>
              </div>
              <div>
                <small>Technique</small>
                <strong>Hand-Carved by Chisel</strong>
              </div>
              <div>
                <small>Workshop</small>
                <strong>Jodukatte, Karkala</strong>
              </div>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-frame-main">
              <img
                src={IMAGES.vishnu}
                alt="Sri Vishnu with prabhavali carved in black stone"
              />
              <div className="hero-caption">
                <small>Hand-Carved Deity</small>
                <span>Sri Vishnu with prabhavali</span>
              </div>
            </div>
            <div className="hero-frame-inset">
              <img
                src={IMAGES.deviFace}
                alt="Devi – face and crown detail"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTION SECTION */}
      <section className="sec sec-ivory">
        <div className="wrap">
          <div className="head split-head">
            <div>
              <div className="kick">Featured Collection</div>
              <h2>Sacred Sculptures &amp; Temple Works</h2>
              <p className="head-sub">
                Genuine hand-carved works photographed at our Karkala workshop.
                Select any piece to inspect in full detail.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-charcoal"
              onClick={() => onNavigate('gallery')}
            >
              <span>Full Gallery</span>
              <Ic n="arr" />
            </button>
          </div>

          <div
            className="filters"
            role="tablist"
            aria-label="Filter featured collection by category"
          >
            {COLLECTION_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={collectionFilter === cat}
                className={`fl${collectionFilter === cat ? ' on' : ''}`}
                onClick={() => {
                  setCollectionFilter(cat);
                  setLightboxIdx(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="col-grid">
            {filteredItems.map((item, idx) => (
              <button
                type="button"
                key={item.k}
                className={`col-card${
                  collectionFilter === 'All' && idx === 0 ? ' col-card-lead' : ''
                }`}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Inspect ${item.t}`}
              >
                <div className="col-img">
                  <img
                    src={IMAGES[item.k]}
                    alt={item.t}
                    loading="lazy"
                    style={{ objectPosition: item.pos || 'center' }}
                  />
                  <span className="col-zoom" aria-hidden="true">
                    <Ic n="zoom" />
                  </span>
                </div>
                <div className="col-cap">
                  <small>{item.collections.join(' · ')}</small>
                  <h3>{item.t}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CRAFTSMANSHIP SECTION */}
      <section className="sec sec-dark">
        <div className="wrap">
          <SectionHead
            centered
            dark
            k="Traditional Process"
            t="Craftsmanship in Every Chisel Stroke"
            p="Each sculpture progresses patiently through traditional stone-carving stages at our Karkala workshop."
          />

          <div className="craft-grid">
            {CRAFTSMANSHIP_STAGES.map((stage) => (
              <article className="craft-card" key={stage.step}>
                <div className="craft-img">
                  <img
                    src={IMAGES[stage.imageKey]}
                    alt={stage.alt}
                    loading="lazy"
                    style={{ objectPosition: stage.pos }}
                  />
                  <span className="craft-num">{stage.step}</span>
                </div>
                <div className="craft-body">
                  <h3>{stage.title}</h3>
                  <p>{stage.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL ABOUT PREVIEW */}
      <section className="sec sec-white">
        <div className="wrap ed-about">
          <div className="ed-visual">
            <div className="ed-main">
              <img
                src={IMAGES.devi}
                alt="Goddess on lotus peetha"
                loading="lazy"
              />
            </div>
            <div className="ed-owner">
              <img
                src={IMAGES.owner}
                alt={`${BUSINESS.owner}, ${BUSINESS.name}`}
                loading="lazy"
              />
              <div>
                <strong>{BUSINESS.owner}</strong>
                <span>{BUSINESS.name}</span>
              </div>
            </div>
          </div>

          <div className="ed-copy">
            <div className="kick">About the Workshop</div>
            <h2>Rooted in Karkala&apos;s Shilpa Tradition</h2>
            <p>
              Karkala is renowned across Karnataka for its stone temples and
              monolithic sculpture. At {BUSINESS.name}, proprietor{' '}
              {BUSINESS.owner} oversees every commission from stone selection
              to final finish.
            </p>
            <p>
              Working in black Krishna shila and granite, we craft deities,
              Shivalingas, Nandi sculptures and temple peethas tailored for
              temples, trusts and home shrines.
            </p>
            <div className="ed-details">
              <div>
                <small>Workshop Address</small>
                <span>{BUSINESS.address}</span>
              </div>
              <div>
                <small>Direct Telephone</small>
                <a href={`tel:+91${BUSINESS.phone}`}>+91 {BUSINESS.phone}</a>
              </div>
            </div>
            <div className="cta">
              <button
                type="button"
                className="btn btn-charcoal"
                onClick={() => onNavigate('about')}
              >
                <span>Read Our Story</span>
                <Ic n="arr" />
              </button>
              <a className="btn btn-outline-dark" href={`tel:+91${BUSINESS.phone}`}>
                <Ic n="phone" />
                <span>Call {BUSINESS.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <Testimonials />

      {/* 6. CONSULTATION BAND */}
      <section className="sec sec-ivory band-wrap">
        <div className="wrap">
          <div className="band">
            <div>
              <div className="kick">Commission an Artwork</div>
              <h2>Discuss a Deity, Shivalinga or Temple Peetha</h2>
              <p>
                Speak directly with {BUSINESS.owner} or share reference drawings
                on WhatsApp to discuss stone, proportions and delivery.
              </p>
            </div>
            <div className="cta">
              <a className="btn btn-gold" href={`tel:+91${BUSINESS.phone}`}>
                <Ic n="phone" />
                <span>Call {BUSINESS.phone}</span>
              </a>
              <a
                className="btn btn-outline-light"
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ic n="wa" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={navigateLightbox}
      />
    </>
  );
}
