import type * as Api from 'utils/shapes/api-types';

const LicenceType = {
  SAILBOAT: 'SAILBOAT',
  POWERBOAT: 'POWERBOAT',
} as const satisfies Record<string, Api.LicenceType>;
type LicenceType = Api.LicenceType;

export default LicenceType;
