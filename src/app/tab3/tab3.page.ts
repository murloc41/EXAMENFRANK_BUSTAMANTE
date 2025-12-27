import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '@angular/fire/auth';
import { AuthService } from '../services/auth.service';
import { AccessibilityService } from '../services/accessibility.service';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { EventService } from '../services/event.service';
import { CalendarService } from '../services/calendar.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page implements OnInit {
  user$?: Observable<User | null>;
  pushToken?: string;

  constructor(
    private readonly authService: AuthService,
    public readonly a11y: AccessibilityService,
    private readonly router: Router,
    private readonly toastCtrl: ToastController,
    private readonly events: EventService,
    private readonly calendar: CalendarService,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.user$ = this.authService.user$;
  }

  toggleContrast(): void {
    this.a11y.toggleHighContrast();
  }

  toggleLargeText(): void {
    this.a11y.toggleLargeText();
  }

  async logout(): Promise<void> {
    await this.authService.logout();
    await this.router.navigate(['/tabs/eventos']);
  }

  async syncNow(): Promise<void> {
    const count = await this.events.syncPending();
    const toast = await this.toastCtrl.create({
      message: count > 0 ? `Sincronizados ${count} cambios pendientes` : 'No hay cambios pendientes',
      duration: 2000,
      color: count > 0 ? 'success' : 'medium',
      position: 'bottom'
    });
    await toast.present();
  }

  async enablePush(): Promise<void> {
    const token = await this.notifications.initPush();
    this.pushToken = token;
    const toast = await this.toastCtrl.create({
      message: token ? 'Push activado' : 'Push no disponible en Web',
      duration: 2000,
      color: token ? 'success' : 'warning'
    });
    await toast.present();
  }

  async onIcsSelected(ev: Event): Promise<void> {
    const input = ev.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;
    const text = await file.text();
    const imported = this.calendar.importFromIcs(text);
    for (const e of imported) {
      await this.events.create({
        title: e.title,
        description: e.description,
        location: e.location,
        startDate: e.startDate,
        endDate: e.endDate,
        isOnline: e.isOnline,
        remindersMinutes: e.remindersMinutes,
        tags: e.tags,
        organizerId: e.organizerId,
        attending: false,
        synced: false
      });
    }
    const toast = await this.toastCtrl.create({
      message: `Importados ${imported.length} evento(s) desde ICS`,
      duration: 2000,
      color: 'success'
    });
    await toast.present();
    input.value = '';
  }
}
