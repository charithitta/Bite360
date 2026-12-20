/* Bite & Sting Emergency Assistance System - PWA Frontend & Core Engine
   Synchronized 1:1 with cpp-engine/engine.cpp (species, scoring, safety rule, Dijkstra routing).
   Medical content and demo hospital stock must be verified by a qualified doctor before real-world use. */

'use strict';

/* ============================ 1. DATA MODEL ============================ */
const SPECIES = [
  { id: 'krait', name: 'Common Krait', local: 'Karait', venom: 'neuro', colors: ['black', 'white'], pattern: ['bands'], size: 'medium', thick: 'thin', hood: false, sound: 'none', habitat: ['house', 'field'], time: 'night', painless: true, look: 'Glossy black with thin white bands, often in pairs.', note: 'Enters homes at night. Bite is often painless; people may sleep through it.', lookalike: 'wolf', art: { body: '#17181b', pat: '#f1f1ec', type: 'bands', dash: '2 9' } },
  { id: 'cobra', name: 'Spectacled Cobra', local: 'Nag', venom: 'neuro', colors: ['brown', 'black', 'yellow', 'tan'], pattern: ['plain'], size: 'large', thick: 'medium', hood: true, sound: 'hiss', habitat: ['field', 'house', 'grass'], time: 'both', painless: false, look: 'Raises a wide hood with a spectacle mark on the back.', note: 'Active day and dusk. Found near fields, rat holes, and houses.', lookalike: 'ratsnake', art: { body: '#7d5d33', pat: '#efe2c4', type: 'plain', hood: true } },
  { id: 'russell', name: "Russell's Viper", local: 'Daboia', venom: 'hemo', colors: ['brown', 'tan', 'yellow'], pattern: ['chain'], size: 'medium', thick: 'thick', hood: false, sound: 'hiss', habitat: ['field', 'grass'], time: 'night', painless: false, look: 'Heavy body with three rows of dark oval chain-like patches.', note: 'Hisses loudly like a pressure cooker. Common in paddy and grass.', lookalike: 'sandboa', art: { body: '#b48d57', pat: '#4f2e12', type: 'chain' } },
  { id: 'sawscaled', name: 'Saw-scaled Viper', local: 'Phoorsa', venom: 'hemo', colors: ['brown', 'grey', 'tan'], pattern: ['zigzag'], size: 'small', thick: 'medium', hood: false, sound: 'rasp', habitat: ['rocks', 'field'], time: 'night', painless: false, look: 'Small body with pale zig-zag side lines and an arrow mark on the head.', note: 'Rubs scales to make a sizzling sound. Found in dry, rocky terrain.', lookalike: '', art: { body: '#9b8264', pat: '#f3ead9', type: 'zigzag', arrow: true } },
  { id: 'bkrait', name: 'Banded Krait', local: '', venom: 'neuro', colors: ['yellow', 'black'], pattern: ['bands'], size: 'large', thick: 'medium', hood: false, sound: 'none', habitat: ['field', 'water'], time: 'night', painless: true, look: 'Alternating wide yellow and black bands of equal width.', note: 'Mostly in eastern and north-eastern India. Nocturnal.', lookalike: '', art: { body: '#e9b92a', pat: '#17171a', type: 'bands', dash: '7 7' } },
  { id: 'ratsnake', name: 'Indian Rat Snake', local: 'Dhaman', venom: 'none', colors: ['brown', 'olive', 'yellow', 'black'], pattern: ['plain', 'bands'], size: 'large', thick: 'medium', hood: false, sound: 'none', habitat: ['field', 'house', 'water'], time: 'day', painless: false, look: 'Long and fast with dark cross-bands near the tail.', note: 'Harmless. Often mistaken for a cobra, but cannot spread a hood.', lookalike: 'cobra', art: { body: '#6f6136', pat: '#2c2615', type: 'tailbands' } },
  { id: 'wolf', name: 'Common Wolf Snake', local: '', venom: 'none', colors: ['brown', 'grey', 'white'], pattern: ['bands'], size: 'small', thick: 'thin', hood: false, sound: 'none', habitat: ['house', 'rocks'], time: 'night', painless: false, look: 'Brown body with thin white bands mostly on the front half.', note: 'Harmless, but closely resembles a krait. Climbs house walls at night.', lookalike: 'krait', art: { body: '#4b3a2c', pat: '#e6dcc3', type: 'bands', dash: '1.6 10' } },
  { id: 'keelback', name: 'Checkered Keelback', local: '', venom: 'none', colors: ['olive', 'yellow', 'black'], pattern: ['checkered', 'spots'], size: 'medium', thick: 'medium', hood: false, sound: 'none', habitat: ['water', 'field'], time: 'day', painless: false, look: 'Olive-yellow with dark square spots like a chessboard.', note: 'Lives near ponds, canals, and wet paddy. Non-venomous.', lookalike: '', art: { body: '#8f8a3c', pat: '#1d1c12', type: 'checkered' } },
  { id: 'sandboa', name: 'Common Sand Boa', local: 'Do-muha', venom: 'none', colors: ['brown', 'tan'], pattern: ['chain'], size: 'small', thick: 'thick', hood: false, sound: 'none', habitat: ['field', 'grass'], time: 'night', painless: false, look: 'Short, stout body with blunt tail and brown blotches.', note: "Harmless and slow. Frequently confused with Russell's viper.", lookalike: 'russell', art: { body: '#a78a63', pat: '#4e3420', type: 'blotch' } },
  { id: 'vine', name: 'Green Vine Snake', local: '', venom: 'mild', colors: ['green'], pattern: ['plain'], size: 'medium', thick: 'thin', hood: false, sound: 'none', habitat: ['trees', 'grass'], time: 'day', painless: false, look: 'Bright green, very thin body with a pointed snout.', note: 'Found in bushes and trees. Mild venom, rarely life-threatening.', lookalike: '', art: { body: '#3ea83a', pat: '#c9f0b8', type: 'plain', pointed: true } },
  { id: 'python', name: 'Indian Rock Python', local: 'Ajgar', venom: 'none', colors: ['brown', 'tan', 'yellow'], pattern: ['chain'], size: 'large', thick: 'thick', hood: false, sound: 'hiss', habitat: ['field', 'water', 'rocks'], time: 'night', painless: false, look: 'Very large and heavy with big dark patches along the back.', note: 'Non-venomous constrictor. Bites deeply; needs wound care.', lookalike: '', art: { body: '#b39869', pat: '#563b20', type: 'blotch' } },
  { id: 'blind', name: 'Brahminy Blind Snake', local: '', venom: 'none', colors: ['black', 'brown'], pattern: ['plain'], size: 'small', thick: 'thin', hood: false, sound: 'none', habitat: ['house', 'field'], time: 'night', painless: false, look: 'Tiny, glossy, worm-like snake about the length of a pencil.', note: 'Harmless. Found in damp soil and flower pots.', lookalike: '', art: { body: '#2b2420', pat: '#6d625a', type: 'plain', tiny: true } }
];
const SPMAP = Object.fromEntries(SPECIES.map(s => [s.id, s]));

const GROUPS = {
  snake: { label: 'Snake', icon: '🐍', profile: 'snake' },
  scorpion: { label: 'Scorpion', icon: '🦂', profile: 'scorpion', look: 'Curled tail with stinger at the tip and two front pincers.' },
  bee: { label: 'Bee / Wasp', icon: '🐝', profile: 'bee', look: 'Flying stinging insect, sometimes attacking in a swarm.' },
  dog: { label: 'Dog', icon: '🐕', profile: 'rabies', look: 'Pet or stray dog bite, nip, or scratch.' },
  monkey: { label: 'Monkey', icon: '🐒', profile: 'rabies', look: 'Monkey bite or scratch.' },
  cat: { label: 'Cat', icon: '🐈', profile: 'rabies', look: 'Cat bite or deep scratch.' },
  wild: { label: 'Jackal / Fox', icon: '🦊', profile: 'rabies', look: 'Jackal, fox, mongoose, bat, or other wild mammal.' },
  rat: { label: 'Rat', icon: '🐀', profile: 'rat', look: 'Rat or mouse bite.' },
  centipede: { label: 'Centipede', icon: 'centipede', profile: 'centipede', look: 'Elongated body with many legs.' },
  caterpillar: { label: 'Caterpillar', icon: '🐛', profile: 'caterpillar', look: 'Hairy larva whose bristles cause burning and itching.' },
  ants: { label: 'Fire Ants', icon: '🐜', profile: 'ants', look: 'Red or fire ants biting in clusters.' },
  unknown: { label: 'Not sure', icon: '?', profile: 'unknown', look: 'Bitten without seeing the animal clearly.' }
};

const GROUP_WORDS = {
  snake: ['snake', 'snakes', 'saanp', 'sanp', 'serpent', 'cobra', 'krait', 'viper', 'python', 'nag'],
  scorpion: ['scorpion', 'bichhu', 'bicchu', 'bichu', 'tail curled', 'curled tail', 'pincers'],
  bee: ['bee', 'bees', 'wasp', 'wasps', 'hornet', 'hornets', 'madhumakhi', 'swarm', 'honeybee'],
  dog: ['dog', 'dogs', 'kutta', 'puppy', 'stray dog'],
  monkey: ['monkey', 'monkeys', 'bandar', 'langur'],
  cat: ['cat', 'cats', 'billi', 'kitten'],
  wild: ['jackal', 'fox', 'siyar', 'mongoose', 'bat'],
  rat: ['rat', 'rats', 'mouse', 'chuha', 'rodent'],
  centipede: ['centipede', 'kankhajura', 'many legs', 'lots of legs'],
  caterpillar: ['caterpillar', 'caterpillars', 'hairy worm', 'sundi', 'hairy insect'],
  ants: ['ant', 'ants', 'chinti', 'fire ants']
};

const LEX = {
  colors: {
    black: ['black', 'kala', 'kaala', 'blackish'],
    brown: ['brown', 'bhura', 'brownish', 'mud coloured'],
    grey: ['grey', 'gray', 'ash'],
    yellow: ['yellow', 'peela', 'golden'],
    green: ['green', 'hara'],
    olive: ['olive', 'khaki'],
    white: ['white', 'safed', 'cream'],
    red: ['red', 'laal', 'orange', 'reddish'],
    tan: ['tan', 'sandy', 'beige', 'light brown']
  },
  pattern: {
    bands: ['band', 'bands', 'banded', 'ring', 'rings', 'ringed', 'line', 'lines', 'cross lines'],
    spots: ['dot', 'dots', 'spot', 'spots', 'spotted', 'dotted'],
    chain: ['chain', 'patch', 'patches', 'blotch', 'blotches', 'diamond', 'diamonds', 'circles'],
    zigzag: ['zigzag', 'zig zag', 'zig-zag', 'wavy lines'],
    stripes: ['stripe', 'stripes', 'striped', 'long lines'],
    checkered: ['checked', 'checkered', 'chequered', 'checks', 'chessboard'],
    plain: ['plain', 'no pattern', 'no marks', 'shiny', 'glossy', 'one colour', 'one color']
  },
  thick: {
    thin: ['thin', 'slim', 'skinny', 'patla', 'slender', 'like a rope', 'like a string'],
    thick: ['fat', 'thick', 'mota', 'stout', 'heavy', 'chubby']
  },
  size: {
    small: ['small', 'tiny', 'short', 'chhota', 'baby', 'little'],
    large: ['long', 'big', 'huge', 'large', 'bada', 'very long']
  },
  hoodYes: ['hood', 'phan', 'spread its neck', 'raised its head', 'stood up'],
  hoodNo: ['no hood', 'without hood'],
  sound: {
    hiss: ['hiss', 'hissing', 'hissed', 'pressure cooker'],
    rasp: ['rasp', 'rasping', 'sizzling', 'sizzle', 'rustling', 'frying sound', 'saw sound']
  },
  habitat: {
    house: ['house', 'home', 'room', 'floor', 'bed', 'kitchen', 'inside', 'indoors', 'mat'],
    field: ['field', 'farm', 'khet', 'paddy', 'crop', 'crops', 'sugarcane'],
    water: ['water', 'pond', 'river', 'canal', 'stream'],
    rocks: ['rock', 'rocks', 'stone', 'stones', 'wall', 'brick', 'bricks'],
    trees: ['tree', 'trees', 'branch', 'bush', 'bushes', 'hedge'],
    grass: ['grass', 'tall grass', 'haystack']
  },
  time: {
    night: ['night', 'dark', 'sleeping', 'asleep', 'evening', 'midnight'],
    day: ['day', 'morning', 'afternoon', 'daytime', 'noon']
  },
  painless: ['painless', 'no pain', "didn't hurt", 'did not hurt', "didn't feel", 'did not feel'],
  symptoms: {
    'Swelling': ['swelling', 'swollen', 'suj'],
    'Bleeding': ['bleeding', 'blood'],
    'Drooping eyelids': ['drooping', 'droopy', 'eyes closing', 'heavy eyes'],
    'Vomiting': ['vomit', 'vomiting', 'ulti'],
    'Sweating': ['sweating', 'sweat'],
    'Breathing difficulty': ['breath', 'breathing', 'breathless'],
    'Burning pain': ['burning', 'jal raha', 'burns'],
    'Itching': ['itch', 'itching', 'itchy'],
    'Numbness': ['numb', 'numbness']
  }
};

const AID = {
  snake: {
    steps: [
      ['Move away safely', 'Step back from the snake. Do not try to catch or kill it.'],
      ['Lie still and keep calm', 'Movement speeds venom spread. Keep the person lying down.'],
      ['Remove tight items', 'Take off rings, bangles, anklets, watch, and tight clothes before swelling starts.'],
      ['Immobilize the limb', 'Support the bitten arm or leg gently like a splint. Never tie tightly.'],
      ['Reach hospital immediately', 'Carry the person—do not let them walk. Note the exact bite time.']
    ],
    donts: ['Cut the wound', 'Suck out venom', 'Tie a tight tourniquet', 'Apply ice, herbs or paste', 'Delay at a faith healer', 'Give aspirin or painkillers'],
    flags: ['Drooping eyelids or double vision', 'Trouble swallowing or speaking', 'Bleeding from gums, nose or wound', 'Rapidly spreading swelling', 'Breathing difficulty', 'Red or dark urine']
  },
  scorpion: {
    steps: [
      ['Wash the sting', 'Clean gently with soap and cool clean water.'],
      ['Apply cold wet cloth', 'Place a cold damp cloth on the area. Do not place raw ice directly on skin.'],
      ['Rest and monitor', 'Keep the stung limb still and calm the person.'],
      ['Go to hospital urgently', 'Mandatory for children, elderly, or if systemic signs appear.']
    ],
    donts: ['Cut or burn the sting', 'Apply chemicals or herbs', 'Give alcohol', 'Delay medical care'],
    flags: ['Heavy sweating', 'Vomiting', 'Cold hands and feet', 'Chest pain or fast heartbeat', 'Breathing difficulty']
  },
  bee: {
    steps: [
      ['Leave the swarm area', 'Cover your face and move indoors or into a closed vehicle.'],
      ['Scrape stinger sideways', 'Use a card edge or fingernail—do not squeeze the venom sac.'],
      ['Wash with soap and water', 'Clean all sting sites gently.'],
      ['Apply cold compress', 'Reduces pain and swelling; remove rings early.']
    ],
    donts: ['Squeeze stingers with fingers', 'Jump into water to hide', 'Scratch the stings', 'Wait if breathing worsens'],
    flags: ['Swelling of face, lips or tongue', 'Breathing difficulty or wheezing', 'Dizziness or fainting', 'Multiple stings on a child']
  },
  rabies: {
    steps: [
      ['Wash for 15 minutes', 'Flush the wound with soap and running water for a full 15 minutes.'],
      ['Apply antiseptic', 'Use povidone-iodine or alcohol-based antiseptic if available.'],
      ['Keep wound open / loose', 'Do not stitch or wrap tightly unless a doctor instructs.'],
      ['Get rabies vaccine today', 'Required even for minor scratches or licks on broken skin.']
    ],
    donts: ['Apply chilli, turmeric or oil', 'Put lime, mud or coffee', 'Wait to watch the animal', 'Skip any vaccine dose'],
    flags: ['Wound turning red, hot or discharging pus', 'Fever', 'Tingling or pain near the bite']
  },
  rat: {
    steps: [
      ['Wash for 15 minutes', 'Clean thoroughly with soap and running water.'],
      ['Apply antiseptic', 'Apply povidone-iodine or antiseptic solution.'],
      ['See a doctor today', 'Rat bites carry infection risk. Ask about tetanus vaccination.']
    ],
    donts: ['Apply home remedies', 'Bandage tightly'],
    flags: ['Fever', 'Skin rash', 'Joint pain', 'Pus from the wound']
  },
  centipede: {
    steps: [
      ['Wash the bite', 'Clean with soap and water.'],
      ['Apply cold compress', 'Helps ease throbbing pain and swelling.'],
      ['Rest the limb', 'See a doctor if pain is severe or the patient is a child.']
    ],
    donts: ['Cut the bite', 'Apply chemicals'],
    flags: ['Severe spreading swelling', 'Vomiting', 'Breathing difficulty']
  },
  caterpillar: {
    steps: [
      ['Lift hairs with tape', 'Press adhesive tape lightly and lift off embedded bristles.'],
      ['Wash gently', 'Use soap and water without rubbing the skin.'],
      ['Apply cold wet cloth', 'Calms burning and itching.']
    ],
    donts: ['Rub or scratch skin', 'Touch your eyes'],
    flags: ['Hairs entered the eye', 'Breathing difficulty', 'Facial swelling']
  },
  ants: {
    steps: [
      ['Brush ants away', 'Move clear and brush them off—do not crush them on skin.'],
      ['Wash with soap and water', 'Clean affected skin thoroughly.'],
      ['Apply cold compress', 'Reduces burning sensation.']
    ],
    donts: ['Burst blisters', 'Scratch bites'],
    flags: ['Swelling of face, lips or tongue', 'Breathing difficulty', 'Dizziness']
  },
  unknown: {
    steps: [
      ['Stay still and calm', 'Minimize movement to slow any potential venom spread.'],
      ['Wash the site gently', 'Clean with soap and water.'],
      ['Remove tight jewelry', 'Take off rings, bangles, and tight clothing near the bite.'],
      ['Go to hospital now', 'Routing you to a facility equipped for both snakebite and rabies.']
    ],
    donts: ['Cut the wound', 'Tie a tight rope', 'Delay at a faith healer'],
    flags: ['Drooping eyelids or double vision', 'Bleeding from gums or nose', 'Fast-spreading swelling', 'Breathing difficulty', 'Vomiting or heavy sweating']
  }
};

const VENOM = {
  neuro: { label: 'Venomous · Neurotoxic (nerves & breathing)', cls: 'danger', reqs: ['ASV', 'Ventilator'], extra: 'May cause little or no pain initially. Go to hospital immediately even if you feel fine.' },
  hemo: { label: 'Venomous · Hemotoxic (blood clotting)', cls: 'danger', reqs: ['ASV', 'Lab'], extra: 'Watch closely for swelling or bleeding from gums, nose, or the wound.' },
  mild: { label: 'Mild venom · Low risk', cls: 'warn', reqs: ['Emergency'], extra: 'Rarely life-threatening, but have a doctor confirm—lookalikes are common.' },
  none: { label: 'Likely non-venomous', cls: 'safe', reqs: ['Emergency'], extra: 'Still visit a hospital to clean the wound and rule out venomous lookalikes.' },
  unknown: { label: 'Uncertain · Treated as venomous', cls: 'danger', reqs: ['ASV', 'Ventilator', 'Lab'], extra: 'Safety protocol: treated as venomous and routed to a fully equipped hospital.' }
};

const PROFILE_REQS = {
  scorpion: ['Emergency', 'ICU'],
  bee: ['Emergency'],
  rabies: ['Rabies vaccine', 'RIG'],
  rat: ['Emergency'],
  centipede: ['Emergency'],
  caterpillar: ['Emergency'],
  ants: ['Emergency'],
  unknown: ['ASV', 'Ventilator', 'Rabies vaccine']
};

const CAPNAME = { ASV: 'Antivenom (ASV)', RIG: 'Rabies Immunoglobulin', Lab: 'Clotting Lab' };

/* Road graph & demo hospitals — exact mirror of cpp-engine/engine.cpp */
const ROAD_NODES = [
  'Victim: Field 2', 'Village chowk', 'Highway junction', 'Block town', 'City bypass',
  'PHC, Village Sector 4', 'Community Health Centre', 'District Hospital', 'Medical College Hospital'
];
const ROAD_EDGES = [
  [0, 1, 1.2], [1, 5, 2.0], [1, 2, 4.3], [2, 3, 3.0], [3, 6, 1.0],
  [2, 4, 7.9], [4, 7, 5.0], [4, 8, 17.6], [3, 7, 11.0]
];
const HOSPITALS = [
  { id: 'phc', node: 5, name: 'PHC, Village Sector 4', caps: { Emergency: 1, ASV: 4, 'Rabies vaccine': 1 }, doctor: 'Duty Medical Officer' },
  { id: 'chc', node: 6, name: 'Community Health Centre', caps: { Emergency: 1, ASV: 12, Lab: 1, 'Rabies vaccine': 1, RIG: 1 }, doctor: 'Casualty Medical Officer' },
  { id: 'dh', node: 7, name: 'District Hospital', caps: { Emergency: 1, ASV: 30, Ventilator: 1, Lab: 1, ICU: 1, 'Rabies vaccine': 1, RIG: 1 }, doctor: 'Emergency Physician' },
  { id: 'mch', node: 8, name: 'Medical College Hospital', caps: { Emergency: 1, ASV: 45, Ventilator: 1, Lab: 1, ICU: 1, 'Rabies vaccine': 1, RIG: 1 }, doctor: 'Toxicology Unit' }
];

/* ============================ 2. CORE ENGINE ============================ */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function blankClues() {
  return { colors: [], pattern: [], thick: null, size: null, hood: null, sound: null, habitat: [], time: null, painless: false, symptoms: [] };
}
function hasPhrase(text, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^a-z])' + escaped + '([^a-z]|$)', 'i').test(text);
}
function parse(raw) {
  const t = raw.toLowerCase();
  const c = blankClues();
  let group = null;
  for (const g of Object.keys(GROUP_WORDS)) {
    if (GROUP_WORDS[g].some(w => hasPhrase(t, w))) { group = g; break; }
  }
  for (const [k, ws] of Object.entries(LEX.colors)) if (ws.some(w => hasPhrase(t, w))) c.colors.push(k);
  for (const [k, ws] of Object.entries(LEX.pattern)) if (ws.some(w => hasPhrase(t, w))) c.pattern.push(k);
  for (const [k, ws] of Object.entries(LEX.thick)) if (ws.some(w => hasPhrase(t, w))) c.thick = k;
  for (const [k, ws] of Object.entries(LEX.size)) if (ws.some(w => hasPhrase(t, w))) c.size = k;
  if (LEX.hoodNo.some(w => hasPhrase(t, w))) c.hood = false;
  else if (LEX.hoodYes.some(w => hasPhrase(t, w))) c.hood = true;
  for (const [k, ws] of Object.entries(LEX.sound)) if (ws.some(w => hasPhrase(t, w))) c.sound = k;
  for (const [k, ws] of Object.entries(LEX.habitat)) if (ws.some(w => hasPhrase(t, w))) c.habitat.push(k);
  for (const [k, ws] of Object.entries(LEX.time)) if (ws.some(w => hasPhrase(t, w))) c.time = k;
  c.painless = LEX.painless.some(w => hasPhrase(t, w));
  for (const [k, ws] of Object.entries(LEX.symptoms)) if (ws.some(w => hasPhrase(t, w))) c.symptoms.push(k);
  const snakeish = c.pattern.length || c.hood !== null || c.sound || c.thick;
  if (!group && snakeish) group = 'snake';
  return { group: group || 'unknown', clues: c };
}
function dangerRank(v) {
  return { neuro: 3, hemo: 2, mild: 1, none: 0 }[v] ?? 0;
}
function score(sp, c) {
  let s = 0, mx = 0;
  if (c.colors.length) {
    mx += 2;
    const hit = c.colors.filter(x => sp.colors.includes(x)).length;
    s += hit ? Math.min(2, hit * 1.2) : -1;
  }
  if (c.pattern.length) {
    mx += 3;
    s += c.pattern.some(p => sp.pattern.includes(p)) ? 3 : -1.5;
  }
  if (c.thick) { mx += 2; s += c.thick === sp.thick ? 2 : (c.thick === 'medium' || sp.thick === 'medium' ? -0.5 : -1.5); }
  if (c.size) { mx += 1.5; s += c.size === sp.size ? 1.5 : (c.size === 'medium' || sp.size === 'medium' ? -0.3 : -1); }
  if (c.hood !== null) { mx += 5; s += c.hood === sp.hood ? (c.hood ? 5 : 1) : -5; }
  if (c.sound) { mx += 3; s += c.sound === sp.sound ? 3 : (c.sound === 'none' ? 0 : -1); }
  if (c.habitat.length) { mx += 1; s += c.habitat.some(h => sp.habitat.includes(h)) ? 1 : 0; }
  if (c.time) { mx += 1; s += sp.time === 'both' ? 0.5 : (c.time === sp.time ? 1 : -0.5); }
  if (c.painless) { mx += 3; s += sp.painless ? 3 : 0; }
  return mx ? Math.max(0, Math.min(1, s / mx)) : null;
}
function rank(c) {
  return SPECIES.map(sp => ({ sp, p: score(sp, c) }))
    .sort((a, b) => (b.p ?? 0) - (a.p ?? 0) || dangerRank(b.sp.venom) - dangerRank(a.sp.venom));
}
function decideVenom(c, ranked) {
  const empty = !c.colors.length && !c.pattern.length && !c.habitat.length && !c.thick && !c.size && !c.sound && !c.time && c.hood === null && !c.painless;
  if (empty || ranked.length < 2) return 'unknown';
  const top = ranked[0];
  if ((top.p ?? 0) < 0.75 || (top.p ?? 0) - (ranked[1].p ?? 0) < 0.15) return 'unknown';
  if (top.sp.venom === 'none' || top.sp.venom === 'mild') {
    for (let i = 1; i < Math.min(3, ranked.length); i++) {
      if (dangerRank(ranked[i].sp.venom) >= 2 && (ranked[i].p ?? 0) >= (top.p ?? 0) - 0.2) return 'unknown';
    }
  }
  return top.sp.venom;
}
function clueChips(c) {
  const out = [];
  c.colors.forEach(x => out.push(['colors', x, x]));
  c.pattern.forEach(x => out.push(['pattern', x, x === 'chain' ? 'chain patches' : x]));
  if (c.thick) out.push(['thick', c.thick, c.thick]);
  if (c.size) out.push(['size', c.size, c.size === 'large' ? 'long' : c.size]);
  if (c.hood !== null) out.push(['hood', c.hood, c.hood ? 'hood' : 'no hood']);
  if (c.sound) out.push(['sound', c.sound, c.sound === 'rasp' ? 'sizzling' : c.sound === 'none' ? 'no sound' : 'hiss']);
  c.habitat.forEach(x => out.push(['habitat', x, x === 'house' ? 'indoors' : x]));
  if (c.time) out.push(['time', c.time, c.time]);
  if (c.painless) out.push(['painless', true, 'painless']);
  return out;
}

/* Dijkstra shortest-path routing (exact mirror of engine.cpp) */
function dijkstra(src = 0) {
  const n = ROAD_NODES.length;
  const adj = Array.from({ length: n }, () => []);
  ROAD_EDGES.forEach(([a, b, w]) => { adj[a].push([b, w]); adj[b].push([a, w]); });
  const dist = Array(n).fill(Infinity);
  const prev = Array(n).fill(-1);
  const used = Array(n).fill(false);
  dist[src] = 0;
  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!used[i] && (u === -1 || dist[i] < dist[u])) u = i;
    if (u === -1 || dist[u] === Infinity) break;
    used[u] = true;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    }
  }
  return dist.map((km, v) => {
    const path = [];
    for (let x = v; x !== -1; x = prev[x]) path.push(ROAD_NODES[x]);
    return { km: Math.round(km * 10) / 10, path: path.reverse() };
  });
}
const ROUTES = dijkstra(0);

/* ============================ 3. SVG PICTURES ============================ */
const SNAKE_PATH = 'M18,62 C46,22 78,22 100,46 S150,78 172,38';
function patternLayer(d, w, a) {
  const P = a.pat, B = a.body;
  switch (a.type) {
    case 'bands': return `<path d="${d}" stroke="${P}" stroke-width="${w}" stroke-dasharray="${a.dash || '2 9'}" fill="none"/>`;
    case 'tailbands': return `<path d="M18,62 C46,22 78,22 100,46" stroke="${P}" stroke-width="${w}" stroke-dasharray="3 7" fill="none"/>`;
    case 'chain': return `<path d="${d}" stroke="${P}" stroke-width="${w * 0.8}" stroke-linecap="round" stroke-dasharray="0.1 ${w * 0.95}" fill="none"/><path d="${d}" stroke="${B}" stroke-width="${w * 0.36}" stroke-linecap="round" stroke-dasharray="0.1 ${w * 0.95}" fill="none"/>`;
    case 'blotch': return `<path d="${d}" stroke="${P}" stroke-width="${w * 0.72}" stroke-linecap="round" stroke-dasharray="${w * 0.5} ${w * 0.95}" fill="none"/>`;
    case 'spots': return `<path d="${d}" stroke="${P}" stroke-width="${w * 0.4}" stroke-linecap="round" stroke-dasharray="0.1 ${w * 0.8}" fill="none"/>`;
    case 'checkered': return `<path d="${d}" stroke="${P}" stroke-width="${w * 0.42}" stroke-dasharray="3 5" fill="none" transform="translate(0,${-w * 0.22})"/><path d="${d}" stroke="${P}" stroke-width="${w * 0.42}" stroke-dasharray="3 5" stroke-dashoffset="4" fill="none" transform="translate(0,${w * 0.22})"/>`;
    case 'zigzag': return `<path d="${d}" stroke="${P}" stroke-width="1.7" stroke-dasharray="3 2" fill="none" transform="translate(0,${-w * 0.3})"/><path d="${d}" stroke="${P}" stroke-width="1.7" stroke-dasharray="3 2" stroke-dashoffset="2" fill="none" transform="translate(0,${w * 0.3})"/>`;
    case 'stripes': return `<path d="${d}" stroke="${P}" stroke-width="1.8" fill="none" transform="translate(0,${-w * 0.22})"/><path d="${d}" stroke="${P}" stroke-width="1.8" fill="none" transform="translate(0,${w * 0.22})"/>`;
    default: return `<path d="${d}" stroke="#fff" stroke-opacity=".22" stroke-width="${w * 0.22}" fill="none" transform="translate(0,${-w * 0.18})"/>`;
  }
}
function snakeSVG(sp) {
  const a = sp.art;
  const w = sp.thick === 'thin' ? 8 : sp.thick === 'thick' ? 17 : 12;
  const sc = a.tiny ? 0.55 : sp.size === 'small' ? 0.75 : sp.size === 'large' ? 1 : 0.88;
  let head = '';
  if (a.hood) {
    head += `<ellipse cx="172" cy="35" rx="${w * 1.7}" ry="${w * 1.25}" fill="${a.body}" transform="rotate(-35 172 35)"/>` +
      `<g fill="none" stroke="${a.pat}" stroke-width="2"><circle cx="167" cy="38" r="3.2"/><circle cx="177" cy="31" r="3.2"/><path d="M170 36 Q172 32 174 33"/></g>` +
      `<ellipse cx="184" cy="26" rx="${w * 0.8}" ry="${w * 0.6}" fill="${a.body}" transform="rotate(-35 184 26)"/><circle cx="186" cy="24" r="1.6" fill="#111"/>`;
  } else {
    const rx = a.pointed ? w * 1.5 : w * 0.85, ry = a.pointed ? w * 0.45 : w * 0.62;
    head += `<ellipse cx="176" cy="34" rx="${rx}" ry="${ry}" fill="${a.body}" transform="rotate(-35 176 34)"/><circle cx="${a.pointed ? 179 : 178}" cy="${a.pointed ? 31 : 32}" r="1.6" fill="#111"/>`;
    if (a.arrow) head += `<path d="M170 39 L176 32 L182 36" fill="none" stroke="${a.pat}" stroke-width="1.6"/>`;
  }
  return `<svg viewBox="0 0 200 90" role="img" aria-label="${esc(sp.name)}"><g transform="translate(100 45) scale(${sc}) translate(-100 -45)">` +
    `<path d="M7,71 L18,62" stroke="${a.body}" stroke-width="${w * 0.45}" stroke-linecap="round"/>` +
    `<path d="${SNAKE_PATH}" stroke="#000" stroke-opacity=".28" stroke-width="${w + 2}" stroke-linecap="round" fill="none"/>` +
    `<path d="${SNAKE_PATH}" stroke="${a.body}" stroke-width="${w}" stroke-linecap="round" fill="none"/>` +
    patternLayer(SNAKE_PATH, w, a) + head + `</g></svg>`;
}
function swatch(type) {
  const d = 'M6,10 L62,10', a = { body: '#8a6a44', pat: type === 'bands' || type === 'zigzag' || type === 'stripes' ? '#f3ead9' : '#3b2412', type };
  return `<svg viewBox="0 0 68 20" aria-hidden="true"><path d="${d}" stroke="${a.body}" stroke-width="11" stroke-linecap="round"/>${patternLayer(d, 11, a)}</svg>`;
}
function thickSwatch(v) {
  const w = v === 'thin' ? 3.5 : v === 'thick' ? 12 : 7;
  return `<svg viewBox="0 0 68 20" aria-hidden="true"><path d="M6,10 L62,10" stroke="currentColor" stroke-opacity=".65" stroke-width="${w}" stroke-linecap="round"/></svg>`;
}
function sizeSwatch(v) {
  const L = v === 'small' ? 20 : v === 'large' ? 60 : 40;
  return `<svg viewBox="0 0 68 20" aria-hidden="true"><path d="M4,10 L${4 + L},10" stroke="currentColor" stroke-opacity=".65" stroke-width="5" stroke-linecap="round"/></svg>`;
}
function groupIcon(g) {
  const ic = GROUPS[g].icon;
  if (ic === 'centipede') return `<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8,28 C20,8 38,36 52,14" stroke="#8a3b1c" stroke-width="11" stroke-dasharray="1.2 3" fill="none"/><path d="M8,28 C20,8 38,36 52,14" stroke="#a5481f" stroke-width="4.5" stroke-linecap="round" fill="none"/></svg>`;
  if (ic === '?') return `<span style="font-weight:700;color:var(--text-muted)">?</span>`;
  return `<span aria-hidden="true">${ic}</span>`;
}
const COLORDOTS = { black: '#17181b', brown: '#7a5a36', grey: '#8d8d86', yellow: '#e2b52b', green: '#3ea83a', olive: '#7d7b3a', white: '#f1efe8', red: '#c0392b', tan: '#c9ad80' };

/* ============================ 4. STATE & STORAGE ============================ */
const STORE_KEY = 'bite_sting_pwa_v2';
function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}
const saved = loadStore();

const DEFAULT_CIRCLE = [
  { id: 'c1', name: 'Lakshmi', role: 'Mother', phone: '+919800000001', loc: 'At home', status: 'safe' },
  { id: 'c2', name: 'Ramesh', role: 'Brother · Motorbike', phone: '+919800000002', loc: 'Field 2 · Night Mode', status: 'warn' },
  { id: 'c3', name: 'Sunil', role: 'Volunteer Driver · Auto', phone: '+919800000003', loc: 'Village centre', status: 'safe' },
  { id: 'c4', name: 'Anita Didi', role: 'ASHA Worker', phone: '+919800000004', loc: 'Health sub-centre', status: 'safe' }
];

const S = {
  tab: 'help',
  screen: 'home',
  text: '',
  group: null,
  clues: blankClues(),
  pick: null,
  chosen: null,
  biteAt: null,
  photo: null,
  listening: false,
  voiceMsg: '',
  gps: { status: 'idle', lat: null, lng: null, label: 'Field 2, near canal (demo GPS)' },
  copied: false,
  em: { phase: 'count', count: 10, ack: false, rerouted: false, firstPick: null, ride: '', flags: {}, log: [] },
  care: { plan: saved.plan || 'rabies', check: saved.check || {} },
  circle: {
    field: saved.field ?? true,
    missed: false,
    adding: false,
    members: Array.isArray(saved.members) && saved.members.length ? saved.members : DEFAULT_CIRCLE
  },
  theme: saved.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
};

function saveStore() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      plan: S.care.plan,
      check: S.care.check,
      field: S.circle.field,
      members: S.circle.members,
      theme: S.theme
    }));
  } catch {}
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', S.theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#131920' : '#FFFFFF');
}
applyTheme();

/* ============================ 5. HELPERS ============================ */
const now = () => Date.now();
function startClock() { if (!S.biteAt) S.biteAt = now(); }
function fmtAgo(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60), r = s % 60;
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
function hhmm(d) { return new Date(d).toTimeString().slice(0, 5); }
function currentProfile() {
  if (S.group === 'snake' || (!S.group && S.chosen)) return 'snake';
  return GROUPS[S.group || 'unknown'].profile;
}
function venomKey() {
  if (currentProfile() !== 'snake') return null;
  if (S.chosen) return SPMAP[S.chosen].venom;
  return decideVenom(S.clues, rank(S.clues));
}
function reqs() {
  const v = venomKey();
  return v ? VENOM[v].reqs : (PROFILE_REQS[currentProfile()] || ['Emergency']);
}
function matchHospitals() {
  const need = reqs();
  const list = HOSPITALS.map(h => {
    const route = ROUTES[h.node];
    return {
      h,
      km: route.km,
      path: route.path,
      missing: need.filter(r => !h.caps[r]),
      eta: Math.round(route.km / 32 * 60 + 3)
    };
  }).sort((a, b) => a.km - b.km);
  const ok = list.filter(x => !x.missing.length && !(S.em.rerouted && x.h.id === S.em.firstPick));
  return { need, list, best: ok[0] || null };
}
function animalLabel() {
  if (S.chosen) return SPMAP[S.chosen].name + (SPMAP[S.chosen].local ? ` (${SPMAP[S.chosen].local})` : '');
  if (S.group === 'snake') return 'Snake (species uncertain)';
  return GROUPS[S.group || 'unknown'].label;
}
function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'U';
}
function buildBiteSummary() {
  const flags = AID[currentProfile()].flags;
  const activeFlags = [...S.clues.symptoms, ...flags.filter((f, i) => S.em.flags[i] === true)];
  const best = matchHospitals().best;
  const loc = S.gps.lat ? `https://maps.google.com/?q=${S.gps.lat},${S.gps.lng}` : S.gps.label;
  return [
    'EMERGENCY BITE/STING ALERT',
    `Animal: ${animalLabel()}`,
    venomKey() ? `Risk: ${VENOM[venomKey()].label}` : '',
    `Bite time: ${hhmm(S.biteAt || now())}`,
    `Symptoms: ${activeFlags.join(', ') || 'None reported yet'}`,
    best ? `Target hospital: ${best.h.name} (${best.km} km)` : '',
    `Location: ${loc}`
  ].filter(Boolean).join('\n');
}
function mapsHospitalUrl(name) {
  if (S.gps.lat && S.gps.lng) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('emergency hospital')}&center=${S.gps.lat},${S.gps.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name || 'emergency hospital near me')}`;
}
function requestGPS() {
  if (!navigator.geolocation) {
    S.gps = { status: 'error', lat: null, lng: null, label: 'GPS unavailable — using village demo location' };
    render();
    return;
  }
  S.gps.status = 'loading';
  render();
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(5);
      const lng = pos.coords.longitude.toFixed(5);
      S.gps = { status: 'ok', lat, lng, label: `${lat}, ${lng} (Live GPS)` };
      render();
    },
    () => {
      S.gps = { status: 'error', lat: null, lng: null, label: 'GPS permission denied — using demo location' };
      render();
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

/* ============================ 6. SCREENS ============================ */
const V = {};

V.home = () => `
  <button class="sos-card" data-act="sos">
    <div>
      <strong>Emergency SOS</strong>
      <span>Skip triage · Call 108, alert Safety Circle &amp; route to hospital</span>
    </div>
    <span class="sos-badge">SOS</span>
  </button>

  <div class="call-strip">
    <a class="btn soft-danger sm" href="tel:108">Call 108 Ambulance</a>
    <a class="btn sm" href="tel:112">Call 112 Emergency</a>
  </div>

  <section class="card stack" aria-labelledby="h-tell">
    <div class="stack-sm">
      <h1 id="h-tell">What happened?</h1>
      <p class="small muted">Describe the animal, pattern, place, or symptoms in plain English or Hinglish.</p>
    </div>
    <textarea id="desc" placeholder="e.g. Thin black snake with white lines bit me at night on the floor">${esc(S.text)}</textarea>
    <div class="row">
      ${[
        'Thin black snake with white lines, bit me at night on the floor',
        'A black snake with red dots, thin and small',
        'Fat brown snake with chain patches, loud hissing, in the field',
        'Small brown insect with tail curled over its back',
        'Stray dog bit my leg',
        'Bees, many stings on face and arms'
      ].map(x => `<button class="chip" data-act="example" data-v="${esc(x)}">${esc(x.length > 32 ? x.slice(0, 30) + '…' : x)}</button>`).join('')}
    </div>
    <div class="row">
      <button class="btn sm" data-act="voice">${S.listening ? 'Listening…' : '🎙 Voice input'}</button>
      <label class="btn sm file-btn">📷 Photo<input type="file" accept="image/*" capture="environment" id="photo"></label>
      ${S.photo ? `<img class="thumb" src="${S.photo}" alt="Attached bite or animal photo">` : ''}
    </div>
    ${S.voiceMsg ? `<p class="small muted">${esc(S.voiceMsg)}</p>` : ''}
    <button class="btn primary block" data-act="match">Analyze &amp; Match</button>
  </section>

  <section class="stack" aria-labelledby="h-tap">
    <h2 id="h-tap">Or select the animal</h2>
    <div class="animals">
      ${Object.keys(GROUPS).map(g => `<button class="animal" data-act="group" data-g="${g}"><span class="ic">${groupIcon(g)}</span><span>${GROUPS[g].label}</span></button>`).join('')}
    </div>
  </section>

  <p class="foot">Offline-ready PWA · Demo hospital stock. Medical content must be doctor-verified before field deployment.</p>
`;

V.match = () => {
  if (S.group && S.group !== 'snake') return V.groupConfirm();
  const chips = clueChips(S.clues);
  const ranked = rank(S.clues);
  const anyScore = ranked[0].p !== null;
  const top = anyScore ? ranked.slice(0, 6) : ranked;
  const odd = S.clues.colors.filter(c => !top.slice(0, 4).some(x => x.sp.colors.includes(c)));

  return `
    <button class="back-btn" data-act="home">← Back</button>
    <div class="stack-sm">
      <h1>Match the snake</h1>
      <p class="small muted">Tap the closest visual match or refine using the filters below.</p>
    </div>

    ${chips.length ? `<div class="stack-sm"><span class="label">Detected clues</span><div class="row">${chips.map(([k, v, l]) => `<button class="chip clue" data-act="dropclue" data-k="${k}" data-v="${esc(v)}">${esc(l)}<b aria-hidden="true">×</b></button>`).join('')}</div></div>` : ''}

    ${odd.length ? `<div class="banner warn"><span class="b-ic">!</span><p>No local snake matches <b>${odd.map(esc).join(', ')}</b> markings. Showing closest matches—tap <b>Not sure</b> to treat as venomous.</p></div>` : ''}

    <div class="matches">
      ${top.map(({ sp, p }) => `
        <button class="sp" data-act="pick" data-id="${sp.id}" aria-pressed="${S.pick === sp.id}">
          <span class="art">${snakeSVG(sp)}</span>
          <span class="meta">
            <span class="nm">${esc(sp.name)}</span>
            ${sp.local ? `<span class="lc">${esc(sp.local)}</span>` : ''}
            ${p !== null ? `<span class="meter"><i style="width:${Math.round(p * 100)}%"></i></span><span class="pct">${Math.round(p * 100)}% match</span>` : ''}
            ${sp.lookalike ? `<span class="tag">Similar to ${esc(SPMAP[sp.lookalike].name.replace(/^(Common|Indian|Spectacled) /, ''))}</span>` : ''}
          </span>
        </button>
      `).join('')}
    </div>

    ${S.pick ? `<div class="card stack-sm"><h3>${esc(SPMAP[S.pick].name)}</h3><p class="small">${esc(SPMAP[S.pick].look)}</p><p class="small muted">${esc(SPMAP[S.pick].note)}</p></div>` : ''}

    <div class="sticky-bar">
      <button class="btn primary" data-act="confirm" ${S.pick ? '' : 'disabled'}>Confirm match</button>
      <button class="btn" data-act="notsure">None</button>
      <button class="btn" data-act="notsure">Not sure</button>
    </div>

    <section class="card stack" aria-labelledby="h-narrow">
      <h2 id="h-narrow">Refine clues</h2>
      <div class="q"><span class="label">Colour</span><div class="opts">${Object.keys(COLORDOTS).map(c => `<button class="opt" data-act="qc" data-v="${c}" aria-pressed="${S.clues.colors.includes(c)}"><span class="dot" style="background:${COLORDOTS[c]}"></span>${c}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Body thickness</span><div class="opts">${[['thin', 'Thin / rope'], ['medium', 'Medium'], ['thick', 'Thick / stout']].map(([v, l]) => `<button class="opt" data-act="q" data-k="thick" data-v="${v}" aria-pressed="${S.clues.thick === v}">${thickSwatch(v)}${l}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Length</span><div class="opts">${[['small', 'Small'], ['medium', 'Arm length'], ['large', 'Very long']].map(([v, l]) => `<button class="opt" data-act="q" data-k="size" data-v="${v}" aria-pressed="${S.clues.size === v}">${sizeSwatch(v)}${l}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Pattern</span><div class="opts">${[['plain', 'Plain'], ['bands', 'Bands'], ['spots', 'Spots'], ['chain', 'Chain'], ['zigzag', 'Zig-zag'], ['stripes', 'Stripes'], ['checkered', 'Checkered']].map(([v, l]) => `<button class="opt" data-act="q" data-k="pattern" data-v="${v}" aria-pressed="${S.clues.pattern.includes(v)}">${swatch(v)}${l}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Raised hood?</span><div class="opts">${[['true', 'Yes, hood'], ['false', 'No hood']].map(([v, l]) => `<button class="opt" data-act="q" data-k="hood" data-v="${v}" aria-pressed="${String(S.clues.hood) === v}">${l}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Sound</span><div class="opts">${[['hiss', 'Loud hiss'], ['rasp', 'Sizzling'], ['none', 'Silent']].map(([v, l]) => `<button class="opt" data-act="q" data-k="sound" data-v="${v}" aria-pressed="${S.clues.sound === v}">${l}</button>`).join('')}</div></div>
      <div class="q"><span class="label">Place &amp; time</span><div class="opts">${[['house|night', 'Indoors, night'], ['field|day', 'Field, day'], ['field|night', 'Field, night'], ['water|', 'Near water'], ['rocks|', 'Rocks / walls'], ['trees|', 'Trees / bushes']].map(([v, l]) => { const [h, t] = v.split('|'); const on = S.clues.habitat.includes(h) && (!t || S.clues.time === t); return `<button class="opt" data-act="qplace" data-v="${v}" aria-pressed="${on}">${l}</button>`; }).join('')}</div></div>
      <div class="q"><span class="label">Pain at bite site</span><div class="opts"><button class="opt" data-act="qpain" aria-pressed="${S.clues.painless}">Painless bite</button></div></div>
    </section>
  `;
};

V.groupConfirm = () => {
  const g = GROUPS[S.group];
  return `
    <button class="back-btn" data-act="home">← Back</button>
    <h1>Confirm animal</h1>
    <div class="card ident">
      <div class="art">${groupIcon(S.group)}</div>
      <div class="stack-sm">
        <h2>${esc(g.label)}</h2>
        <p class="small muted">${esc(g.look || '')}</p>
      </div>
    </div>
    ${S.clues.symptoms.length ? `<div class="stack-sm"><span class="label">Noted symptoms</span><div class="row">${S.clues.symptoms.map(x => `<span class="chip clue">${esc(x)}</span>`).join('')}</div></div>` : ''}
    <button class="btn primary block" data-act="confirmgroup">Continue to First Aid</button>
    <button class="btn block" data-act="home">Choose a different animal</button>
  `;
};

V.aid = () => {
  const prof = currentProfile();
  const A = AID[prof];
  const v = venomKey();
  const sp = S.chosen ? SPMAP[S.chosen] : null;
  const badge = v
    ? `<span class="badge ${VENOM[v].cls}">${VENOM[v].label}</span>`
    : prof === 'rabies' ? `<span class="badge danger">Rabies risk · Vaccine today</span>`
    : prof === 'scorpion' ? `<span class="badge danger">High risk for children</span>`
    : prof === 'bee' ? `<span class="badge warn">Watch for allergic reaction</span>`
    : `<span class="badge warn">Monitor for warning signs</span>`;

  const lookTop = v && v !== 'unknown' && sp && (sp.venom === 'none' || sp.venom === 'mild')
    ? rank(S.clues).slice(0, 4).find(x => x.sp.venom === 'neuro' || x.sp.venom === 'hemo')
    : null;

  return `
    <button class="back-btn" data-act="home">← Start over</button>
    <div class="card ident">
      <div class="art">${sp ? snakeSVG(sp) : groupIcon(S.group && S.group !== 'snake' ? S.group : 'unknown')}</div>
      <div class="stack-sm">
        <span class="label">Triage profile</span>
        <h2>${esc(animalLabel())}</h2>
        ${badge}
      </div>
    </div>

    ${S.group === 'unknown' ? `<div class="banner danger"><span class="b-ic">!</span><p>Animal unidentified. Treating as high-risk emergency. <button class="text-link" data-act="home">Describe again</button></p></div>` : ''}
    ${v ? `<div class="banner ${VENOM[v].cls}"><span class="b-ic">!</span><p>${esc(VENOM[v].extra)}</p></div>` : ''}
    ${lookTop ? `<div class="banner warn"><span class="b-ic">!</span><p>Closely resembles <b>${esc(lookTop.sp.name)}</b> (venomous). Get checked at a hospital.</p></div>` : ''}

    <section class="card calm" aria-label="Calm mode and elapsed time">
      <div class="breath"><b>Breathe<br>slowly</b></div>
      <div class="stack-sm">
        <span class="label">Time since bite</span>
        <span class="clock" data-clock>00:00</span>
        <div class="row">
          <span class="small muted">Earlier?</span>
          ${[10, 30, 60].map(m => `<button class="chip" data-act="earlier" data-m="${m}">-${m}m</button>`).join('')}
        </div>
      </div>
    </section>

    <section class="stack" aria-labelledby="h-do">
      <h2 id="h-do">Do this now</h2>
      <ol class="steps">
        ${A.steps.map(([t, d]) => `<li class="step"><div class="stack-sm"><h3>${esc(t)}</h3><p class="small muted">${esc(d)}</p></div></li>`).join('')}
      </ol>
    </section>

    <section class="stack" aria-labelledby="h-dont">
      <h2 id="h-dont">Do NOT do</h2>
      <div class="donts">
        ${A.donts.map(t => `<div class="dont"><i>✕</i><span>${esc(t)}</span></div>`).join('')}
      </div>
    </section>

    <div class="sticky-bar single">
      <button class="btn danger block" data-act="emergency">Get Help Now · 108 &amp; Hospital Route</button>
    </div>
  `;
};

V.emergency = () => {
  if (S.em.phase === 'count') {
    return `
      <div class="countdown">
        <span class="label">Emergency dispatch</span>
        <h1>Activating help in</h1>
        <div class="cd-ring" style="--p:${(10 - S.em.count) * 10}"><div>${S.em.count}</div></div>
        <p class="small muted" style="max-width:300px">Prepares 108 call, alerts your Safety Circle, and routes to the nearest equipped hospital.</p>
        <div class="row" style="justify-content:center">
          <button class="btn danger" data-act="callnow">Activate now</button>
          <button class="btn" data-act="cancel">Cancel</button>
        </div>
      </div>
    `;
  }

  const M = matchHospitals();
  const best = M.best;
  const flags = AID[currentProfile()].flags;
  const worse = Object.values(S.em.flags).some(x => x === true);
  const smsBody = encodeURIComponent(buildBiteSummary());

  return `
    <div class="stack-sm">
      <span class="label"><span class="pulse-dot"></span>Active emergency · <span data-clock>00:00</span> elapsed</span>
      <h1>Emergency response active</h1>
    </div>

    ${worse ? `<div class="banner danger"><span class="b-ic">!</span><p><b>Red-flag symptoms logged.</b> Share the updated Bite Card with the hospital immediately.</p></div>` : ''}

    <div class="call-strip">
      <a class="btn danger" href="tel:108">Call 108 Now</a>
      <a class="btn" href="sms:?body=${smsBody}">Send Alert SMS</a>
    </div>

    <div class="card">
      <ul class="acts">
        <li class="act">
          <span class="st ok">✓</span>
          <div><h3>Ambulance dispatch ready (108 / 112)</h3><p class="small muted">Tap "Call 108 Now" to dial directly. Demo ambulance ETA: ~34 min.</p></div>
        </li>
        <li class="act">
          <span class="st ok">✓</span>
          <div><h3>Safety Circle notified (${S.circle.members.length} people)</h3><p class="small muted">${esc(S.circle.members.map(m => m.name).join(', '))} have your bite summary.</p></div>
        </li>
        <li class="act">
          <span class="st ${S.em.ack ? 'ok' : 'run'}">${S.em.ack ? '✓' : '…'}</span>
          <div>
            <h3>${S.em.ack ? 'Hospital confirmed ready' : 'Alerting duty doctor'}</h3>
            <p class="small muted">${best ? `${esc(best.h.name)}: ${S.em.ack ? esc(best.h.doctor) + ' acknowledged.' : 'awaiting acknowledgement…'}` : 'Escalate to 108 control room.'}</p>
            ${S.em.ack && !S.em.rerouted ? `<button class="text-link small" data-act="noreply">Simulate: doctor no reply (auto re-route)</button>` : ''}
          </div>
        </li>
      </ul>
    </div>

    <section class="stack" aria-labelledby="h-hosp">
      <div class="between">
        <h2 id="h-hosp">Matched hospital</h2>
        <button class="btn sm" data-act="gps">${S.gps.status === 'loading' ? 'Locating…' : S.gps.status === 'ok' ? 'GPS Locked' : 'Use Live GPS'}</button>
      </div>
      <p class="small muted">Required: ${M.need.map(r => `<b>${esc(CAPNAME[r] || r)}</b>`).join(' + ')} · Dijkstra shortest capable route.</p>
      ${M.list.map(x => {
        const isBest = best && x.h.id === best.h.id;
        const skipped = S.em.rerouted && x.h.id === S.em.firstPick;
        return `
          <div class="hosp ${isBest ? 'best' : ''} ${x.missing.length || skipped ? 'off' : ''}">
            <div class="between">
              <h3>${esc(x.h.name)}</h3>
              <span class="status-pill">${x.km} km · ~${x.eta}m</span>
            </div>
            <div class="caps">
              ${M.need.map(r => `<span class="cap ${x.h.caps[r] ? 'yes' : 'no'}">${esc(CAPNAME[r] || r)}${r === 'ASV' && x.h.caps.ASV ? ` (${x.h.caps.ASV})` : ''}</span>`).join('')}
            </div>
            ${isBest ? `
              <p class="small muted">Route: ${esc(x.path.join(' → '))}</p>
              <a class="btn primary sm" href="${mapsHospitalUrl(x.h.name)}" target="_blank" rel="noopener">Open in Google Maps</a>
            ` : skipped ? `<p class="small muted">Skipped: no doctor reply in 3 min. Re-routed automatically.</p>`
              : x.missing.length ? `<p class="small muted">Skipped: lacks ${x.missing.map(r => esc(CAPNAME[r] || r)).join(', ')}</p>` : ''}
          </div>
        `;
      }).join('')}
    </section>

    <section class="stack" aria-labelledby="h-ride">
      <h2 id="h-ride">Faster transport</h2>
      <div class="card">
        <div class="list-row">
          <div><h3>Ramesh (Circle) · Motorbike</h3><p class="small muted">1.2 km · ~6 min</p></div>
          <button class="btn primary sm" data-act="ride" data-v="Ramesh">Request</button>
        </div>
        <div class="list-row">
          <div><h3>Sunil · Village Auto</h3><p class="small muted">2.0 km · ~9 min</p></div>
          <button class="btn sm" data-act="ride" data-v="Sunil">Request</button>
        </div>
        <div class="list-row">
          <div><h3>Nearest Hospital Map</h3><p class="small muted">Live turn-by-turn navigation</p></div>
          <a class="btn sm" href="${mapsHospitalUrl(best ? best.h.name : 'hospital')}" target="_blank" rel="noopener">Maps</a>
        </div>
      </div>
      ${S.em.ride ? `<div class="banner safe"><span class="b-ic">✓</span><p>${esc(S.em.ride)}</p></div>` : ''}
    </section>

    <section class="stack" aria-labelledby="h-watch">
      <h2 id="h-watch">Symptom watch</h2>
      <p class="small muted">Check every 15 minutes during transit.</p>
      <div class="card">
        ${flags.map((f, i) => `
          <div class="list-row">
            <span class="small">${esc(f)}?</span>
            <div class="seg" role="group" aria-label="${esc(f)}">
              <button class="y" data-act="flag" data-i="${i}" data-v="1" aria-pressed="${S.em.flags[i] === true}">Yes</button>
              <button class="n" data-act="flag" data-i="${i}" data-v="0" aria-pressed="${S.em.flags[i] === false}">No</button>
            </div>
          </div>
        `).join('')}
      </div>
      ${S.em.log.length ? `<div class="card"><ul class="timeline">${S.em.log.map(([t, m]) => `<li><time>${t}</time><span>${esc(m)}</span></li>`).join('')}</ul></div>` : ''}
    </section>

    <section class="stack" aria-labelledby="h-card">
      <div class="between">
        <h2 id="h-card">Digital Bite Card</h2>
        <button class="btn sm" data-act="copycard">${S.copied ? 'Copied' : 'Copy card'}</button>
      </div>
      <dl class="card kv">
        <dt>Bite time</dt><dd>${hhmm(S.biteAt || now())}</dd>
        <dt>Animal</dt><dd>${esc(animalLabel())}</dd>
        ${venomKey() ? `<dt>Assessment</dt><dd>${esc(VENOM[venomKey()].label)}</dd>` : ''}
        ${S.text ? `<dt>Notes</dt><dd>“${esc(S.text)}”</dd>` : ''}
        <dt>Photo</dt><dd>${S.photo ? 'Attached' : 'None'}</dd>
        <dt>Symptoms</dt><dd>${esc([...S.clues.symptoms, ...flags.filter((f, i) => S.em.flags[i] === true)].join(', ') || 'None logged')}</dd>
        <dt>Location</dt><dd>${esc(S.gps.label)}</dd>
      </dl>
    </section>

    <button class="btn primary block" data-act="treated">Treatment Done · Open Care Plan</button>
  `;
};

V.prevent = () => `
  <div class="stack-sm">
    <span class="label">Seasonal safety</span>
    <h1>Prevention &amp; field readiness</h1>
    <p class="small muted">Post-monsoon months see peak snake and scorpion activity in fields, grain stores, and homes.</p>
  </div>

  <div class="banner warn"><span class="b-ic">!</span><p><b>Local alert (demo):</b> 3 scorpion stings and 1 snakebite reported within 5 km this week.</p></div>

  <section class="card between">
    <div class="stack-sm">
      <h3>Night Field Mode</h3>
      <p class="small muted">30-minute safety check-ins while working after dark. Missed check-in alerts your Circle.</p>
    </div>
    <button class="switch" role="switch" aria-checked="${S.circle.field}" aria-label="Night Field Mode" data-act="field"></button>
  </section>

  <div class="tips">
    ${[
      ['🥾', 'Wear sturdy boots', 'Most bites occur on ankles and feet in fields.'],
      ['🔦', 'Carry a torch', 'Kraits and vipers move across footpaths at night.'],
      ['🛏️', 'Sleep off the floor', 'Use a cot and tucked mosquito net against kraits.'],
      ['👞', 'Shake shoes & clothes', 'Check footwear and bedding for scorpions.'],
      ['🪵', 'Tap ahead with a stick', 'Never reach blindly into holes or haystacks.'],
      ['🌾', 'Keep grain rat-free', 'Rodents attract snakes near living spaces.'],
      ['🐕', 'Vaccinate pet dogs', 'Annual rabies shots protect the household.'],
      ['🐝', 'Avoid beehives', 'Never throw stones or smoke hives near paths.']
    ].map(([i, t, d]) => `<div class="tip"><span class="pic" aria-hidden="true">${i}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}
  </div>

  <section class="stack">
    <h2>Myth vs Fact</h2>
    ${[
      ['Cutting and sucking removes venom.', 'Myth — causes infection, bleeding, and fatal delay.'],
      ['Faith healers can cure snakebite.', 'Myth — only hospital antivenom (ASV) neutralizes venom.'],
      ['Painless bites are harmless.', 'Myth — Common Krait bites are often painless yet lethal.'],
      ['Scratches from dogs or monkeys need vaccine.', 'Fact — any scratch or bite requires rabies prophylaxis.']
    ].map(([q, a]) => `<div class="card stack-sm"><h3>“${q}”</h3><p class="small muted">${a}</p></div>`).join('')}
  </section>
`;

V.circle = () => `
  <div class="stack-sm">
    <span class="label">Trusted contacts</span>
    <h1>Safety Circle</h1>
    <p class="small muted">Notified automatically during SOS or missed Night Field check-ins.</p>
  </div>

  ${S.circle.missed ? `<div class="banner danger"><span class="b-ic">!</span><p><b>Ramesh missed a 10:30 PM check-in</b> at Field 2. Circle members alerted with last location.</p></div>` : ''}

  <div class="card">
    ${S.circle.members.map(m => {
      const alert = S.circle.missed && m.id === 'c2';
      const badgeCls = alert ? 'danger' : m.status === 'warn' ? 'warn' : 'safe';
      const badgeTxt = alert ? 'Alert' : m.status === 'warn' ? 'Field' : 'OK';
      return `
        <div class="member">
          <span class="av" aria-hidden="true">${esc(initials(m.name))}</span>
          <div>
            <h3>${esc(m.name)}</h3>
            <p class="small muted">${esc(m.role)}</p>
            <p class="small muted">${esc(alert ? 'Field 2 · No response' : m.loc)}</p>
          </div>
          <div class="row" style="gap:6px">
            <span class="badge ${badgeCls}">${badgeTxt}</span>
            ${m.phone ? `<a class="btn sm" href="tel:${esc(m.phone)}" aria-label="Call ${esc(m.name)}">Call</a>` : ''}
          </div>
        </div>
      `;
    }).join('')}
  </div>

  ${S.circle.adding ? `
    <form class="card stack" id="addMemberForm">
      <h3>Add trusted contact</h3>
      <input class="input" name="name" placeholder="Full name" required>
      <input class="input" name="role" placeholder="Relation (e.g. Neighbour, Driver)" required>
      <input class="input" name="phone" type="tel" placeholder="Phone number (e.g. +9198...)" required>
      <div class="row">
        <button class="btn primary sm" type="submit">Save contact</button>
        <button class="btn sm" type="button" data-act="cancelmember">Cancel</button>
      </div>
    </form>
  ` : ''}

  <div class="row">
    <button class="btn sm" data-act="addmember">+ Add contact</button>
    <button class="btn sm" data-act="missed">${S.circle.missed ? 'Reset alert demo' : 'Demo missed check-in'}</button>
  </div>
  <p class="small muted">Saved locally on your device for offline access. Feature phones receive SMS alerts.</p>
`;

V.care = () => {
  const P = S.care.plan;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const day = n => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };
  const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  let schedule = '';
  if (P === 'rabies') {
    const start = -2, doses = [0, 3, 7, 28];
    schedule = `
      <div class="banner warn"><span class="b-ic">⏰</span><p><b>Tomorrow: Rabies Vaccine Dose 2</b> at Community Health Centre (10:00 AM). Bring your vaccine card.</p></div>
      <section class="stack-sm">
        <h2>Vaccination schedule</h2>
        <ol class="doses">
          ${doses.map((d, i) => {
            const rel = start + d;
            const cls = rel < 0 ? 'done' : rel === 1 ? 'next' : '';
            const bCls = rel < 0 ? 'safe' : rel === 1 ? 'warn' : 'neutral';
            return `<li class="dose ${cls}"><strong>Dose ${i + 1}<br><span class="small muted">Day ${d}</span></strong><span class="small">${fmt(day(rel))}</span><span class="badge ${bCls}">${rel < 0 ? 'Done' : rel === 1 ? 'Tomorrow' : 'Upcoming'}</span></li>`;
          }).join('')}
        </ol>
      </section>
    `;
  } else if (P === 'asv') {
    schedule = `<div class="banner warn"><span class="b-ic">⏰</span><p><b>Follow-up review on ${fmt(day(6))}</b> at District Hospital. Bring your discharge summary.</p></div>`;
  } else {
    schedule = `<div class="banner safe"><span class="b-ic">✓</span><p>No further doses required. Monitor for warning signs for 24 hours.</p></div>`;
  }

  const plans = {
    rabies: { dos: ['Keep wound clean and dry', 'Complete all doses even if the animal looks healthy', 'Carry your vaccine card to each visit'], donts: ['Skip or delay a scheduled dose', 'Apply home pastes on the wound'], flags: ['Redness, warmth or pus at wound', 'Fever'] },
    asv: { dos: ['Rest the bitten limb', 'Stay well hydrated', 'Take only prescribed medicines'], donts: ['Take aspirin or unprescribed painkillers', 'Apply herbal pastes', 'Consume alcohol'], flags: ['Bleeding from gums/nose or dark urine', 'Worsening swelling or weakness', 'Rash, fever, or joint pain within 1–2 weeks (serum sickness)'] },
    scorpion: { dos: ['Rest for 24 hours', 'Use a cool damp cloth for soreness'], donts: ['Apply chemicals or herbs'], flags: ['Heavy sweating or vomiting', 'Chest pain or rapid pulse', 'Breathing difficulty'] },
    bee: { dos: ['Take prescribed allergy medication', 'Rest and drink water'], donts: ['Scratch sting sites'], flags: ['Swelling of face, lips or tongue', 'Breathing difficulty'] }
  }[P];

  return `
    <div class="stack-sm">
      <span class="label">Post-treatment</span>
      <h1>Recovery &amp; care plan</h1>
      <div class="row">
        ${[['rabies', 'Rabies Vaccine'], ['asv', 'Snake ASV'], ['scorpion', 'Scorpion'], ['bee', 'Bee / Wasp']].map(([k, l]) => `<button class="chip" data-act="plan" data-v="${k}" aria-pressed="${P === k}">${l}</button>`).join('')}
      </div>
    </div>

    ${schedule}

    <section class="stack-sm">
      <h2>Recommended care</h2>
      ${plans.dos.map(x => `<div class="banner safe"><span class="b-ic">✓</span><p>${esc(x)}</p></div>`).join('')}
    </section>

    <section class="stack-sm">
      <h2>Avoid</h2>
      ${plans.donts.map(x => `<div class="banner danger"><span class="b-ic">✕</span><p>${esc(x)}</p></div>`).join('')}
    </section>

    <section class="card stack-sm">
      <h2>Return to hospital immediately if</h2>
      <ul style="margin:0;padding-left:18px" class="stack-sm">${plans.flags.map(x => `<li class="small">${esc(x)}</li>`).join('')}</ul>
    </section>

    <section class="card stack-sm">
      <h2>Recovery check-ins</h2>
      ${['Day 1', 'Day 3', 'Day 7'].map(d => `
        <div class="list-row">
          <span class="small"><strong>${d}</strong></span>
          <div class="seg" role="group" aria-label="${d}">
            ${['Better', 'Same', 'Worse'].map(o => `<button class="${o === 'Worse' ? 'y' : 'n'}" data-act="check" data-d="${d}" data-v="${o}" aria-pressed="${S.care.check[d] === o}">${o}</button>`).join('')}
          </div>
        </div>
      `).join('')}
      ${Object.values(S.care.check).includes('Worse') ? `<div class="banner danger"><span class="b-ic">!</span><p>Alert logged. Contact your ASHA worker or return to the hospital today.</p></div>` : ''}
    </section>
  `;
};

/* ============================ 7. RENDER & EVENTS ============================ */
const view = document.getElementById('view');

function render() {
  const key = S.tab === 'help' ? S.screen : S.tab;
  view.innerHTML = V[key]();
  document.querySelectorAll('.tabbar button').forEach(b => b.setAttribute('aria-current', b.dataset.tab === S.tab ? 'page' : 'false'));
  tick();
}

function go(screen) {
  S.tab = 'help';
  S.screen = screen;
  render();
  window.scrollTo(0, 0);
}

function tick() {
  const pill = document.getElementById('clockPill');
  if (S.biteAt) {
    const t = fmtAgo(now() - S.biteAt);
    pill.textContent = t;
    pill.classList.add('live');
    document.querySelectorAll('[data-clock]').forEach(e => { e.textContent = t; });
  } else {
    pill.textContent = 'Ready';
    pill.classList.remove('live');
  }
}
setInterval(tick, 1000);

let cdTimer = null, ackTimer = null;
function startEmergency() {
  startClock();
  S.em = { phase: 'count', count: 10, ack: false, rerouted: false, firstPick: null, ride: '', flags: {}, log: [] };
  go('emergency');
  clearInterval(cdTimer);
  cdTimer = setInterval(() => {
    S.em.count--;
    if (S.em.count <= 0) {
      activate();
    } else if (S.screen === 'emergency' && S.tab === 'help') {
      const r = view.querySelector('.cd-ring');
      if (r) {
        r.style.setProperty('--p', (10 - S.em.count) * 10);
        r.firstElementChild.textContent = S.em.count;
      }
    }
  }, 1000);
}

function activate() {
  clearInterval(cdTimer);
  S.em.phase = 'active';
  S.em.ack = false;
  const M = matchHospitals();
  if (!S.em.rerouted) S.em.firstPick = M.best && M.best.h.id;
  S.em.log.push([hhmm(now()), 'Emergency activated. 108 dispatch & Circle alerts prepared.']);
  if (M.best) S.em.log.push([hhmm(now()), `Bite card routed to ${M.best.h.name}.`]);
  if (S.screen === 'emergency') render();
  clearTimeout(ackTimer);
  ackTimer = setTimeout(() => {
    S.em.ack = true;
    const b = matchHospitals().best;
    if (b) S.em.log.push([hhmm(now()), `${b.h.name}: ${b.h.doctor} confirmed ready.`]);
    if (S.screen === 'emergency' && S.tab === 'help') render();
  }, 2200);
}

function runMatch(text) {
  S.text = text.trim();
  const r = parse(S.text);
  S.group = r.group;
  S.clues = r.clues;
  S.pick = null;
  S.chosen = null;
  startClock();
  if (S.group === 'unknown') { go('aid'); return; }
  go('match');
}

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    S.voiceMsg = 'Voice input is not supported in this browser. Please type instead.';
    render();
    return;
  }
  const rec = new SR();
  rec.lang = 'en-IN';
  rec.interimResults = false;
  S.listening = true;
  S.voiceMsg = 'Speak clearly…';
  render();
  rec.onresult = ev => {
    const said = ev.results[0][0].transcript;
    S.text = S.text ? `${S.text} ${said}` : said;
    S.listening = false;
    S.voiceMsg = '';
    render();
  };
  rec.onerror = () => {
    S.listening = false;
    S.voiceMsg = 'Could not capture audio. Please type your description.';
    render();
  };
  rec.onend = () => {
    if (S.listening) { S.listening = false; render(); }
  };
  rec.start();
}

document.getElementById('themeBtn').addEventListener('click', () => {
  S.theme = S.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  saveStore();
});

document.getElementById('app').addEventListener('click', e => {
  const tabBtn = e.target.closest('[data-tab]');
  if (tabBtn) { S.tab = tabBtn.dataset.tab; render(); window.scrollTo(0, 0); return; }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act, d = el.dataset;
  const desc = document.getElementById('desc');
  if (desc) S.text = desc.value;

  switch (a) {
    case 'sos': S.group = S.group || 'unknown'; startEmergency(); break;
    case 'example': S.text = d.v; runMatch(d.v); break;
    case 'voice': startVoice(); break;
    case 'match': if (!S.text.trim()) { if (desc) desc.focus(); break; } runMatch(S.text); break;
    case 'group': S.text = ''; S.clues = blankClues(); S.group = d.g; S.pick = null; S.chosen = null; startClock(); go(d.g === 'unknown' ? 'aid' : 'match'); break;
    case 'home': go('home'); break;
    case 'pick': S.pick = d.id; render(); break;
    case 'confirm': if (S.pick) { S.chosen = S.pick; S.group = 'snake'; go('aid'); } break;
    case 'notsure': S.chosen = null; S.group = 'snake'; go('aid'); break;
    case 'confirmgroup': go('aid'); break;
    case 'dropclue': {
      const c = S.clues, k = d.k, v = d.v;
      if (Array.isArray(c[k])) c[k] = c[k].filter(x => String(x) !== v);
      else if (k === 'painless') c.painless = false;
      else c[k] = null;
      render();
      break;
    }
    case 'qc': {
      const c = S.clues;
      c.colors = c.colors.includes(d.v) ? c.colors.filter(x => x !== d.v) : [...c.colors, d.v];
      S.group = 'snake';
      render();
      break;
    }
    case 'q': {
      const c = S.clues, k = d.k;
      let v = d.v;
      if (k === 'hood') v = v === 'true';
      if (k === 'pattern') c.pattern = c.pattern.includes(v) && c.pattern.length === 1 ? [] : [v];
      else c[k] = c[k] === v ? null : v;
      S.group = 'snake';
      render();
      break;
    }
    case 'qplace': {
      const [h, t] = d.v.split('|');
      const c = S.clues;
      const on = c.habitat.includes(h) && (!t || c.time === t);
      if (on) { c.habitat = c.habitat.filter(x => x !== h); if (t) c.time = null; }
      else { c.habitat = [h]; if (t) c.time = t; }
      S.group = 'snake';
      render();
      break;
    }
    case 'qpain': S.clues.painless = !S.clues.painless; S.group = 'snake'; render(); break;
    case 'earlier': S.biteAt = now() - Number(d.m) * 60000; tick(); break;
    case 'emergency': startEmergency(); break;
    case 'callnow': activate(); break;
    case 'cancel': clearInterval(cdTimer); S.em.phase = 'count'; go('aid'); break;
    case 'gps': requestGPS(); break;
    case 'noreply':
      S.em.rerouted = true;
      S.em.ack = false;
      S.em.log.push([hhmm(now()), 'No doctor reply in 3 min. Re-routed to next capable hospital.']);
      render();
      clearTimeout(ackTimer);
      ackTimer = setTimeout(() => {
        S.em.ack = true;
        const b = matchHospitals().best;
        if (b) S.em.log.push([hhmm(now()), `${b.h.name}: ${b.h.doctor} confirmed ready.`]);
        if (S.screen === 'emergency' && S.tab === 'help') render();
      }, 2200);
      break;
    case 'ride':
      S.em.ride = `${d.v} has been alerted with your live location and target hospital.`;
      render();
      break;
    case 'flag': {
      const i = d.i, yes = d.v === '1';
      const was = S.em.flags[i];
      S.em.flags[i] = yes;
      const f = AID[currentProfile()].flags[i];
      if (yes && was !== true) S.em.log.push([hhmm(now()), `Symptom reported: ${f}`]);
      render();
      break;
    }
    case 'copycard':
      if (navigator.clipboard) {
        navigator.clipboard.writeText(buildBiteSummary()).then(() => {
          S.copied = true; render();
          setTimeout(() => { S.copied = false; if (S.screen === 'emergency') render(); }, 2000);
        });
      }
      break;
    case 'treated':
      S.care.plan = currentProfile() === 'rabies' ? 'rabies' : currentProfile() === 'scorpion' ? 'scorpion' : currentProfile() === 'bee' ? 'bee' : 'asv';
      S.tab = 'care';
      saveStore();
      render();
      window.scrollTo(0, 0);
      break;
    case 'plan': S.care.plan = d.v; saveStore(); render(); break;
    case 'check': S.care.check[d.d] = d.v; saveStore(); render(); break;
    case 'field': S.circle.field = !S.circle.field; saveStore(); render(); break;
    case 'missed': S.circle.missed = !S.circle.missed; render(); break;
    case 'addmember': S.circle.adding = true; render(); break;
    case 'cancelmember': S.circle.adding = false; render(); break;
  }
});

document.getElementById('app').addEventListener('submit', e => {
  if (e.target.id === 'addMemberForm') {
    e.preventDefault();
    const fd = new FormData(e.target);
    S.circle.members.push({
      id: 'c' + Date.now(),
      name: String(fd.get('name')).trim(),
      role: String(fd.get('role')).trim(),
      phone: String(fd.get('phone')).trim(),
      loc: 'Added contact',
      status: 'safe'
    });
    S.circle.adding = false;
    saveStore();
    render();
  }
});

document.getElementById('app').addEventListener('input', e => {
  if (e.target.id === 'desc') S.text = e.target.value;
});

document.getElementById('app').addEventListener('change', e => {
  if (e.target.id === 'photo' && e.target.files[0]) {
    const fr = new FileReader();
    fr.onload = () => {
      S.photo = fr.result;
      const desc = document.getElementById('desc');
      if (desc) S.text = desc.value;
      render();
    };
    fr.readAsDataURL(e.target.files[0]);
  }
});

/* ============================ 8. PWA INSTALL & OFFLINE ============================ */
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

render();