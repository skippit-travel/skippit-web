import PropTypes from 'prop-types';
import { capitalize } from '@mui/material/utils';
import MuiTypography from '@mui/material/Typography';
import styles from 'components/general/typography/Typography.module.scss';

const variantMapping = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  subtitle1: 'h3',
};

const Typography = ({ children, marked = false, variant, className, ...other }) => (
  <MuiTypography
    variant={variant}
    variantMapping={variantMapping}
    className={`${styles.typography} ${className}`}
    {...other}
  >
    {children}
    {marked ? (
      <span className={`marked${capitalize(variant) + capitalize(marked)} ${styles.marked}`} />
    ) : null}
  </MuiTypography>
);

Typography.propTypes = {
  children: PropTypes.node,
  marked: PropTypes.oneOf([false, 'center', 'left']),
  variant: PropTypes.string,
  className: PropTypes.string
};

export default Typography;
