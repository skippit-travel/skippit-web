import React from 'react';

export const InitialJwt = {
	isAuthenticated: false,
	accessToken: null,
	expiration: null,
	authorities: []
}

const JwtContext = React.createContext(InitialJwt);
export default JwtContext;