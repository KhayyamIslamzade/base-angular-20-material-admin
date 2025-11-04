import {
  inject,
  NgModule,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { appInitializerFactory } from './app.initializer';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { createTranslateLoader } from './core/i18n/CustomLoader';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { APIInterceptor } from './APIInterceptor';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    TranslateModule.forRoot({
      loader: createTranslateLoader(),
      isolate: false,
    }),
    ToastrModule.forRoot({
      positionClass: 'toast-bottom-right',
      maxOpened: 3,
      timeOut: 3000,
    }),
  ],
  providers: [
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      return appInitializerFactory(translate)();
    }),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: APIInterceptor,
      multi: true,
    },
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App],
})
export class AppModule {}
