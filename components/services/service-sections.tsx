import { Check } from "lucide-react";
import type { ServiceSection } from "@/content/services";
import { StepList } from "@/components/ui/step-list";
import { cn } from "@/lib/utils";

function isTodo(text: string) {
  return text.trimStart().startsWith("TODO");
}

/** A paragraph that may be a visible TODO: confirm placeholder. */
function Paragraph({ text }: { text: string }) {
  if (isTodo(text)) {
    return (
      <p className="mt-3 rounded-[var(--radius)] border border-brass/40 bg-brass/5 px-4 py-3 font-mono text-sm text-slate">
        {text}
      </p>
    );
  }
  return <p className="mt-3 text-base leading-relaxed text-slate text-pretty">{text}</p>;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold tracking-tight text-ink">{children}</h2>
  );
}

export function ServiceSections({ sections }: { sections: ServiceSection[] }) {
  return (
    <div className="space-y-12">
      {sections.map((section, i) => {
        if (section.type === "prose") {
          return (
            <section key={i}>
              <SectionHeading>{section.heading}</SectionHeading>
              {section.paragraphs.map((p, j) => (
                <Paragraph key={j} text={p} />
              ))}
            </section>
          );
        }

        if (section.type === "steps") {
          return (
            <section key={i}>
              <SectionHeading>{section.heading}</SectionHeading>
              <StepList className="mt-6" steps={section.steps} />
            </section>
          );
        }

        // list
        const hasLeads = section.items.some((it) => it.lead);
        return (
          <section key={i}>
            <SectionHeading>{section.heading}</SectionHeading>
            <ul className={cn("mt-5 grid gap-3", hasLeads ? "sm:grid-cols-2" : "max-w-2xl")}>
              {section.items.map((item, j) => (
                <li key={j} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-verdigris" aria-hidden />
                  <span className={cn("text-base leading-relaxed", isTodo(item.text) ? "text-slate" : "text-slate")}>
                    {item.lead && <span className="font-semibold text-ink">{item.lead} — </span>}
                    {isTodo(item.text) ? (
                      <span className="font-mono text-sm">{item.text}</span>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
