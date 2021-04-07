import PropTypes from 'prop-types';

const Permission = {
  USER: 'USER_AUTHORITY',
  ADMIN: 'ADMIN_AUTHORITY',
  BUSINESS: 'BUSINESS_AUTHORITY',
};

const PermissionShape = PropTypes.string.isRequired;

export { PermissionShape };
export default Permission;
