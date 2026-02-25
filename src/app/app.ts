import {Component, inject, OnInit, signal} from '@angular/core';
import {NavigationStart, Router, RouterOutlet} from '@angular/router';
import {Header} from './components/header/header';
import {AuthService} from './services/auth-service';
import {SidebarService} from './services/sidebar-service';
import {Login} from './components/sidebar/components/login/login';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  implements OnInit {
  protected readonly title = signal('VDOMPMR_CLIENT');

  private authService = inject(AuthService);
  constructor(private router: Router, private sidebar: SidebarService) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart && event.url.startsWith('/login')) {
        // 1. Извлекаем параметры из URL (чтобы не потерять returnUrl от бэкенда)
        const urlTree = this.router.parseUrl(event.url);
        const returnUrl = urlTree.queryParamMap.get('returnUrl');

        // 2. Открываем сайдбар и передаем туда данные
        this.sidebar.open(Login, 'Вход', 'right');

        // 3. Сбрасываем URL на главную, чтобы не висел /login
        this.router.navigateByUrl('/');
      }
    });
  }
  ngOnInit() {
    // Только для браузера
    if (this.authService.isBrowser) {
      this.authService.initOAuth();
    }
  }


}
