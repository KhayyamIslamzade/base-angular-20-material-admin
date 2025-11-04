/* Translation Module */
import { Provider } from '@angular/core';
import { provideTranslateHttpLoader, TranslateHttpLoader } from '@ngx-translate/http-loader';
export function createTranslateLoader(): Provider[] {
  return provideTranslateHttpLoader({
    prefix: './assets/i18n/',
    suffix: '.json',
    useHttpBackend: true,
  });
}
