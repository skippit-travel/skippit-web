import { Globals, Types } from 'utils';
import { axiosGet } from 'actions/axios';

const setLicences = licences => ({ type: Types.SET_LICENCES, payload: licences });
const setLanguages = languages => ({ type: Types.SET_LANGUAGES, payload: languages });
const setCharacters = characters => ({ type: Types.SET_CHARACTERS, payload: characters });
const setWorkingAreas = workingAreas => ({ type: Types.SET_WORKING_AREAS, payload: workingAreas });

export function fetchCommonsLicences() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/licences`, {
			config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
			success: res => dispatch(setLicences(res.data))
		});
	}
}

export function fetchCommonsLanguages() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/languages`, {
			config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
			success: res => dispatch(setLanguages(res.data))
		});
	}
}

export function fetchCommonsCharacters() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/characters`, {
			config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
			success: res => dispatch(setCharacters(res.data))
		});
	}
}

export function fetchCommonsWorkingAreas() {
	return dispatch => {
		axiosGet(`${Globals.API_URL}/commons/working-areas`, {
			config: {headers: {'Authorization': `Bearer ${localStorage.getItem('jwt')}`}},
			success: res => dispatch(setWorkingAreas(res.data))
		});
	}
}