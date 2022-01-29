import { css } from 'styled-components';

export const WindowSize = {
  tablet: 600,
  desktop: 960,
  lgdesktop: 1280,
  xldesktop: 1900,
  xxldesktop: 2000,
};

// Iterate through the sizes and create a media template
const mediaQueries = Object.keys(WindowSize)
  .reduce((acc, label) => {
    acc[label] = (...args) => css`
        @media (min-width: ${WindowSize[label] / 16}em) {
          ${css(...args)}
        }
      `;
    return acc;
  }, {});

export default mediaQueries;
