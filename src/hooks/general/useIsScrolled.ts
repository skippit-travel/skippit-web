import { useState, useEffect, RefObject } from 'react';

const useIsScrolled = (containerRef: RefObject<HTMLElement | null>): boolean => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const container = containerRef?.current;

    if (!container) {
      console.warn('Container reference is undefined or null.');
      return;
    }

    const handleScroll = () => {
      // Check if the container has been scrolled
      setIsScrolled(container.scrollTop > 0);
    };

    // Initial check in case the container is already scrolled
    handleScroll();

    // Attach scroll event listener
    container.addEventListener('scroll', handleScroll);

    // Cleanup event listener on unmount or ref change
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [containerRef]);

  return isScrolled;
};

export default useIsScrolled;
