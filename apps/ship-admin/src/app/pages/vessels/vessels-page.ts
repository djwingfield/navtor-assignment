import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { VesselsHttpService } from '@navtor-assignment/vessels/data';
import { shareReplay } from 'rxjs';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, colorSchemeDark, themeQuartz } from 'ag-grid-community';

@Component({
  selector: 'app-vessels-page',
  imports: [AsyncPipe, AgGridAngular],
  templateUrl: './vessels-page.html',
  styleUrl: './vessels-page.scss',
})
export class VesselsPage {
  private readonly vesselsHttpService = inject(VesselsHttpService);
  public readonly vessels$ = this.vesselsHttpService
    .getVessels()
    .pipe(shareReplay(1));
  public readonly gridTheme = themeQuartz.withPart(colorSchemeDark);

  vesselColumns: ColDef[] = [
    { field: 'name' },
    { field: 'type' },
    { field: 'length' },
    { field: 'width' },
    { field: 'flag' },
    { field: 'built' },
    { field: 'deadweight' },
    { field: 'gross_tonnage' },
  ];
}
