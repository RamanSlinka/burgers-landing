import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import {ReactiveFormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import {RouterModule} from "@angular/router";
import {TranslatePipe} from "./i18n/translate.pipe";
import {LanguageSwitchComponent} from "./language-switch/language-switch.component";

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    TranslatePipe,
    LanguageSwitchComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot([
      {path: 'home', component: HomeComponent},
      {path: 'about', component: AboutComponent},
      {path: '', redirectTo: '/home', pathMatch: 'full'},
      // unknown addresses (mistyped links, GitHub Pages 404) open the home page instead of a blank screen
      {path: '**', redirectTo: '/home'},
    ], {scrollPositionRestoration: 'enabled'}),
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
