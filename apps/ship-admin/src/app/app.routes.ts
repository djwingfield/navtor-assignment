import { Route } from '@angular/router';
import { VesselsPage } from './pages/vessels/vessels-page';
import { EmissionsPage } from './pages/emissions/emissions-page';

export const appRoutes: Route[] = [
  { path: 'vessels', component: VesselsPage },
  { path: 'emissions', component: EmissionsPage },
];
