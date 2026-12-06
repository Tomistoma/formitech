import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Fades in every `[data-reveal]` element inside the returned ref when it scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.reveal) || 0;
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return ref;
}

/** Guard for i18n `returnObjects` values that may not have resolved yet. */
export function asArray<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}

export const NAV_LINKS: { key: string; href: string }[] = [
  { key: "technology", href: "#technology" },
  { key: "market", href: "#market" },
  { key: "roadmap", href: "#roadmap" },
  { key: "team", href: "#team" },
  { key: "invest", href: "#invest" },
];
