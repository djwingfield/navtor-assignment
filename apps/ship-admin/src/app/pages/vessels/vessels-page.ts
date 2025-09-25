import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  selectAllVessels,
  selectVesselsError,
  selectVesselsLoading,
  VesselActions,
} from '@navtor-assignment/vessels/data';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, colorSchemeDark, themeQuartz } from 'ag-grid-community';
import { Store } from '@ngrx/store';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-vessels-page',
  imports: [AsyncPipe, AgGridAngular, ProgressSpinnerModule],
  templateUrl: './vessels-page.html',
  styleUrl: './vessels-page.scss',
})
export class VesselsPage {
  private readonly store = inject(Store);

  public readonly loading$ = this.store.select(selectVesselsLoading);
  public readonly vessels$ = this.store.select(selectAllVessels);
  public readonly error$ = this.store.select(selectVesselsError);

  public readonly gridTheme = themeQuartz.withPart(colorSchemeDark);
  public readonly vesselColumns: ColDef[] = [
    { field: 'name' },
    { field: 'mmsi' },
    { field: 'imo' },
    { field: 'companyName' },
    { field: 'startDate', type: 'date' },
    { field: 'active', type: 'boolean' },
    { field: 'vesselType' },
  ];

  constructor() {
    this.store.dispatch(VesselActions.loadVessels());
  }
}
