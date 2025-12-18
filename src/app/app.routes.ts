import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'alumno',
    pathMatch: 'full',
  },
  {
    path: 'alumno',
    loadComponent: () =>
      import('./pages/alumno/alumno.page').then(m => m.AlumnoPage),
  },
];
