import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular/grids/grid';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { Battalion } from '../models/battalion';
import { BATTALIONS } from '../data/battalions.data';

@Component({
  selector: 'app-battalions',
  imports: [
    IGX_GRID_DIRECTIVES,
    IgxBadgeComponent,
    IgxLinearProgressBarComponent,
    IgxIconComponent,
  ],
  templateUrl: './battalions.html',
  styleUrl: './battalions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Battalions {
  protected battalions = signal<Battalion[]>(BATTALIONS);

  protected statusType(status: string): 'success' | 'warning' | 'error' | 'info' {
    switch (status) {
      case 'Ready': return 'success';
      case 'Deployed': return 'info';
      case 'Training': return 'warning';
      case 'Recovering': return 'error';
      default: return 'info';
    }
  }

  protected progressType(value: number): 'success' | 'warning' | 'danger' | 'info' {
    if (value >= 75) return 'success';
    if (value >= 50) return 'warning';
    return 'danger';
  }
}
