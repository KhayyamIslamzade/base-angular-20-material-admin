import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { catchError, finalize, map, tap, throwError } from 'rxjs';
import { IFilteredDataResult } from 'src/app/core/interfaces/IFilteredDataResult';
import { IRole } from 'src/app/core/interfaces/IRole';
import { RoleMapPipe } from 'src/app/core/pipes/map-pipes/role-map.pipe';
import { RoleService } from 'src/app/services/api/role.service';
import { UserService } from 'src/app/services/api/user.service';
import { RoleDialogComponent } from './role-dialog/role-dialog.component';
import { PopupService } from 'src/app/services/popup.service';

@Component({
  selector: 'app-role-manager',
  standalone: false,
  templateUrl: './role-manager.component.html',
  styleUrl: './role-manager.component.scss',
})
export class RoleManagerComponent implements OnInit {
  page: number = 0;
  limit: number = 10;
  totalCount: number = 0;
  list: IRole[] = [];
  displayedColumns: string[] = ['id', 'name', 'options'];
  loading: boolean = false;
  constructor(
    private roleService: RoleService,
    private roleMapPipe: RoleMapPipe,
    private popupService: PopupService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fetchRoles().subscribe();
  }

  fetchRoles() {
    this.loading = true;
    return this.getRoles().pipe(
      tap((data) => {
        this.list = data.items;
        this.totalCount = data.totalCount;
      }),
      finalize(() => {
        this.loading = false;
      })
    );
  }

  getRoles() {
    return this.roleService
      .getAll({
        sortParameters: [
          {
            dir: 'asc',
            prop: 'id',
          },
        ],
        page: this.page + 1,
        limit: this.limit,
      })
      .pipe(
        map((response: any) => {
          const result = response.result;
          const totalCount = result.totalCount;

          const data: IRole[] = result.items.map((c: any) => this.roleMapPipe.transform(c));

          return {
            totalCount: totalCount,
            items: data,
          } as IFilteredDataResult<IRole>;
        }),
        catchError((err) => {
          return throwError(() => err);
        }),
        finalize(() => {})
      );
  }

  onAddClick(): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      minWidth: '30%',
      data: {
        mode: 'create',
      },
    });

    dialogRef.componentInstance.onSubmit.subscribe((result) => {
      this.popupService.created();
      this.fetchRoles().subscribe();
      dialogRef.close();
    });
  }

  onEditClick(item: IRole) {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      minWidth: '40%',
      data: {
        mode: 'update',
        roleId: item.id,
      },
    });

    dialogRef.componentInstance.onSubmit.subscribe(() => {
      this.popupService.created();
      this.fetchRoles().subscribe();
      dialogRef.close();
    });
  }

  onDeleteClick(row: IRole) {
    this.popupService.areYouSureAlert((result: any) => {
      //delete all related
      if (result.isConfirmed) {
        this.roleService
          .delete(row.id)
          .pipe(
            tap(() => {
              this.popupService.deleted();
              this.fetchRoles().subscribe();
            }),
            finalize(() => {})
          )
          .subscribe();
      }
    });
  }

  onPageChange(pageInfo: any) {
    const { pageIndex, pageSize } = pageInfo;

    this.limit = pageSize;
    this.page = pageIndex;

    this.fetchRoles().subscribe();
  }
}
