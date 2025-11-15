import { IRole } from './IRole';

export interface IUser {
  id: string;
  userName: string;
  email: string;
  roles?: IRole[];
}
