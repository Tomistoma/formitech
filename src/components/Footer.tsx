import { useTranslation } from "react-i18next";
import { NAV_LINKS } from "../lib/helpers";
import { Wordmark } from "./Navbar";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const people = [
    { name: "Ing. Michael Salem", role: t("footer.role_michael"), email: "michaelsalem@ecoformitech.cz" },
    { name: "Mgr. Tomáš Svoboda", role: t("footer.role_tomas"), email: "svobodatomas@ecoformitech.cz" },
  ];

  return (
    <footer id="contact" className="bg-white text-ink border-t border-line">
      <div className="grid md:grid-cols-[1.36fr_1fr] [&>*]:min-w-0">
        <div className="px-6 md:pl-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))] md:pr-12 py-10 md:py-12 border-b md:border-b-0 md:border-r border-line">
          <div className="narrow text-[36px] md:text-[40px] leading-none mb-16">{t("footer.tagline")}</div>
          <div className="text-xl mb-2">{t("footer.company")}</div>
          <ul className="space-y-1.5">
            {NAV_LINKS.map((l) => (
              <li key={l.key}>
                <a href={l.href} className="text-[15px] hover:text-accent transition-colors">{t(`nav.${l.key}`)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-6 md:px-12 py-10 md:py-12">
          <a href="#" className="block text-[60px] sm:text-[88px] md:text-[80px] xl:text-[104px] leading-none mb-10">
            <Wordmark />
          </a>
          <div className="text-sm mb-4">{t("footer.contact")}</div>
          <div className="space-y-5">
            {people.map((p) => (
              <div key={p.email}>
                <div className="mono text-[11px] uppercase text-ink/50">{p.role} · {p.name}</div>
                <a href={`mailto:${p.email}`} className="text-xl hover:text-accent transition-colors break-all">{p.email}</a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line px-6 md:px-12 py-5 text-xs flex gap-10">
        <span>© {year} Ecoformitech, {t("footer.rights")}</span>
      </div>
    </footer>
  );
}
