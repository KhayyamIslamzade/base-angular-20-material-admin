import { TranslateService } from '@ngx-translate/core';
import { defaultLang } from './core/constants/config';
import { inject } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

export function appInitializerFactory(translate: TranslateService) {
  return () => {
    console.log('app initiliazer');

    var currentLang = localStorage.getItem('lang');
    if (currentLang == null || currentLang == undefined) {
      currentLang = defaultLang;
      localStorage.setItem('lang', currentLang);
    }
    translate.setFallbackLang(defaultLang);

    translate.use(currentLang);
  };
}
