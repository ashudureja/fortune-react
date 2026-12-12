const line = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": true };

export const LogoMark = ({ className }) => (
  <svg viewBox="0 0 64 80" aria-hidden="true" className={className}>
    <path fill="#4A3728" d="M29 15C15 17 7 31 7 47c0 16 9 28 21 28-5-9-7-20-3-30 4-10 7-19 4-30z" />
    <path fill="#E85D04" d="M34 3c1 9 8 15 14 24 7 11 9 25 3 36-5 9-14 13-22 11-5-9-5-21 0-31 5-9 8-20 5-40z" />
  </svg>
);

export const ArrowIcon = ({ className }) => (
  <svg {...line} strokeWidth="1.8" className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const PhoneIcon = ({ className }) => (
  <svg {...line} strokeWidth="1.7" className={className}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
);

export const InstagramIcon = ({ className }) => (
  <svg {...line} strokeWidth="1.7" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

export const PinIcon = ({ className }) => (
  <svg {...line} strokeWidth="1.7" className={className}><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
);

export const MapPin = ({ className }) => (
  <svg viewBox="0 0 74 92" aria-hidden="true" className={className}>
    <path fill="#3a2d28" d="M37 2C18 2 4 16 4 35c0 24 33 55 33 55s33-31 33-55C70 16 56 2 37 2z" />
    <g transform="translate(25 15) scale(.38)">
      <path fill="#f3e9df" d="M29 15C15 17 7 31 7 47c0 16 9 28 21 28-5-9-7-20-3-30 4-10 7-19 4-30z" />
      <path fill="#F97316" d="M34 3c1 9 8 15 14 24 7 11 9 25 3 36-5 9-14 13-22 11-5-9-5-21 0-31 5-9 8-20 5-40z" />
    </g>
  </svg>
);
