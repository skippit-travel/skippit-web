import ScreenSize from 'utils/media-queries';
import { useState, useLayoutEffect } from 'react';

function getScreen(width) {
  if (width === 0) return undefined;
  if (width >= ScreenSize.desktopXLarge.width) return ScreenSize.desktopXLarge;
  if (width >= ScreenSize.desktopLarge.width) return ScreenSize.desktopLarge;
  if (width >= ScreenSize.desktop.width) return ScreenSize.desktop;
  if (width >= ScreenSize.laptop.width) return ScreenSize.laptop;
  if (width >= ScreenSize.tablet.width) return ScreenSize.tablet;
  if (width >= ScreenSize.mobile.width) return ScreenSize.mobile;
  return ScreenSize.mobileSmall;
}

export default function useWindowSize() {
  const [size, setSize] = useState([0, 0]);

  const screen = getScreen(size[0]);

  useLayoutEffect(() => {
    function updateSize() {
      setSize([window.innerWidth, window.innerHeight]);
    }
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return {
    screen,
    width: size[0],
    height: size[1],
    isMobile: !!screen?.check(ScreenSize.mobileSmall, ScreenSize.mobile),
    isTablet: !!screen?.check(ScreenSize.tablet),
    isDesktop: !!screen?.check(ScreenSize.laptop, ScreenSize.desktop, ScreenSize.desktopLarge, ScreenSize.desktopXLarge),
  };
}
