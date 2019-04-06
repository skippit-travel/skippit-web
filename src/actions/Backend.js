import { Globals } from 'utils';

export default class Backend {
	static LOGIN = {code: "login", url: `${Globals.OAUTH_URL}/token`};
	static COMMONS = {code: "commons", url: `${Globals.API_URL}/commons`};
	static LICENCES = {code: "licences", url:`${Globals.API_URL}/commons/licences`};
	static LANGUAGES = {code: "languages", url:`${Globals.API_URL}/commons/languages`};
	static CHARACTERS = {code: "characters", url:`${Globals.API_URL}/commons/characters`};
	static WORKING_AREAS = {code: "workingAreas", url:`${Globals.API_URL}/commons/working-areas`};
	static FETCH_BUSINESS_ACCOUNT = {code: "fetchBusinessAccount", url: `${Globals.API_URL}/business-account`};
	static BUSINESS_ACCOUNT_BASICS = {code: "businessAccountBasics", url:`${Globals.API_URL}/business-account/basics`};
	static BUSINESS_ACCOUNT_PHOTO = {code: "businessAccountPhoto", url:`${Globals.API_URL}/business-account/photo`};
	static BUSINESS_ACCOUNT_CHARACTERISTICS = {code: "businessAccountCharacteristics", url:`${Globals.API_URL}/business-account/characteristics`};
	static BUSINESS_ACCOUNT_LICENCE = {code: "businessAccountLicence", url:`${Globals.API_URL}/business-account/licence`};
	static BUSINESS_ACCOUNT_CHARACTER = {code: "businessAccountCharacter", url:`${Globals.API_URL}/business-account/character`};
	static AVAILABILITIES = {code: "availabilities", url: `${Globals.API_URL}/availabilities`};
}