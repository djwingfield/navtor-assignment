import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Nav } from '@navtor-assignment/shared/ui';
import { MenuItem } from 'primeng/api';

@Component({
  imports: [RouterModule, Nav],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  menuItems: MenuItem[] = [
    { label: 'Vessels', routerLink: 'vessels' },
    { label: 'Emissions', routerLink: 'emissions' },
  ];
}
