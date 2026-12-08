"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

const links = [["Work", "#work"], ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">{site.name.split(" ")[0].toLowerCase()}<span className="text-accent">.dev</span></a>
        <nav aria-label="Primary" className="flex items-center gap-3">
          <ul className="mr-3 hidden items-center gap-7 text-sm text-muted md:flex">
            {links.map(([l, h]) => <li key={h}><a href={h} className="transition hover:text-fg">{l}</a></li>)}
          </ul>
          <a href="#contact" className={cn(buttonVariants({ size: "sm" }))}>Contact</a>
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted md:hidden">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>
      </div>
      {open && (
        <ul className="border-t border-line/60 bg-bg/95 px-5 py-3 md:hidden">
          {links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2.5 text-muted hover:text-fg">{l}</a></li>)}
        </ul>
      )}
    </header>
  );
}
