import React from 'react';

export const InitialIdToken = {
	id: null,
	name: null,
	username: null
}

const IdTokenContext = React.createContext(InitialIdToken);
export default IdTokenContext;