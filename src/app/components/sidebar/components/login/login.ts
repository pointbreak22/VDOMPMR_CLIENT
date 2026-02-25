import {Component, inject, OnInit, PLATFORM_ID, signal} from '@angular/core';
import { SidebarService } from '../../../../services/sidebar-service';
import { AuthService } from '../../../../services/auth-service';
import { Register } from '../register/register';
import { FormsModule } from '@angular/forms';
import {CommonModule, isPlatformBrowser} from '@angular/common';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit { // Добавил имплементацию OnInit
  private sidebar = inject(SidebarService);
  private authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private route = inject(ActivatedRoute); // Инжектим роут

  loginData = {
    email: '',
    password: ''
  };

  private returnUrl: string | null = null; // Храним путь возврата
  errorMessage = signal<string | null>(null);
  showPassword = signal(false);

  ngOnInit() {
    // Вытаскиваем returnUrl из URL.
    // Именно его бэкенд подставляет как ?returnUrl=... при 401 ошибке
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || null;
  }

  protected togglePassword() {
    this.showPassword.update(v => !v);
  }

  protected onLogin() {
    this.errorMessage.set(null);

    // loginApi ставит куку AUTH_SESSION через { withCredentials: true }
    this.authService.loginApi(this.loginData.email, this.loginData.password).subscribe({
      next: () => {
        // ЗАКРЫВАЕМ сайдбар перед переходом, чтобы не ломать анимации
        this.sidebar.close();

        // ВАЖНО: Не переходим вручную по returnUrl!
        // Вызываем initCodeFlow(). Библиотека сама сформирует правильный запрос
        // на /connect/authorize. Так как кука уже в браузере,
        // сервер OpenIddict "узнает" пользователя и сразу вернет его на /auth/callback
        this.authService.loginOAuth();
      },
      error: (err) => {
        this.errorMessage.set('Неверный логин или пароль');
      }
    });
  }

  protected openRegister() {
    this.sidebar.open(Register, 'Регистрация', 'right');
  }
}
