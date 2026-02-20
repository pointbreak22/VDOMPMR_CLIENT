import {Component, inject, PLATFORM_ID, signal} from '@angular/core';
import { SidebarService } from '../../../../services/sidebar-service';
import { AuthService } from '../../../../services/auth-service';
import { Register } from '../register/register';
import { FormsModule } from '@angular/forms';
import {CommonModule, isPlatformBrowser} from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  private sidebar = inject(SidebarService);
  private authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  loginData = {
    email: '',
    password: ''
  };
  errorMessage = signal<string | null>(null);

  showPassword = signal(false);

  protected togglePassword() {
    this.showPassword.update(v => !v);
  }

  /** Запускает OAuth2 login */
  protected onLogin() {
    this.errorMessage.set(null);
    if (!isPlatformBrowser(this.platformId)) return;

    this.authService.loginApi(this.loginData.email, this.loginData.password).subscribe({
      next: () => {
        // cookie теперь есть — запускаем OAuth2 Authorization Code Flow
        this.authService.loginOAuth();
      },
      error: (err) => {
        this.errorMessage.set('Ошибка входа: ' + (err.error?.message || 'неизвестная ошибка'));
      }
    });
  }
  protected openRegister() {
    this.sidebar.open(Register, 'Регистрация', 'right');
  }
}
