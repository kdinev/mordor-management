export interface SpyReport {
  id: number;
  agent: string;
  date: string;
  location: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  summary: string;
  mentionsRing: boolean;
  status: 'New' | 'Reviewed' | 'Actionable' | 'Archived';
}
