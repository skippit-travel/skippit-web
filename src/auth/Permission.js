import PropTypes from 'prop-types';

const Permission = {
  ADMIN_AUTHORITY: 'ADMIN_AUTHORITY',
  BUSINESS_AUTHORITY: 'BUSINESS_AUTHORITY',
  USER_AUTHORITY: 'USER_AUTHORITY',
};

const PermissionShape = PropTypes.string.isRequired;

export { PermissionShape };
export default Permission;
