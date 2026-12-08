import { ArrowRight } from "lucide-react";
import { HeroGraphic } from "./Graphics";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

const proof = [
  ["~95%", "less API scaffolding time with my AI backend generator"],
  ["3+ yrs", "shipping full-stack products"],
  ["Claude", "Certified Architect, Foundations"],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="orb -left-24 top-20 h-72 w-72 bg-accent/20" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="fade-up inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1 font-mono text-xs text-muted backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            {site.role} &middot; {site.location}
          </p>
          <h1 className="fade-up mt-6 font-display text-4xl font-semibold leading-[1.12] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-6xl">
            I build AI products that turn plain language into <span className="text-gradient">working software.</span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:160ms]">
            I&rsquo;m {site.name}. I build LangGraph agents, MCP servers and React/Next.js apps for teams that want AI features in production.
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
            <a href="#work" className={cn(buttonVariants())}>View work <ArrowRight size={16} aria-hidden="true" /></a>
            <a href="#contact" className={cn(buttonVariants({ variant: "outline" }))}>Contact me</a>
          </div>
          <dl className="fade-up mt-12 grid grid-cols-3 gap-4 [animation-delay:320ms]">
            {proof.map(([k, v]) => (
              <div key={k} className="border-l border-line pl-4">
                <dt className="font-display text-2xl font-semibold sm:text-3xl">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="fade-up [animation-delay:200ms]"><HeroGraphic /></div>
      </div>
    </section>
  );
}
