import { Injectable } from '@angular/core';
import { PushNotifications, Token, PushNotificationSchema } from '@capacitor/push-notifications';
import { LocalNotifications, ScheduleOptions } from '@capacitor/local-notifications';
import { Platform } from '@ionic/angular';
import { EventItem } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private pushToken?: string;

  constructor(private readonly platform: Platform) {}

  async initPush(): Promise<string | undefined> {
    if (!this.platform.is('hybrid')) {
      return undefined;
    }
    const permStatus = await PushNotifications.checkPermissions();
    if (permStatus.receive === 'prompt') {
      await PushNotifications.requestPermissions();
    }
    await PushNotifications.register();

    PushNotifications.addListener('registration', (token: Token) => {
      this.pushToken = token.value;
    });
    PushNotifications.addListener('registrationError', err => console.error('Push registration error', err));
    PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
      console.info('Push received', notification);
    });
    return this.pushToken;
  }

  async scheduleReminder(event: EventItem): Promise<void> {
    const now = new Date();
    const start = new Date(event.startDate);
    const triggerDate = new Date(start.getTime() - 15 * 60 * 1000);
    if (triggerDate < now) return;
    const options: ScheduleOptions = {
      notifications: [
        {
          id: Math.floor(Math.random() * 100000),
          title: `Recordatorio: ${event.title}`,
          body: event.location ? `Comienza pronto en ${event.location}` : 'Comienza pronto',
          schedule: { at: triggerDate }
        }
      ]
    };
    await LocalNotifications.schedule(options);
  }

  get token(): string | undefined {
    return this.pushToken;
  }
}
