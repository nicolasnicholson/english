// Iconos SVG en línea (sin emojis, sin dependencias).
// Trazo de 1.7 con currentColor: heredan el color del texto.

const P: Record<string, React.ReactNode> = {
  volume: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16.5 8.5a5 5 0 0 1 0 7" /><path d="M19 6a9 9 0 0 1 0 12" /></>,
  volumeOff: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m17 9 4 6M21 9l-4 6" /></>,
  translate: <><path d="M3 5h9M7.5 5V3M10 5c0 4-3 8-7 9" /><path d="M5 11c1.5 2.5 3.5 4 6 5" /><path d="m12.5 21 4.5-11 4.5 11M14.3 17h5.4" /></>,
  play: <path d="M7 4.5v15l12-7.5-12-7.5Z" />,
  slow: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  cross: <path d="m6 6 12 12M18 6 6 18" />,
  lock: <><rect x="4.5" y="10" width="15" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  flame: <path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-1.6.8-3 1.6-4 .2 1.4 1 2.2 1.9 2.2C12.8 10.2 12 6.5 12 3Z" />,
  refresh: <><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v5h-5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z" /></>,
  pencil: <><path d="M4 20h4L20 8l-4-4L4 16v4Z" /><path d="m14.5 5.5 4 4" /></>,
  cap: <><path d="m2.5 8.5 9.5-4.5 9.5 4.5-9.5 4.5-9.5-4.5Z" /><path d="M6.5 10.5V16c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5.5" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></>,
  headphones: <><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="2.5" y="14" width="4.5" height="6" rx="1.6" /><rect x="17" y="14" width="4.5" height="6" rx="1.6" /></>,
  image: <><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m4.5 17.5 5-5 4.5 4.5 2.5-2.5 3 3" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11" /><path d="M12 13v4M9 20h6" /></>,
  warning: <><path d="M12 4 3 19h18L12 4Z" /><path d="M12 10v4M12 16.5v.5" /></>,
  bulb: <><path d="M9 16a6 6 0 1 1 6 0v2H9v-2Z" /><path d="M10 21h4" /></>,
  arrowRight: <path d="M4 12h15m-5-5 5 5-5 5" />,
  arrowLeft: <path d="M20 12H5m5-5-5 5 5 5" />,
  words: <><path d="M4 6h16M4 12h11M4 18h7" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
  star: <path d="m12 4 2.4 5 5.6.7-4 3.9 1 5.4-5-2.7-5 2.7 1-5.4-4-3.9 5.6-.7L12 4Z" />,
  eye: <><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  mouth: <><path d="M4 12c2.5-4 13.5-4 16 0-2.5 4-13.5 4-16 0Z" /><path d="M8 12h8" /></>,
};

export type IconName = keyof typeof P;

export default function Icon({ n, size = 18, className = "" }: { n: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" className={`inline-block shrink-0 align-[-0.18em] ${className}`}
    >
      {P[n]}
    </svg>
  );
}
