import { Component } from '@angular/core';
import { UsersListComponent } from '@nx-workspace/users-lib';

@Component({
  imports: [ UsersListComponent ],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'prueba-tecnica-gdp';
}
