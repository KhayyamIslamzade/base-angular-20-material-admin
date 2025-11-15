import { IUser } from '../../interfaces/IUser';
import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { RoleMapPipe } from './role-map.pipe';

@Pipe({ name: 'userMap' })
@Injectable({
  providedIn: 'root',
})
export class UserMapPipe implements PipeTransform {
  constructor(private roleMapPipe: RoleMapPipe) {}
  transform(data: any): IUser {
    const obj: IUser = {
      id: data.id,
      userName: data.userName,
      email: data.email,
      roles: data.roles?.map((role: any) => this.roleMapPipe.transform(role)),
    };
    return obj;
  }
}
