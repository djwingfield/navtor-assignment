export interface VesselEmission {
  id: number;
  timeSeries: VesselEmissionTimeSeries[];
}

export interface VesselEmissionTimeSeries {
  report_from_utc: string;
  report_to_utc: string;
  co2_emissions: number;
  sox_emissions: number;
  nox_emissions: number;
  ch4_emissions: number;
  pm_emissions: number;
}
