import PropTypes from 'prop-types';
import AlertMUI from '@material-ui/core/Alert';

const Alert = ({
  severity,
  children,
}) => (
  <AlertMUI severity={severity}>
    {children}
  </AlertMUI>
);

Alert.propTypes = {
  severity: PropTypes.oneOf(['error', 'warning', 'info', 'success']),
  children: PropTypes.node.isRequired,
};

Alert.defaultProps = {
  severity: 'error',
};

export default Alert;
