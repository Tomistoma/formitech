import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import { Container, SplitHead } from "./ui";

type Row = { when: string; title: string; text: string; meta: string };

/** Milestones as large-type rows, in the style of an "offices" list. */
export default function Roadmap() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const rows = asArray<Row>(t("roadmap.rows", { returnObjects: true }));

  return (
    <section id="roadmap" ref={ref} className="bg-mist py-20 md:py-28">
      <Container>
        <SplitHead eyebrow={t("roadmap.eyebrow")} headline={t("roadmap.headline")} />
        <div className="border-t border-line">
          {rows.map((r, i) => (
            <div
              key={r.title}
              data-reveal={i * 0.05}
              className="grid md:grid-cols-[1.6fr_1fr] gap-4 md:gap-10 border-b border-line pt-5 pb-6 md:min-h-[190px]"
            >
              <div className="flex flex-col justify-between">
                <div className={`narrow text-[84px] md:text-[116px] leading-[0.85] text-ink`}>
                  {r.when}
                </div>
                <div className="mono text-sm text-accent uppercase mt-4 flex items-center gap-2">
                  {i < 2 && <span className="w-2 h-2 rounded-full bg-accent" />}
                  {r.meta}
                </div>
              </div>
              <div className="md:pt-4">
                <div className="text-lg font-semibold text-ink">{r.title}</div>
                <div className="text-lg leading-snug text-ink-soft/80 max-w-[340px]">{r.text}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
