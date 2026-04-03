import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IgxCardComponent, IgxCardHeaderComponent, IgxCardContentDirective, IgxCardHeaderTitleDirective, IgxCardHeaderSubtitleDirective } from 'igniteui-angular/card';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { BATTALIONS } from '../data/battalions.data';
import { FOOD_SUPPLIERS } from '../data/food-supply.data';
import { ARMORY_SUPPLIERS } from '../data/armory-supply.data';
import { SPY_REPORTS } from '../data/spy-reports.data';
import { COMMANDERS } from '../data/commanders.data';

@Component({
  selector: 'app-home',
  imports: [
    IgxCardComponent,
    IgxCardHeaderComponent,
    IgxCardContentDirective,
    IgxCardHeaderTitleDirective,
    IgxCardHeaderSubtitleDirective,
    IgxIconComponent,
    IgxLinearProgressBarComponent,
    IgxBadgeComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected totalForces = signal(BATTALIONS.reduce((sum, b) => sum + b.strength, 0));
  protected totalBattalions = signal(BATTALIONS.length);
  protected avgMorale = signal(Math.round(BATTALIONS.reduce((sum, b) => sum + b.morale, 0) / BATTALIONS.length));
  protected avgHealth = signal(Math.round(BATTALIONS.reduce((sum, b) => sum + b.health, 0) / BATTALIONS.length));
  protected readyBattalions = signal(BATTALIONS.filter(b => b.status === 'Ready').length);
  protected totalCommanders = signal(COMMANDERS.length);

  protected foodProduction = signal(FOOD_SUPPLIERS.reduce((sum, s) => sum + s.weeklyProduction, 0));
  protected foodCapacity = signal(FOOD_SUPPLIERS.reduce((sum, s) => sum + s.capacity, 0));
  protected foodPercent = computed(() => Math.round((this.foodProduction() / this.foodCapacity()) * 100));

  protected armoryOutput = signal(ARMORY_SUPPLIERS.reduce((sum, s) => sum + s.weeklyOutput, 0));
  protected armoryCapacity = signal(ARMORY_SUPPLIERS.reduce((sum, s) => sum + s.capacity, 0));
  protected armoryPercent = computed(() => Math.round((this.armoryOutput() / this.armoryCapacity()) * 100));

  protected criticalReports = signal(SPY_REPORTS.filter(r => r.priority === 'Critical').length);
  protected ringReports = signal(SPY_REPORTS.filter(r => r.mentionsRing).length);
  protected newReports = signal(SPY_REPORTS.filter(r => r.status === 'New').length);

  constructor(private router: Router) {}

  protected goTo(path: string): void {
    this.router.navigateByUrl(path);
  }
}
