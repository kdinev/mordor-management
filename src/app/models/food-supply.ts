export interface FoodSupplier {
  id: number;
  name: string;
  location: string;
  type: 'Farm' | 'Hunting Ground' | 'Fishery' | 'Storehouse' | 'Tribute';
  weeklyProduction: number;
  capacity: number;
  availability: 'Operational' | 'Limited' | 'Disrupted' | 'Offline';
}

export interface FoodProductionByLocation {
  location: string;
  production: number;
  capacity: number;
}
