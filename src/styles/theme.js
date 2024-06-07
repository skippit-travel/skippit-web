import media from 'utils/media-queries';
import { darken } from 'polished';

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
      contrastText: '#ffffff',
      dark: 'rgb(17,93,86)',
      light: 'rgb(71, 157, 149)',
      main: '#19857b',
    },
    // error: {
    //   main: '#ff1744',
    //   dark: darken(0.05, '#ff1744'),
    // },
    error: {
      main: '#d32f2f',
      light: '#ef5350',
      dark: '#c62828',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9800',
      dark: '#e65100',
    },
    success: {
      main: '#2e7d32',
      light: '#4caf50',
      dark: '#1b5e20',
    },
    background: {
      default: '#fff',
      aside: 'rgb(247, 247, 247)',
    },
    rating: {
      score: '#FFB400',
      totalReviews: '#858585',
    },
  },
  font: {
    size: {
      xxsmall: '10px',
      xsmall: '12px',
      small: '14px',
      medium: '16px',
      large: '20px',
      xlarge: '24px',
      xxlarge: '28px',
      xxxlarge: '32px',
    },
  },
  width: {
    desktop: '1160px',
    desktopLarge: '1350px',
    desktopXLarge: '1940px',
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
    external: props => props.theme.space.small,
  },
  border: {
    color: {
      primary: 'rgb(221, 221, 221)',
    },
    radius: {
      primary: '14px',
      small: '4px',
    },
  },
  media,
};

export default theme;
