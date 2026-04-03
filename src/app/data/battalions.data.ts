import { Battalion } from '../models/battalion';

export const BATTALIONS: Battalion[] = [
  { id: 1, name: 'Black Gate Legion', commander: 'Gothmog', region: 'Morannon', primaryRace: 'Orc', strength: 12000, morale: 72, health: 68, status: 'Ready' },
  { id: 2, name: 'Morgul Vanguard', commander: 'Witch-king', region: 'Minas Morgul', primaryRace: 'Orc', strength: 8500, morale: 91, health: 75, status: 'Deployed' },
  { id: 3, name: 'Gorgoroth Horde', commander: 'Shagrat', region: 'Gorgoroth', primaryRace: 'Uruk-hai', strength: 6200, morale: 65, health: 60, status: 'Training' },
  { id: 4, name: 'Cirith Ungol Guard', commander: 'Gorbag', region: 'Cirith Ungol', primaryRace: 'Orc', strength: 3400, morale: 55, health: 58, status: 'Ready' },
  { id: 5, name: 'Isengard Berserkers', commander: 'Lurtz', region: 'Isengard', primaryRace: 'Uruk-hai', strength: 10000, morale: 88, health: 82, status: 'Ready' },
  { id: 6, name: 'Warg Pack', commander: 'Sharku', region: 'Isengard', primaryRace: 'Warg Rider', strength: 2800, morale: 78, health: 71, status: 'Deployed' },
  { id: 7, name: 'Harad Cavalry', commander: 'Suladan', region: 'Harad', primaryRace: 'Haradrim', strength: 7500, morale: 82, health: 79, status: 'Ready' },
  { id: 8, name: 'Easterling Phalanx', commander: 'Khamûl', region: 'Rhûn', primaryRace: 'Easterling', strength: 9000, morale: 76, health: 74, status: 'Training' },
  { id: 9, name: 'Troll Guard', commander: 'Gothmog', region: 'Gorgoroth', primaryRace: 'Troll', strength: 800, morale: 60, health: 90, status: 'Ready' },
  { id: 10, name: 'Moria Goblins', commander: 'Azog II', region: 'Moria', primaryRace: 'Goblin', strength: 5500, morale: 50, health: 55, status: 'Recovering' },
  { id: 11, name: 'Dol Guldur Scouts', commander: 'Khamûl', region: 'Dol Guldur', primaryRace: 'Orc', strength: 4200, morale: 68, health: 62, status: 'Deployed' },
  { id: 12, name: 'Núrn Garrison', commander: 'Shagrat', region: 'Núrn', primaryRace: 'Orc', strength: 3800, morale: 58, health: 64, status: 'Ready' },
  { id: 13, name: 'Siege Engineers', commander: 'Grond-Master', region: 'Gorgoroth', primaryRace: 'Uruk-hai', strength: 1500, morale: 70, health: 72, status: 'Training' },
  { id: 14, name: 'Mumakil Division', commander: 'Suladan', region: 'Harad', primaryRace: 'Haradrim', strength: 2200, morale: 85, health: 88, status: 'Ready' },
  { id: 15, name: 'Orthanc Guard', commander: 'Saruman', region: 'Isengard', primaryRace: 'Uruk-hai', strength: 5000, morale: 80, health: 78, status: 'Ready' },
];
