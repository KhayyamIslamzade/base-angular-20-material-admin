import { Component } from '@angular/core';
import { map, catchError, throwError, finalize } from 'rxjs';
import { IFilteredDataResult } from 'src/app/core/interfaces/IFilteredDataResult';
import { IUser } from 'src/app/core/interfaces/IUser';
import { UserMapPipe } from 'src/app/core/pipes/map-pipes/user-map.pipe';
import { UserService } from 'src/app/services/api/user.service';

@Component({
  selector: 'app-user-manager',
  standalone: false,
  templateUrl: './user-manager.component.html',
  styleUrl: './user-manager.component.scss',
})
export class UserManagerComponent {
  page: number = 0;
  limit: number = 10;
  constructor(private userService: UserService, private userMapPipe: UserMapPipe) {}
  ngOnInit(): void {
    this.getUsers().subscribe((data) => console.log('Users', data));
  }
  getUsers() {
    return this.userService
      .getAll({
        // ...(this.searchText && { text: this.searchText }),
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
          // this.totalCount = totalCount;

          const data: IUser[] = result.items.map((c: any) => {
            const obj: IUser = this.userMapPipe.transform(c);
            return obj;
          });

          const r: IFilteredDataResult<IUser> = {
            totalCount: totalCount,
            items: data,
          };
          return r;
          // this.list = data;
        }),
        catchError((err) => {
          return throwError(() => err);
        }),
        finalize(() => {
          // this.loading = false;
        })
      );
  }
}
