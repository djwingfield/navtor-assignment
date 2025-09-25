import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'lib-nav',
  imports: [MenubarModule],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  menuItems: MenuItem[] = [{ label: 'Vessels' }];
}
