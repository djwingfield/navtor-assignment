import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { TestComponent } from '@navtor-assignment/shared/ui';

@Component({
  selector: 'app-nav',
  imports: [MenubarModule, TestComponent],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {
  menuItems: MenuItem[] = [{ label: 'Vessels' }];
}
