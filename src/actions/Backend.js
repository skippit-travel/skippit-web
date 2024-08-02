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
  static ADMIN_SKIPPIT_SETTINGS                       = {url: `${Globals.ADMIN_URL}/settings`};
	static USERS                                        = {url: `${Globals.API_URL}/users`};
	static AREAS                                  			= {url: `${Globals.ADMIN_URL}/areas`};
	static AREA_GROUPS                                  = {url: `${Globals.ADMIN_URL}/area-groups`};
	static CMS_QUALIFICATIONS                           = {url: `${Globals.ADMIN_URL}/qualifications`};
	static CMS_LANGUAGES                                = {url: `${Globals.ADMIN_URL}/languages`};
	static CMS_TAGS                                     = {url: `${Globals.ADMIN_URL}/tags`};
	static CMS_EMAIL_EVENTS                             = {url: `${Globals.ADMIN_URL}/email/events`};
	static CMS_EMAIL_TEMPLATES                          = {url: `${Globals.ADMIN_URL}/email/templates`};
	static CMS_EMAIL_TEMPLATES_TEST                     = {url: `${Globals.ADMIN_URL}/email/templates/test`};
	static CMS_CREW                                     = {url: `${Globals.ADMIN_URL}/crew`};
  static ADMIN_LISTINGS_SKIPPERS                      = ({url: `${Globals.ADMIN_URL}/listings/skippers`});
  static ADMIN_LISTINGS_SKIPPERS_ID                              = id => ({url: `${Globals.ADMIN_URL}/listings/skippers/${id}`});

  //
  // COMMONS
  //
  static COMMONS                                      = { url: `${Globals.API_URL}/commons` };
  static COMMONS_LOCALES                              = { url: `${Globals.API_URL}/commons/locales` };
  static COMMONS_COUNTRIES                            = { url: `${Globals.API_URL}/commons/countries` };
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
  static COMPANIES                                    = { url: `${Globals.API_URL}/companies` }
  static COMPANIES_NAME                                          = id => ({ url: `${Globals.API_URL}/companies/${id}/name` });
  static COMPANY_LOGO                                            = id => ({ url: !id ? `${Globals.API_URL}/companies/logo` : `${Globals.API_URL}/companies/${id}/logo` });
  static SETTINGS_PAYMENTS_PAYOUTS                    = { url: `${Globals.API_URL}/settings/payouts` };

  //
  // BUSINESS
  //
  // Crew Listing
  static BUSINESS_LISTINGS_SKIPPERS								  = { url: `${Globals.API_URL}/business/listings/skippers` }
  static BUSINESS_LISTINGS_SKIPPERS_ID								          = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}` })
  static BUSINESS_LISTINGS_SKIPPERS_STATUS					            = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/status` })
  static BUSINESS_LISTINGS_SKIPPERS_BIO 						            = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/bio` })
  static BUSINESS_LISTINGS_SKIPPERS_LANGUAGES						        = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/languages` })
  static BUSINESS_LISTINGS_SKIPPERS_WORKING_AREAS 	            = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/areas` })
  static BUSINESS_LISTINGS_SKIPPERS_TAGS           		          = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/tags` })
  static BUSINESS_LISTINGS_SKIPPERS_PHONE          			        = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/phone` })
  static BUSINESS_LISTINGS_SKIPPERS_BIRTH         			        = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/birth` })
  static BUSINESS_LISTINGS_SKIPPERS_QUALIFICATIONS			        = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/qualifications` })

  //
  // PUBLIC
  //
  static SEARCH_CREW											          = {url: `${Globals.API_URL}/search/crew`};
  static SEARCH_YACHTS											        = {url: `${Globals.API_URL}/search/yachts`};
  static PRODUCT_CREW                                = {url: `${Globals.API_URL}/product/crew`};
  static PRODUCT_YACHTS                              = {url: `${Globals.API_URL}/product/yachts`};
  static PRODUCT_CREW_ME_INFO                                   = id => ({ url: `${Globals.API_URL}/product/crew/${id}/me-info` });
  static REVIEWS																		= {url: `${Globals.API_URL}/reviews`};
  //
  // Availability
  //
  static AVAILABILITY                                = {url: `${Globals.API_URL}/availability`};
  static AVAILABILITY_CHECK													= {url: `${Globals.API_URL}/availability/check`};
  static BUSINESS_AVAILABILITY                                  = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/availability` });
  static BUSINESS_AVAILABILITY_DATES                            = id => ({ url: `${Globals.API_URL}/business/listings/skippers/${id}/availability/dates` });
	//
	// Bookings
	//
  static BOOKINGS																		= {url: `${Globals.API_URL}/bookings`};
	static BOOKINGS_OVERVIEW													= {url: `${Globals.API_URL}/bookings/overview`};
  static BOOKINGS_ME_INFO                                       = id => ({ url: `${Globals.API_URL}/bookings/${id}/me-info` });
  static BOOKINGS_APPROVE                                       = id => ({ url: `${Globals.API_URL}/bookings/${id}/approve` });
  static BOOKINGS_REJECT                                        = id => ({ url: `${Globals.API_URL}/bookings/${id}/reject` });
  static BOOKINGS_CANCEL                                        = id => ({ url: `${Globals.API_URL}/bookings/${id}/cancel` });
  static USER_BOOKINGS															= { url: `${Globals.API_URL}/user/bookings`};
  static BUSINESS_BOOKINGS                           = { url: `${Globals.API_URL}/business/bookings` };
  //
  // Messaging
  //
  static CONVERSATIONS                               = {url: `${Globals.API_URL}/conversations`};
  static CONVERSATIONS_READ                                      = id => ({url: `${Globals.API_URL}/conversations/${id}/read`});
  static CONVERSATIONS_MESSAGES                                  = id => ({ url: `${Globals.API_URL}/conversations/${id}/messages` });
	//
	// Braintree
	//
	static BRAINTREE_CLIENT_TOKEN												= {url: `${Globals.API_URL}/payments/braintree/client_token`};
	static BRAINTREE_CHECKOUT														= {url: `${Globals.API_URL}/payments/braintree/checkout`};
	static BRAINTREE_CHECKOUT_SETTLE										= {url: `${Globals.API_URL}/payments/braintree/checkout/settle`};
}
