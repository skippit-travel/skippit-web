import { red } from '@material-ui/core/colors';
import { mediaQueries } from 'utils';

// Create a theme instance.
const theme = {
  palette: {
    primary: {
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
    },
  },
  breakpoints: { ...mediaQueries },
};

export default theme;
