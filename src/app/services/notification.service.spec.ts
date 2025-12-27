import { TestBed } from '@angular/core/testing';
import { NotificationService } from './notification.service';
import { Platform } from '@ionic/angular';

describe('NotificationService', () => {
  let service: NotificationService;
  let platformSpy: jasmine.Spy;

  beforeEach(() => {
    const platformStub = { is: () => false };
    TestBed.configureTestingModule({
      providers: [{ provide: Platform, useValue: platformStub }]
    });
    service = TestBed.inject(NotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should handle non-hybrid platform gracefully', async () => {
    const token = await service.initPush();
    expect(token).toBeUndefined();
  });
});
