import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'divisiones', pathMatch: 'full', children: [] },
  { path: 'divisiones/:divisionSlug', pathMatch: 'full', children: [] },
  { path: 'inscripciones', pathMatch: 'full', children: [] },
  { path: 'conocenos', pathMatch: 'full', children: [] },
  { path: '**', children: [] },
];
