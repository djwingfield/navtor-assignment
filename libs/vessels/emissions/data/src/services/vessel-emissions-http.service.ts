import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VesselEmission } from '../types/vessel-emission.dto';

@Injectable({
  providedIn: 'root',
})
export class VesselEmissionsHttpService {
  private http = inject(HttpClient);

  getVesselEmissions(): Observable<VesselEmission[]> {
    return this.http.get<VesselEmission[]>(
      'https://frontendteamfiles.blob.core.windows.net/exercises/emissions.json',
    );
  }
}
