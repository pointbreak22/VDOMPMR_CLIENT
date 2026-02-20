import { Component, inject, signal } from '@angular/core';
import { SidebarService } from '../../../../services/sidebar-service';
import { AuthService } from '../../../../services/auth-service';
import { Login } from '../login/login';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  private authService = inject(AuthService);
  private sidebarService = inject(SidebarService);

  registerData = { email: '', password: '' };
  showPassword = signal(false);

  protected togglePassword() {
    this.showPassword.update(v => !v);
  }

  /** Регистрация через API, затем сразу OAuth2 login */
  protected onRegister() {
    if (!this.registerData.email || !this.registerData.password) return;

    this.authService.register(this.registerData.email, this.registerData.password).subscribe({
      next: (res) => {
        alert(res.message);
        this.sidebarService.close();
        this.authService.loginOAuth(); // сразу OAuth2 login
      },
      error: (err) => {
        const msg = err.error?.message || 'Ошибка регистрации';
        let details = '';

        if (Array.isArray(err.error?.errors)) {
          details = err.error.errors.join('\n');
        } else if (typeof err.error?.errors === 'object') {
          details = Object.values(err.error.errors).flat().join('\n');
        }

        alert(`${msg}\n${details}`);
      },
    });
  }

  protected openLogin() {
    this.sidebarService.open(Login, 'Авторизация', 'right');
  }
}
