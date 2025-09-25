import { EnvironmentProviders } from '@angular/core';
import { provideState } from '@ngrx/store';
import { vesselReducer, VESSELS_FEATURE_KEY } from './reducers';
import { provideEffects } from '@ngrx/effects';
import { VesselEffects } from './effects';

export const vesselStoreProviders: EnvironmentProviders[] = [
  provideState(VESSELS_FEATURE_KEY, vesselReducer),
  provideEffects(VesselEffects),
];
