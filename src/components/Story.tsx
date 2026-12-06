import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import { Container } from "./ui";

/** Large-type intro paragraphs followed by the inset mission banner. */
export default function Story() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const paragraphs = asArray<string>(t("intro.paragraphs", { returnObjects: true }));

  return (
    <section ref={ref} className="bg-white pt-16 md:pt-20 pb-12 md:pb-14">
      <Container>
        <div className="max-w-[860px] space-y-6 mb-20 md:mb-24">
          {paragraphs.map((p, i) => (
            <p key={i} data-reveal={i * 0.08} className="narrow-regular text-ink text-[26px] md:text-[34px] leading-[1.08]">
              {p}
            </p>
          ))}
        </div>

        {/* Mission banner — generated "horizon" image, swap for a real photo when available */}
        <div
          data-reveal
          className="relative overflow-hidden grain h-[420px] md:h-[572px] flex flex-col items-center justify-center text-center px-6"
          style={{
            background:
              "radial-gradient(ellipse 40% 22% at 62% 52%, rgba(255,244,214,0.55) 0%, rgba(255,244,214,0) 70%)," +
              "linear-gradient(180deg, #9fb7b8 0%, #7f9ea0 38%, #5e8584 52%, #355c58 53%, #2a4c48 70%, #1d3633 100%)",
          }}
        >
          <svg className="absolute inset-x-0 bottom-0 w-full h-[47%] opacity-25" preserveAspectRatio="none" viewBox="0 0 100 40" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${2 + i * 2.8} Q 25 ${1 + i * 2.8}, 50 ${2 + i * 2.8} T 100 ${2 + i * 2.8}`}
                stroke="#cfe3dc"
                strokeWidth={0.08 + i * 0.012}
                fill="none"
              />
            ))}
          </svg>
          <div className="relative">
            <div className="narrow-regular text-white text-2xl md:text-[30px] mb-4">{t("mission.eyebrow")}</div>
            <h2 className="narrow text-white text-[44px] md:text-[80px] max-w-[900px] [text-shadow:0_2px_30px_rgba(0,0,0,0.15)]">
              {t("mission.headline")}
            </h2>
          </div>
        </div>
      </Container>
    </section>
  );
}
