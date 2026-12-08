import { Badge } from "@/components/ui/badge";

export function HeroGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="orb -right-10 -top-10 h-56 w-56 bg-accent/30" aria-hidden="true" />
      <div className="orb -bottom-10 -left-10 h-56 w-56 bg-accent2/25" aria-hidden="true" />
      <div className="relative rounded-3xl border border-line bg-card/70 p-5 shadow-2xl backdrop-blur-xl" role="img" aria-label="Illustration of a chat prompt turning into a generated backend schema and endpoints">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent2/70" /><span className="h-2.5 w-2.5 rounded-full bg-accent/70" /><span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 font-mono text-[11px] text-muted">backend-generator</span>
        </div>
        <div className="mt-5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-accent/15 px-4 py-2.5 text-sm">
          Build an invoicing API with customers and invoices.
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-muted">Detected schema</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["customers", "invoices", "payments"].map((t) => (
            <span key={t} className="rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{t}</span>
          ))}
        </div>
        <div className="mt-4 space-y-1.5 rounded-xl border border-line bg-bg/60 p-3 font-mono text-xs text-muted">
          <p><span className="text-accent">POST</span> /customers</p>
          <p><span className="text-accent">GET</span>&nbsp; /invoices/:id</p>
          <p><span className="text-accent">POST</span> /payments</p>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted"><span>Express + MySQL</span><span className="text-accent">Generated</span></div>
      </div>
      <div className="absolute -left-4 top-10 hidden animate-float rounded-xl border border-line bg-card/90 px-3 py-2 font-mono text-xs shadow-lg backdrop-blur sm:block">LangGraph StateGraph</div>
      <div className="absolute -right-3 bottom-16 hidden animate-float rounded-xl border border-line bg-card/90 px-3 py-2 font-mono text-xs shadow-lg backdrop-blur [animation-delay:1.5s] sm:block">MCP server</div>
    </div>
  );
}

export function GeneratorGraphic() {
  return (
    <div className="w-full max-w-sm space-y-3" role="img" aria-label="Chat prompt producing a detected schema">
      <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-accent/15 px-4 py-2 text-sm">Describe your system…</div>
      <div className="rounded-2xl border border-line bg-bg/60 p-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Detected schema</p>
        <div className="mt-2 flex flex-wrap gap-2">{["users", "orders", "products"].map((t) => <Badge key={t} className="border-accent/40 text-accent">{t}</Badge>)}</div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full w-4/5 rounded-full bg-gradient-to-r from-accent to-accent2" /></div>
      </div>
      <p className="text-center font-mono text-xs text-muted">hours → minutes</p>
    </div>
  );
}

export function KhataGraphic() {
  const bars = [0.5, 0.9, 0.4, 1, 0.7, 0.35, 0.85, 0.55, 0.95, 0.45, 0.75];
  return (
    <div className="w-full max-w-sm space-y-4" role="img" aria-label="Voice waveform turning into a pending PayPal payment">
      <div className="flex h-14 items-center justify-center gap-1.5">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h * 100}%`, animationDelay: `${i * 90}ms` }} className="w-1.5 origin-center animate-bar rounded-full bg-gradient-to-t from-accent to-accent2" />
        ))}
      </div>
      <p className="text-center font-mono text-sm">&ldquo;Ravi-ku 450 rupees, Friday-kku&rdquo;</p>
      <div className="flex items-center justify-between rounded-2xl border border-line bg-bg/60 p-4">
        <div><p className="text-sm font-medium">Ravi</p><p className="font-mono text-xs text-muted">Due Friday</p></div>
        <div className="text-right"><p className="font-display text-xl font-semibold">$450</p><p className="font-mono text-xs text-accent">Pending → Paid</p></div>
      </div>
    </div>
  );
}

function Node({ x, y, w, h = 40, label, hot }: { x: number; y: number; w: number; h?: number; label: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} className={hot ? "fill-accent/15 stroke-accent" : "fill-bg/60 stroke-line"} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="fill-fg font-mono" fontSize="11">{label}</text>
    </g>
  );
}
export function KbGraphic() {
  const line = "stroke-muted/60 animate-dash";
  return (
    <svg viewBox="0 0 480 230" className="w-full max-w-md" role="img" aria-label="React and .NET repos feed 105 docs, indexed by OpenKB, served by an MCP server to Claude">
      <g fill="none" strokeWidth={1.5} strokeDasharray="4 4" className={line}>
        <path d="M96 50 C118 50 112 108 130 108" /><path d="M96 166 C118 166 112 108 130 108" />
        <path d="M214 108 H244" /><path d="M328 108 H358" /><path d="M408 128 V170" />
      </g>
      <Node x={0} y={30} w={96} label="React repo" /><Node x={0} y={146} w={96} label=".NET repo" />
      <Node x={130} y={88} w={84} label="105 docs" /><Node x={244} y={88} w={84} label="OpenKB" hot />
      <Node x={358} y={88} w={100} label="MCP server" hot /><Node x={358} y={170} w={100} label="Claude" />
    </svg>
  );
}
