import Product from './Product';

const ROUTES = {
  HOME: '/',
  AUTH_LOGIN: '/auth/login',
  AUTH_FORGOT: '/auth/forgot',
  AUTH_REGISTER: {
    user: '/auth/register/user',
    skipper: '/auth/register/skipper',
  },
  REGISTER_PHOTO: '/register/photo',
  REGISTER_SKIPPER: '/auth/register/skipper',
  //
  // User
  //
  SETTINGS: '/settings',
  SETTINGS_IMAGE: '/settings/image',
  SETTINGS_PERSONAL: '/settings/personal',
  SETTINGS_LINKED_ACCOUNTS: '/settings/accounts',
  SETTINGS_COMPANIES: '/settings/companies',
  SETTINGS_COMPANIES_ADD: '/settings/companies/add',
  SETTINGS_PAYOUT: '/settings/payout',
  SETTINGS_PAYOUT_ADD: '/settings/payout/add',
  TRIPS: '/trips',
  MESSAGES: '/messages',
  //
  // Business
  //
  BUSINESS_DASHBOARD: '/business/dashboard',
  BUSINESS_MESSAGES: '/business/messages',
  BUSINESS_LISTINGS: '/business/listings',
  BUSINESS_BOOKINGS: '/business/bookings',
  BUSINESS_LISTINGS_SKIPPERS: id => `/business/listings/skippers/${id}`,
  LISTING_CREW_FIRST_STEP: id => ROUTES.LISTING_CREW_PERSONAL(id),
  LISTING_CREW_PERSONAL: id => `/listing/crew/${id}/personal`,
  LISTING_CREW_PROFILE: id => `/listing/crew/${id}/profile`,
  LISTING_CREW_LICENCE: id => `/listing/crew/${id}/licence`,
  LISTING_CREW_COMPANY: id => `/listing/crew/${id}/company`,
  LISTING_CREW_AVAILABILITY: id => `/business/listings/skippers/${id}/availability`,
  LISTING_YACHT: id => `/listing/yacht/${id}`,
  LISTING_YACHT_AVAILABILITY: id => `/listing/yacht/availability/${id}`,
  //
  // Public
  //
  SEARCH_SKIPPERS: '/search',
  SEARCH_YACHTS: '/search/yachts',
  SEARCH_BY_PRODUCT: product => {
    switch (product) {
      case Product.SKIPPER:
        return ROUTES.SEARCH_SKIPPERS;
      case Product.YACHT:
        return ROUTES.SEARCH_YACHTS;
      default:
        return ROUTES.SEARCH_SKIPPERS;
    }
  },
  YACHTS: '/yachts',
  PROFILES: '/profiles',
  PROFILES_ID: id => `/profiles/${id}`,
  //
  // Book
  //
  BOOK_SKIPPERS: id => `/book/skippers/${id}`,
  BOOK_YACHTS: id => `/book/yachts/${id}`,
  BOOK_SUCCESS: '/book/success',
  PAYMENTS_BANK: '/payments/bank',
  //
  // CMS
  //
  CMS_LANGUAGES: '/cms/languages',
  CMS_COUNTRIES: '/cms/countries',
  CMS_REGIONS: '/cms/regions',
  CMS_LOCATIONS: '/cms/locations',
  CMS_AREAS: '/cms/areas',
  CMS_AREA_GROUPS: '/cms/area-groups',
  CMS_QUALIFICATIONS: '/cms/qualifications',
  CMS_TAGS: '/cms/tags',
  CMS_USERS: '/cms/users',
  CMS_EMAIL_TEMPLATES: '/cms/email/templates',
  CMS_EMAIL_TEMPLATES_CREATE: '/cms/email/templates/create',
  CMS_EMAIL_TEMPLATES_TEST: '/cms/email/templates/test',
  CMS_NEWSLETTER: '/cms/newsletter',
  CMS_SETTINGS: '/cms/settings',
  ADMIN_LISTINGS_SKIPPERS: '/cms/listings/skippers',
};

export default ROUTES;
