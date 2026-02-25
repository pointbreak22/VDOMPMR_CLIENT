import {Component, computed, inject, PLATFORM_ID, signal} from '@angular/core';
import {SidebarService} from '../../../../services/sidebar-service';
import {Login} from '../../../sidebar/components/login/login';
import {Search} from '../../../sidebar/components/search/search';
import {AdminPanel} from '../../../sidebar/components/admin-panel/admin-panel';
import {AuthorizationService} from '../../../../services/authorization-service';
import {HasRoleDirective} from '../../../../core/directives/has-role-directive';
import {isPlatformBrowser} from '@angular/common';

@Component({
  selector: 'app-menu-icon',
  imports: [
    HasRoleDirective
  ],
  templateUrl: './menu-icon.html',
  styleUrl: './menu-icon.css',
})
export class MenuIcon {

  private sidebar = inject(SidebarService);
  authorizationService=inject(AuthorizationService);
  private hydrated = signal(false);

  constructor() {
    if (this.authorizationService.isBrowser) {
      queueMicrotask(() => {
        this.hydrated.set(true);
      });
    }
  }
  isAdmin = computed(() => {
    if (!this.hydrated()) return false;
    return this.authorizationService.hasRole('Admin');
  });

  openAuth() {
    // Передаем сам класс компонента как аргумент
    this.sidebar.open(Login, 'Авторизация', 'right');
  }

  protected openSearch() {
    this.sidebar.open(Search, 'Search Products', 'right');
  }

  protected openAdmin() {
    this.sidebar.open(AdminPanel, 'Admin panel', 'right');
  }
}
