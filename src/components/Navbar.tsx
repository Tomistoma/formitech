import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NAV_LINKS } from "../lib/helpers";

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`narrow lowercase tracking-[-0.04em] ${className}`}>ecoformitech</span>;
}

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(true);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const toggleLang = () => i18n.changeLanguage(i18n.language === "cs" ? "en" : "cs");

  return (
    <>
      {showBar && (
        <div className="bg-accent-soft text-ink">
          <div className="relative flex items-center justify-center gap-4 md:gap-6 px-10 py-2.5">
            <span className="narrow-regular text-lg md:text-[26px] leading-tight text-center">{t("announce.text")}</span>
            <a href="#roadmap" className="hidden sm:inline-block bg-white px-5 py-1.5 text-base md:text-lg hover:bg-ink hover:text-white transition-colors">
              {t("announce.cta")}
            </a>
            <button onClick={() => setShowBar(false)} aria-label="Close" className="absolute right-4 text-xl text-ink/50 hover:text-ink">
              ×
            </button>
          </div>
        </div>
      )}

      <nav className="sticky top-0 z-50 bg-white border-b border-line">
        <div className="flex items-stretch justify-between h-16 pl-6 md:pl-12">
          <a href="#" className="flex items-center text-ink text-[34px]">
            <Wordmark />
          </a>

          <div className="hidden md:flex items-stretch">
            <div className="flex items-center gap-8 pr-9 text-lg text-ink">
              {NAV_LINKS.map((l) => (
                <a key={l.key} href={l.href} className="hover:text-accent transition-colors">
                  {t(`nav.${l.key}`)}
                </a>
              ))}
              <button onClick={toggleLang} className="mono text-sm text-ink/60 hover:text-ink border border-line px-2 py-0.5">
                {i18n.language === "cs" ? "EN" : "CS"}
              </button>
            </div>
            <a href="#contact" className="flex items-center px-9 border-l border-line text-lg text-ink hover:bg-ink hover:text-white transition-colors">
              {t("nav.contact")}
            </a>
          </div>

          <button className="md:hidden px-6 text-2xl text-ink" onClick={() => setOpen(true)} aria-label="Menu">
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-white flex flex-col px-6 py-5">
          <div className="flex items-center justify-between mb-10">
            <span className="text-ink text-[34px]"><Wordmark /></span>
            <button onClick={() => setOpen(false)} className="text-3xl text-ink" aria-label="Close menu">×</button>
          </div>
          <div className="flex flex-col gap-3">
            {[...NAV_LINKS, { key: "contact", href: "#contact" }].map((l) => (
              <a key={l.key} href={l.href} onClick={() => setOpen(false)} className="narrow text-[44px] text-ink">
                {t(`nav.${l.key}`)}
              </a>
            ))}
          </div>
          <button onClick={toggleLang} className="mt-auto self-start mono text-sm border border-line px-3 py-1 text-ink">
            {i18n.language === "cs" ? "English" : "Čeština"}
          </button>
        </div>
      )}
    </>
  );
}
