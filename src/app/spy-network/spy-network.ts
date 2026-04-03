import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { IgxGridComponent, IGX_GRID_DIRECTIVES } from 'igniteui-angular/grids/grid';
import { IgxBooleanFilteringOperand } from 'igniteui-angular/core';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxChipComponent } from 'igniteui-angular/chips';
import { IGX_BUTTON_GROUP_DIRECTIVES } from 'igniteui-angular/button-group';
import { IgxButtonDirective } from 'igniteui-angular/directives';
import { IgxCardComponent, IgxCardHeaderComponent, IgxCardContentDirective, IgxCardHeaderTitleDirective, IgxCardHeaderSubtitleDirective } from 'igniteui-angular/card';
import { SpyReport } from '../models/spy-report';
import { SPY_REPORTS } from '../data/spy-reports.data';

@Component({
  selector: 'app-spy-network',
  imports: [
    IGX_GRID_DIRECTIVES,
    IgxBadgeComponent,
    IgxIconComponent,
    IgxChipComponent,
    IGX_BUTTON_GROUP_DIRECTIVES,
    IgxButtonDirective,
    IgxCardComponent,
    IgxCardHeaderComponent,
    IgxCardContentDirective,
    IgxCardHeaderTitleDirective,
    IgxCardHeaderSubtitleDirective,
  ],
  templateUrl: './spy-network.html',
  styleUrl: './spy-network.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpyNetwork {
  private gridRef = viewChild.required<IgxGridComponent>('grid');

  protected allReports = signal<SpyReport[]>(SPY_REPORTS);
  protected showRingOnly = signal(false);

  protected ringReports = computed(() => this.allReports().filter(r => r.mentionsRing));

  protected selectedReport = signal<SpyReport | null>(null);

  protected toggleRingFilter(): void {
    const next = !this.showRingOnly();
    this.showRingOnly.set(next);
    const grid = this.gridRef();
    if (next) {
      grid.filter('mentionsRing', true, IgxBooleanFilteringOperand.instance().condition('true'));
    } else {
      grid.clearFilter('mentionsRing');
    }
  }

  protected selectReport(report: SpyReport): void {
    this.selectedReport.set(report);
  }

  protected onRowSelect(event: { newSelection: number[] }): void {
    const id = event.newSelection[0];
    if (id != null) {
      const report = this.allReports().find(r => r.id === id);
      this.selectedReport.set(report ?? null);
    } else {
      this.selectedReport.set(null);
    }
  }

  protected priorityType(priority: string): 'error' | 'warning' | 'info' | 'success' {
    switch (priority) {
      case 'Critical': return 'error';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      case 'Low': return 'success';
      default: return 'info';
    }
  }

  protected statusType(status: string): 'error' | 'warning' | 'info' | 'success' {
    switch (status) {
      case 'New': return 'error';
      case 'Actionable': return 'warning';
      case 'Reviewed': return 'info';
      case 'Archived': return 'success';
      default: return 'info';
    }
  }
}
