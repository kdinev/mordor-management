import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home, data: { text: 'Home', icon: 'home' } },
  { path: 'battalions', loadComponent: () => import('./battalions/battalions').then(m => m.Battalions), data: { text: 'Battalions', icon: 'shield' } },
  { path: 'org-chart', loadComponent: () => import('./org-chart/org-chart').then(m => m.OrgChart), data: { text: 'Org Chart', icon: 'account_tree' } },
  { path: 'food-supply', loadComponent: () => import('./food-supply/food-supply').then(m => m.FoodSupply), data: { text: 'Food Supply', icon: 'restaurant' } },
  { path: 'armory', loadComponent: () => import('./armory/armory').then(m => m.Armory), data: { text: 'Armory', icon: 'hardware' } },
  { path: 'spy-network', loadComponent: () => import('./spy-network/spy-network').then(m => m.SpyNetwork), data: { text: 'Spy Network', icon: 'visibility' } },
];
