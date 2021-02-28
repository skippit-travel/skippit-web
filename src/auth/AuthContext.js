import React from 'react';

export const InitialJwt = {
  isAuthenticated: false,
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
  initialized: false,
  jwt: InitialJwt,
  idToken: InitialIdToken,
};

const AuthContext = React.createContext(InitialAuth);
export default AuthContext;
