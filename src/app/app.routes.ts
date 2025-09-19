import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/timeline',
    pathMatch: 'full',
  },
  {
    path: 'timeline',
    loadComponent: () =>
      import('./features/timeline').then((m) => m.TimelineComponent),
  },
  {
    path: '**',
    redirectTo: '/timeline',
  },
];
