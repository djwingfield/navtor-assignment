import { createReducer, on } from '@ngrx/store';
import { Vessel } from '../types/vessel.dto';
import { VesselActions } from './actions';

export const VESSELS_FEATURE_KEY = 'vessels';

export interface VesselState {
  vessels: Vessel[];
  selectedVesselId: string | undefined;
  loading: boolean;
  hasLoaded: boolean;
  error: string | undefined;
}

export const initialState: VesselState = {
  vessels: [],
  selectedVesselId: undefined,
  loading: false,
  hasLoaded: false,
  error: undefined,
};

export const vesselReducer = createReducer(
  initialState,

  on(VesselActions.loadVessels, (state) => ({
    ...state,
    loading: true,
    error: undefined,
  })),

  on(VesselActions.loadVesselsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(VesselActions.loadVesselsSuccess, (state, { vessels }) => ({
    ...state,
    loading: false,
    hasLoaded: true,
    vessels,
  })),

  on(VesselActions.selectVessel, (state, { vesselId }) => ({
    ...state,
    selectedVesselId: vesselId,
  }))
);
