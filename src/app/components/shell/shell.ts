import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">Simple Viewer</div>
        <nav>
          <a routerLink="/admin" routerLinkActive="active">Home</a>
          <a routerLink="/browser" routerLinkActive="active">Viewer</a>
        </nav>
        <button class="logout" (click)="onLogout()">Log out</button>
      </aside>
      <main class="content"><router-outlet /></main>
    </div>
  `,
  styleUrl: './shell.css',
})
export class Shell {
  private router = inject(Router);
  private authService = inject(AuthService);

  onLogout(): void {
    this.authService.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login']),
    });
  }
}
