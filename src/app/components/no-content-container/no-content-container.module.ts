import { SharedModule } from './../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoContentContainerComponent } from './no-content-container.component';

@NgModule({
  declarations: [NoContentContainerComponent],
  imports: [CommonModule, SharedModule],
  exports: [NoContentContainerComponent],
})
export class NoContentContainerModule {}
