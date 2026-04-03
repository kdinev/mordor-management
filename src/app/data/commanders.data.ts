import { Commander } from '../models/commander';

export const COMMANDERS: Commander[] = [
  { id: 1, name: 'Sauron', title: 'The Dark Lord', rank: 'Dark Lord', region: 'Barad-dûr', parentId: null, battalions: 0, totalForces: 82400 },
  { id: 2, name: 'Witch-king of Angmar', title: 'Lord of the Nazgûl', rank: 'Lieutenant', region: 'Minas Morgul', parentId: 1, battalions: 2, totalForces: 12700 },
  { id: 3, name: 'Khamûl', title: 'The Shadow of the East', rank: 'Lieutenant', region: 'Dol Guldur', parentId: 1, battalions: 2, totalForces: 13200 },
  { id: 4, name: 'Gothmog', title: 'Lieutenant of Morgul', rank: 'General', region: 'Gorgoroth', parentId: 2, battalions: 2, totalForces: 12800 },
  { id: 5, name: 'Shagrat', title: 'Captain of Cirith Ungol', rank: 'Captain', region: 'Cirith Ungol', parentId: 4, battalions: 2, totalForces: 10000 },
  { id: 6, name: 'Gorbag', title: 'Captain of Minas Morgul', rank: 'Captain', region: 'Minas Morgul', parentId: 2, battalions: 1, totalForces: 3400 },
  { id: 7, name: 'Saruman', title: 'The White Wizard', rank: 'Ally', region: 'Isengard', parentId: 1, battalions: 3, totalForces: 17800 },
  { id: 8, name: 'Lurtz', title: 'Captain of the Uruk-hai', rank: 'Captain', region: 'Isengard', parentId: 7, battalions: 1, totalForces: 10000 },
  { id: 9, name: 'Sharku', title: 'Warg Commander', rank: 'Captain', region: 'Isengard', parentId: 7, battalions: 1, totalForces: 2800 },
  { id: 10, name: 'Suladan', title: 'Serpent Lord of Harad', rank: 'Ally', region: 'Harad', parentId: 1, battalions: 2, totalForces: 9700 },
  { id: 11, name: 'Azog II', title: 'Chieftain of Moria', rank: 'Captain', region: 'Moria', parentId: 3, battalions: 1, totalForces: 5500 },
  { id: 12, name: 'Grond-Master', title: 'Master of Siege', rank: 'Captain', region: 'Gorgoroth', parentId: 4, battalions: 1, totalForces: 1500 },
];
