import { red } from '@material-ui/core/colors';
import { mediaQueries } from 'utils';

// Create a theme instance.
const theme = {
  palette: {
    primary: {
      extraLight: '#ddd',
      light: '#69696a',
      main: '#28282a',
      dark: '#1e1e1f',
    },
    secondary: {
      contrastText: '#fff',
      dark: 'rgb(17, 93, 86)',
      light: 'rgb(71, 157, 149)',
      main: '#19857b',
    },
    error: {
      main: red.A400,
    },
    background: {
      default: '#fff',
      aside: 'rgb(247, 247, 247)',
    },
  },
  font: {
    size: {
      medium: '',
      large: '20px',
    },
  },
  width: {
    desktop: '1280px',
  },
  space: {
    xxxlarge: 'calc(4.8vw + 10px)',
    xxlarge: 'calc(3vw + 10px)',
    xlarge: 'calc(2.4vw + 10px)',
    large: 'calc(1.8vw + 10px)',
    medium: 'calc(1.2vw + 10px)',
    small: 'calc(0.6vw + 10px)',
    xsmall: 'calc(0.2vw + 10px)',
    xxsmall: '10px',
    xxxsmall: '5px',
    external: props => props.theme.space.medium,
  },
  border: {
    color: {
      primary: 'rgb(221, 221, 221)',
    },
    radius: {
      primary: '15px',
    },
  },
  breakpoints: { ...mediaQueries },
};

export default theme;
