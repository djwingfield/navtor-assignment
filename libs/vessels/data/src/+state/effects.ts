import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { concatLatestFrom } from '@ngrx/operators';
import { VesselsHttpService } from '../services/vessels-http.service';
import { VesselActions } from './actions';
import { catchError, delay, map, of, switchMap } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectAllVessels, selectVesselState } from './selectors';

@Injectable()
export class VesselEffects {
  store = inject(Store);
  actions$ = inject(Actions);
  vesselsHttpService = inject(VesselsHttpService);

  x = this.actions$.pipe(
    ofType(VesselActions.loadVessels),
    concatLatestFrom(() => this.store.select(selectVesselState))
  );

  loadVessels$ = createEffect(() =>
    this.actions$.pipe(
      ofType(VesselActions.loadVessels),
      concatLatestFrom(() => this.store.select(selectVesselState)),
      switchMap(([action, { vessels, hasLoaded }]) =>
        hasLoaded
          ? of(vessels)
          : this.vesselsHttpService.getVessels().pipe(delay(3000))
      ),
      map((vessels) => VesselActions.loadVesselsSuccess({ vessels })),
      catchError((error) =>
        of(VesselActions.loadVesselsFailure({ error: error.message }))
      )
    )
  );
}
