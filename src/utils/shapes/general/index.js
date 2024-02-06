import PropTypes from 'prop-types';

export const RefShape = PropTypes.shape({ current: PropTypes.oneOfType([PropTypes.object, PropTypes.elementType]) });