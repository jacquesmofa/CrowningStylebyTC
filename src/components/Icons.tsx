export const WhatsApp = ({ className = 'h-5 w-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20l1.2-4A8.2 8.2 0 1 1 8.3 19z" />
    <path d="M9 8.8c-.4 2.9 3.2 6.6 6.2 6.1l.5-1.6-2-1-.9.9a5 5 0 0 1-2-2l.9-.9-1-2z" />
  </svg>
);
export const Plus = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
    <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
export const Close = () => (
  <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
    <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
