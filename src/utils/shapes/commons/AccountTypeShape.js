import PropTypes from 'prop-types';
import AccountType from 'utils/vars/commons/AccountType';

const AccountTypeShape = PropTypes.oneOf(Object.values(AccountType));
export default AccountTypeShape;
