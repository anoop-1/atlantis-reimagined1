// UT thickness / corrosion mapping city pages (2026-12-14, CLAUDE.md §98): the plan.
// slug|City|ST|industries — tranche = block. Slugs reuse the UT/MT/PT city slug where one exists, so pages link each other.
// North Carolina is left out (owner question open). Run: node scripts/us-thickness-refine/build-plan.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const T = {
1: `houston|Houston|TX|refining, petrochemical, ship channel terminals, pipelines
pasadena-texas|Pasadena|TX|refining, petrochemical, bulk liquid terminals
baytown|Baytown|TX|refining, olefins and polymers, barge docks
deer-park|Deer Park|TX|refining, chemical plants, tank terminals
texas-city|Texas City|TX|refining, chemical plants, port terminals
freeport|Freeport|TX|chemical complex, LNG export, port
port-arthur|Port Arthur|TX|refining, LNG export, petrochemical
beaumont|Beaumont|TX|refining, chemical plants, port and pipelines
corpus-christi|Corpus Christi|TX|refining, crude export terminals, LNG, port
galveston|Galveston|TX|ship repair, port, offshore support
la-porte|La Porte|TX|chemical plants, tank terminals, Bayport and Barbours Cut
channelview|Channelview|TX|petrochemical, barge and marine terminals, fabrication yards
mont-belvieu|Mont Belvieu|TX|NGL fractionation, salt-dome storage, pipelines
orange-texas|Orange|TX|petrochemical, shipbuilding and barge repair
victoria-texas|Victoria|TX|petrochemical, barge canal, power
point-comfort|Point Comfort|TX|plastics and petrochemical complex, port, alumina legacy
brownsville|Brownsville|TX|port, ship recycling, LNG construction, rig fabrication
lake-jackson|Lake Jackson|TX|chemical complex, polymers
sweeny|Sweeny|TX|refining, NGL fractionation, petrochemical
baton-rouge|Baton Rouge|LA|refining, chemical corridor, river terminals
lake-charles|Lake Charles|LA|refining, LNG export, petrochemical
new-orleans|New Orleans|LA|port, river terminals, ship repair, refining nearby
norco|Norco|LA|refining, chemical plants, river docks
garyville|Garyville|LA|refining, grain and bulk terminals
geismar|Geismar|LA|chemical plants, methanol, renewable diesel
plaquemine|Plaquemine|LA|chemical complex, power, river terminals
chalmette|Chalmette|LA|refining, sugar and bulk terminals, river docks
houma|Houma|LA|offshore fabrication, shipyards, marine vessels
morgan-city|Morgan City|LA|offshore fabrication, shipyards, port
lafayette|Lafayette|LA|oilfield services, offshore support, pressure equipment
sulphur-louisiana|Sulphur|LA|refining, LNG, chemical plants
donaldsonville|Donaldsonville|LA|ammonia and fertilizer, river terminals
pascagoula|Pascagoula|MS|refining, shipbuilding, LNG terminal
gulfport|Gulfport|MS|port, shipbuilding and repair, power
mobile-alabama|Mobile|AL|shipbuilding, port, chemical plants, steel
los-angeles|Los Angeles|CA|refining, port terminals, pipelines
long-beach|Long Beach|CA|port, oil production, marine terminals
carson|Carson|CA|refining, tank farms, pipelines
torrance|Torrance|CA|refining, aerospace suppliers
el-segundo|El Segundo|CA|refining, marine terminal, aerospace
wilmington-california|Wilmington|CA|refining, port terminals, oil field
martinez|Martinez|CA|refining, renewable fuels conversion
richmond-california|Richmond|CA|refining, port terminals
benicia|Benicia|CA|refining, port, tank storage
bakersfield|Bakersfield|CA|oil production, steam systems, renewable fuels
san-francisco|San Francisco|CA|port, ship repair, utilities
oakland|Oakland|CA|port, marine terminals, power
san-diego|San Diego|CA|shipbuilding and repair, Navy support contractors, utilities
seattle|Seattle|WA|shipyards, port, ferries, fuel terminals
tacoma|Tacoma|WA|port, refining, pulp and paper, shipyards
anacortes|Anacortes|WA|refining, shipyards, marine terminals
ferndale|Ferndale|WA|refining, aluminum legacy, marine terminals
everett|Everett|WA|aerospace, shipyard, port
bremerton|Bremerton|WA|ship repair contractors, marine structures`,
2: `chicago|Chicago|IL|refining nearby, steel, terminals, power
joliet|Joliet|IL|refining, chemical plants, river terminals
whiting|Whiting|IN|refining, tank farms, lake terminals
gary|Gary|IN|steel mills, lake port
east-chicago|East Chicago|IN|steel, refining terminals, lake port
robinson-illinois|Robinson|IL|refining, pipelines
wood-river|Wood River|IL|refining, river terminals, pipelines
decatur-illinois|Decatur|IL|agricultural processing, ethanol, carbon storage
peoria|Peoria|IL|heavy equipment, ethanol, river terminals
st-louis|St. Louis|MO|river terminals, chemical plants, power
detroit|Detroit|MI|refining, steel, automotive plants
toledo|Toledo|OH|refining, glass, lake port
lima-ohio|Lima|OH|refining, chemical plants
canton|Canton|OH|refining, steel, bearings
cleveland|Cleveland|OH|steel, lake port, chemical plants
cincinnati|Cincinnati|OH|chemical plants, river terminals, aerospace engines
columbus-ohio|Columbus|OH|power, manufacturing, pipelines and terminals
youngstown|Youngstown|OH|steel tube mills, gas processing
akron|Akron|OH|polymers, chemical plants
dayton|Dayton|OH|aerospace suppliers, manufacturing, utilities
ashland-kentucky|Ashland|KY|refining at Catlettsburg, steel, river terminals
louisville|Louisville|KY|chemical plants, river terminals, distilleries
paducah|Paducah|KY|river marine industry, chemical plants, barge repair
minneapolis|Minneapolis|MN|refining nearby, power, river terminals
st-paul|St. Paul|MN|refining at St. Paul Park, river terminals, power
duluth|Duluth|MN|lake port, refining at Superior, taconite and shipping
omaha|Omaha|NE|ethanol, power, rail and terminals
kansas-city|Kansas City|MO|terminals, power, manufacturing
el-dorado-kansas|El Dorado|KS|refining, pipelines
mcpherson|McPherson|KS|refining, pipelines, manufacturing
coffeyville|Coffeyville|KS|refining, nitrogen fertilizer
wichita|Wichita|KS|aerospace, oil and gas equipment
tulsa|Tulsa|OK|refining, pressure vessel and heat exchanger fabrication, pipelines
cushing|Cushing|OK|crude oil tank farms, pipelines
ponca-city|Ponca City|OK|refining, pipelines
oklahoma-city|Oklahoma City|OK|oil and gas, pipelines, aircraft depot contractors
ardmore|Ardmore|OK|refining, pipelines
indianapolis|Indianapolis|IN|pharmaceutical, terminals, power
mount-vernon-indiana|Mount Vernon|IN|refining, plastics, river port
evansville|Evansville|IN|plastics, power, river terminals
fort-wayne|Fort Wayne|IN|manufacturing, steel processing
south-bend|South Bend|IN|manufacturing, ethanol, power
milwaukee|Milwaukee|WI|lake port, heavy manufacturing, power
green-bay|Green Bay|WI|pulp and paper, lake port, power
des-moines|Des Moines|IA|ethanol, terminals, agricultural equipment
cedar-rapids|Cedar Rapids|IA|grain processing, ethanol, power
philadelphia|Philadelphia|PA|terminals, port, shipyard, chemical plants
marcus-hook|Marcus Hook|PA|NGL export terminal, refining at Trainer, river docks
delaware-city|Delaware City|DE|refining, chemical plants, river terminal
wilmington-delaware|Wilmington|DE|chemical plants, port, terminals
paulsboro|Paulsboro|NJ|refining, marine terminals, port
linden|Linden|NJ|refining, tank terminals, pipelines
bayonne|Bayonne|NJ|bulk liquid terminals, ship repair, port
newark|Newark|NJ|port, terminals, chemical plants
perth-amboy|Perth Amboy|NJ|terminals, asphalt and fuel storage
new-york|New York|NY|harbor terminals, utilities, steam systems
albany|Albany|NY|port, terminals, power
buffalo|Buffalo|NY|lake port, chemical plants, steel
pittsburgh|Pittsburgh|PA|steel, chemical plants, river terminals
beaver-pennsylvania|Beaver|PA|petrochemical complex at Monaca, power, river terminals
erie|Erie|PA|locomotive and manufacturing, lake port, shipyard
harrisburg|Harrisburg|PA|power, terminals, steel
allentown|Allentown|PA|industrial gases, cement, manufacturing
baltimore|Baltimore|MD|port, terminals, shipyard, chemical plants
norfolk|Norfolk|VA|ship repair yards, port, fuel terminals
newport-news|Newport News|VA|shipbuilding suppliers, port, terminals
portsmouth-virginia|Portsmouth|VA|ship repair, port terminals
richmond-virginia|Richmond|VA|chemical plants, terminals, power
hopewell-virginia|Hopewell|VA|chemical plants, pulp and paper, power
charleston-west-virginia|Charleston|WV|chemical valley, river terminals
parkersburg|Parkersburg|WV|chemical and polymer plants, river terminals
huntington-west-virginia|Huntington|WV|river port, steel, chemical plants`,
3: `charleston-south-carolina|Charleston|SC|port, shipyards, chemical plants, aerospace
greenville-south-carolina|Greenville|SC|manufacturing, power turbines, automotive
columbia-south-carolina|Columbia|SC|power, manufacturing, nuclear fuel supply chain
savannah|Savannah|GA|port, pulp and paper, sugar, aerospace
brunswick-georgia|Brunswick|GA|port, pulp and paper, chemical plants
augusta|Augusta|GA|chemical plants, pulp and paper, power
atlanta|Atlanta|GA|terminals, power, manufacturing
macon|Macon|GA|pulp and paper, manufacturing, power
jacksonville|Jacksonville|FL|port, ship repair, terminals, pulp and paper
tampa|Tampa|FL|port, phosphate and fertilizer, fuel terminals, ship repair
fort-lauderdale|Fort Lauderdale|FL|Port Everglades fuel terminals, marine vessels, power
miami|Miami|FL|port, marine vessels, power, aviation fuel
cape-canaveral|Cape Canaveral|FL|port, launch-site ground systems, fuel terminals
pensacola|Pensacola|FL|chemical plants, port, power
panama-city|Panama City|FL|shipbuilding, port, pulp and paper
melbourne-florida|Melbourne|FL|aerospace, power, manufacturing
fernandina-beach|Fernandina Beach|FL|pulp and paper mills, port, marine
bradenton|Bradenton|FL|Port Manatee fuel and bulk terminals, phosphate, power
west-palm-beach|West Palm Beach|FL|Port of Palm Beach, aerospace engine work, power generation
crystal-river|Crystal River|FL|power generation, cement, coastal marine
lakeland|Lakeland|FL|phosphate and fertilizer plants, power generation, cold storage
fort-myers|Fort Myers|FL|power generation, water treatment, marine
birmingham|Birmingham|AL|steel, pipe mills, foundries
decatur-alabama|Decatur|AL|chemical plants, river port, steel, rocket manufacturing
huntsville|Huntsville|AL|aerospace ground systems, manufacturing
montgomery|Montgomery|AL|automotive, power, pulp and paper nearby
tuscaloosa|Tuscaloosa|AL|refining, steel, river terminals
memphis|Memphis|TN|refining, river terminals, chemical plants
nashville|Nashville|TN|terminals, power, manufacturing
knoxville|Knoxville|TN|power, manufacturing, terminals
chattanooga|Chattanooga|TN|chemical plants, power equipment, river terminals
kingsport|Kingsport|TN|chemical complex, pulp and paper
oak-ridge|Oak Ridge|TN|DOE site contractors, manufacturing
jackson|Jackson|MS|terminals, power, pipelines
vicksburg|Vicksburg|MS|refining, river port, pulp and paper
little-rock|Little Rock|AR|river port, power, terminals
el-dorado-arkansas|El Dorado|AR|refining, chemical plants, bromine nearby
boston|Boston|MA|harbor terminals, power, district steam
providence|Providence|RI|port, fuel terminals, power
hartford|Hartford|CT|aerospace suppliers, power, utilities
groton|Groton|CT|shipbuilding suppliers, pharmaceutical, power
new-haven|New Haven|CT|port, fuel terminals, power
portland-maine|Portland|ME|oil terminals, port, pipeline
bath-maine|Bath|ME|shipbuilding suppliers, marine structures
portsmouth-new-hampshire|Portsmouth|NH|port, fuel terminals, power, ship repair contractors
syracuse|Syracuse|NY|chemical plants, power, manufacturing
rochester-new-york|Rochester|NY|manufacturing, power, chemical plants
lexington|Lexington|KY|manufacturing, distilleries, power
lynchburg|Lynchburg|VA|nuclear component manufacturing, foundries
roanoke|Roanoke|VA|rail, steel, manufacturing
shreveport|Shreveport|LA|refining, gas processing, manufacturing
texarkana|Texarkana|TX|pulp and paper, tank car and rail, defense manufacturing`,
4: `denver|Denver|CO|refining at Commerce City, pipelines, terminals
commerce-city|Commerce City|CO|refining, terminals, pipelines
pueblo|Pueblo|CO|steel, power, wind tower manufacturing
colorado-springs|Colorado Springs|CO|utilities, aerospace, manufacturing
salt-lake-city|Salt Lake City|UT|refining, mining, pipelines
north-salt-lake|North Salt Lake|UT|refining, terminals, pipelines
ogden|Ogden|UT|aerospace, manufacturing, rail
billings|Billings|MT|refining, pipelines, power
laurel-montana|Laurel|MT|refining, rail, pipelines
great-falls|Great Falls|MT|refining, hydropower, pipelines
cheyenne|Cheyenne|WY|refining, renewable diesel, pipelines
casper|Casper|WY|refining, oilfield, pipelines
rock-springs|Rock Springs|WY|trona and soda ash, gas processing, power
gillette|Gillette|WY|coal mining, power, oil and gas
farmington|Farmington|NM|gas production and processing, power
artesia|Artesia|NM|refining, oil and gas production
hobbs|Hobbs|NM|oil and gas production, gas processing
carlsbad-new-mexico|Carlsbad|NM|oil and gas, potash, produced-water systems
albuquerque|Albuquerque|NM|utilities, manufacturing, terminals
phoenix|Phoenix|AZ|semiconductor utilities, power, terminals
tucson|Tucson|AZ|mining, aerospace, power
las-vegas|Las Vegas|NV|power, district energy, terminals
reno|Reno|NV|mining support, manufacturing, geothermal
boise|Boise|ID|food processing, terminals, power
idaho-falls|Idaho Falls|ID|DOE site contractors, food processing, hydropower
spokane|Spokane|WA|aluminum and manufacturing, terminals, hydropower
richland|Richland|WA|DOE site contractors, nuclear fuel, food processing
portland|Portland|OR|port, fuel terminals, shipyard, steel
vancouver-washington|Vancouver|WA|port, shipyard, pulp and paper nearby
longview-washington|Longview|WA|pulp and paper, port, chemical plants
anchorage|Anchorage|AK|port, fuel terminals, pipelines, power
kenai|Kenai|AK|refining at Nikiski, LNG, oil and gas production
valdez|Valdez|AK|marine terminal, pipeline, tankers
fairbanks|Fairbanks|AK|refining at North Pole, pipeline, power, mining
honolulu|Honolulu|HI|harbor fuel terminals, ship repair, power
kapolei|Kapolei|HI|refining and fuel import terminal, power, harbor
mandan|Mandan|ND|refining, pipelines, power
bismarck|Bismarck|ND|power, pipelines, coal gasification nearby
williston|Williston|ND|Bakken production, gas processing, tanks and pipelines
sioux-falls|Sioux Falls|SD|ethanol, food processing, terminals
midland|Midland|TX|Permian production, tank batteries, pipelines
odessa|Odessa|TX|Permian production, gas processing, petrochemical
big-spring|Big Spring|TX|refining, pipelines
borger|Borger|TX|refining, carbon black, chemical plants
amarillo|Amarillo|TX|helium and gas processing, nuclear weapons plant contractors, meat packing
lubbock|Lubbock|TX|power, cotton processing, terminals
el-paso|El Paso|TX|refining, pipelines, copper
san-antonio|San Antonio|TX|refining nearby, power, aircraft maintenance
three-rivers-texas|Three Rivers|TX|refining, Eagle Ford pipelines
fort-worth|Fort Worth|TX|aerospace, rail, gas production
dallas|Dallas|TX|terminals, manufacturing, pipelines
austin|Austin|TX|semiconductor utilities, power
waco|Waco|TX|manufacturing, aerospace, power
tyler|Tyler|TX|refining, manufacturing
longview-texas|Longview|TX|chemical complex, pressure vessel fabrication
sacramento|Sacramento|CA|rocket and aerospace, power, terminals
stockton|Stockton|CA|inland port, terminals, food processing
fresno|Fresno|CA|food processing, ammonia refrigeration, power
san-jose|San Jose|CA|semiconductor utilities, power
palmdale|Palmdale|CA|aerospace, utilities`,
};
const conv = JSON.parse(readFileSync(join(HERE, '../../src/data/us-conventional-ndt-2026-11/_cities.json'), 'utf8')).cities;
const live = new Map(conv.map((c) => [c.slug, c]));
const out = []; const seen = new Set();
for (const [tranche, block] of Object.entries(T)) for (const line of block.split('\n')) {
  const [slug, city, st, ind] = line.split('|');
  if (seen.has(slug)) throw new Error('duplicate ' + slug); seen.add(slug);
  const c = live.get(slug);
  if (c && c.st !== st) throw new Error(`state mismatch ${slug}`);
  out.push({ slug, city, st, tranche: +tranche, industries: ind.split(',').map((s) => s.trim()), path: `/ultrasonic-thickness-testing-${slug}`,
    cityPages: c ? [`/ultrasonic-testing-${slug}`, `/magnetic-particle-testing-${slug}`, `/penetrant-testing-${slug}`] : [], hub: c?.hub || null, training: c?.training || null });
}
writeFileSync(join(HERE, 'plan.json'), JSON.stringify({ note: 'UT thickness / corrosion mapping city pages. Record: src/data/page-upgrades-2026-12/ultrasonic-thickness-testing-{slug}.json. A page is done when its record has "reviewed".', cities: out }, null, 1) + '\n');
const by = {}; for (const c of out) by[c.tranche] = (by[c.tranche] || 0) + 1;
console.log(out.length, 'cities', by, 'with UT city pages:', out.filter((c) => c.cityPages.length).length);
