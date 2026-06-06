import { useEffect, useRef } from "react";
import gsap from "gsap";

type Logo = {
  name: string;
  logo: string;
  url: string;
};

type LogoSliderProps = {
  logos: Logo[];
};

export default function LogoSlider({ logos }: LogoSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const renderedLogos = [...logos, ...logos];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 18,
        ease: "none",
        repeat: -1,
      });
    }, track);

    return () => {
      ctx.revert();
      tweenRef.current = null;
    };
  }, [logos]);

  const pause = () => tweenRef.current?.pause();
  const play = () => tweenRef.current?.play();

  return (
    <div
      className="relative overflow-hidden py-2"
      onMouseEnter={pause}
      onMouseLeave={play}
      onFocus={pause}
      onBlur={play}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream/80 to-transparent" />

      <div
        ref={trackRef}
        className="flex w-max gap-4 pr-4 will-change-transform"
      >
        {renderedLogos.map((brand, index) => {
          const isDuplicate = index >= logos.length;

          return (
            <a
              key={`${brand.name}-${index}`}
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isDuplicate ? -1 : 0}
              aria-hidden={isDuplicate}
              aria-label={isDuplicate ? undefined : `Visit ${brand.name}`}
              className="flex h-36 w-44 shrink-0 flex-col items-center justify-center gap-4 px-4 py-3 text-center transition-opacity hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
            >
              <img
                src={brand.logo}
                alt={isDuplicate ? "" : `${brand.name} logo`}
                className="max-h-16 max-w-[140px] object-contain"
                loading={isDuplicate ? "eager" : "lazy"}
              />
              <span className="font-sans text-xs font-medium uppercase tracking-wide text-brown">
                {brand.name}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
