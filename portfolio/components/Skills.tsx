import Section from "./Section";
import Reveal from "./Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with, grouped by what it does.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 80}>
            <Card className="h-full p-6 transition-colors hover:border-accent/50">
              <h3 className="font-display text-lg font-semibold">{s.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">{s.items.map((t) => <Badge key={t}>{t}</Badge>)}</div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
