import { useMemo, useState, useLayoutEffect } from 'react';
import { ScreenSize } from 'utils/media-queries';

export default function useWindowSize() {
  const [size, setSize] = useState([0, 0]);

  const screen = useMemo(() => {
    if (size[0] === 0) return undefined;
    if (size[0] >= ScreenSize.desktopXLarge.width) return ScreenSize.desktopXLarge;
    if (size[0] >= ScreenSize.desktopLarge.width) return ScreenSize.desktopLarge;
    if (size[0] >= ScreenSize.desktop.width) return ScreenSize.desktop;
    if (size[0] >= ScreenSize.laptop.width) return ScreenSize.laptop;
    if (size[0] >= ScreenSize.tablet.width) return ScreenSize.tablet;
    if (size[0] >= ScreenSize.mobile.width) return ScreenSize.mobile;
    return ScreenSize.mobileSmall;
  }, [size]);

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
  }
  // return size;
}
