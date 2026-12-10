import {Routes} from '@angular/router';
import {HomeComponent} from './home/home.component';

export const routes: Routes = [
  {path: 'home', component: HomeComponent},
  // loaded on first visit, so the about page stays out of the main bundle
  {path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent)},
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  // unknown addresses (mistyped links, GitHub Pages 404) open the home page instead of a blank screen
  {path: '**', redirectTo: '/home'},
];
