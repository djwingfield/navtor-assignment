import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Nav } from '@navtor-assignment/shared/ui';

@Component({
  imports: [RouterModule, Nav],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'ship-admin';
}
