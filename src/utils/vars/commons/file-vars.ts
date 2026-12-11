import type * as Api from 'utils/shapes/api-types';

export const UploadType = {
  CV: 'CV',
  USER: 'USER',
  GALLERY: 'GALLERY',
  QUALIFICATION: 'QUALIFICATION',
  COMPANY_LOGO: 'COMPANY_LOGO',
} as const satisfies Record<string, Api.UploadType>;
export type UploadType = Api.UploadType;
