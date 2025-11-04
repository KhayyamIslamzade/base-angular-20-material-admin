import { IUser } from '../../interfaces/IUser';
import { Injectable, Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'userMap' })
@Injectable({
  providedIn: 'root',
})
export class UserMapPipe implements PipeTransform {
  constructor() {}
  transform(data: any): IUser {
    const obj: IUser = {
      id: data.id,
      userName: data.userName,
      // name: data.name,
      // surname: data.surname,
      // fullName: data.fullName,
      email: data.email,
    };
    return obj;
  }
}
