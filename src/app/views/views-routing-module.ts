import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../shared/auth.guard';
import { AuthRedirectGuard } from '../shared/auth-redirect.guard';

const routes: Routes = [
  {
    path: 'panel/auth',
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
    canActivate: [AuthRedirectGuard],
    canActivateChild: [AuthRedirectGuard],
  },
  {
    path: 'panel',
    loadChildren: () => import('./home/home.module').then((m) => m.HomeModule),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
  },
  {
    path: '',
    redirectTo: 'panel/auth',
    pathMatch: 'full',
  },
  { path: '**', redirectTo: `panel/auth` },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ViewsRoutingModule {}
