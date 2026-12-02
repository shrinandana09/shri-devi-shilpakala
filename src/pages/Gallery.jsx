import React, { useState, useEffect, useCallback } from 'react';
import {
  BUSINESS,
  CATEGORIES,
  GALLERY_ITEMS,
  IMAGES,
} from '../data/siteData.js';
import { Ic, Mandala } from '../components/Icons.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { setupReveal } from '../utils/reveal.js';

export default function Gallery({
  onNavigate,
  initialCategory = 'All',
  onCategoryChange,
}) {
  const [filter, setFilter] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (CATEGORIES.includes(initialCategory)) {
      setFilter(initialCategory);
      setLightboxIdx(null);
    }
  }, [initialCategory]);

  const filteredList = GALLERY_ITEMS.filter(
    (item) => filter === 'All' || item.c === filter
  );

  const navigateLightbox = useCallback(
    (dir) => {
      setLightboxIdx((idx) =>
        idx === null
          ? null
          : (idx + dir + filteredList.length) % filteredList.length
      );
    },
    [filteredList.length]
  );

  useEffect(() => {
    const id = setTimeout(setupReveal, 40);
    return () => clearTimeout(id);
  }, [filter]);

  const selectCategory = (cat) => {
    setFilter(cat);
    setLightboxIdx(null);
    if (onCategoryChange) onCategoryChange(cat);
  };

  const countFor = (cat) =>
    cat === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((g) => g.c === cat).length;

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
            <span>Gallery</span>
          </div>
          <h1>Sculpture Gallery</h1>
          <p>
            Genuine stone sculptures from our Karkala workshop — from rough
            carving stages to finished sanctum pieces.
          </p>
        </div>
      </section>

      <section className="sec sec-ivory">
        <div className="wrap">
          <div
            className="filters"
            role="tablist"
            aria-label="Filter sculptures by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                className={`fl${filter === cat ? ' on' : ''}`}
                onClick={() => selectCategory(cat)}
              >
                <span>{cat}</span>
                <span className="fl-count">{countFor(cat)}</span>
              </button>
            ))}
          </div>

          <div className="mas">
            {filteredList.map((item, idx) => (
              <button
                type="button"
                key={item.k}
                className="it"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${item.t}`}
              >
                <img
                  src={IMAGES[item.k]}
                  alt={item.t}
                  loading="lazy"
                  style={{ objectPosition: item.pos || 'center' }}
                />
                <span className="it-zoom" aria-hidden="true">
                  <Ic n="zoom" />
                </span>
                <span className="cap">
                  <small>{item.c}</small>
                  <b>{item.t}</b>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredList}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={navigateLightbox}
      />

      <section className="sec sec-white band-wrap">
        <div className="wrap">
          <div className="band">
            <div>
              <div className="kick">Custom Commissions</div>
              <h2>Need a Specific Deity or Dimension?</h2>
              <p>
                Tell us what you are planning and we will carve it to your size
                and stone preference.
              </p>
            </div>
            <div className="cta">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => onNavigate('contact')}
              >
                <span>Get a Quote</span>
                <Ic n="arr" />
              </button>
              <a
                className="btn btn-outline-light"
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ic n="wa" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
