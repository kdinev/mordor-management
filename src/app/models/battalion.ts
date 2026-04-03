export interface Battalion {
  id: number;
  name: string;
  commander: string;
  region: string;
  primaryRace: 'Orc' | 'Uruk-hai' | 'Goblin' | 'Troll' | 'Haradrim' | 'Easterling' | 'Warg Rider';
  strength: number;
  morale: number;
  health: number;
  status: 'Ready' | 'Deployed' | 'Recovering' | 'Training';
}
