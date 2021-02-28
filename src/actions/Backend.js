import { Globals } from 'utils';

export default class Backend {

	//
	// AUTH
	//
  static REGISTER																			= { url: `${Globals.OAUTH_URL}/register` };
  static REGISTER_CONFIRM															= { url: `${Globals.OAUTH_URL}/confirm` };
  static TOKEN																				= { url: `${Globals.OAUTH_URL}/token` };
  static TOKEN_REVOKE 																= { url: `${Globals.OAUTH_URL}/token/revoke` };
  static FORGOT_PASSWORD															= { url: `${Globals.OAUTH_URL}/forgot` };

	//
	// CMS
	//
	static USERS                                        = {code: "users", url: `${Globals.API_URL}/users`};
	static AREAS                                  			= {url: `${Globals.API_URL}/admin/areas`};
	static AREA_GROUPS                                  = {url: `${Globals.API_URL}/admin/area-groups`};

  //
  // COMMONS
  //
  static COMMONS                                      = {code: "commons", url: `${Globals.API_URL}/commons`};
  static COMMONS_AREA_GROUPS                          = {code: "area-groups", url: `${Globals.API_URL}/commons/area-groups`};
  static COMMONS_LANGUAGES                            = {code: "languages", url:`${Globals.API_URL}/commons/languages`};
  static LICENCES                                     = {code: "licences", url:`${Globals.API_URL}/commons/licences`};
  static CHARACTERS																		= {code: "characters", url:`${Globals.API_URL}/commons/characters`};
  static WORKING_AREAS																= {code: "workingAreas", url:`${Globals.API_URL}/commons/working-areas`};

  //
  // SETTINGS
  //
  static SETTINGS_PAYMENTS_PAYOUTS                    = { url: `${Globals.API_URL}/settings/payments/payouts` };

  //
  // BUSINESS
  //
  // Profile Listing
  static BUSINESS_LISTING_PROFILE											= { url: `${Globals.API_URL}/business/listing/profile` }
  static UPLOAD_PHOTOS          											= { url: `${Globals.API_URL}/upload/photos` };

  //
  // PUBLIC
  //
  static ME_SETTINGS                                  = {code: "settings", url: `${Globals.API_URL}/me/settings`};
  static ME_NAME                                      = {code: "name", url: `${Globals.API_URL}/me/name`};
  static ME_EMAIL                                     = {code: "email", url: `${Globals.API_URL}/me/email`};
  static ME_PASSWORD                                  = {code: "password", url: `${Globals.API_URL}/me/password`};
  static REVIEWS																			= {code: "reviews", url:`${Globals.API_URL}/reviews`};
  static SEARCH_BUSINESS_ACCOUNTS											= {url: `${Globals.API_URL}/search/business-accounts`};
  static BOOKINGS																			= {url: `${Globals.API_URL}/bookings`};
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
