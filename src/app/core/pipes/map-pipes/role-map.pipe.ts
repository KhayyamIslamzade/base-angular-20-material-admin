import { IRole } from '../../interfaces/IRole';
import { Injectable, Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'roleMap' })
@Injectable({
  providedIn: 'root',
})
export class roleMapPipe implements PipeTransform {
  constructor() {}
  transform(data: any): IRole {
    const obj: IRole = {
      id: data.id,
      name: data.name,
      description: data.description,
      permissionKeywords: data.permissionKeywords,
    };
    return obj;
  }
}
