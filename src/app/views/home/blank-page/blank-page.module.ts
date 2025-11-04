import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlankPageRoutingModule } from './blank-page-routing.module';
import { BlankPageComponent } from './blank-page.component';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [BlankPageComponent],
  imports: [CommonModule, BlankPageRoutingModule, SharedModule],
})
export class BlankPageModule {}
