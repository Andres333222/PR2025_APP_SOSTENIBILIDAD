import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { Resolver } from './resolver'; 
import { JwtInterceptor } from './shared/helpers/jwt.interceptor';
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module } from "ng-recaptcha";
import { environment } from '../../src/environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true })
      , provideRouter(routes)
      ,provideHttpClient(
        // DI-based interceptors must be explicitly enabled.
        withInterceptorsFromDi(),
      )
      ,{provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true}
      ,{ provide: RECAPTCHA_V3_SITE_KEY, useValue: environment.recaptcha.siteKey }
      ,{ provide: 'googleTagManagerId',  useValue: environment.googleTagManager.code}
      ,Resolver
      
    ]
};
