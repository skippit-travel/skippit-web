import type * as Api from 'utils/shapes/api-types';

const Status = {
  ACTIVE: 'ACTIVE',
  HIDDEN: 'HIDDEN',
  DISABLED: 'DISABLED',
  DELETED: 'DELETED',
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  COMPLETED: 'COMPLETED',
  AVAILABLE: 'AVAILABLE',
  BOOKED: 'BOOKED',
  REJECTED: 'REJECTED',
} as const satisfies Record<string, Api.Status>;
type Status = Api.Status;

export default Status;
