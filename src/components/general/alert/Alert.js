import PropTypes from 'prop-types';
import AlertMUI from '@mui/material/Alert';

const Alert = ({
  severity,
  children,
  className,
}) => (
  <AlertMUI severity={severity} className={className}>
    {children}
  </AlertMUI>
);

Alert.propTypes = {
  severity: PropTypes.oneOf(['error', 'warning', 'info', 'success']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

Alert.defaultProps = {
  severity: 'error',
  className: '',
};

export default Alert;
