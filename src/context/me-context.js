import React, { createContext, useContext, useReducer } from 'react';
import jwtDecode from 'jsonwebtoken';

export const initialState = {
	email:'',
	firstName:'',
	lastName:'',
	passwordLastChanged:''
};

const spreadMe = ({user_name, email, firstName, lastName, passwordLastChanged}) => ({
	email:user_name || email || '',
	firstName:firstName || '',
	lastName:lastName || '',
	passwordLastChanged:passwordLastChanged || ''
});

export const reducer = (state, action) => {
	switch (action.type) {
		case 'load': {
			if ( localStorage.jwt ) {
				const jwt = jwtDecode.decode(localStorage.jwt);
				return spreadMe(jwt);
			}
			else return initialState;
		}
		case 'unload': return initialState;
		case 'set': return spreadMe(action);
		default: return state;
	}
};

export const MeContext = createContext();
export const MeProvider = ({reducer, initialState, children}) => (
	<MeContext.Provider value={useReducer(reducer, initialState)}>
		{children}
	</MeContext.Provider>
);

export const useMe = () => useContext(MeContext);