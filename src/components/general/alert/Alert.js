import AlertMUI from '@material-ui/lab/Alert';
import PropTypes from 'prop-types';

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
};

Alert.defaultProps = {
  severity: 'error',
};

export default Alert;
