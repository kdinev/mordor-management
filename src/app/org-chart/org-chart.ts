import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IGX_TREE_DIRECTIVES } from 'igniteui-angular/tree';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxCardComponent, IgxCardHeaderComponent, IgxCardContentDirective, IgxCardHeaderTitleDirective, IgxCardHeaderSubtitleDirective } from 'igniteui-angular/card';
import { Commander } from '../models/commander';
import { COMMANDERS } from '../data/commanders.data';

interface CommanderNode extends Commander {
  children: CommanderNode[];
}

@Component({
  selector: 'app-org-chart',
  imports: [
    IGX_TREE_DIRECTIVES,
    IgxIconComponent,
    IgxAvatarComponent,
    IgxBadgeComponent,
    IgxCardComponent,
    IgxCardHeaderComponent,
    IgxCardContentDirective,
    IgxCardHeaderTitleDirective,
    IgxCardHeaderSubtitleDirective,
  ],
  templateUrl: './org-chart.html',
  styleUrl: './org-chart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrgChart {
  protected tree = signal<CommanderNode[]>(this.buildTree());
  protected selectedCommander = signal<Commander | null>(null);

  private buildTree(): CommanderNode[] {
    const map = new Map<number, CommanderNode>();
    for (const cmd of COMMANDERS) {
      map.set(cmd.id, { ...cmd, children: [] });
    }
    const roots: CommanderNode[] = [];
    for (const node of map.values()) {
      if (node.parentId === null) {
        roots.push(node);
      } else {
        map.get(node.parentId)?.children.push(node);
      }
    }
    return roots;
  }

  protected rankIcon(rank: string): string {
    switch (rank) {
      case 'Dark Lord': return 'remove_red_eye';
      case 'Lieutenant': return 'star';
      case 'General': return 'military_tech';
      case 'Captain': return 'shield';
      case 'Ally': return 'handshake';
      default: return 'person';
    }
  }

  protected rankColor(rank: string): string {
    switch (rank) {
      case 'Dark Lord': return 'var(--mordor-ring)';
      case 'Lieutenant': return 'var(--mordor-accent-light)';
      case 'General': return 'var(--mordor-gold)';
      case 'Captain': return '#4caf50';
      case 'Ally': return '#7c4dff';
      default: return 'var(--mordor-text)';
    }
  }

  protected selectCommander(cmd: Commander): void {
    this.selectedCommander.set(cmd);
  }
}
