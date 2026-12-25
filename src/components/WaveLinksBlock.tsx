// 2026-12-25: owner pages list the new ERP, digital twin, reporting, consulting, inspection and training pages.
// Same list and headings as applyWaveLinksRoute() puts in the crawler HTML; the data file is written by
// scripts/weak-product-refine/build-links.mjs. Published pages already carry the block in their own <main>.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { usesPublishedContent } from "@/lib/published-pages";
import { useMainSlot } from "@/lib/use-main-slot";

type Row = [path: string, heading: string, place: number];
type WaveData = { heads: Record<string, string>; hubs: Record<string, string>; products: Record<string, Row[]> };
const HUBS = new Set(["/ndt-erp-usa", "/erp/solutions", "/digital-twin-reporting", "/digital-twins", "/ndt-inspection-software", "/best-ndt-reporting-software-2026", "/consulting/ndt-consulting-level-iii", "/consulting", "/inspection-services", "/training", "/ndt-training-usa"]);

const List = ({ rows }: { rows: Row[] }) => (
  <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2 list-disc pl-6">
    {rows.map(([path, heading]) => (
      <li key={path}><Link to={path} className="text-primary underline underline-offset-2 hover:no-underline">{heading}</Link></li>
    ))}
  </ul>
);

export default function WaveLinksBlock() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const active = HUBS.has(path) && !(usesPublishedContent(path) && !import.meta.env.DEV);
  const [data, setData] = useState<WaveData | null>(null);
  useEffect(() => {
    if (active && !data) import("@/data/wave-links-2026-12.json").then((m) => setData(m.default as unknown as WaveData));
  }, [active, data]);
  const product = data?.hubs[path];
  const rows = (product && data?.products[product]) || [];
  const slot = useMainSlot(`wave:${path}`, active && rows.length > 0);
  if (!active || !data || !product || !rows.length) return null;
  const places = rows.filter((r) => r[2]);
  const rest = rows.filter((r) => !r[2]);
  const block = (
    <section data-wave-links="2026-12" className="container mx-auto max-w-5xl px-6 py-8">
      <h2 className="text-xl md:text-2xl font-bold mb-4">{data.heads[product]}</h2>
      {rest.length > 0 && <List rows={rest} />}
      {places.length > 0 && (<><h3 className="text-lg font-semibold mt-6 mb-3">By state, province and country</h3><List rows={places} /></>)}
    </section>
  );
  return slot ? createPortal(block, slot) : block;
}
