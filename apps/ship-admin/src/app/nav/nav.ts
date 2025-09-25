import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-nav',
  imports: [MenubarModule],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav {}
