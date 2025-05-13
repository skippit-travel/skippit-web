import Product from './Product';

type ROUTES_DEF = {
  [K: string]: any;
};

const ROUTES: ROUTES_DEF = {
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
  BUSINESS_LISTINGS_SKIPPERS: (id: number) => `/business/listings/skippers/${id}`,
  LISTING_CREW_FIRST_STEP: (id: number) => ROUTES.LISTING_CREW_PERSONAL(id),
  LISTING_CREW_PERSONAL: (id: number) => `/listing/crew/${id}/personal`,
  LISTING_CREW_PROFILE: (id: number) => `/listing/crew/${id}/profile`,
  LISTING_CREW_LICENCE: (id: number) => `/listing/crew/${id}/licence`,
  LISTING_CREW_COMPANY: (id: number) => `/listing/crew/${id}/company`,
  LISTING_CREW_AVAILABILITY: (id: number) => `/business/listings/skippers/${id}/availability`,
  LISTING_YACHT: (id: number) => `/listing/yacht/${id}`,
  LISTING_YACHT_AVAILABILITY: (id: number) => `/listing/yacht/availability/${id}`,
  //
  // Public
  //
  SEARCH_SKIPPERS: '/search',
  SEARCH_YACHTS: '/search/yachts',
  SEARCH_BY_PRODUCT: (product: Product) => {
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
  PROFILES_ID: (id: number) => `/profiles/${id}`,
  //
  // Book
  //
  BOOK_SKIPPERS: (id: number) => `/book/skippers/${id}`,
  BOOK_YACHTS: (id: number) => `/book/yachts/${id}`,
  BOOK_SUCCESS: '/book/success',
  PAYMENTS_BANK: '/payments/bank',
  //
  // CMS
  //
  ADMIN_PANEL: '/admin',
  CMS_LANGUAGES: '/admin/languages',
  CMS_COUNTRIES: '/admin/countries',
  CMS_REGIONS: '/admin/regions',
  CMS_LOCATIONS: '/admin/locations',
  CMS_AREAS: '/admin/areas',
  CMS_AREA_GROUPS: '/admin/area-groups',
  CMS_QUALIFICATIONS: '/admin/qualifications',
  CMS_TAGS: '/admin/tags',
  CMS_USERS: '/admin/users',
  CMS_EMAIL_TEMPLATES: '/admin/email/templates',
  CMS_EMAIL_TEMPLATES_CREATE: '/admin/email/templates/create',
  CMS_EMAIL_TEMPLATES_TEST: '/admin/email/templates/test',
  CMS_NEWSLETTER: '/admin/newsletter',
  CMS_SETTINGS: '/admin/settings',
  ADMIN_LISTINGS_SKIPPERS: '/admin/listings/skippers',
};

export default ROUTES;
