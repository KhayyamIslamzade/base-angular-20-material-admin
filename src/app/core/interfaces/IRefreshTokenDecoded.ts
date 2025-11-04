export interface IRefreshTokenDecoded {
  expireDate: string;
  permissions: string[];
  [key: string]: any; // optional, if there might be more properties
}
