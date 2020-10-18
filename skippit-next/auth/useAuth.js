import { useContext } from 'react';
import JwtContext from 'auth/JwtContext';

export default function useAuth() {
	return useContext(JwtContext);
}