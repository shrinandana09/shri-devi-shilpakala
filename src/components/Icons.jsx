import React, { useId } from 'react';

const ICON_PATHS = {
  phone:
    'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  wa: 'M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4z',
  chk: 'M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z',
  arr: 'M4 11h12.2l-5.6-5.6L12 4l8 8-8 8-1.4-1.4 5.6-5.6H4z',
  x: 'M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6z',
  menu: 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z',
  l: 'M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z',
  r: 'M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z',
  chisel:
    'M14.7 3.3 20.7 9.3 18.6 11.4l-1.3-1.3-8.8 8.8a2 2 0 0 1-1.4.6H4v-3.1c0-.5.2-1 .6-1.4l8.8-8.8-1.3-1.3zM6 17.5V18h.5l8.8-8.8-.5-.5z',
  star: 'M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.1L12 17.7 5.7 21.3l1.7-7.1L2 9.5l7.1-.6z',
  hand: 'M12 2c-.8 0-1.5.7-1.5 1.5V10h-1V4.5a1.5 1.5 0 0 0-3 0V13l-1.8-1.6a1.5 1.5 0 0 0-2.1 2.1L8 19.5c1 1.3 2.5 2.5 5 2.5 3.6 0 6-2.6 6-6.5V7.5a1.5 1.5 0 0 0-3 0V10h-1V3.5C14 2.7 13.3 2 12.5 2z',
  truck:
    'M3 5h11v4h4l3 3.5V17h-2a3 3 0 0 1-6 0H9a3 3 0 0 1-6 0zm3 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  pen: 'M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z',
  rock: 'M3 19 8 8l4 5 3-4 6 10z',
  quote:
    'M10 7H6a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7zm11 0h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h1v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z',
  zoom: 'M15.5 14h-.79l-.28-.27A6.5 6.5 0 1 0 14 15.5l.27.28v.79L20 21.49 21.49 20zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z',
  ext: 'M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z',
};

export function Ic({ n, className = '', ...props }) {
  return (
    <svg
      className={`ic ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d={ICON_PATHS[n]} />
    </svg>
  );
}

export function Lotus({ dark = false }) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D6B57A" />
          <stop offset="1" stopColor="#B89559" />
        </linearGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="22.5"
        fill={dark ? '#191817' : '#F5F0E7'}
        stroke={`url(#${gradId})`}
        strokeWidth="1.25"
      />
      <path
        d="M24 9c4 5 5 11 0 18-5-7-4-13 0-18zM13 17c6 1 10 6 11 13-7 0-11-5-11-13zM35 17c0 8-4 13-11 13 1-7 5-12 11-13zM12 33h24c-3 5-8 7-12 7s-9-2-12-7z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function Mandala({ cls = '' }) {
  return (
    <svg className={cls} viewBox="-100 -100 200 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.45">
        {[...Array(24)].map((_, i) => (
          <ellipse
            key={i}
            rx="9"
            ry="46"
            cy="-46"
            transform={`rotate(${i * 15})`}
            opacity={i % 2 ? 0.35 : 0.75}
          />
        ))}
        <circle r="97" strokeDasharray="1.5 3.5" />
        <circle r="54" />
        <circle r="28" />
      </g>
    </svg>
  );
}

export function SectionHead({
  k,
  t,
  p,
  centered = false,
  dark = false,
  headingId,
}) {
  return (
    <div
      className={`head${centered ? ' c' : ''}${dark ? ' head-dark' : ''}`}
    >
      <div className="kick">{k}</div>
      <h2 id={headingId}>{t}</h2>
      {p && <p>{p}</p>}
    </div>
  );
}
