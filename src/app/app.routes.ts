import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'divisiones', pathMatch: 'full', children: [] },
  {
    path: 'divisiones/:divisionSlug',
    children: [
      { path: '', pathMatch: 'full', children: [] },
      { path: 'clasificacion', pathMatch: 'full', children: [] },
      { path: 'estadisticas', pathMatch: 'full', children: [] },
      { path: 'equipos', pathMatch: 'full', children: [] },
      { path: 'calendario', pathMatch: 'full', children: [] },
    ],
  },
  { path: 'inscripciones', pathMatch: 'full', children: [] },
  { path: 'conocenos', pathMatch: 'full', children: [] },
  { path: '**', children: [] },
];
