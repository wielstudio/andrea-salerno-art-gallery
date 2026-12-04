/**
 * Auto-scrolling row (CSS only). Content is rendered twice so the loop is seamless;
 * the duplicate is hidden from assistive tech. Pauses on hover/focus.
 * With prefers-reduced-motion the animation is disabled and the row scrolls manually.
 */
export default function Marquee({
  children,
  reverse = false,
  duration = 40,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
}) {
  return (
    <div className="group/marquee overflow-hidden motion-reduce:overflow-x-auto">
      <div
        className="marquee-track flex w-max gap-6 pr-6 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <ul className="flex gap-6">{children}</ul>
        <ul className="flex gap-6" aria-hidden="true" inert>
          {children}
        </ul>
      </div>
    </div>
  );
}
