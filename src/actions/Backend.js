import { Globals } from 'utils';

export default class Backend {

	//
	// AUTH
	//
  static AUTHENTICATION_TOKEN													= { url: `${Globals.AUTHENTICATION_URL}/token` };
  static AUTHENTICATION_REFRESH 											= { url: `${Globals.AUTHENTICATION_URL}/refresh` };
  static AUTHENTICATION_REVOKE   											= { url: `${Globals.AUTHENTICATION_URL}/revoke` };
  static AUTHENTICATION_REGISTER											= { url: `${Globals.AUTHENTICATION_URL}/register` };
  static AUTHENTICATION_REGISTER_CONFIRM              = { url: `${Globals.AUTHENTICATION_URL}/confirm` };
  static AUTHENTICATION_FORGOT_PASSWORD								= { url: `${Globals.AUTHENTICATION_URL}/forgot` };
  static AUTHENTICATION_FACEBOOK											= { url: `${Globals.AUTHENTICATION_URL}/facebook` };
  static AUTHENTICATION_TWITTER		  									= { url: `${Globals.AUTHENTICATION_URL}/twitter` };
  static AUTHENTICATION_TWITTER_URL  									= { url: `${Globals.AUTHENTICATION_URL}/twitter/url` };
  static AUTHENTICATION_GOOGLE 		  									= { url: `${Globals.AUTHENTICATION_URL}/google` };
  static AUTHENTICATION_GOOGLE_URL	  								= { url: `${Globals.AUTHENTICATION_URL}/google/url` };

	//
	// CMS
	//
  static CMS_NAUSYS_SYNC                              = {url: `${Globals.ADMIN_URL}/nausys/sync`};
	static USERS                              = {code: "users", url: `${Globals.API_URL}/users`};
	static AREAS                                  			= {url: `${Globals.ADMIN_URL}/areas`};
	static AREA_GROUPS                                  = {url: `${Globals.ADMIN_URL}/area-groups`};
	static CMS_QUALIFICATIONS                           = {url: `${Globals.ADMIN_URL}/qualifications`};
	static CMS_LANGUAGES                                = {url: `${Globals.ADMIN_URL}/languages`};
	static CMS_TAGS                                     = {url: `${Globals.ADMIN_URL}/tags`};
	static CMS_EMAIL_EVENTS                             = {url: `${Globals.ADMIN_URL}/email/events`};
	static CMS_EMAIL_TEMPLATES                          = {url: `${Globals.ADMIN_URL}/email/templates`};
	static CMS_EMAIL_TEMPLATES_TEST                     = {url: `${Globals.ADMIN_URL}/email/templates/test`};
	static CMS_PROFILES                                 = {url: `${Globals.ADMIN_URL}/profiles`};

  //
  // COMMONS
  //
  static COMMONS                                      = { url: `${Globals.API_URL}/commons` };
  static COMMONS_LOCALES                              = { url: `${Globals.API_URL}/commons/locales` };
  static COMMONS_AREAS                                = { url: `${Globals.API_URL}/commons/areas` };
  static COMMONS_AREA_GROUPS                          = { url: `${Globals.API_URL}/commons/area-groups` };
  static COMMONS_LANGUAGES                            = { url: `${Globals.API_URL}/commons/languages` };
  static COMMONS_LICENCES                             = { url: `${Globals.API_URL}/commons/licences` };
  static COMMONS_TAGS                                 = { url: `${Globals.API_URL}/commons/tags` };
  static CHARACTERS																		= { url: `${Globals.API_URL}/commons/characters` };
  static WORKING_AREAS																= { url: `${Globals.API_URL}/commons/working-areas` };

  //
  // GENERAL
  //
  static MEDIA          											        = { url: `${Globals.API_URL}/media` };
  static NEWSLETTER	  													      = { url: `${Globals.API_URL}/newsletter` };

  //
  // SETTINGS
  //
  static SETTINGS_IMAGE                               = { url: `${Globals.API_URL}/settings/image` }
  static SETTINGS_PERSONAL                            = { url: `${Globals.API_URL}/settings/personal` };
  static SETTINGS_PERSONAL_NAME                       = { url: `${Globals.API_URL}/settings/personal/name` };
  static SETTINGS_PERSONAL_EMAIL                      = { url: `${Globals.API_URL}/settings/personal/email` };
  static SETTINGS_PERSONAL_PASSWORD                   = { url: `${Globals.API_URL}/settings/personal/password` };
  static SETTINGS_COMPANY_DETAILS                     = { url: `${Globals.API_URL}/settings/company` }
  static SETTINGS_PAYMENTS_PAYOUTS                    = { url: `${Globals.API_URL}/settings/payments/payouts` };

  //
  // BUSINESS
  //
  // Profile Listing
  static BUSINESS_LISTING_PROFILE								      = { url: `${Globals.API_URL}/business/listing/profile` }
  static BUSINESS_LISTING_PROFILE_TEASER				      = { url: `${Globals.API_URL}/business/listing/profile/teaser` }
  static BUSINESS_LISTING_PROFILE_QUALIFICATIONS			= { url: `${Globals.API_URL}/business/listing/profile/qualifications` }
  static BUSINESS_LISTING_PROFILE_STATUS  						= { url: `${Globals.API_URL}/business/listing/profile/status` }
  static BUSINESS_LISTING_PROFILE_BIO 							  = { url: `${Globals.API_URL}/business/listing/profile/bio` }
  static BUSINESS_LISTING_PROFILE_LANGUAGES						= { url: `${Globals.API_URL}/business/listing/profile/languages` }
  static BUSINESS_LISTING_PROFILE_WORKING_AREAS 	    = { url: `${Globals.API_URL}/business/listing/profile/areas` }
  static BUSINESS_LISTING_PROFILE_TAGS           		  = { url: `${Globals.API_URL}/business/listing/profile/tags` }
  static BUSINESS_LISTING_PROFILE_PHONE          			= { url: `${Globals.API_URL}/business/listing/profile/phone` }
  static BUSINESS_LISTING_PROFILE_BIRTH         			= { url: `${Globals.API_URL}/business/listing/profile/birth` }
  static AVAILABILITIES                                = { url: `${Globals.API_URL}/availabilities` };

  //
  // PUBLIC
  //
  static SEARCH_PROFILES											       = {url: `${Globals.API_URL}/search/profiles`};
  static SEARCH_YACHTS											          = {url: `${Globals.API_URL}/search/yachts`};
  static PROFILES                                     = {url: `${Globals.API_URL}/profiles`};
  static YACHTS                                       = {url: `${Globals.API_URL}/yachts`};
  static PROFILES_USER_INFO                                       = id => ({url: `${Globals.API_URL}/profiles/${id}/user-info`});
  static REVIEWS																			= {url: `${Globals.API_URL}/reviews`};
  static BOOKINGS																			= {url: `${Globals.API_URL}/bookings`};
	//
	// Booking
	//
  static PUBLIC_AVAILABILITY                          = {url: `${Globals.API_URL}/availability`};
	static CHECK_AVAILABILITY														= {url: `${Globals.API_URL}/availability/check`};
	static PAYMENTS_BOOK																= {url: `${Globals.API_URL}/payments/book`};

	//
	// Braintree
	//
	static BRAINTREE_CLIENT_TOKEN												= {url: `${Globals.API_URL}/payments/braintree/client_token`};
	static BRAINTREE_CHECKOUT														= {url: `${Globals.API_URL}/payments/braintree/checkout`};
	static BRAINTREE_CHECKOUT_SETTLE										= {url: `${Globals.API_URL}/payments/braintree/checkout/settle`};
}
