import {Routes} from '@angular/router';
import {HomeComponent} from './features/home/home.component';

export const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'about', loadComponent: () => import('./features/about/about.component').then(module => module.AboutComponent)},
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: '**', redirectTo: '/home'},
];
