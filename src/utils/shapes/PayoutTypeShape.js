import PropTypes from 'prop-types';
import PayoutType from 'utils/vars/PayoutType';

const PayoutTypeShape = PropTypes.oneOf(Object.values(PayoutType));
export default PayoutTypeShape;
