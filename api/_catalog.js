/* The organized supplies list the owner shared (ChatGPT "Create App Checklist"
   and "Returnable Company Tools & Equipment"). Category = "Group · Sub-group".
   Each row: [group, sub-group, unit, returnable (1/0 or per item), names]. */
export const CATALOG = [
  ['Consumables', 'Rollers & roller covers', 'Piece', 0, ['4-inch roller cover', '9-inch roller cover', '14-inch roller cover', '18-inch roller cover', 'Foam roller cover', 'Microfiber roller cover']],
  ['Consumables', 'Masking & surface protection', 'Roll', 0, ['Blue painter\'s tape 1"', 'Blue painter\'s tape 1.5"', 'Blue painter\'s tape 2"', 'Green painter\'s tape', 'Delicate surface tape', 'Regular masking tape', 'Masking paper', 'Kitchen cabinet masking film', 'Plastic covering – thin', 'Plastic covering – heavy-duty', 'Rosin paper', 'Ram Board floor protection paper', 'Adhesive carpet protection film']],
  ['Consumables', 'Sanding & surface preparation', 'Piece', 0, ['Sandpaper – 60 grit', 'Sandpaper – 80 grit', 'Sandpaper – 100 grit', 'Sandpaper – 120 grit', 'Sandpaper – 150 grit', 'Sandpaper – 180 grit', 'Sandpaper – 220 grit', 'Sanding sponge – coarse', 'Sanding sponge – medium', 'Sanding sponge – fine', 'Festool sanding discs – 100 grit', 'Festool sanding discs – 120 grit', 'Festool sanding discs – 150 grit', 'Festool sanding discs – 180 grit', 'Festool sanding discs – 220 grit', 'Festool vacuum bags', 'Scraper replacement blades', 'Utility knife replacement blades']],
  ['Consumables', 'Patching & repair', 'Piece', 0, ['Joint compound – premixed', 'Easy Sand 5', 'Easy Sand 20', 'Easy Sand 45', 'Easy Sand 90', 'Lightweight spackling', 'Interior wood filler', 'Exterior wood filler', 'Bondo wood filler', 'Drywall paper tape', 'Drywall mesh tape', 'Drywall repair patches']],
  ['Consumables', 'Caulking & sealants', 'Tube', 0, ['Interior paintable caulk', 'Exterior paintable caulk', 'Elastomeric caulk', 'Clear silicone', 'White silicone', 'Backer rod']],
  ['Consumables', 'Cleaning supplies', 'Piece', 0, ['Cleaning rags', 'Tack cloths', 'Paper towels', 'Cleaning sponges', 'Trash bags', 'Degreaser', 'TSP substitute', 'Mineral spirits / paint thinner', 'Acetone', 'Brush cleaner']],
  ['Consumables', 'Disposable accessories', 'Piece', 0, ['1-gallon bucket liners', '5-gallon bucket liners', 'Paint tray liners', 'Paint strainers', 'Paint mixing sticks', 'Disposable paint cups']],
  ['Consumables', 'Disposable safety', 'Box', 0, ['Dust masks', 'N95 masks', 'Disposable gloves', 'Disposable shoe covers', 'Disposable coveralls', 'Respirator filters and cartridges']],
  ['Painting accessories', 'Brushes', 'Piece', 0, ['1-inch brush', '1.5-inch brush', '2-inch brush', '2.5-inch brush', '3-inch brush', '4-inch brush', 'Cabinet finishing brush']],
  ['Painting accessories', 'Roller accessories', 'Piece', 1, ['4-inch roller frame', '9-inch roller frame', '14-inch roller frame', '18-inch roller frame', 'Extension pole – 2 to 4 ft', 'Extension pole – 4 to 8 ft', 'Extension pole – 8 to 16 ft']],
  ['Painting accessories', 'Buckets & containers', 'Piece', { 'Handheld paint pail': 1, 'Paint tray': 1, 'Roller bucket': 1, 'Roller grid': 1 }, ['1-gallon bucket', '2-gallon bucket', '5-gallon bucket', 'Handheld paint pail', 'Paint tray', 'Roller bucket', 'Roller grid', 'Bucket lids']],
  ['Painting accessories', 'Reusable surface protection', 'Piece', 1, ['Canvas drop cloth – 4 × 12 ft', 'Canvas drop cloth – 9 × 12 ft', 'Canvas drop cloth – 12 × 15 ft', 'Reusable floor covers', 'Dust barrier poles', 'Dust barrier zipper kits']],
  ['Painting accessories', 'Sprayer accessories', 'Piece', { 'Spray tips': 1, 'Spray tip guards': 1, 'Spray gun extension': 1, 'Paint sprayer hoses': 1 }, ['Spray tips', 'Spray tip guards', 'Spray gun filters', 'Manifold filters', 'Intake filters', 'Spray gun extension', 'Paint sprayer hoses', 'Pump storage fluid', 'Throat seal lubricant']],
  ['Tools & equipment', 'Hand tools', 'Piece', 1, ['5-in-1 painter\'s tool', 'Putty knife – 1"', 'Putty knife – 2"', 'Putty knife – 3"', 'Putty knife – 4"', 'Drywall taping knife – 6"', 'Drywall taping knife – 8"', 'Drywall taping knife – 10"', 'Drywall taping knife – 12"', 'Paint scraper', 'Carbide scraper', 'Utility knife', 'Caulking gun', 'Wire brush', 'Sanding block', 'Pole sander', 'Hammer', 'Screwdriver set', 'Pliers', 'Tape measure', 'Nail punch', 'Drywall mud pan', 'Hand masking dispenser', 'Paint can opener']],
  ['Tools & equipment', 'Power tools', 'Piece', 1, ['Festool orbital sander', 'Festool dust extractor', 'Electric orbital sander', 'Detail sander', 'Drywall power sander', 'HEPA vacuum', 'Cordless drill', 'Impact driver', 'Heat gun', 'Oscillating multi-tool', 'Battery charger', 'Rechargeable batteries']],
  ['Tools & equipment', 'Painting equipment', 'Piece', 1, ['Airless paint sprayer', 'HVLP paint sprayer', 'Airless spray gun', 'Pressure washer', 'Paint mixing attachment']],
  ['Tools & equipment', 'Ladders & access', 'Piece', 1, ['2-ft step ladder', '4-ft step ladder', '6-ft step ladder', '8-ft step ladder', '10-ft step ladder', '16-ft extension ladder', '24-ft extension ladder', '32-ft extension ladder', '40-ft extension ladder', 'Ladder stabilizer', 'Ladder leveler', 'Ladder stand-off', 'Work platform', 'Scaffolding', 'Ladder hooks']],
  ['Tools & equipment', 'Electrical & lighting', 'Piece', 1, ['Extension cord – 25 ft', 'Extension cord – 50 ft', 'Extension cord – 100 ft', 'Portable work light', 'Portable fan', 'Air mover', 'Portable GFCI adapter']],
  ['Tools & equipment', 'Reusable safety equipment', 'Piece', 1, ['Safety glasses', 'Protective goggles', 'Half-face respirator', 'Full-face respirator', 'Hearing protection', 'Knee pads', 'Safety harness', 'Reusable protective gloves', 'Hard hat']]
];
const UNIT_OVERRIDE = { 'Drywall paper tape': 'Roll', 'Drywall mesh tape': 'Roll', 'Backer rod': 'Roll', 'Cleaning rags': 'Pack', 'Paper towels': 'Roll', 'Trash bags': 'Roll', 'Paint mixing sticks': 'Pack', 'Utility knife replacement blades': 'Pack', 'Scraper replacement blades': 'Pack', 'Disposable coveralls': 'Piece', 'Respirator filters and cartridges': 'Piece' };

export const catalogRows = () => CATALOG.flatMap(([g, sub, unit, ret, names]) => names.map(n => ({
  name: n, category: `${g} · ${sub}`, unit: UNIT_OVERRIDE[n] || unit, returnable: typeof ret === 'object' ? (ret[n] ? 1 : 0) : ret })));

/* Words of a name for matching ("14-inch Roller handel" ~ "14-inch roller frame"). */
const SYN = { handel: 'frame', handle: 'frame', paintbrush: 'brush', paintbrushes: 'brush', feet: 'ft', foot: 'ft', steps: 'step', in: 'inch' };
const STOP = new Set(['the', 'a', 'of', 'and', 'for', 'painter', 'painters', 'paint', 's']);
const ALIAS = {
  'roller bucket screens': 'Roller grid', 'bucket grid': 'Roller grid', 'utility knife blades': 'Utility knife replacement blades',
  'green delicate-surface tape': 'Delicate surface tape', 'rags': 'Cleaning rags', 'floor protection paper': 'Ram Board floor protection paper',
  'masking plastic': 'Plastic covering – thin', 'plastic drop cloth': 'Plastic covering – heavy-duty', '6-feet ladder': '6-ft step ladder',
  'disposable tray liner': 'Paint tray liners', 'mixing sticks': 'Paint mixing sticks'
};
export function words(name) {
  const s = String(name).toLowerCase().replace(/[“”″"]/g, ' inch ').replace(/(\d)\s*-\s*(inch|ft|in|gallon|step|steps|feet)/g, '$1 $2').replace(/(\d)(ft|in)\b/g, '$1 $2').replace(/[^a-z0-9.]+/g, ' ');
  const out = new Set();
  for (let w of s.split(' ')) {
    if (!w || STOP.has(w)) continue;
    w = SYN[w] || w;
    if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
    out.add(SYN[w] || w);
  }
  return out;
}
const sameOrMore = (a, b) => [...b].every(w => a.has(w)); // a has every word of b

/* Where an existing item belongs, by keywords. null = keep its category. */
const RULES = [
  [/roller cover|roller sleeve/, 'Consumables · Rollers & roller covers'],
  [/drywall (paper |mesh )?tape|joint compound|spackl|filler|easy sand|repair patch/, 'Consumables · Patching & repair'],
  [/caulking gun/, 'Tools & equipment · Hand tools'],
  [/caulk|silicone|sealant|backer rod/, 'Consumables · Caulking & sealants'],
  [/canvas|drop cloth canvas|floor cover|dust barrier/, 'Painting accessories · Reusable surface protection'],
  [/tape|masking|plastic|rosin|ram ?board|film|floor protection|drop cloth/, 'Consumables · Masking & surface protection'],
  [/sandpaper|sanding (sponge|disc)|sanding sheet|vacuum bag|replacement blade|knife blade/, 'Consumables · Sanding & surface preparation'],
  [/liner|strainer|mixing stick|paint cup/, 'Consumables · Disposable accessories'],
  [/glove|dust mask|n95|shoe cover|coverall|cartridge/, 'Consumables · Disposable safety'],
  [/rag|towel|tack cloth|cleaning|trash|degreas|tsp|thinner|mineral spirit|acetone|brush cleaner/, 'Consumables · Cleaning supplies'],
  [/wire brush/, 'Tools & equipment · Hand tools'],
  [/brush/, 'Painting accessories · Brushes'],
  [/roller (frame|handle|handel)|frame|handel|handle|extension pole|pole/, 'Painting accessories · Roller accessories'],
  [/bucket|pail|tray|grid|screen|lid/, 'Painting accessories · Buckets & containers'],
  [/spray tip|tip guard|hose|filter|storage fluid|lubricant|gun extension/, 'Painting accessories · Sprayer accessories'],
  [/sprayer|pressure washer|spray gun|mixing attachment/, 'Tools & equipment · Painting equipment'],
  [/sander|vacuum|extractor|drill|impact driver|heat gun|multi-tool|charger|batter/, 'Tools & equipment · Power tools'],
  [/ladder|scaffold|platform|stand-off|stabilizer|leveler/, 'Tools & equipment · Ladders & access'],
  [/cord|work light|fan|air mover|gfci/, 'Tools & equipment · Electrical & lighting'],
  [/glasses|goggle|respirator|hearing|knee pad|harness|hard hat/, 'Tools & equipment · Reusable safety equipment'],
  [/scraper|putty|knife|hammer|screwdriver|plier|tape measure|nail punch|mud pan|dispenser|opener|5-in-1|sanding block|pole sander/, 'Tools & equipment · Hand tools']
];
export function classify(name) { const s = String(name).toLowerCase(); for (const [re, cat] of RULES) if (re.test(s)) return cat; return null; }

/* What "Organize with the recommended list" would do to the current items. */
export function plan(existing) {
  const rows = catalogRows();
  // When two old items are the same thing, the one with stock is kept.
  const live = existing.map(i => ({ ...i, w: words(i.name) })).sort((a, b) => Number(b.quantity || 0) - Number(a.quantity || 0));
  const add = [], matched = new Map(), done = new Set();
  // Old names whose meaning the word match would get wrong.
  for (const i of live) {
    const to = ALIAS[String(i.name).toLowerCase().trim()]; if (!to) continue;
    const r = rows.find(x => x.name === to && !done.has(x)); if (r) { matched.set(i.id, r); done.add(r); }
  }
  // Same item already there: first identical words, then an existing name that is more specific.
  for (const pass of [1, 2]) for (const r of rows) {
    if (done.has(r)) continue;
    const w = words(r.name);
    const hit = live.find(i => !matched.has(i.id) && sameOrMore(i.w, w) && (pass === 1 ? i.w.size === w.size : i.w.size > w.size));
    if (hit) { matched.set(hit.id, r); done.add(r); }
  }
  for (const r of rows) if (!done.has(r)) add.push(r);
  const recat = [];
  for (const i of live) {
    const r = matched.get(i.id), to = r ? r.category : classify(i.name);
    const ret = r ? r.returnable : to ? (/^Tools & equipment|Roller accessories|Reusable surface protection/.test(to) ? 1 : 0) : Number(i.returnable || 0);
    if ((to && to !== i.category) || ret !== Number(i.returnable || 0)) recat.push({ id: i.id, name: i.name, from: i.category, to: to || i.category, returnable: ret });
  }
  return { add, recat, matched: [...matched.entries()].map(([id, r]) => ({ id, row: r })) };
}
