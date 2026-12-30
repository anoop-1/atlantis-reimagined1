import REVIEWS from "@/data/client-reviews.json";

type Review = { quote: string; person: string; role?: string; company: string };

// Client reviews (owner, 2026-12-25). Renders nothing until client-reviews.json holds a real one.
// Every entry needs the reviewer's own words and a `source` saying where they came from; the
// claims gate fails on an entry without them. No star ratings and no Review markup.
export default function ClientReviews() {
  const items = REVIEWS.items as Review[];
  if (items.length === 0) return null;
  return (
    <section id="client-reviews" className="py-16">
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">What clients say</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <figure key={`${r.company}-${r.person}`} className="rounded-xl border bg-white p-6">
              <blockquote className="text-slate-700">“{r.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{r.person}</span>
                <span className="block text-muted-foreground">{[r.role, r.company].filter(Boolean).join(", ")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
