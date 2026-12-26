import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService, User } from '../../services/auth';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  private router = inject(Router);
  private authService = inject(AuthService);

  user = signal<User | undefined>(undefined);

  constructor() {
    this.authService.checkStatus().subscribe({
      next: status => this.user.set(status.user),
      error: () => this.user.set(undefined),
    });
  }

  initials(name: string): string {
    return name.split(' ').slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
  }

  onLogout(): void {
    this.authService.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login']),
    });
  }
}
