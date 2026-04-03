import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular/grids/grid';
import { IGX_TABS_DIRECTIVES } from 'igniteui-angular/tabs';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { FoodSupplier } from '../models/food-supply';
import { FOOD_SUPPLIERS, FOOD_PRODUCTION_BY_LOCATION } from '../data/food-supply.data';

@Component({
  selector: 'app-food-supply',
  imports: [
    IGX_GRID_DIRECTIVES,
    IGX_TABS_DIRECTIVES,
    IgxBadgeComponent,
    IgxIconComponent,
    IgxLinearProgressBarComponent,
    IgxCategoryChartModule,
  ],
  templateUrl: './food-supply.html',
  styleUrl: './food-supply.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FoodSupply {
  protected suppliers = signal<FoodSupplier[]>(FOOD_SUPPLIERS);
  protected productionByLocation = signal(FOOD_PRODUCTION_BY_LOCATION);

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
