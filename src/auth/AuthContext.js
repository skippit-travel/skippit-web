import React from 'react';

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
  initialized: false,
  jwt: InitialJwt,
  idToken: InitialIdToken,
  isPrivatePath: false,
};

const AuthContext = React.createContext(InitialAuth);
export default AuthContext;
