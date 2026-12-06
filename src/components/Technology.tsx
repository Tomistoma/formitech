import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import { Container, SplitHead } from "./ui";

type Item = { title: string; text: string };

export default function Technology() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const steps = asArray<Item>(t("tech.steps", { returnObjects: true }));
  const benefits = asArray<Item>(t("tech.benefits", { returnObjects: true }));

  return (
    <section id="technology" ref={ref} className="bg-mist py-20 md:py-28">
      <Container>
        <SplitHead eyebrow={t("tech.eyebrow")} headline={t("tech.headline")} lead={t("tech.lead")} />

        {/* Process: CO2 -> steps -> PHB */}
        <div data-reveal className="grid md:grid-cols-[auto_1fr_1fr_1fr_auto] border-t border-b border-line mb-20">
          <Endpoint label="CO₂" />
          {steps.map((s, i) => (
            <div key={s.title} className="py-8 md:py-10 md:px-8 border-b md:border-b-0 md:border-l border-line">
              <div className="mono text-sm text-accent mb-6">0{i + 1}</div>
              <h3 className="narrow-regular text-ink text-[34px] leading-none mb-3">{s.title}</h3>
              <p className="text-lg leading-snug text-ink-soft/80">{s.text}</p>
            </div>
          ))}
          <Endpoint label="PHB" accent />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {benefits.map((b, i) => (
            <div key={b.title} data-reveal={i * 0.06}>
              <h4 className="text-lg font-semibold text-ink mb-1">{b.title}</h4>
              <p className="text-lg leading-snug text-ink-soft/75">{b.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Endpoint({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <div className={`flex items-center md:justify-center py-8 md:px-10 ${accent ? "md:border-l border-line" : ""}`}>
      <span className={`narrow text-[64px] md:text-[80px] ${accent ? "text-accent" : "text-ink/30"}`}>{label}</span>
    </div>
  );
}
