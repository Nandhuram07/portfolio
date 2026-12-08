import Section from "./Section";
import Reveal from "./Reveal";
import { Card } from "@/components/ui/card";
import { education, certs } from "@/data/experience";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A full-stack developer who now builds with LLMs.">
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="space-y-4 text-lg leading-relaxed text-muted lg:col-span-3">
          <p>I&rsquo;m a full-stack developer in Chennai with 3+ years of experience, starting in insurance software at NOVAC and now at 4i apps solutions.</p>
          <p>At 4i I build LangGraph agents and MCP servers, plus the APIs, authentication and data pipelines around them.</p>
          <p>I hold the Claude Certified Architect &ndash; Foundations certificate, and I prefer shipping things people can open and use, like my backend generator and Khata Voice, a voice payment tracker for Tamil and English speakers.</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-2">
          <Card className="space-y-5 p-7 text-sm">
            <div><p className="font-mono text-[11px] uppercase tracking-widest text-accent">Education</p><p className="mt-1 font-medium">{education.degree}</p><p className="text-muted">{education.school}</p><p className="text-muted">{education.detail}</p></div>
            <div><p className="font-mono text-[11px] uppercase tracking-widest text-accent">Certifications</p>
              <ul className="mt-1 space-y-1 text-muted">{certs.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
