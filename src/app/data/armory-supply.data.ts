import { ArmorySupplier, SmithingProductionByLocation } from '../models/armory-supply';

export const ARMORY_SUPPLIERS: ArmorySupplier[] = [
  { id: 1, name: 'Sammath Naur Foundry', location: 'Mount Doom', type: 'Foundry', weeklyOutput: 5000, capacity: 8000, availability: 'Operational', primaryProduct: 'Swords & Axes' },
  { id: 2, name: 'Barad-dûr Forge', location: 'Barad-dûr', type: 'Forge', weeklyOutput: 7500, capacity: 10000, availability: 'Operational', primaryProduct: 'Armor & Shields' },
  { id: 3, name: 'Gorgoroth Siege Works', location: 'Gorgoroth', type: 'Siege Works', weeklyOutput: 200, capacity: 400, availability: 'Operational', primaryProduct: 'Siege Engines' },
  { id: 4, name: 'Isengard Deep Forge', location: 'Isengard', type: 'Foundry', weeklyOutput: 9000, capacity: 12000, availability: 'Operational', primaryProduct: 'Uruk Armor' },
  { id: 5, name: 'Isengard Fletcher Pits', location: 'Isengard', type: 'Fletcher', weeklyOutput: 15000, capacity: 20000, availability: 'Operational', primaryProduct: 'Crossbow Bolts' },
  { id: 6, name: 'Minas Morgul Workshop', location: 'Minas Morgul', type: 'Workshop', weeklyOutput: 3200, capacity: 5000, availability: 'Limited', primaryProduct: 'Morgul Blades' },
  { id: 7, name: 'Morannon Armory', location: 'Morannon', type: 'Forge', weeklyOutput: 4500, capacity: 6000, availability: 'Operational', primaryProduct: 'Pikes & Spears' },
  { id: 8, name: 'Moria Deep Mines Forge', location: 'Moria', type: 'Foundry', weeklyOutput: 2800, capacity: 5000, availability: 'Limited', primaryProduct: 'Iron Ingots' },
  { id: 9, name: 'Dol Guldur Workshop', location: 'Dol Guldur', type: 'Workshop', weeklyOutput: 1500, capacity: 3000, availability: 'Disrupted', primaryProduct: 'Poison Arrows' },
  { id: 10, name: 'Harad War Workshop', location: 'Harad', type: 'Workshop', weeklyOutput: 3000, capacity: 4500, availability: 'Operational', primaryProduct: 'Mumakil Howdahs' },
];

export const SMITHING_PRODUCTION_BY_LOCATION: SmithingProductionByLocation[] = [
  { location: 'Isengard', output: 24000, capacity: 32000 },
  { location: 'Barad-dûr', output: 7500, capacity: 10000 },
  { location: 'Mount Doom', output: 5000, capacity: 8000 },
  { location: 'Morannon', output: 4500, capacity: 6000 },
  { location: 'Minas Morgul', output: 3200, capacity: 5000 },
  { location: 'Harad', output: 3000, capacity: 4500 },
  { location: 'Moria', output: 2800, capacity: 5000 },
  { location: 'Dol Guldur', output: 1500, capacity: 3000 },
  { location: 'Gorgoroth', output: 200, capacity: 400 },
];
