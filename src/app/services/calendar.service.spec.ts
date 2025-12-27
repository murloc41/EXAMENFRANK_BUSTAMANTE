import { TestBed } from '@angular/core/testing';
import { CalendarService } from './calendar.service';

describe('CalendarService', () => {
  let service: CalendarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalendarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('imports events from ICS', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      'UID:abc123',
      'DTSTART:20251231T150000Z',
      'DTEND:20251231T160000Z',
      'SUMMARY:Prueba',
      'DESCRIPTION:Demo',
      'LOCATION:Online',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');
    const events = service.importFromIcs(ics);
    expect(events.length).toBe(1);
    expect(events[0].title).toBe('Prueba');
    expect(new Date(events[0].startDate).toISOString()).toBe('2025-12-31T15:00:00.000Z');
  });
});
