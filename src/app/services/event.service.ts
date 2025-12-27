import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Network } from '@capacitor/network';
import { BehaviorSubject } from 'rxjs';
import { EventItem } from '../models/event.model';

const EVENTS_KEY = 'events';
const PENDING_QUEUE_KEY = 'events_pending';

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly events$ = new BehaviorSubject<EventItem[]>([]);

  constructor() {
    this.restoreFromStorage();
  }

  get events() {
    return this.events$.asObservable();
  }

  async create(event: Omit<EventItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<EventItem> {
    const newEvent: EventItem = {
      ...event,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [...this.events$.value, newEvent];
    await this.persist(updated);
    await this.enqueuePending(newEvent);
    return newEvent;
  }

  async update(eventId: string, changes: Partial<EventItem>): Promise<void> {
    const updated = this.events$.value.map(evt => evt.id === eventId ? { ...evt, ...changes, updatedAt: new Date().toISOString() } : evt);
    await this.persist(updated);
    await this.enqueuePending(updated.find(e => e.id === eventId));
  }

  async delete(eventId: string): Promise<void> {
    const updated = this.events$.value.filter(evt => evt.id !== eventId);
    await this.persist(updated);
  }

  async toggleAttendance(eventId: string): Promise<void> {
    const target = this.events$.value.find(evt => evt.id === eventId);
    if (!target) return;
    await this.update(eventId, { attending: !target.attending });
  }

  async syncPending(simulateRemote = true): Promise<number> {
    const { value } = await Preferences.get({ key: PENDING_QUEUE_KEY });
    const pending: EventItem[] = value ? JSON.parse(value) : [];
    const status = await Network.getStatus();
    if (!status.connected) {
      return 0;
    }
    if (!simulateRemote) {
      await Preferences.remove({ key: PENDING_QUEUE_KEY });
      return pending.length;
    }
    // pretend to push to backend
    await new Promise(res => setTimeout(res, 400));
    await Preferences.remove({ key: PENDING_QUEUE_KEY });
    return pending.length;
  }

  private async restoreFromStorage(): Promise<void> {
    const { value } = await Preferences.get({ key: EVENTS_KEY });
    const events = value ? JSON.parse(value) as EventItem[] : [];
    this.events$.next(events);
  }

  private async persist(events: EventItem[]): Promise<void> {
    this.events$.next(events);
    await Preferences.set({ key: EVENTS_KEY, value: JSON.stringify(events) });
  }

  private async enqueuePending(event?: EventItem): Promise<void> {
    if (!event) return;
    const { value } = await Preferences.get({ key: PENDING_QUEUE_KEY });
    const pending = value ? JSON.parse(value) as EventItem[] : [];
    pending.push({ ...event, synced: false });
    await Preferences.set({ key: PENDING_QUEUE_KEY, value: JSON.stringify(pending) });
  }

  async hydrateFromRemote(events: EventItem[]): Promise<void> {
    // Reemplaza el estado local con el remoto sin encolar en pendientes
    this.events$.next(events);
    await Preferences.set({ key: EVENTS_KEY, value: JSON.stringify(events) });
    // Vaciar cola pendiente porque el remoto es la verdad
    await Preferences.remove({ key: PENDING_QUEUE_KEY });
  }
}
