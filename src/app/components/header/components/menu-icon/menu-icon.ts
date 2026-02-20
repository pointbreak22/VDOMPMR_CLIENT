import {Component, inject} from '@angular/core';
import {SidebarService} from '../../../../services/sidebar-service';
import {Login} from '../../../sidebar/components/login/login';

@Component({
  selector: 'app-menu-icon',
  imports: [],
  templateUrl: './menu-icon.html',
  styleUrl: './menu-icon.css',
})
export class MenuIcon {

  private sidebar = inject(SidebarService);

  openAuth() {
    // Передаем сам класс компонента как аргумент
    this.sidebar.open(Login, 'Авторизация', 'right');
  }
}
