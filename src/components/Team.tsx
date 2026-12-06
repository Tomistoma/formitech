import { useTranslation } from "react-i18next";
import { asArray, useReveal } from "../lib/helpers";
import { Container, SplitHead } from "./ui";

type Member = { initials: string; name: string; role: string; bio: string; photo?: string };

/**
 * Founder cards. To use real portraits, add `photo: "/team/<file>.jpg"` to each member
 * in the i18n files and put the images in `public/team/`.
 */
export default function Team() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const members = asArray<Member>(t("team.members", { returnObjects: true }));

  return (
    <section id="team" ref={ref} className="bg-white py-20 md:py-28">
      <Container>
        <SplitHead eyebrow={t("team.eyebrow")} headline={t("team.headline")} lead={t("team.lead")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((m, i) => (
            <div key={m.name} data-reveal={i * 0.08}>
              <div className="relative aspect-[379/421] bg-mist overflow-hidden mb-5 grain">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="narrow text-[160px] text-ink/10">{m.initials}</span>
                  </div>
                )}
              </div>
              <h3 className="narrow-regular text-ink text-[30px] leading-none mb-2">{m.name}</h3>
              <div className="text-lg font-semibold text-ink mb-2">{m.role}</div>
              <p className="text-lg leading-snug text-ink-soft/80">{m.bio}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
