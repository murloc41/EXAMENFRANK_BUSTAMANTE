import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../services/event.service';
import { GeocodeService, LocationSuggestion } from '../services/geocode.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  form = {
    title: '',
    description: '',
    location: '',
    startDate: '',
    endDate: '',
    isOnline: false
  };

  locationSuggestions: LocationSuggestion[] = [];
  private locationSearch$ = new Subject<string>();

  constructor(
    private readonly eventService: EventService,
    private readonly router: Router,
    private readonly geocode: GeocodeService
  ) {
    this.locationSearch$
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap(query => this.geocode.searchLocations(query))
      )
      .subscribe(results => {
        this.locationSuggestions = results;
      });
  }

  onLocationInput(event: any): void {
    const query = event.target.value;
    if (query && query.length >= 3) {
      this.locationSearch$.next(query);
    } else {
      this.locationSuggestions = [];
    }
  }

  selectLocation(suggestion: LocationSuggestion): void {
    this.form.location = suggestion.display_name;
    this.locationSuggestions = [];
  }

  async save(): Promise<void> {
    if (!this.form.title || !this.form.startDate) {
      alert('Por favor completa el título y la fecha de inicio');
      return;
    }
    await this.eventService.create({
      title: this.form.title,
      description: this.form.description,
      location: this.form.location,
      startDate: this.form.startDate,
      endDate: this.form.endDate,
      isOnline: this.form.isOnline,
      attending: true,
      remindersMinutes: [15]
    });
    alert('Evento creado exitosamente');
    this.form = { title: '', description: '', location: '', startDate: '', endDate: '', isOnline: false };
    await this.router.navigate(['/tabs/eventos']);
  }
}
