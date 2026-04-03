import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { IgxNavigationDrawerComponent, IgxNavDrawerItemDirective, IgxNavDrawerTemplateDirective } from 'igniteui-angular/navigation-drawer';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxRippleDirective } from 'igniteui-angular/directives';
import { routes } from './app.routes';

interface NavItem {
  text: string;
  icon: string;
  path: string;
}

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    IgxNavigationDrawerComponent,
    IgxNavDrawerItemDirective,
    IgxNavDrawerTemplateDirective,
    IgxIconComponent,
    IgxRippleDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('Mordor Management');

  protected navItems: NavItem[] = routes
    .filter(r => r.data?.['text'])
    .map(r => ({ text: r.data!['text'], icon: r.data!['icon'], path: '/' + r.path }));

  constructor(private router: Router) {}

  protected isActive(path: string): boolean {
    return this.router.url === path;
  }

  protected navigate(path: string): void {
    this.router.navigateByUrl(path);
  }
}
