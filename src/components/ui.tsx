import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-[1200px] mx-auto px-6 ${className}`}>{children}</div>;
}

/** Eyebrow + condensed headline on the left, lead paragraph on the right. */
export function SplitHead({ eyebrow, headline, lead }: { eyebrow: string; headline: string; lead?: string }) {
  return (
    <div data-reveal className="grid md:grid-cols-[1.25fr_1fr] gap-6 md:gap-16 items-start mb-14 md:mb-20">
      <div>
        <div className="eyebrow mb-3">{eyebrow}</div>
        <h2 className="narrow text-ink text-5xl md:text-[58px]">{headline}</h2>
      </div>
      {lead && <p className="text-lg md:text-xl leading-snug text-ink-soft/90 md:pt-10">{lead}</p>}
    </div>
  );
}

/** Square, editorial CTA button. */
export function Button({ href, children, tone = "light" }: { href: string; children: ReactNode; tone?: "light" | "dark" }) {
  const cls = tone === "light" ? "bg-white text-ink hover:bg-accent-soft" : "bg-ink text-white hover:bg-accent";
  return (
    <a href={href} className={`inline-block px-8 py-4 text-lg transition-colors duration-200 ${cls}`}>
      {children}
    </a>
  );
}
