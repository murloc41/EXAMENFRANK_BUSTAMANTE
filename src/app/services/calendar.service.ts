import { Injectable } from '@angular/core';
import { Share } from '@capacitor/share';
import { EventItem } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class CalendarService {
  importFromIcs(content: string): EventItem[] {
    const lines = content.split(/\r?\n/);
    const events: EventItem[] = [];
    let cursor: any = null;
    for (const raw of lines) {
      const line = raw.trim();
      if (line === 'BEGIN:VEVENT') {
        cursor = {} as any;
      } else if (line === 'END:VEVENT') {
        if (cursor) {
          const id = cursor.UID || crypto.randomUUID();
          const start = this.parseIcsDate(cursor.DTSTART);
          const end = this.parseIcsDate(cursor.DTEND || cursor.DTSTART);
          const evt: EventItem = {
            id,
            title: cursor.SUMMARY || 'Evento importado',
            description: cursor.DESCRIPTION || '',
            location: cursor.LOCATION || '',
            startDate: start,
            endDate: end,
            isOnline: false,
            remindersMinutes: [15],
            tags: ['importado'],
            organizerId: 'import',
            attending: false,
            synced: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          events.push(evt);
          cursor = null;
        }
      } else if (cursor && line.includes(':')) {
        const [key, ...rest] = line.split(':');
        const value = rest.join(':');
        const mainKey = key.split(';')[0];
        cursor[mainKey] = value;
      }
    }
    return events;
  }

  async exportAsIcs(event: EventItem): Promise<void> {
    const ics = this.buildIcs(event);
    await Share.share({
      title: 'Exportar evento',
      text: 'Importa este evento en tu calendario',
      dialogTitle: 'Compartir evento',
      url: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
    });
  }

  async shareMultiple(events: EventItem[]): Promise<void> {
    const merged = events.map(e => this.buildIcs(e)).join('\n');
    await Share.share({
      title: 'Exportar eventos',
      text: 'Importa estos eventos en tu calendario',
      dialogTitle: 'Compartir agenda',
      url: `data:text/calendar;charset=utf-8,${encodeURIComponent(merged)}`
    });
  }

  getGoogleCalendarUrl(event: EventItem): string {
    const start = this.formatDate(event.startDate).replace('Z', 'Z');
    const end = this.formatDate(event.endDate || event.startDate).replace('Z', 'Z');
    const text = encodeURIComponent(event.title);
    const details = encodeURIComponent(event.description || '');
    const location = encodeURIComponent(event.location || '');
    return `https://calendar.google.com/calendar/r/eventedit?text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
  }

  getOutlookWebUrl(event: EventItem): string {
    const start = new Date(event.startDate).toISOString();
    const end = new Date(event.endDate || event.startDate).toISOString();
    const subject = encodeURIComponent(event.title);
    const body = encodeURIComponent(event.description || '');
    const location = encodeURIComponent(event.location || '');
    return `https://outlook.live.com/calendar/0/deeplink/compose?subject=${subject}&body=${body}&startdt=${encodeURIComponent(start)}&enddt=${encodeURIComponent(end)}&location=${location}`;
  }

  private buildIcs(event: EventItem): string {
    const start = this.formatDate(event.startDate);
    const end = this.formatDate(event.endDate || event.startDate);
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Eventos App//ES',
      'BEGIN:VEVENT',
      `UID:${event.id}`,
      `DTSTAMP:${this.formatDate(new Date().toISOString())}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${event.title}`,
      event.description ? `DESCRIPTION:${event.description}` : '',
      event.location ? `LOCATION:${event.location}` : '',
      'END:VEVENT',
      'END:VCALENDAR'
    ].filter(Boolean).join('\n');
  }

  private formatDate(date: string): string {
    const d = new Date(date);
    return `${d.getUTCFullYear()}${this.pad(d.getUTCMonth() + 1)}${this.pad(d.getUTCDate())}T${this.pad(d.getUTCHours())}${this.pad(d.getUTCMinutes())}00Z`;
  }

  private pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  private parseIcsDate(value: string | undefined): string {
    if (!value) return new Date().toISOString();
    // Supports forms like 20250131T150000Z
    const m = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z?$/);
    if (!m) return new Date().toISOString();
    const [_, y, mo, d, h, mi, s] = m;
    const iso = `${y}-${mo}-${d}T${h}:${mi}:${s}Z`;
    return new Date(iso).toISOString();
  }
}
