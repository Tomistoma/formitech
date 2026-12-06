import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import { Container, SplitHead } from "./ui";

type Row = { value: string; label: string; desc: string; meta: string };
type Segment = { title: string; text: string; late?: boolean };

/** Market sizing as big-type rows, followed by target segments. */
export default function Market() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const rows = asArray<Row>(t("market.rows", { returnObjects: true }));
  const segments = asArray<Segment>(t("market.segments", { returnObjects: true }));

  return (
    <section id="market" ref={ref} className="bg-white py-20 md:py-28">
      <Container>
        <SplitHead eyebrow={t("market.eyebrow")} headline={t("market.headline")} lead={t("market.lead")} />

        <div className="border-t border-line">
          {rows.map((r, i) => (
            <div
              key={r.label}
              data-reveal={i * 0.06}
              className="grid md:grid-cols-[1.6fr_1fr] gap-4 md:gap-10 border-b border-line pt-5 pb-6 md:min-h-[200px]"
            >
              <div className="flex flex-col justify-between">
                <div className="narrow text-ink text-[84px] md:text-[116px] leading-[0.85]">{r.value}</div>
                <div className="mono text-sm text-accent uppercase mt-4">{r.meta}</div>
              </div>
              <div className="md:pt-4">
                <div className="text-lg font-semibold text-ink">{r.label}</div>
                <div className="text-lg text-ink-soft/80">{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mb-20" />

        <div data-reveal>
          <h3 className="narrow-regular text-ink text-[34px] mb-6">{t("market.segments_title")}</h3>
          <ul className="border-t border-line">
            {segments.map((s, i) => (
              <li
                key={s.title}
                className={`grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_1fr_1.4fr_8rem] gap-x-4 gap-y-1 items-baseline border-b border-line py-5 ${
                  s.late ? "text-ink/55" : "text-ink"
                }`}
              >
                <span className="mono text-sm text-accent">0{i + 1}</span>
                <span className="narrow-regular text-[26px] leading-none">{s.title}</span>
                <span className="col-start-2 md:col-start-auto text-lg text-ink-soft/70">{s.text}</span>
                {s.late ? (
                  <span className="col-start-2 md:col-start-auto justify-self-start md:justify-self-end mono text-[11px] uppercase border border-accent text-accent px-2 py-0.5 mt-2 md:mt-0">
                    {t("market.late_label")}
                  </span>
                ) : (
                  <span className="hidden md:block" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
