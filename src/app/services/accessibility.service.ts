import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AccessibilityService {
  private highContrast = false;
  private largeText = false;

  constructor() {
    this.loadPreferences();
  }

  private loadPreferences(): void {
    this.highContrast = localStorage.getItem('a11y_highcontrast') === 'true';
    this.largeText = localStorage.getItem('a11y_largetext') === 'true';
    this.applyTheme(this.highContrast, this.largeText);
  }

  toggleHighContrast(): void {
    this.highContrast = !this.highContrast;
    localStorage.setItem('a11y_highcontrast', this.highContrast.toString());
    this.applyTheme(this.highContrast, this.largeText);
  }

  toggleLargeText(): void {
    this.largeText = !this.largeText;
    localStorage.setItem('a11y_largetext', this.largeText.toString());
    this.applyTheme(this.highContrast, this.largeText);
  }

  private applyTheme(hc: boolean, lt: boolean): void {
    const root = document.documentElement;
    if (hc) {
      root.style.setProperty('--color-text', '#000000');
      root.style.setProperty('--color-background', '#ffffff');
      root.style.setProperty('--color-primary', '#000000');
      // Ionic-specific high-contrast hints
      root.style.setProperty('--ion-text-color', '#000');
      root.style.setProperty('--ion-background-color', '#fff');
    } else {
      root.style.removeProperty('--color-text');
      root.style.removeProperty('--color-background');
      root.style.removeProperty('--color-primary');
      root.style.removeProperty('--ion-text-color');
      root.style.removeProperty('--ion-background-color');
    }

    if (lt) {
      root.style.setProperty('--font-size', '18px');
      root.style.setProperty('--line-height', '1.8');
      root.style.setProperty('--ion-font-size', '18px');
    } else {
      root.style.removeProperty('--font-size');
      root.style.removeProperty('--line-height');
      root.style.removeProperty('--ion-font-size');
    }
  }

  get isHighContrast(): boolean {
    return this.highContrast;
  }

  get isLargeText(): boolean {
    return this.largeText;
  }
}
