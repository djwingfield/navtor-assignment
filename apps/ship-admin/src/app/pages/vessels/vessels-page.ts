import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { VesselsHttpService } from '@navtor-assignment/vessels/data';
import { shareReplay } from 'rxjs';

@Component({
  selector: 'app-vessels-page',
  imports: [AsyncPipe],
  templateUrl: './vessels-page.html',
  styleUrl: './vessels-page.scss',
})
export class VesselsPage {
  private readonly vesselsHttpService = inject(VesselsHttpService);
  public readonly vessels$ = this.vesselsHttpService
    .getVessels()
    .pipe(shareReplay(1));
}
