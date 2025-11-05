import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { map, catchError, throwError, finalize, tap } from 'rxjs';
import { IFilteredDataResult } from 'src/app/core/interfaces/IFilteredDataResult';
import { IRole } from 'src/app/core/interfaces/IRole';
import { IUser } from 'src/app/core/interfaces/IUser';
import { UserMapPipe } from 'src/app/core/pipes/map-pipes/user-map.pipe';
import { UserService } from 'src/app/services/api/user.service';
import { PopupService } from 'src/app/services/popup.service';
import { RoleDialogComponent } from '../role-manager/role-dialog/role-dialog.component';

@Component({
  selector: 'app-user-manager',
  standalone: false,
  templateUrl: './user-manager.component.html',
  styleUrl: './user-manager.component.scss',
})
export class UserManagerComponent {
  page: number = 0;
  limit: number = 10;
  totalCount: number = 0;
  list: IUser[] = [];
  displayedColumns: string[] = ['id', 'userName', 'email', 'options'];
  loading: boolean = false;
  constructor(
    private userService: UserService,
    private userMapPipe: UserMapPipe,
    private popupService: PopupService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fetchUsers().subscribe();
  }

  fetchUsers() {
    this.loading = true;
    return this.getUsers().pipe(
      tap((data) => {
        this.list = data.items;
        console.log('🚀 ~ UserManagerComponent ~ fetchUsers ~ this.list:', this.list);
        this.totalCount = data.totalCount;
      }),
      finalize(() => {
        this.loading = false;
      })
    );
  }

  getUsers() {
    return this.userService
      .getAll({
        page: this.page + 1,
        limit: this.limit,
      })
      .pipe(
        map((response: any) => {
          const result = response.result;
          const totalCount = result.totalCount;

          const data: IUser[] = result.items.map((c: any) => this.userMapPipe.transform(c));

          return {
            totalCount: totalCount,
            items: data,
          } as IFilteredDataResult<IUser>;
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
      this.fetchUsers().subscribe();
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
      this.fetchUsers().subscribe();
      dialogRef.close();
    });
  }

  onDeleteClick(row: IRole) {
    this.popupService.areYouSureAlert((result: any) => {
      //delete all related
      if (result.isConfirmed) {
        this.userService
          .delete(row.id)
          .pipe(
            tap(() => {
              this.popupService.deleted();
              this.fetchUsers().subscribe();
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

    this.fetchUsers().subscribe();
  }
}
