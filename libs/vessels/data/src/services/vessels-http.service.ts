import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Vessel, VesselDto } from '../types/vessel.dto';

@Injectable({
  providedIn: 'root',
})
export class VesselsHttpService {
  private http = inject(HttpClient);

  getVessels(): Observable<Vessel[]> {
    return this.http
      .get<VesselDto[]>(
        'https://frontendteamfiles.blob.core.windows.net/exercises/vessels.json'
      )
      .pipe(
        map((vessels) =>
          vessels.map(({ startDate, ...vessel }) => ({
            ...vessel,
            startDate: new Date(startDate),
          }))
        )
      );
  }
}
