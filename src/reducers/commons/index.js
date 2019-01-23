import { ActionTypes } from 'utils';

export function businessAccountTypes(state = [], action) {
	switch (action.type) {
		case ActionTypes.SET_BUSINESS_ACCOUNT_TYPES:
			return action.payload;
		default:
			return state;
	}
}

export function licences(state = [], action) {
	switch (action.type) {
		case ActionTypes.SET_LICENCES:
			return action.payload;
		default:
			return state;
	}
}

export function languages(state = [], action) {
	switch (action.type) {
		case ActionTypes.SET_LANGUAGES:
			return action.payload;
		default:
			return state;
	}
}

export function characters(state = [], action) {
	switch (action.type) {
		case ActionTypes.SET_CHARACTERS:
			return action.payload;
		default:
			return state;
	}
}

export function workingAreas(state = [], action) {
	switch (action.type) {
		case ActionTypes.SET_WORKING_AREAS:
			return action.payload;
		default:
			return state;
	}
}