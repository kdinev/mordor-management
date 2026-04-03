export interface ArmorySupplier {
  id: number;
  name: string;
  location: string;
  type: 'Forge' | 'Foundry' | 'Workshop' | 'Siege Works' | 'Fletcher';
  weeklyOutput: number;
  capacity: number;
  availability: 'Operational' | 'Limited' | 'Disrupted' | 'Offline';
  primaryProduct: string;
}

export interface SmithingProductionByLocation {
  location: string;
  output: number;
  capacity: number;
}
