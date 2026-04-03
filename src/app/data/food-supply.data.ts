import { FoodSupplier, FoodProductionByLocation } from '../models/food-supply';

export const FOOD_SUPPLIERS: FoodSupplier[] = [
  { id: 1, name: 'Núrn Slave Farms', location: 'Núrn', type: 'Farm', weeklyProduction: 45000, capacity: 60000, availability: 'Operational' },
  { id: 2, name: 'Sea of Núrnen Fishery', location: 'Núrn', type: 'Fishery', weeklyProduction: 12000, capacity: 18000, availability: 'Operational' },
  { id: 3, name: 'Gorgoroth Beast Pens', location: 'Gorgoroth', type: 'Hunting Ground', weeklyProduction: 8000, capacity: 15000, availability: 'Limited' },
  { id: 4, name: 'Morgul Vale Orchards', location: 'Minas Morgul', type: 'Farm', weeklyProduction: 5500, capacity: 9000, availability: 'Operational' },
  { id: 5, name: 'Morannon Storehouses', location: 'Morannon', type: 'Storehouse', weeklyProduction: 0, capacity: 80000, availability: 'Operational' },
  { id: 6, name: 'Isengard Plantations', location: 'Isengard', type: 'Farm', weeklyProduction: 22000, capacity: 30000, availability: 'Operational' },
  { id: 7, name: 'Harad Tribute Caravans', location: 'Harad', type: 'Tribute', weeklyProduction: 15000, capacity: 20000, availability: 'Limited' },
  { id: 8, name: 'Rhûn Grain Shipments', location: 'Rhûn', type: 'Tribute', weeklyProduction: 18000, capacity: 25000, availability: 'Operational' },
  { id: 9, name: 'Dol Guldur Foraging', location: 'Dol Guldur', type: 'Hunting Ground', weeklyProduction: 3500, capacity: 7000, availability: 'Disrupted' },
  { id: 10, name: 'Moria Mushroom Caves', location: 'Moria', type: 'Farm', weeklyProduction: 4000, capacity: 6000, availability: 'Limited' },
];

export const FOOD_PRODUCTION_BY_LOCATION: FoodProductionByLocation[] = [
  { location: 'Núrn', production: 57000, capacity: 78000 },
  { location: 'Isengard', production: 22000, capacity: 30000 },
  { location: 'Rhûn', production: 18000, capacity: 25000 },
  { location: 'Harad', production: 15000, capacity: 20000 },
  { location: 'Gorgoroth', production: 8000, capacity: 15000 },
  { location: 'Minas Morgul', production: 5500, capacity: 9000 },
  { location: 'Moria', production: 4000, capacity: 6000 },
  { location: 'Dol Guldur', production: 3500, capacity: 7000 },
];
