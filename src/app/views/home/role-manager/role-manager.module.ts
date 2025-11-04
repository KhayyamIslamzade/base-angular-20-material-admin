import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoleManagerRoutingModule } from './role-manager-routing.module';
import { RoleManagerComponent } from './role-manager.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { RoleDialogComponent } from './role-dialog/role-dialog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PermissionSelectModule } from 'src/app/components/permission-select/permission-select.module';

@NgModule({
  declarations: [RoleManagerComponent, RoleDialogComponent],
  imports: [
    CommonModule,
    RoleManagerRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    PermissionSelectModule,
  ],
})
export class RoleManagerModule {}
