import { createFeatureSelector, createSelector } from '@ngrx/store';
import { VesselState } from './reducers';

export const selectVesselState = createFeatureSelector<VesselState>('vessels');

export const selectAllVessels = createSelector(
  selectVesselState,
  ({ vessels }) => vessels
);

export const selectVesselsLoading = createSelector(
  selectVesselState,
  ({ loading }) => loading
);

export const selectVesselsError = createSelector(
  selectVesselState,
  ({ error }) => error
);

export const selectSelectedVessel = createSelector(
  selectVesselState,
  ({ vessels, selectedVesselId }) =>
    vessels.find((vessel) => vessel.id === selectedVesselId)
);
