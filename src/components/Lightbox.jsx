import React, { useEffect } from 'react';
import { BUSINESS, IMAGES } from '../data/siteData.js';
import { Ic } from './Icons.jsx';

export default function Lightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const current =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (!current) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [current, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={current.t}
      onClick={onClose}
    >
      <button
        type="button"
        className="lb-btn x"
        aria-label="Close lightbox"
        onClick={onClose}
      >
        <Ic n="x" />
      </button>
      <button
        type="button"
        className="lb-btn pv"
        aria-label="Previous sculpture"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
      >
        <Ic n="l" />
      </button>
      <button
        type="button"
        className="lb-btn nx"
        aria-label="Next sculpture"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
      >
        <Ic n="r" />
      </button>

      <figure onClick={(e) => e.stopPropagation()}>
        <div className="lb-img-wrap">
          <img src={IMAGES[current.k]} alt={current.t} />
        </div>
        <figcaption>
          <div className="lb-meta">
            <span className="lb-cat">{current.c}</span>
            <span className="lb-dot" aria-hidden="true">
              ·
            </span>
            <span className="lb-idx">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <div className="lb-title">{current.t}</div>
          <div className="lb-actions">
            <a
              className="btn btn-gold"
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                `Namaste, I viewed "${current.t}" on Shri Devi Shilpakala and would like to inquire about a similar sculpture.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Ic n="wa" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
