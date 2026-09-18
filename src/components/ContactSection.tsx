import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 80%" },
      });
      gsap.fromTo(infoRef.current, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: infoRef.current, start: "top 82%" },
        delay: 0.1,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const people = [
    {
      name: "Mgr. Tomáš Svoboda",
      role: t("contact.info.role_tomas"),
      email: "svobodatomas@ecoformitech.cz",
    },
    {
      name: "Ing. Michal Salem",
      role: t("contact.info.role_michal"),
      email: "michaelsalem@ecoformitech.cz",
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,oklch(62%_0.20_162/5%)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-[oklch(62%_0.20_162/25%)] bg-[oklch(62%_0.20_162/6%)] text-[oklch(79%_0.18_162)] text-sm font-medium">
            {t("contact.badge")}
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-5"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {t("contact.headline")}
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">{t("contact.subheadline")}</p>
        </div>

        <div ref={infoRef} className="max-w-3xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {people.map((person) => (
              <a
                key={person.email}
                href={`mailto:${person.email}`}
                className="group rounded-2xl border border-white/7 bg-[oklch(11%_0.015_250)] p-6 flex items-start gap-4 hover:border-[oklch(62%_0.20_162/40%)] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-white/90 text-sm font-medium truncate">{person.name}</div>
                  <div className="text-white/35 text-xs mb-1.5">{person.role}</div>
                  <div className="text-[oklch(79%_0.18_162)] text-sm font-medium truncate group-hover:underline">
                    {person.email}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Location */}
            <div className="rounded-2xl border border-white/7 bg-[oklch(11%_0.015_250)] p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-white/35 mb-0.5">{t("contact.info.location_label")}</div>
                <div className="text-white/75 text-sm font-medium">{t("contact.info.location")}</div>
              </div>
            </div>

            {/* Partnership types */}
            <div className="rounded-2xl border border-white/7 bg-[oklch(11%_0.015_250)] p-6">
              <p className="text-white/40 text-xs mb-4">{t("contact.info.partnership_label")}</p>
              {(t("contact.info.partnership_types", { returnObjects: true }) as string[]).map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 py-1.5 border-b border-white/5 last:border-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-[oklch(62%_0.20_162)]" />
                  <span className="text-white/55 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
