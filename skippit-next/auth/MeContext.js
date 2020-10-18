import React from 'react';

export const InitialMe = {
	id: null,
	name: null,
	username: null
}

const MeContext = React.createContext(InitialMe);
export default MeContext;