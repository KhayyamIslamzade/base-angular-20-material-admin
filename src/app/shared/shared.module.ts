import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { createTranslateLoader } from '../core/i18n/CustomLoader';
import { MaterialModule } from './material.module';

@NgModule({
  declarations: [],
  imports: [
    TranslateModule.forChild({
      loader: createTranslateLoader(),
      isolate: false,
    }),
    MaterialModule,
  ],
  exports: [TranslateModule, MaterialModule],
})
export class SharedModule {}
