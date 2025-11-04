import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './layout.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidebarModule } from './sidebar/sidebar.module';
import { SharedModule } from '../shared/shared.module';
import { HeaderModule } from './header/header.module';
import { FooterModule } from './footer/footer.module';

@NgModule({
  declarations: [LayoutComponent],
  imports: [
    CommonModule,
    SidebarModule,
    HeaderModule,
    FooterModule,
    MatSidenavModule,
    SharedModule,
  ],
  exports: [LayoutComponent],
})
export class LayoutModule {}
