import { createAction, createFeature, props } from '@ngrx/store';
import { Vessel } from '../types/vessel.dto';

export const VesselActions = {
  loadVessels: createAction('[Vessel Load vessels'),
  loadVesselsSuccess: createAction(
    '[Vessel] Load vessels success',
    props<{ vessels: Vessel[] }>(),
  ),
  loadVesselsFailure: createAction(
    '[Vessel] Load vessels failure',
    props<{ error: string }>(),
  ),

  selectVessel: createAction(
    '[Vessel] Select vessel',
    props<{ vesselId: number | undefined }>(),
  ),

  clearSelectedVessel: createAction('[Vessel] Clear selected vessel'),
};
