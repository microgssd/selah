const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export const SearchIcon = () => (
  <svg viewBox="0 0 24 24" {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="m15 18-6-6 6-6" /></svg>
);
export const ChevronRight = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="m9 18 6-6-6-6" /></svg>
);
export const ChevronDown = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="m6 9 6 6 6-6" /></svg>
);
export const CloseIcon = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const TextSizeIcon = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="M4 7V5h10v2M9 5v14M7 19h4M14 12v-1h6v1M17 11v8M15.5 19h3" /></svg>
);
export const MenuIcon = () => (
  <svg viewBox="0 0 24 24" {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
