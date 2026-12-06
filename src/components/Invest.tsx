import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import PelletField from "./PelletField";
import { Button, Container } from "./ui";

/** Investor CTA: an inset image card like a "join us" banner. */
export default function Invest() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const options = asArray<{ amount: string; label: string }>(t("invest.options", { returnObjects: true }));
  const partners = asArray<string>(t("invest.partners", { returnObjects: true }));

  return (
    <section id="invest" ref={ref} className="bg-white pb-20 md:pb-28">
      <Container>
        <div data-reveal className="relative overflow-hidden bg-forest grain min-h-[720px] md:min-h-[820px] flex flex-col justify-end">
          <PelletField count={180} offsetX={9} background="#1b2a23" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/40 to-transparent" />

          <div className="relative p-8 md:p-12">
            <div className="narrow-regular text-white text-2xl mb-4">{t("invest.eyebrow")}</div>
            <h2 className="narrow text-white text-[44px] md:text-[58px] mb-10">
              {t("invest.headline")
                .split("\n")
                .map((l, i) => (
                  <span key={i} className="block">{l}</span>
                ))}
            </h2>

            <div className="grid sm:grid-cols-2 gap-8 max-w-[760px] mb-8">
              {options.map((o) => (
                <div key={o.amount} className="border-t border-white/40 pt-4">
                  <div className="narrow text-white text-[56px] md:text-[72px] leading-[0.9] mb-2">{o.amount}</div>
                  <div className="text-lg text-white/80">{o.label}</div>
                </div>
              ))}
            </div>
            <p className="mono text-xs uppercase text-white/60 mb-8 max-w-[640px]">{t("invest.milestone")}</p>

            <Button href="#contact">{t("invest.cta")}</Button>

            <div className="mt-12 pt-6 border-t border-white/20 flex flex-col md:flex-row md:items-center gap-3 md:gap-10">
              <span className="mono text-xs uppercase text-white/50">{t("invest.partners_label")}</span>
              <div className="flex flex-wrap gap-x-8 gap-y-2">
                {partners.map((p) => (
                  <span key={p} className="text-lg text-white">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
