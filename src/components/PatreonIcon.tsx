/** Patreon mark (vertical bar + disc) drawn as an inline SVG; inherits the text colour. */
export default function PatreonIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`shrink-0 fill-current ${className}`}>
      <circle cx="15" cy="9.5" r="6.5" />
      <rect x="2" y="3" width="3.6" height="18" />
    </svg>
  );
}
