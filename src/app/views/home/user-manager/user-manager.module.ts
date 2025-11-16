import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserManagerComponent } from './user-manager.component';
import { UserManagerRoutingModule } from './user-manager-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserDialogComponent } from './user-dialog/user-dialog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChangePasswordDialogComponent } from './change-password-dialog/change-password-dialog.component';

@NgModule({
  declarations: [UserManagerComponent, UserDialogComponent, ChangePasswordDialogComponent],
  imports: [CommonModule, UserManagerRoutingModule, SharedModule, FormsModule, ReactiveFormsModule],
})
export class UserManagerModule {}
