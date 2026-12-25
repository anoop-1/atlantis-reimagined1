import { CheckCircle } from "lucide-react";
import CLIENTS from "@/data/client-logos.json";
import SECTORS from "@/data/client-sectors-2026-10.json";

type Client = { name: string; logo?: string; w?: number; h?: number };

// 2026-12-25 (owner): client names and logos are shown again, in the automatic strip the site had
// before 2026-10-12. The names come only from client-logos.json; a client without an official logo
// file shows its name as text. Same data as the crawler HTML (scripts/money-pages-2026-10.mjs).
function ClientItem({ client }: { client: Client }) {
  return client.logo ? (
    <img
      src={client.logo}
      alt={`${client.name} logo`}
      width={client.w}
      height={client.h}
      className="h-12 md:h-14 w-auto max-w-[160px] object-contain"
      loading="lazy"
      decoding="async"
    />
  ) : (
    <span className="whitespace-nowrap text-lg md:text-xl font-semibold text-slate-600">{client.name}</span>
  );
}

export default function SectorsServed({ id = "sectors-served", compact = false }: { id?: string; compact?: boolean }) {
  const clients = CLIENTS.items as Client[];
  return (
    <section id={id} className={`${compact ? "py-10" : "py-12"} bg-slate-50 border-t border-b`}>
      <div className="container mx-auto max-w-5xl px-6 text-center">
        <h2 className={`${compact ? "text-lg" : "text-xl md:text-2xl"} font-bold mb-2`}>{CLIENTS.heading}</h2>
        <p className="text-sm text-muted-foreground mb-6">{CLIENTS.sub}</p>
        <div className="client-strip mb-8">
          <ul className="client-strip-track">
            {clients.map((c) => (
              <li key={c.name}><ClientItem client={c} /></li>
            ))}
            {clients.map((c) => (
              <li key={`${c.name}-repeat`} aria-hidden="true" className="client-strip-repeat"><ClientItem client={c} /></li>
            ))}
          </ul>
        </div>
        <h3 className="text-base font-semibold mb-3">{SECTORS.heading}</h3>
        <ul className="flex flex-wrap justify-center gap-3">
          {SECTORS.items.map((s) => (
            <li key={s} className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm text-slate-700">
              <CheckCircle className="h-4 w-4 text-primary" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
