import { ExternalLink, Github, Play } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { GeneratorGraphic, KhataGraphic, KbGraphic } from "./Graphics";

const graphics: Record<string, React.ReactNode> = {
  "backend-generator": <GeneratorGraphic />,
  "khata-voice": <KhataGraphic />,
  "codebase-kb": <KbGraphic />,
};
const btn = (v: "default" | "outline") => cn(buttonVariants({ variant: v, size: "sm" }));

export default function Work() {
  return (
    <Section id="work" eyebrow="Selected work" title="Three things I built, and what they changed.">
      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <Card className="grid overflow-hidden lg:grid-cols-2">
              <div className={cn("relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br from-accent/10 via-transparent to-accent2/10 p-8", i % 2 === 1 && "lg:order-2")}>
                <div className="orb h-40 w-40 bg-accent/20" aria-hidden="true" />
                <div className="relative flex w-full justify-center">{graphics[p.slug]}</div>
              </div>
              <div className="p-7 sm:p-10">
                <p className="font-mono text-xs text-muted">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-1 text-muted">{p.tagline}</p>
                <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                  {([["Problem", p.problem], ["Solution", p.solution], ["Result", p.result]] as const).map(([k, v]) => (
                    <div key={k}><dt className="font-mono text-[11px] uppercase tracking-widest text-accent">{k}</dt><dd className="mt-1">{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <Badge key={s}>{s}</Badge>)}</div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.links.live && <a className={btn("default")} href={p.links.live} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={14} aria-hidden="true" /></a>}
                  {p.links.video && <a className={btn("outline")} href={p.links.video} target="_blank" rel="noopener noreferrer"><Play size={14} aria-hidden="true" /> Watch demo</a>}
                  {p.links.code && <a className={btn("outline")} href={p.links.code} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> Code</a>}
                  {!p.links.code && !p.links.live && <span className="self-center font-mono text-xs text-muted">Private company project</span>}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
