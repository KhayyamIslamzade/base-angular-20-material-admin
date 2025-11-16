import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { PermissionGuard } from 'src/app/shared/permission.guard';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: '', redirectTo: 'blank-page', pathMatch: 'full' },
      {
        path: 'blank-page',
        loadChildren: () => import('./blank-page/blank-page.module').then((m) => m.BlankPageModule),
      },
      {
        path: 'user-manager',
        loadChildren: () =>
          import('./user-manager/user-manager.module').then((m) => m.UserManagerModule),
        canActivate: [PermissionGuard],
        data: { permissions: ['user_list'] },
      },
      {
        path: 'role-manager',
        loadChildren: () =>
          import('./role-manager/role-manager.module').then((m) => m.RoleManagerModule),
        canActivate: [PermissionGuard],
        data: { permissions: ['role_list'] },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
