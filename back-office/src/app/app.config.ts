import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { KeycloakAuthService } from './core/services/keycloak-auth.service';
registerLocaleData(localeFr);

function initializeKeycloak(auth: KeycloakAuthService): () => Promise<void> {
  return () => auth.initialize();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    { provide: APP_INITIALIZER, useFactory: initializeKeycloak, deps: [KeycloakAuthService], multi: true },
  ],
};
