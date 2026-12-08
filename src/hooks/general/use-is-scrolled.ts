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
      setIsScrolled(container.scrollTop > 0);
    };

    handleScroll();

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [containerRef]);

  return isScrolled;
};

export default useIsScrolled;
