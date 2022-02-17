import React from 'react';
import AuthStatus from 'auth/AuthStatus';

export const InitialJwt = {
  accessToken: null,
  expiration: null,
  authorities: [],
};
export const InitialIdToken = {
  id: null,
  name: null,
  username: null,
};
export const InitialAuth = {
  status: AuthStatus.NOT_AUTHENTICATED,
  initialized: false,
  jwt: InitialJwt,
  idToken: InitialIdToken,
};

const AuthContext = React.createContext(InitialAuth);
export default AuthContext;
