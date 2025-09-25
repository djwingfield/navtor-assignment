import { Route } from '@angular/router';
import { VesselsPage } from './pages/vessels/vessels-page';
import { EmissionsPage } from './pages/emissions/emissions-page';
import { vesselStoreProviders } from '@navtor-assignment/vessels/data';

export const appRoutes: Route[] = [
  {
    path: '',
    providers: [...vesselStoreProviders],
    children: [
      { path: 'vessels', component: VesselsPage },
      { path: 'emissions', component: EmissionsPage },
    ],
  },
];
