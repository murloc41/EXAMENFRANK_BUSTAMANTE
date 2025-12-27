import { Injectable, NgZone } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Firestore, collection, collectionData, doc, setDoc } from '@angular/fire/firestore';
import { filter, switchMap } from 'rxjs/operators';
import { onAuthStateChanged, User } from 'firebase/auth';
import { EventService } from './event.service';
import { EventItem } from '../models/event.model';
import { Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RealtimeSyncService {
  private sub?: Subscription;
  private uploading = false;

  constructor(
    private readonly auth: Auth,
    private readonly db: Firestore,
    private readonly events: EventService,
    private readonly zone: NgZone
  ) {}

  start(): void {
    // Escucha cambios de autenticación y arranca sincronización
    onAuthStateChanged(this.auth, (user) => {
      if (user) {
        this.listenRemote(user);
        this.mirrorLocalToRemote(user);
      } else {
        this.cleanup();
      }
    });
  }

  private listenRemote(user: User): void {
    const colRef = collection(this.db, `users/${user.uid}/events`);
    this.sub = collectionData(colRef, { idField: 'id' }).subscribe(async (items: any[]) => {
      // Evitar bucles cuando nosotros mismos subimos
      if (this.uploading) return;
      const mapped: EventItem[] = (items || []).map((e: any) => ({
        id: e.id,
        title: e.title,
        description: e.description || '',
        location: e.location || '',
        startDate: e.startDate,
        endDate: e.endDate,
        isOnline: !!e.isOnline,
        remindersMinutes: e.remindersMinutes || [15],
        tags: e.tags || [],
        organizerId: e.organizerId || user.uid,
        attending: !!e.attending,
        synced: true,
        createdAt: e.createdAt || new Date().toISOString(),
        updatedAt: e.updatedAt || new Date().toISOString()
      }));
      await this.events.hydrateFromRemote(mapped);
    });
  }

  private mirrorLocalToRemote(user: User): void {
    const colPath = `users/${user.uid}/events`;
    this.events.events.subscribe(async (list: EventItem[]) => {
      try {
        this.uploading = true;
        for (const e of list) {
          const ref = doc(this.db, `${colPath}/${e.id}`);
          await setDoc(ref, e, { merge: true });
        }
      } finally {
        this.uploading = false;
      }
    });
  }

  private cleanup(): void {
    this.sub?.unsubscribe();
    this.sub = undefined;
  }
}
