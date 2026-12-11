type P = { className?: string };

export const ChevronDown = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const Apple = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.05 12.04c-.03-2.7 2.2-4 2.3-4.06-1.25-1.83-3.2-2.08-3.9-2.11-1.66-.17-3.24.98-4.08.98-.84 0-2.14-.96-3.52-.93-1.81.03-3.48 1.05-4.41 2.67-1.88 3.26-.48 8.1 1.35 10.75.9 1.3 1.97 2.76 3.37 2.7 1.35-.05 1.86-.87 3.5-.87 1.63 0 2.09.87 3.52.84 1.45-.03 2.37-1.32 3.26-2.62 1.03-1.5 1.45-2.96 1.48-3.04-.03-.01-2.84-1.09-2.87-4.31zM14.4 4.1c.74-.9 1.24-2.15 1.1-3.4-1.07.04-2.36.71-3.13 1.61-.69.8-1.29 2.08-1.13 3.3 1.19.09 2.4-.6 3.16-1.51z" />
  </svg>
);

export const GooglePlay = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M5 3.4l14.6 8.6L5 20.6z" />
    <path d="M5 3.4L14 12l-9 8.6M14 12l5.6 0" />
  </svg>
);

export const Bell = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9a6 6 0 1112 0c0 5 2 6.5 2 6.5H4S6 14 6 9z" />
    <path d="M10 19a2 2 0 004 0" />
  </svg>
);

export const ArrowUpDown = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 20V5m0 0L4.5 8.5M8 5l3.5 3.5M16 4v15m0 0l-3.5-3.5M16 19l3.5-3.5" />
  </svg>
);

export const Tether = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#26a17b" />
    <path d="M13.2 10.7v-1.4h3.4V7H7.4v2.3h3.4v1.4c-2.6.1-4.5.6-4.5 1.2s2 1.1 4.5 1.2v4.3h2.4v-4.3c2.6-.1 4.5-.6 4.5-1.2s-1.9-1.1-4.5-1.2zm0 2c-.1 0-.7 0-1.2 0s-1.1 0-1.2 0c-2-.1-3.5-.4-3.5-.8s1.5-.7 3.5-.8v1.4c.1 0 .7.1 1.2.1s1.1 0 1.2-.1v-1.4c2 .1 3.5.4 3.5.8s-1.5.7-3.5.8z" fill="#fff" />
  </svg>
);

export const Sparkle = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 0c.6 5.6 2.4 9.9 4.6 10.9C19.2 12 24 12 24 12s-4.8 0-7.4 1.1C14.4 14.1 12.6 18.4 12 24c-.6-5.6-2.4-9.9-4.6-10.9C4.8 12 0 12 0 12s4.800 0 7.400-1.100C9.600 9.900 11.400 5.600 12 0z" />
  </svg>
);

export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);
