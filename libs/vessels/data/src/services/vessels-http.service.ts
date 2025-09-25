import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vessel } from '../types/vessel.dto';

@Injectable({
  providedIn: 'root',
})
export class VesselsHttpService {
  private http = inject(HttpClient);

  getVessels(): Observable<Vessel[]> {
    return this.http.get<Vessel[]>(
      'https://frontendteamfiles.blob.core.windows.net/exercises/vessels.json'
    );
  }
}
