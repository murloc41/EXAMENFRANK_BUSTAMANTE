import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, debounceTime, distinctUntilChanged } from 'rxjs/operators';

export interface LocationSuggestion {
  display_name: string;
  lat: string;
  lon: string;
  address: {
    city?: string;
    country?: string;
    state?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class GeocodeService {
  private readonly apiUrl = 'https://nominatim.openstreetmap.org/search';

  constructor(private readonly http: HttpClient) {}

  searchLocations(query: string): Observable<LocationSuggestion[]> {
    if (!query || query.length < 3) {
      return new Observable(obs => obs.next([]));
    }

    const params = {
      q: query,
      format: 'json',
      addressdetails: '1',
      limit: '5'
    };

    return this.http.get<any[]>(this.apiUrl, { params }).pipe(
      map(results => results.map(r => ({
        display_name: r.display_name,
        lat: r.lat,
        lon: r.lon,
        address: r.address || {}
      })))
    );
  }
}
