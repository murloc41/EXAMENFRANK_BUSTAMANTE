import { TestBed } from '@angular/core/testing';
import { AccessibilityService } from './accessibility.service';

describe('AccessibilityService', () => {
  let service: AccessibilityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccessibilityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should toggle high contrast', () => {
    const initial = service.isHighContrast;
    service.toggleHighContrast();
    expect(service.isHighContrast).toBe(!initial);
  });

  it('should toggle large text', () => {
    const initial = service.isLargeText;
    service.toggleLargeText();
    expect(service.isLargeText).toBe(!initial);
  });
});
