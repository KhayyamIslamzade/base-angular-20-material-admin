import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { createTranslateLoader } from '../core/i18n/CustomLoader';
import { MaterialModule } from './material.module';
import { HasPermissionDirective } from '../core/directives/hasPermission.directive';

@NgModule({
  declarations: [HasPermissionDirective],
  imports: [
    TranslateModule.forChild({
      loader: createTranslateLoader(),
      isolate: false,
    }),
    MaterialModule,
  ],
  exports: [HasPermissionDirective, TranslateModule, MaterialModule],
})
export class SharedModule {}
