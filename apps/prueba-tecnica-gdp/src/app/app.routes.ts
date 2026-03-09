import { Route } from '@angular/router';
import { UsersListComponent } from '@nx-workspace/users-lib';

export const appRoutes: Route[] = [
  {
    path: '',
    component: UsersListComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
