import { ElementType } from 'react';
import { capitalize } from '@mui/material/utils';
import MuiTypography from '@mui/material/Typography';
import { TypographyProps } from '@mui/material/Typography/Typography';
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

type Props = TypographyProps & {
  marked?: 'center' | 'left';
}

const Typography = ({
  marked,
  variant = 'body1',
  className,
  component,
  gutterBottom,
  children,
  color,
  ...other
}: Props) => (
  <MuiTypography
    variant={variant}
    variantMapping={variantMapping}
    color={color}
    gutterBottom={gutterBottom}
    component={component as ElementType}
    className={`${styles.typography} ${className}`}
    {...other}
  >
    {children}
    {marked ? (
      <span className={`marked${capitalize(variant) + capitalize(marked)} ${styles.marked}`} />
    ) : null}
  </MuiTypography>
);

export default Typography;
