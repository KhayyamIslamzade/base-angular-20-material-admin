import { IPermission } from './IPermission';

export interface IPermissionGroup {
  id: string;
  label: string;
  description?: string | null;
  permissions?: IPermission[] | null;
}
