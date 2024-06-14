import PropTypes from 'prop-types';

const RefShape = PropTypes.oneOfType([
  PropTypes.func,
  PropTypes.shape({ current: PropTypes.instanceOf(typeof Element === 'undefined' ? function(){} : Element) })
]);

export default RefShape;
