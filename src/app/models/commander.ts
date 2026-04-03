export interface Commander {
  id: number;
  name: string;
  title: string;
  rank: 'Dark Lord' | 'Lieutenant' | 'General' | 'Captain' | 'Ally';
  region: string;
  parentId: number | null;
  battalions: number;
  totalForces: number;
}
