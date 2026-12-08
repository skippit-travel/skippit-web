import type { AxiosRequestConfig } from 'axios';
import backendClient from 'actions/backend-client';

type QueryValue = string | number | boolean | null | undefined;
export type Query = Record<string, QueryValue | QueryValue[]>;
export type ApiKey = string | readonly [string, Query];
type Id = string | number;

export type Page<T> = {
  content: T[];
  page: { size: number; number: number; totalElements: number; totalPages: number };
};

const api = {
  get: <T>(path: string, query?: Query, config?: AxiosRequestConfig) => backendClient.get<T>(path, { ...config, params: query }),
  post: <T>(path: string, data?: unknown, config?: AxiosRequestConfig) => backendClient.post<T>(path, data, config),
  put: <T>(path: string, data?: unknown, config?: AxiosRequestConfig) => backendClient.put<T>(path, data, config),
  del: <T>(path: string, query?: Query, config?: AxiosRequestConfig) => backendClient.delete<T>(path, { ...config, params: query }),
};

export default api;

export async function fetcher<T>(key: ApiKey): Promise<T> {
  const [path, query] = typeof key === 'string' ? [key] : key;
  const res = await api.get<T>(path, query);
  return res.data;
}

const admin = '/api/admin';
const skipper = (id: Id) => `/api/business/listings/skippers/${id}`;

export const paths = {
  authToken: '/authentication/token',
  authRefresh: '/authentication/refresh',
  authRevoke: '/authentication/revoke',
  authRegister: '/authentication/register',
  authConfirm: '/authentication/confirm',
  authForgot: '/authentication/forgot',
  authFacebook: '/authentication/facebook',
  authTwitter: '/authentication/twitter',
  authTwitterUrl: '/authentication/twitter/url',
  authGoogle: '/authentication/google',
  authGoogleUrl: '/authentication/google/url',

  adminNausysSync: `${admin}/nausys/sync`,
  adminNausysSyncType: (type: string) => `${admin}/nausys/sync/${type}`,
  adminNausysAvailabilities: `${admin}/nausys/availabilities`,
  adminNausysLocations: `${admin}/nausys/locations`,
  adminCountries: `${admin}/countries`,
  adminCountry: (id: Id) => `${admin}/countries/${id}`,
  adminRegions: `${admin}/regions`,
  adminRegion: (id: Id) => `${admin}/regions/${id}`,
  adminLocations: `${admin}/locations`,
  adminLocation: (id: Id) => `${admin}/locations/${id}`,
  adminSettings: `${admin}/settings`,
  adminAreas: `${admin}/areas`,
  adminAreaGroups: `${admin}/area-groups`,
  adminQualifications: `${admin}/qualifications`,
  adminLanguages: `${admin}/languages`,
  adminTags: `${admin}/tags`,
  adminUsers: `${admin}/users`,
  adminEmailEvents: `${admin}/email/events`,
  adminEmailTemplates: `${admin}/email/templates`,
  adminEmailTemplate: (id: Id) => `${admin}/email/templates/${id}`,
  adminEmailTemplatesTest: `${admin}/email/templates/test`,
  adminListingsSkippers: `${admin}/listings/skippers`,
  adminListingsSkipper: (id: Id) => `${admin}/listings/skippers/${id}`,

  users: '/api/users',
  commons: '/api/commons',
  commonsLocales: '/api/commons/locales',
  commonsCountries: '/api/commons/countries',
  commonsLocations: '/api/commons/locations',
  commonsAreaGroups: '/api/commons/area-groups',
  commonsLanguages: '/api/commons/languages',
  media: '/api/media',
  newsletter: '/api/newsletter',

  settingsImage: '/api/settings/image',
  settingsPersonal: '/api/settings/personal',
  settingsPersonalName: '/api/settings/personal/name',
  settingsPersonalEmail: '/api/settings/personal/email',
  settingsPersonalPassword: '/api/settings/personal/password',
  settingsPayouts: '/api/settings/payouts',
  settingsPayout: (id: Id) => `/api/settings/payouts/${id}`,
  companies: '/api/companies',
  company: (id: Id) => `/api/companies/${id}`,
  companyName: (id: Id) => `/api/companies/${id}/name`,
  companyLogo: (id?: Id) => (id ? `/api/companies/${id}/logo` : '/api/companies/logo'),

  businessSkippers: '/api/business/listings/skippers',
  businessSkipper: skipper,
  businessSkipperStatus: (id: Id) => `${skipper(id)}/status`,
  businessSkipperName: (id: Id) => `${skipper(id)}/name`,
  businessSkipperBio: (id: Id) => `${skipper(id)}/bio`,
  businessSkipperLanguages: (id: Id) => `${skipper(id)}/languages`,
  businessSkipperRegions: (id: Id) => `${skipper(id)}/regions`,
  businessSkipperPhone: (id: Id) => `${skipper(id)}/phone`,
  businessSkipperBirth: (id: Id) => `${skipper(id)}/birth`,
  businessSkipperQualifications: (id: Id) => `${skipper(id)}/qualifications`,
  businessSkipperQualification: (id: Id, qualificationId: Id) => `${skipper(id)}/qualifications/${qualificationId}`,
  businessSkipperAvailability: (id: Id) => `${skipper(id)}/availability`,
  businessSkipperAvailabilityDates: (id: Id) => `${skipper(id)}/availability/dates`,

  searchCrew: '/api/search/crew',
  searchYachts: '/api/search/yachts',
  productCrew: (id: Id) => `/api/product/crew/${id}`,
  productCrewMeInfo: (id: Id) => `/api/product/crew/${id}/me-info`,
  productYacht: (id: Id) => `/api/product/yachts/${id}`,
  availability: '/api/availability',
  availabilityCheck: (id: Id) => `/api/availability/check/${id}`,

  bookings: '/api/bookings',
  booking: (id: Id) => `/api/bookings/${id}`,
  bookingsOverview: '/api/bookings/overview',
  bookingMeInfo: (id: Id) => `/api/bookings/${id}/me-info`,
  bookingApprove: (id: Id) => `/api/bookings/${id}/approve`,
  bookingReject: (id: Id) => `/api/bookings/${id}/reject`,
  bookingCancel: (id: Id) => `/api/bookings/${id}/cancel`,
  userBookings: '/api/user/bookings',
  businessBookings: '/api/business/bookings',
  businessBooking: (id: Id) => `/api/business/bookings/${id}`,

  conversations: '/api/conversations',
  conversation: (id: Id) => `/api/conversations/${id}`,
  conversationRead: (id: Id) => `/api/conversations/${id}/read`,
  conversationMessages: (id: Id) => `/api/conversations/${id}/messages`,

  braintreeClientToken: '/api/payments/braintree/client_token',
  braintreeCheckout: '/api/payments/braintree/checkout',
};
