import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular/grids/grid';
import { IGX_TABS_DIRECTIVES } from 'igniteui-angular/tabs';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { ArmorySupplier } from '../models/armory-supply';
import { ARMORY_SUPPLIERS, SMITHING_PRODUCTION_BY_LOCATION } from '../data/armory-supply.data';

@Component({
  selector: 'app-armory',
  imports: [
    IGX_GRID_DIRECTIVES,
    IGX_TABS_DIRECTIVES,
    IgxBadgeComponent,
    IgxIconComponent,
    IgxLinearProgressBarComponent,
    IgxCategoryChartModule,
  ],
  templateUrl: './armory.html',
  styleUrl: './armory.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Armory {
  protected suppliers = signal<ArmorySupplier[]>(ARMORY_SUPPLIERS);
  protected productionByLocation = signal(SMITHING_PRODUCTION_BY_LOCATION);

  protected availabilityType(status: string): 'success' | 'warning' | 'error' | 'info' {
    switch (status) {
      case 'Operational': return 'success';
      case 'Limited': return 'warning';
      case 'Disrupted': return 'error';
      case 'Offline': return 'error';
      default: return 'info';
    }
  }
}
