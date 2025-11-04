import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserManagerComponent } from './user-manager.component';
import { UserManagerRoutingModule } from './user-manager-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [UserManagerComponent],
  imports: [CommonModule, UserManagerRoutingModule, SharedModule],
})
export class UserManagerModule {}
