import Product from 'utils/vars/product';

type Id = number | string;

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
  SETTINGS: '/settings',
  SETTINGS_IMAGE: '/settings/image',
  SETTINGS_PERSONAL: '/settings/personal',
  SETTINGS_LINKED_ACCOUNTS: '/settings/accounts',
  SETTINGS_COMPANIES: '/settings/companies',
  SETTINGS_COMPANIES_ADD: '/settings/companies/add',
  SETTINGS_PAYOUT: '/settings/payout',
  SETTINGS_PAYOUT_ADD: '/settings/payout/add',
  TRIPS: '/trips',
  LEGAL_PRIVACY: '/legal/privacy',
  LEGAL_TERMS: '/legal/terms',
  LEGAL_COOKIES: '/legal/cookies',
  MESSAGES: '/messages',
  BUSINESS_DASHBOARD: '/business/dashboard',
  BUSINESS_MESSAGES: '/business/messages',
  BUSINESS_LISTINGS: '/business/listings',
  BUSINESS_BOOKINGS: '/business/bookings',
  BUSINESS_LISTINGS_SKIPPERS: (id: Id) => `/business/listings/skippers/${id}`,
  BUSINESS_LISTINGS_YACHT: (id: Id) => `/business/listings/yachts/${id}`,
  BUSINESS_LISTINGS_YACHT_PREVIEW: (id: Id) => `/business/listings/yachts/${id}/preview`,
  BUSINESS_YACHT_CONNECTIONS: '/business/yacht-connections',
  LISTING_CREW_FIRST_STEP: (id: Id): string => ROUTES.LISTING_CREW_PERSONAL(id),
  LISTING_CREW_PERSONAL: (id: Id) => `/listing/crew/${id}/personal`,
  LISTING_CREW_PROFILE: (id: Id) => `/listing/crew/${id}/profile`,
  LISTING_CREW_LICENCE: (id: Id) => `/listing/crew/${id}/licence`,
  LISTING_CREW_COMPANY: (id: Id) => `/listing/crew/${id}/company`,
  LISTING_CREW_AVAILABILITY: (id: Id) => `/business/listings/skippers/${id}/availability`,
  LISTING_YACHT: (id: Id) => `/listing/yacht/${id}`,
  LISTING_YACHT_AVAILABILITY: (id: Id) => `/listing/yacht/availability/${id}`,
  SEARCH_SKIPPERS: '/search',
  SEARCH_YACHTS: '/search/yachts',
  SEARCH_BY_PRODUCT: (product: Product): string => {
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
  PROFILES_ID: (id: Id) => `/profiles/${id}`,
  BOOK_SKIPPERS: (id: Id) => `/book/skippers/${id}`,
  BOOK_YACHTS: (id: Id) => `/book/yachts/${id}`,
  BOOK_SUCCESS: '/book/success',
  PAYMENTS_BANK: '/payments/bank',
  ADMIN_PANEL: '/admin',
  CMS_LANGUAGES: '/admin/languages',
  CMS_COUNTRIES: '/admin/countries',
  CMS_PLACES: '/admin/places',
  CMS_QUALIFICATIONS: '/admin/qualifications',
  CMS_TAGS: '/admin/tags',
  CMS_USERS: '/admin/users',
  CMS_EMAIL_TEMPLATES: '/admin/email/templates',
  CMS_EMAIL_TEMPLATES_CREATE: '/admin/email/templates/create',
  CMS_EMAIL_TEMPLATES_TEST: '/admin/email/templates/test',
  CMS_NEWSLETTER: '/admin/newsletter',
  CMS_SETTINGS: '/admin/settings',
  ADMIN_BOOKINGS: '/admin/bookings',
  ADMIN_PAYOUTS: '/admin/payouts',
  ADMIN_PLACE_REVIEWS: '/admin/place-reviews',
  ADMIN_LISTINGS_SKIPPERS: '/admin/listings/skippers',
  ADMIN_YACHT_REVIEWS: '/admin/yacht-reviews',
  ADMIN_YACHT_REVIEW: (id: Id) => `/admin/yacht-reviews/${id}`,
  ADMIN_YACHT_GRANTS: '/admin/yacht-grants',
};

export default ROUTES;
