import { resource } from '@angular/core';
import { VesselEmission } from '../types/vessel-emission.dto';

export const emissionsResource = () =>
  resource({
    loader: () => fetchEmissions(),
  });

async function fetchEmissions(): Promise<VesselEmission[]> {
  const response = await fetch(
    'https://frontendteamfiles.blob.core.windows.net/exercises/emissions.json',
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch emissions data: ${response.status} ${response.statusText}`,
    );
  }

  const data: VesselEmission[] = await response.json();
  return data;
}
