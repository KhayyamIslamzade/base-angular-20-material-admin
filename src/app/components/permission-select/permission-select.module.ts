import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PermissionSelectComponent } from './permission-select.component';
import { FormsModule } from '@angular/forms';
import { MatTreeModule } from '@angular/material/tree';
import { SharedModule } from 'src/app/shared/shared.module';
import { NoContentContainerModule } from '../no-content-container/no-content-container.module';

@NgModule({
  declarations: [PermissionSelectComponent],
  imports: [
    CommonModule,
    MatTreeModule,
    SharedModule,
    FormsModule,
    NoContentContainerModule,
  ],
  exports: [PermissionSelectComponent],
})
export class PermissionSelectModule {}
