import { Component, computed, effect, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { SelectModule } from 'primeng/select';
import { FloatLabelModule } from 'primeng/floatlabel';
import {
  selectAllVessels,
  selectSelectedVessel,
  selectVesselsLoading,
  Vessel,
  VesselActions,
} from '@navtor-assignment/vessels/data';
import { emissionsResource } from '@navtor-assignment/vessels/emissions/data';
import { HighchartsChartComponent } from 'highcharts-angular';

@Component({
  selector: 'app-emissions-page',
  imports: [
    SelectModule,
    FloatLabelModule,
    ReactiveFormsModule,
    HighchartsChartComponent,
  ],
  templateUrl: './emissions-page.html',
  styleUrl: './emissions-page.scss',
})
export class EmissionsPage {
  private readonly store = inject(Store);

  public readonly selectedVesselControl = new FormControl<Vessel | undefined>(
    undefined
  );

  private readonly isLoadingVessels = toSignal(
    this.store.select(selectVesselsLoading)
  );
  private readonly vessels = toSignal(this.store.select(selectAllVessels));
  private readonly selectedVessel = toSignal(
    this.store.select(selectSelectedVessel)
  );

  private readonly emissionsResource = emissionsResource();
  private readonly isLoadingEmissions = computed(() =>
    this.emissionsResource.isLoading()
  );

  public readonly isLoading = computed(
    () => this.isLoadingVessels() || this.isLoadingEmissions()
  );

  public readonly availableVessels = computed(() => {
    const emissions = this.emissionsResource.value();
    const vessels = this.vessels();

    return emissions && vessels
      ? vessels.filter((vessel) =>
          emissions.map((emission) => emission.id).includes(vessel.id)
        )
      : [];
  });

  public readonly selectedEmission = computed(() => {
    const emissions = this.emissionsResource.value();
    const selectedVessel = this.selectedVessel();
    return emissions && selectedVessel
      ? emissions.find((emission) => emission.id === selectedVessel.id)
      : undefined;
  });

  public readonly chartOptions = computed<Highcharts.Options>(() => {
    const selectedEmission = this.selectedEmission();

    return {
      title: {
        text: `${this.selectedVessel()?.name} Emissions`,
        align: 'center',
      },
      xAxis: {
        type: 'datetime',
        title: {
          text: 'Date',
        },
      },
      yAxis: {
        min: 0,
      },
      legend: {
        layout: 'horizontal',
        align: 'center',
        verticalAlign: 'bottom',
      },
      series: !selectedEmission
        ? undefined
        : [
            {
              name: 'CO2',
              type: 'spline',
              data: selectedEmission.timeSeries.map(
                ({ report_to_utc, co2_emissions }) => [
                  report_to_utc,
                  co2_emissions,
                ]
              ),
            },
            {
              name: 'SOx',
              type: 'spline',
              data: selectedEmission.timeSeries.map(
                ({ report_to_utc, sox_emissions }) => [
                  report_to_utc,
                  sox_emissions,
                ]
              ),
            },
            {
              name: 'NOx',
              type: 'spline',
              data: selectedEmission.timeSeries.map(
                ({ report_to_utc, nox_emissions }) => [
                  report_to_utc,
                  nox_emissions,
                ]
              ),
            },
            {
              name: 'PM',
              type: 'spline',
              data: selectedEmission.timeSeries.map(
                ({ report_to_utc, pm_emissions }) => [
                  report_to_utc,
                  pm_emissions,
                ]
              ),
            },
            {
              name: 'CH4',
              type: 'spline',
              data: selectedEmission.timeSeries.map(
                ({ report_to_utc, ch4_emissions }) => [
                  report_to_utc,
                  ch4_emissions,
                ]
              ),
            },
          ],
    };
  });

  constructor() {
    this.store.dispatch(VesselActions.loadVessels());

    effect(() =>
      this.isLoading()
        ? this.selectedVesselControl.disable()
        : this.selectedVesselControl.enable()
    );

    this.selectedVesselControl.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((vessel) =>
        this.store.dispatch(
          vessel
            ? VesselActions.selectVessel({ vesselId: vessel.id })
            : VesselActions.clearSelectedVessel()
        )
      );
  }
}
