import {ApplicationConfig, provideZoneChangeDetection} from '@angular/core';
import {provideHttpClient} from '@angular/common/http';
import {provideRouter, withInMemoryScrolling} from '@angular/router';
import {routes} from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // zone.js change detection, as the app was built with (zoneless is the default for new v21+ apps)
    provideZoneChangeDetection(),
    provideHttpClient(),
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration: 'enabled'})),
  ],
};
