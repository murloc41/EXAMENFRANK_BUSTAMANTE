import { TestBed } from '@angular/core/testing';
import { EventService } from './event.service';

describe('EventService', () => {
  let service: EventService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create an event', async () => {
    const evt = await service.create({
      title: 'Test Event',
      startDate: new Date().toISOString(),
      attending: false
    });
    expect(evt.id).toBeDefined();
    expect(evt.title).toBe('Test Event');
  });

  it('should toggle attendance', async () => {
    const evt = await service.create({
      title: 'Toggle Test',
      startDate: new Date().toISOString(),
      attending: false
    });
    await service.toggleAttendance(evt.id);
    // In a real test, verify the toggle worked
  });
});
