import { Download, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 pb-12 pt-20 sm:pt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card/70 p-8 text-center backdrop-blur-xl sm:p-16">
          <div className="orb -left-10 -top-10 h-60 w-60 bg-accent/25" aria-hidden="true" />
          <div className="orb -bottom-16 -right-10 h-60 w-60 bg-accent2/20" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">Hiring for an AI or full-stack role? Let&rsquo;s talk.</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">Email is the fastest way to reach me. I reply within a day.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a className={cn(buttonVariants())} href={`mailto:${site.email}`}><Mail size={16} aria-hidden="true" /> {site.email}</a>
              <a className={cn(buttonVariants({ variant: "outline" }))} href={site.resume} download><Download size={16} aria-hidden="true" /> Download resume</a>
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <a className={cn(buttonVariants({ variant: "outline", size: "icon" }))} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
              <a className={cn(buttonVariants({ variant: "outline", size: "icon" }))} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </div>
        </div>
      </Reveal>
      <footer className="mt-10 text-center font-mono text-xs text-muted">&copy; 2026 {site.name} &middot; Built with Next.js</footer>
    </section>
  );
}
