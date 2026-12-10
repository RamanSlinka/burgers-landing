import {ApplicationConfig, provideZoneChangeDetection} from '@angular/core';
import {provideHttpClient} from '@angular/common/http';
import {provideRouter, withInMemoryScrolling} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // the app relies on zone.js; without this provider v21+ runs zoneless
    provideZoneChangeDetection(),
    provideHttpClient(),
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration: 'enabled'})),
  ],
};
