export interface IToken {
  aud: string;
  exp: number;
  name: string;
  nameIdentifier: string;
  iss: string;
  jti: string;
  permissions: string[];
}
