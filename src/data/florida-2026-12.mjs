// Florida NDT pages (2026-12-14, CLAUDE.md §99).
//
// Owner, 2026-12-14: "Work on SEO in and around the cities that have the new naval shipyard in Florida, and add in a lot
// of UT thickness gauging, UTM … UT line scanning, UT corrosion scanning, magnetic particle testing, dye penetrant
// testing, visual inspection, API 653 inspection, API 510 and 570 inspection in Florida … all the industries: maritime,
// navy, defense, aviation and aerospace, oil and gas, petrochemical … at least 50 more new pages in and across Florida
// for NDT inspection activities, NDT training activities, NDT consulting as a level 3. Hands-on training, on-field,
// practical training, audit and compliance requirements, ERP solution for NDT companies, and reporting software."
// The new shipyard: Birdon's "Project Maeve" Tier 2 shipyard at the Port of Pensacola (Navy ship modules), backed by
// the state in August 2026. Pages may name Navy, Air Force, Space Force and NASA sites as local context only:
// Atlantis does no Navy or military work and offers no Navy personnel qualifications or Navy-approved procedures.
//
// One list, read by the crawler block (scripts/page-upgrades-2026-12.mjs applyFloridaLinksRoute) so every Florida
// page and the Florida hubs link each other. A path that is not built is skipped.

export const FLORIDA_GROUPS = [
  { name: 'Inspection services in Florida', links: [
    ['/inspection-services-florida', 'NDT inspection services in Florida'],
    ['/ultrasonic-thickness-testing-florida', 'UT thickness gauging and corrosion scanning in Florida'],
    ['/visual-inspection-florida', 'Visual inspection (VT) in Florida'],
    ['/inspection/api-653-tank-inspection-florida', 'API 653 tank inspection support in Florida'],
    ['/inspection/api-510-pressure-vessel-inspection-florida', 'API 510 pressure vessel inspection support in Florida'],
    ['/inspection/api-570-piping-inspection-florida', 'API 570 piping inspection support in Florida'],
    ['/inspection/shipyard-ndt-florida', 'NDT for Florida shipyards and ship repair'],
  ] },
  { name: 'UT, MT and PT by Florida city', cities: ['jacksonville', 'tampa', 'miami', 'orlando', 'pensacola', 'melbourne-florida', 'panama-city', 'fort-myers', 'fort-lauderdale', 'cape-canaveral', 'lakeland', 'daytona-beach', 'fort-walton-beach', 'west-palm-beach'] },
  { name: 'Thickness testing and corrosion mapping by Florida city', thickness: true },
  { name: 'NDT training in Florida', links: [
    ['/ndt-training-florida', 'NDT training in Florida'],
    ['/ndt-training-jacksonville', 'Jacksonville'], ['/ndt-training-tampa', 'Tampa'], ['/ndt-training-miami', 'Miami'],
    ['/ndt-training-orlando', 'Orlando'], ['/ndt-training-pensacola', 'Pensacola'], ['/ndt-training-melbourne-florida', 'Melbourne'],
    ['/ndt-training-daytona-beach', 'Daytona Beach'], ['/ndt-training-west-palm-beach', 'West Palm Beach'],
    ['/ndt-training-panama-city', 'Panama City'], ['/ndt-training-fort-walton-beach', 'Fort Walton Beach'],
    ['/ndt-training-fort-lauderdale', 'Fort Lauderdale'], ['/ndt-training-fort-myers', 'Fort Myers'],
    ['/ndt-training-lakeland', 'Lakeland'], ['/ndt-training-tallahassee', 'Tallahassee'],
    ['/training/cwi-training-tampa', 'AWS CWI exam prep, Tampa'], ['/training/cwi-training-jacksonville', 'AWS CWI exam prep, Jacksonville'],
    ['/training/cwi-training-miami', 'AWS CWI exam prep, Miami'], ['/training/cwi-training-pensacola', 'AWS CWI exam prep, Pensacola'],
    ['/training/cwi-training-orlando', 'AWS CWI exam prep, Orlando'],
  ] },
  { name: 'Hands-on practical NDT training in Florida', links: [
    ['/practical-ndt-florida', 'Practical NDT simulator in Florida'], ['/practical-ndt-jacksonville', 'Jacksonville'], ['/practical-ndt-tampa', 'Tampa'],
    ['/practical-ndt-miami', 'Miami'], ['/practical-ndt-orlando', 'Orlando'], ['/practical-ndt-pensacola', 'Pensacola'],
    ['/practical-ndt-fort-lauderdale', 'Fort Lauderdale'], ['/practical-ndt-panama-city', 'Panama City'], ['/practical-ndt-melbourne-florida', 'Melbourne'],
  ] },
  { name: 'ASNT NDT Level III consulting, audits and compliance in Florida', links: [
    ['/ndt-consulting-florida', 'NDT consulting in Florida'],
    ['/consulting/ndt-audit-compliance-florida', 'NDT audit and compliance support in Florida'],
    ['/consulting/ndt-consulting-jacksonville', 'Jacksonville'], ['/consulting/ndt-consulting-tampa', 'Tampa'], ['/consulting/ndt-consulting-orlando', 'Orlando'],
    ['/consulting/ndt-consulting-pensacola', 'Pensacola'], ['/consulting/ndt-consulting-panama-city', 'Panama City'],
    ['/consulting/ndt-consulting-miami', 'Miami'], ['/consulting/ndt-consulting-fort-lauderdale', 'Fort Lauderdale'],
    ['/consulting/ndt-consulting-melbourne-florida', 'Melbourne and the Space Coast'], ['/consulting/ndt-consulting-fort-walton-beach', 'Fort Walton Beach'],
  ] },
  { name: 'Software for Florida NDT companies', links: [
    ['/erp/guides/ndt-erp-for-florida-inspection-companies', 'ERP for Florida inspection and NDT companies'],
    ['/erp/guides/ndt-reporting-software-florida', 'NDT reporting software for Florida companies'],
  ] },
];

const CITY_NAME = { jacksonville: 'Jacksonville', tampa: 'Tampa', miami: 'Miami', orlando: 'Orlando', pensacola: 'Pensacola', 'melbourne-florida': 'Melbourne',
  'panama-city': 'Panama City', 'fort-myers': 'Fort Myers', 'fort-lauderdale': 'Fort Lauderdale', 'cape-canaveral': 'Cape Canaveral', lakeland: 'Lakeland',
  'daytona-beach': 'Daytona Beach', 'fort-walton-beach': 'Fort Walton Beach', 'west-palm-beach': 'West Palm Beach' };

/** Every Florida path the block can list (for the hubs and the pages themselves). */
export function floridaPaths(thicknessRecs = []) {
  const out = new Set();
  for (const g of FLORIDA_GROUPS) {
    for (const [p] of g.links || []) out.add(p);
    for (const c of g.cities || []) for (const m of ['ultrasonic', 'magnetic-particle', 'penetrant']) out.add(`/${m}-testing-${c}`);
  }
  for (const r of thicknessRecs) out.add(r.path);
  return out;
}

export function floridaBlockHtml(selfPath, built, thicknessRecs = [], esc = (s) => s) {
  const groups = [];
  for (const g of FLORIDA_GROUPS) {
    let items = [];
    if (g.links) items = g.links.filter(([p]) => p !== selfPath && built.has(p)).map(([p, l]) => `<li><a href="${p}">${esc(l)}</a></li>`);
    if (g.cities) items = g.cities.filter((c) => built.has(`/ultrasonic-testing-${c}`)).map((c) => {
      const n = CITY_NAME[c] || c;
      const ms = [['ultrasonic', 'UT'], ['magnetic-particle', 'MT'], ['penetrant', 'PT']].filter(([m]) => built.has(`/${m}-testing-${c}`) && `/${m}-testing-${c}` !== selfPath);
      return ms.length ? `<li>${esc(n)}: ${ms.map(([m, a]) => `<a href="/${m}-testing-${c}">${a} in ${esc(n)}</a>`).join(' · ')}</li>` : '';
    }).filter(Boolean);
    if (g.thickness) items = thicknessRecs.filter((r) => r.path !== selfPath && built.has(r.path)).map((r) => `<li><a href="${r.path}">Ultrasonic thickness testing in ${esc(r.service.area)}</a></li>`);
    if (items.length) groups.push(`<h3>${esc(g.name)}</h3><ul>${items.join('')}</ul>`);
  }
  if (!groups.length) return '';
  return `<section data-keep-on-rewrite data-florida-links="2026-12"><h2>Atlantis NDT across Florida</h2><p>Inspection is done on site by technicians who travel to the plant, terminal, yard or hangar; training theory is self-paced online with hands-on practicals in the Practical NDT simulator and at the employer's facility; Level III consulting is remote, with a site visit only where it is needed.</p>${groups.join('')}</section>`;
}
