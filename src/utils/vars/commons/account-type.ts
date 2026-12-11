import type * as Api from 'utils/shapes/api-types';

const AccountType = {
  SKIPPER: 'SKIPPER',
  DECKHAND: 'DECKHAND',
  HOSTESS: 'HOSTESS',
  COOK: 'COOK',
  CLIENT: 'CLIENT',
  OTHER: 'OTHER',
} as const satisfies Record<string, Api.CrewType>;
type AccountType = Api.CrewType;

export const AccountTypeBusinessOptions = [
  { label: AccountType.SKIPPER, value: AccountType.SKIPPER },
  { label: AccountType.DECKHAND, value: AccountType.DECKHAND },
  { label: AccountType.HOSTESS, value: AccountType.HOSTESS },
  { label: AccountType.COOK, value: AccountType.COOK },
  { label: AccountType.OTHER, value: AccountType.OTHER },
];

export default AccountType;
