import PropTypes from 'prop-types';

const Role = {
  ADMIN: 'role.admin',
  USER: 'role.user',
  BUSINESS: 'role.business',
};

const RoleShape = PropTypes.string.isRequired;

export { RoleShape };
export default Role;
