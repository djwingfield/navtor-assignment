import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { SelectModule } from 'primeng/select';
import { FloatLabelModule } from 'primeng/floatlabel';
import {
  selectAllVessels,
  selectVesselsError,
  selectVesselsLoading,
  VesselActions,
} from '@navtor-assignment/vessels/data';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-emissions-page',
  imports: [SelectModule, FloatLabelModule, ReactiveFormsModule, AsyncPipe],
  templateUrl: './emissions-page.html',
  styleUrl: './emissions-page.scss',
})
export class EmissionsPage {
  private readonly store = inject(Store);

  public readonly selectedVessel = new FormControl<string>('');

  public readonly loading$ = this.store.select(selectVesselsLoading);
  public readonly vessels$ = this.store.select(selectAllVessels);
  public readonly error$ = this.store.select(selectVesselsError);

  constructor() {
    this.store.dispatch(VesselActions.loadVessels());
  }
}
