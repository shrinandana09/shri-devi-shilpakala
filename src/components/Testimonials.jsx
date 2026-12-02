import React from 'react';
import { TESTIMONIALS } from '../data/testimonialsData.js';
import { Ic, SectionHead } from './Icons.jsx';

export default function Testimonials() {
  return (
    <section
      className="sec sec-dark test-sec"
      aria-labelledby="testimonials-heading"
    >
      <div className="wrap">
        <SectionHead
          centered
          dark
          headingId="testimonials-heading"
          k="Testimonials"
          t="Appreciation for Our Craftsmanship"
          p="Words celebrating the traditional stone artistry and finishing of Shri Devi Shilpakala."
        />

        <div className="tgrid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="tcard">
              <div className="tcard-top">
                <span className="tquote" aria-hidden="true">
                  <Ic n="quote" />
                </span>
                <span className="tquote-rule" aria-hidden="true" />
              </div>

              <blockquote className="tbody">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="tfoot">
                <strong className="tauthor">{item.name}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
