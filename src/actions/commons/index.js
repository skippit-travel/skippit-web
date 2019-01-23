import { Globals, AuthUtils, ActionTypes } from 'utils';
import { axiosGet } from 'actions/axios';

const setBusinessAccountTypes = types => ({ type: ActionTypes.SET_BUSINESS_ACCOUNT_TYPES, payload: types });
const setLicences = licences => ({ type: ActionTypes.SET_LICENCES, payload: licences });
const setLanguages = languages => ({ type: ActionTypes.SET_LANGUAGES, payload: languages });
const setCharacters = characters => ({ type: ActionTypes.SET_CHARACTERS, payload: characters });
const setWorkingAreas = workingAreas => ({ type: ActionTypes.SET_WORKING_AREAS, payload: workingAreas });

export function fetchCommonsBusinessAccountTypes() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/business-account-types`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => dispatch(setBusinessAccountTypes(res.data))
		});
	}
}

export function fetchCommonsLicences() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/licences`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => dispatch(setLicences(res.data))
		});
	}
}

export function fetchCommonsLanguages() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/languages`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => dispatch(setLanguages(res.data))
		});
	}
}

export function fetchCommonsCharacters() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/characters`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => dispatch(setCharacters(res.data))
		});
	}
}

export function fetchCommonsWorkingAreas() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/working-areas`, {
			config: AuthUtils.getAxiosAuthConfig(),
			success: res => dispatch(setWorkingAreas(res.data))
		});
	}
}