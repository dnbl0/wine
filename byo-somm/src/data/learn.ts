import type {GlossaryTerm, TastingStep, PairingRule} from './types';

export const glossary: GlossaryTerm[] = [
  {term: 'Tannin', category: 'tasting', definition: 'The drying, grippy sensation in red wine (think stewed black tea). It comes from grape skins, seeds and oak, and softens as a wine ages.'},
  {term: 'Body', category: 'tasting', definition: 'How heavy or full the wine feels in your mouth — from light (skim milk) to full (cream). Driven mostly by alcohol and extract.'},
  {term: 'Acidity', category: 'tasting', definition: 'The tart, mouth-watering freshness in wine. High acidity makes a wine feel crisp and lively and helps it pair with food.'},
  {term: 'Finish', category: 'tasting', definition: 'The flavours and sensations that linger after you swallow. A "long finish" is generally a sign of quality.'},
  {term: 'Legs', category: 'tasting', definition: 'The streaks that run down the glass after swirling. They indicate alcohol and sugar content, not quality.'},
  {term: 'Nose', category: 'tasting', definition: 'The aroma of the wine — what you smell before you taste. Most of "flavour" is actually smell.'},
  {term: 'Dry', category: 'tasting', definition: 'A wine with little or no residual sugar. The opposite of sweet. Most table wines are dry, even fruity ones.'},
  {term: 'Oaked', category: 'winemaking', definition: 'Wine aged in oak barrels, which adds flavours like vanilla, toast, spice and smoke, plus texture and tannin.'},
  {term: 'Vintage', category: 'label', definition: 'The year the grapes were harvested. Weather varies year to year, so vintage affects a wine’s style and quality.'},
  {term: 'Old vine', category: 'winemaking', definition: 'Vines typically 35+ years old. They yield less fruit but with more concentration and depth. A Barossa speciality.'},
  {term: 'Terroir', category: 'winemaking', definition: 'The full natural environment a wine comes from — soil, climate, slope and site — that gives it a sense of place.'},
  {term: 'Decant', category: 'service', definition: 'Pouring wine into a separate vessel to let it breathe (softening young reds) or to separate it from sediment.'},
  {term: 'Malolactic', category: 'winemaking', definition: 'A secondary fermentation that converts sharp malic acid into softer lactic acid — the source of Chardonnay’s buttery note.'},
  {term: 'Screwcap', category: 'service', definition: 'A metal closure now standard for Australian whites. It protects freshness and avoids cork taint. Not a sign of cheap wine.'},
  {term: 'Blend', category: 'label', definition: 'A wine made from more than one grape variety (e.g. GSM — Grenache, Shiraz, Mataro), combined for balance and complexity.'},
  {term: 'Fortified', category: 'winemaking', definition: 'Wine with added grape spirit to raise the alcohol and, usually, sweetness — such as tawny or "port" style wines.'},
  {term: 'Corked', category: 'service', definition: 'A wine tainted by a faulty cork, smelling of wet cardboard or damp basement. A fault, not a style.'},
  {term: 'Reserve', category: 'label', definition: 'A loosely regulated term in Australia, usually implying a producer’s higher-tier or barrel-selected wine.'},
];

export const tastingSteps: TastingStep[] = [
  {
    step: '1',
    title: 'Look',
    body: 'Tilt the glass against a white background and check the colour and clarity. Colour hints at age and grape: purple reds are young, brick-orange reds are older; pale whites are usually unoaked, golden whites often oaked or aged.',
    cues: ['Purple / ruby / garnet (red)', 'Pale straw / gold (white)', 'Clear vs hazy'],
  },
  {
    step: '2',
    title: 'Swirl & smell',
    body: 'Swirl to release aromas, then take a short sniff. Don’t overthink it — just name what it reminds you of. Fruit? Flowers? Spice? Something savoury like leather or earth? Oak gives vanilla, toast and smoke.',
    cues: ['Fruit: berry, citrus, stone fruit', 'Floral / herbal', 'Oak: vanilla, toast, spice', 'Earthy / savoury'],
  },
  {
    step: '3',
    title: 'Taste',
    body: 'Take a sip and let it coat your whole mouth. Notice the structure, not just flavour: Is it light or full? Tart or soft? Do your gums feel dry (tannin)? Is it sweet or bone dry?',
    cues: ['Body: light → full', 'Acidity: crisp → soft', 'Tannin: smooth → grippy', 'Sweetness: dry → sweet'],
  },
  {
    step: '4',
    title: 'Finish & think',
    body: 'After you swallow, count how long the flavour lingers — that’s the finish. Then ask the only question that matters: did you enjoy it? Jot a note in your cellar so you remember next time.',
    cues: ['Short vs long finish', 'Balanced vs one-sided', 'Would you buy it again?'],
  },
];

export const pairingRules: PairingRule[] = [
  {
    heading: 'Match weight with weight',
    body: 'Pair light dishes with light wines and rich dishes with full-bodied wines, so neither overpowers the other. A delicate fish wants a crisp white; a hearty stew wants a bold red.',
    examples: ['Grilled fish + Riesling', 'Beef stew + Shiraz'],
  },
  {
    heading: 'Acidity is your friend',
    body: 'High-acid wines cut through fat and refresh the palate. They also love acidic foods — a squeeze of lemon on the plate loves a zesty white in the glass.',
    examples: ['Fish & chips + Semillon', 'Creamy pasta + Chardonnay'],
  },
  {
    heading: 'Tannin loves protein & fat',
    body: 'The tannin in bold reds binds to protein and fat, softening the wine and cleansing the palate. That’s why steak and Cabernet is a classic.',
    examples: ['Ribeye + Cabernet', 'Aged cheddar + Shiraz'],
  },
  {
    heading: 'Sweet with spicy (or dessert)',
    body: 'A touch of sweetness tames chilli heat and matches spicy Asian dishes. And always serve dessert wine sweeter than the dessert itself.',
    examples: ['Thai curry + off-dry Riesling', 'Sticky date pudding + Tawny'],
  },
  {
    heading: 'Match the region',
    body: 'A useful shortcut: foods and wines that grew up together tend to pair. Think Mediterranean food with Grenache, or local seafood with a coastal white.',
    examples: ['Charcuterie + Grenache', 'Oysters + Tasmanian sparkling'],
  },
];
