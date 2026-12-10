import {Routes} from '@angular/router';
import {HomeComponent} from './home/home.component';

export const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'about', loadComponent: () => import('./about/about.component').then(module => module.AboutComponent)},
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  // GitHub Pages serves the app for any 404, so unknown URLs must not end up on a blank page
  {path: '**', redirectTo: '/home'},
];
