import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import PelletField from "./PelletField";
import { Container } from "./ui";

export default function Hero() {
  const { t } = useTranslation();
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current!.children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 }
    );
  }, []);

  return (
    <section className="relative h-[78vh] min-h-[560px] max-h-[820px] overflow-hidden bg-forest grain">
      <PelletField />
      {/* Darken the left/bottom so the headline stays legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest/70 to-transparent" />

      <Container className="relative h-full flex flex-col justify-end pb-14 md:pb-16">
        <div ref={textRef}>
          <h1 className="narrow text-white text-[64px] sm:text-[88px] md:text-[116px] mb-7">
            {t("hero.headline")
              .split("\n")
              .map((l, i) => (
                <span key={i} className="block">{l}</span>
              ))}
          </h1>
          <div className="flex items-center gap-3 mono text-[11px] text-white/70 uppercase">
            <span className="border border-white/50 px-1.5 py-0.5">{t("hero.tag")}</span>
            <span className="hidden sm:inline">{t("hero.coords")}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
