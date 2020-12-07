import { Globals } from 'utils';

export default class Backend {

	//
	// AUTH
	//
	static FORGOT_PASSWORD															= {url: `${Globals.OAUTH_URL}/forgot`};

	//
	// CMS
	//
	static USERS                                        = {code: "users", url: `${Globals.API_URL}/users`};
	static AREAS                                  			= {url: `${Globals.API_URL}/admin/areas`};
	static AREA_GROUPS                                  = {url: `${Globals.API_URL}/admin/area-groups`};

	//
	// PUBLIC
	//
	static REGISTER                                     = {code: "register", url: `${Globals.OAUTH_URL}/register`};
	static REGISTER_CONFIRM                             = {code: "confirm", url: `${Globals.OAUTH_URL}/confirm`};
	static LOGIN                                        = {code: "login", url: `${Globals.OAUTH_URL}/token`};
	static ME_SETTINGS                                  = {code: "settings", url: `${Globals.API_URL}/me/settings`};
	static ME_NAME                                      = {code: "name", url: `${Globals.API_URL}/me/name`};
	static ME_EMAIL                                     = {code: "email", url: `${Globals.API_URL}/me/email`};
	static ME_PASSWORD                                  = {code: "password", url: `${Globals.API_URL}/me/password`};
	static COMMONS                                      = {code: "commons", url: `${Globals.API_URL}/commons`};
	static COMMONS_AREA_GROUPS                          = {url: `${Globals.API_URL}/commons/area-groups`};
	static LICENCES                                     = {code: "licences", url:`${Globals.API_URL}/commons/licences`};
	static LANGUAGES                                    = {code: "languages", url:`${Globals.API_URL}/commons/languages`};
	static CHARACTERS                                   = {code: "characters", url:`${Globals.API_URL}/commons/characters`};
	static WORKING_AREAS                                = {code: "workingAreas", url:`${Globals.API_URL}/commons/working-areas`};
	static FETCH_BUSINESS_ACCOUNT                       = {code: "fetchBusinessAccount", url: `${Globals.API_URL}/business-account`};
	static BUSINESS_ACCOUNT_BASICS                      = {code: "businessAccountBasics", url:`${Globals.API_URL}/business-account/basics`};
	static BUSINESS_ACCOUNT_PHOTOS                      = {code: "businessAccountPhoto", url:`${Globals.API_URL}/business-account/photos`};
	static BUSINESS_ACCOUNT_CHARACTERISTICS             = {code: "businessAccountCharacteristics", url:`${Globals.API_URL}/business-account/characteristics`};
	static BUSINESS_ACCOUNT_LICENCE                     = {code: "businessAccountLicence", url:`${Globals.API_URL}/business-account/licence`};
	static BUSINESS_ACCOUNT_CHARACTER                   = {code: "businessAccountCharacter", url:`${Globals.API_URL}/business-account/character`};
	static REVIEWS                                      = {code: "reviews", url:`${Globals.API_URL}/reviews`};
	static SEARCH_BUSINESS_ACCOUNTS                     = {url: `${Globals.API_URL}/search/business-accounts`};
	static BOOKINGS                                     = {url: `${Globals.API_URL}/bookings`};

	//
	// Booking
	//
	static AVAILABILITIES                               = {code: "availabilities", url: `${Globals.API_URL}/availabilities`};
	static CHECK_AVAILABILITY														= {url: `${Globals.API_URL}/availability/check`};
	static PAYMENTS_BOOK																= {url: `${Globals.API_URL}/payments/book`};

	//
	// Braintree
	//
	static BRAINTREE_CLIENT_TOKEN												= {url: `${Globals.API_URL}/payments/braintree/client_token`};
	static BRAINTREE_CHECKOUT														= {url: `${Globals.API_URL}/payments/braintree/checkout`};
	static BRAINTREE_CHECKOUT_SETTLE										= {url: `${Globals.API_URL}/payments/braintree/checkout/settle`};
}
