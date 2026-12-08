import React from 'react';

const InitialJwt = {
  accessToken: null,
  expiration: null,
  authorities: [],
};
const InitialIdToken = {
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
