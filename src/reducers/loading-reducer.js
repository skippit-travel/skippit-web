import { ActionTypes } from 'utils';

export function isLoading(state = false, action) {
	switch (action.type) {
		case ActionTypes.IS_LOADING:
			return action.payload;
		default:
			return state;
	}
}