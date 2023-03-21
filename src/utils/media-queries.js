import { css } from 'styled-components';

export class ScreenSize {
  static mobileSmall = new ScreenSize(320);
  static mobile = new ScreenSize(576);
  static tablet = new ScreenSize(768);
  static laptop = new ScreenSize(992);
  static desktop = new ScreenSize(1200);
  static desktopLarge = new ScreenSize(1400);
  static desktopXLarge = new ScreenSize(2000);

  constructor(width) {
    this.width = width;
  }

  check(...screens) {
    return screens.includes(this);
  }
}

// Iterate through the sizes and create a media template
const media = Object.keys(ScreenSize)
  .reduce((acc, key) => {
    acc[key] = (...args) => css`
        @media (min-width: ${ScreenSize[key].width}px) {
          ${css(...args)}
        }
      `;
    return acc;
  }, {});

export default media;
