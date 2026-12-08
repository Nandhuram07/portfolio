import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've shipped.">
      <ol className="relative space-y-10 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.company} className="relative">
            <span className="absolute -left-[39px] top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_6px_rgb(var(--accent)/0.15)]" aria-hidden="true" />
            <Reveal>
              <p className="font-mono text-xs text-accent">{e.dates}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{e.role}</h3>
              <p className="text-muted">{e.company} &middot; {e.place}</p>
              <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
