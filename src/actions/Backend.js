import { Globals } from 'utils';

export default class Backend {
	static LOGIN = {code: "login", url: `${Globals.OAUTH_URL}/token`};
	static LICENCES = {code: "licences", url:'/api/commons/licences'};
	static LANGUAGES = {code: "languages", url:'/api/commons/languages'};
	static CHARACTERS = {code: "characters", url:'/api/commons/characters'};
	static WORKING_AREAS = {code: "workingAreas", url:'/api/commons/working-areas'};
}