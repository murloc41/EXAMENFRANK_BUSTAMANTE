import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  email = '';
  password = '';
  isRegistering = false;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly toastCtrl: ToastController
  ) {}

  async loginAnonymous(): Promise<void> {
    try {
      await this.auth.signInAnonymous();
      await this.router.navigate(['/tabs/eventos']);
      const toast = await this.toastCtrl.create({
        message: 'Sesión anónima iniciada',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    } catch (error: any) {
      const toast = await this.toastCtrl.create({
        message: error?.message || 'Error al iniciar sesión anónima',
        duration: 3000,
        color: 'danger'
      });
      await toast.present();
    }
  }

  async loginWithEmail(): Promise<void> {
    if (!this.email || !this.password) {
      const toast = await this.toastCtrl.create({
        message: 'Completa email y contraseña',
        duration: 2000,
        color: 'warning'
      });
      await toast.present();
      return;
    }

    try {
      if (this.isRegistering) {
        await this.auth.signUp(this.email, this.password);
        const toast = await this.toastCtrl.create({
          message: 'Cuenta creada exitosamente',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
      } else {
        await this.auth.signIn(this.email, this.password);
        const toast = await this.toastCtrl.create({
          message: 'Sesión iniciada',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
      }
      await this.router.navigate(['/tabs/eventos']);
    } catch (error: any) {
      const toast = await this.toastCtrl.create({
        message: error?.message || 'Error de autenticación',
        duration: 3000,
        color: 'danger'
      });
      await toast.present();
    }
  }

  toggleMode(): void {
    this.isRegistering = !this.isRegistering;
  }
}
