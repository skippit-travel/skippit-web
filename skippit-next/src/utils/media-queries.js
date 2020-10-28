import { css } from 'styled-components';

const sizes = {
  tablet: 600,
  desktop: 960,
  lgdesktop: 1280,
  xldesktop: 1920,
};

// Iterate through the sizes and create a media template
const mediaQueries = Object.keys(sizes)
  .reduce((acc, label) => {
    acc[label] = (...args) => css`
        @media (min-width: ${sizes[label] / 16}em) {
          ${css(...args)}
        }
      `;
    return acc;
  }, {});

export default mediaQueries;
