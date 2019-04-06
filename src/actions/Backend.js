import { Globals } from 'utils';

export default class Backend {
	static LOGIN = {code: "login", url: `${Globals.OAUTH_URL}/token`};
	static COMMONS = {code: "commons", url: `/api/commons`};
	static LICENCES = {code: "licences", url:'/api/commons/licences'};
	static LANGUAGES = {code: "languages", url:'/api/commons/languages'};
	static CHARACTERS = {code: "characters", url:'/api/commons/characters'};
	static WORKING_AREAS = {code: "workingAreas", url:'/api/commons/working-areas'};
	static FETCH_BUSINESS_ACCOUNT = {code: "fetchBusinessAccount", url: `${Globals.API_URL}/business-account`};
	static BUSINESS_ACCOUNT_BASICS = {code: "businessAccountBasics", url:'/api/business-account/basics'};
	static BUSINESS_ACCOUNT_PHOTO = {code: "businessAccountPhoto", url:'/api/business-account/photo'};
	static BUSINESS_ACCOUNT_CHARACTERISTICS = {code: "businessAccountCharacteristics", url:'/api/business-account/characteristics'};
	static BUSINESS_ACCOUNT_LICENCE = {code: "businessAccountLicence", url:'/api/business-account/licence'};
	static BUSINESS_ACCOUNT_CHARACTER = {code: "businessAccountCharacter", url:'/api/business-account/character'};
}