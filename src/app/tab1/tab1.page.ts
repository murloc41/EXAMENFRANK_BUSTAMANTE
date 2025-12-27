import { Component, OnInit } from '@angular/core';
import { EventService } from '../services/event.service';
import { NotificationService } from '../services/notification.service';
import { CalendarService } from '../services/calendar.service';
import { Observable } from 'rxjs';
import { EventItem } from '../models/event.model';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  events$?: Observable<EventItem[]>;

  constructor(
    private readonly eventService: EventService,
    private readonly notificationService: NotificationService,
    private readonly calendar: CalendarService
  ) {}

  ngOnInit(): void {
    this.events$ = this.eventService.events;
  }

  async toggleAttend(eventId: string): Promise<void> {
    await this.eventService.toggleAttendance(eventId);
  }

  async syncEvents(): Promise<void> {
    const count = await this.eventService.syncPending();
    console.log(`Sincronizados ${count} eventos`);
  }

  openGoogleCalendar(evt: EventItem): void {
    const url = this.calendar.getGoogleCalendarUrl(evt);
    window.open(url, '_blank');
  }

  openOutlookCalendar(evt: EventItem): void {
    const url = this.calendar.getOutlookWebUrl(evt);
    window.open(url, '_blank');
  }
}
