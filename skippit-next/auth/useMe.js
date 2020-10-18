import { useContext } from 'react';
import MeContext from 'auth/MeContext';

export default function useMe() {
	return useContext(MeContext);
}