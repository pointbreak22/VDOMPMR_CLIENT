import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from './auth-service';

@Injectable({ providedIn: 'root' })
export class AuthorizationService {
  private auth = inject(AuthService);
  private platformId = inject(PLATFORM_ID);

  private get claims(): any {
    if (!isPlatformBrowser(this.platformId)) return null;
    return this.auth.getIdentityClaims();
  }

  isAuthenticated(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    return this.auth.isAuthenticated();
  }

  getRoles(): string[] {
    if (!this.claims) return [];
    const role =
      this.claims['role'] ||
      this.claims['roles'] ||
      this.claims['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    return role ? (Array.isArray(role) ? role : [role]) : [];
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.some(r => this.hasRole(r));
  }
}
