import PropTypes from 'prop-types';
import { capitalize } from '@mui/material/utils';
import MuiTypography from '@mui/material/Typography';
import styled from 'styled-components';

const TypographySC = styled(MuiTypography)`
  color: ${props => props.theme.palette.primary.main};
  &.MuiTypography-h3 {
    font-weight: 500;
    font-size: ${props => props.theme.font.size.large};
  }
  &.MuiTypography-h4 {
    font-weight: 500;
    font-size: ${props => props.theme.font.size.medium};
  }
  &.MuiTypography-h6 {
    font-weight: 500;
    font-size: ${props => props.theme.font.size.small};
  }
  span {
    margin: 0 auto;
  }
  .markedH2Center {
    height: 4px;
    width: 73px;
    display: block;
    background-color: ${props => props.theme.palette.secondary.main};
  }
  .markedH3Center {
    height: 4px;
    width: 55px;
    display: block;
    background-color: ${props => props.theme.palette.secondary.main};
  }
  .markedH4Center {
    height: 4px;
    width: 55px;
    display: block;
    background-color: ${props => props.theme.palette.secondary.main};
  }
  .markedH6Left {
    height: 2px;
    width: 28px;
    display: block;
    background-color: currentColor;
  }
`;

const variantMapping = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  subtitle1: 'h3',
};

function Typography(props) {
  const {
    children, classes, marked = false, variant, ...other
  } = props;

  return (
    <TypographySC variantMapping={variantMapping} variant={variant} {...other}>
      {children}
      {marked ? (
        <span className={`marked${capitalize(variant) + capitalize(marked)}`} />
      ) : null}
    </TypographySC>
  );
}

Typography.propTypes = {
  children: PropTypes.node,
  classes: PropTypes.object,
  marked: PropTypes.oneOf([false, 'center', 'left']),
  variant: PropTypes.string,
};

export default Typography;
