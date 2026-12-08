enum AccountType {
  SKIPPER = 'SKIPPER',
  DECKHAND = 'DECKHAND',
  HOSTESS = 'HOSTESS',
  COOK = 'COOK',
  CLIENT = 'CLIENT',
  OTHER = 'OTHER',
}

export const AccountTypeBusinessOptions = [
  { label: AccountType.SKIPPER, value: AccountType.SKIPPER },
  { label: AccountType.DECKHAND, value: AccountType.DECKHAND },
  { label: AccountType.HOSTESS, value: AccountType.HOSTESS },
  { label: AccountType.COOK, value: AccountType.COOK },
  { label: AccountType.OTHER, value: AccountType.OTHER },
];

export default AccountType;
