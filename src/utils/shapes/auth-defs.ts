export type JwtDef = {
  accessToken: string,
  expiration: string,
  authorities: string[],
};

export type IdTokenDef = {
  id: number,
  name: string,
  username: string,
  initialized: boolean,
};

export type AuthContextDef = {
  initialized: boolean,
  jwt: JwtDef,
  idToken: IdTokenDef,
  isPrivatePath: false,
};