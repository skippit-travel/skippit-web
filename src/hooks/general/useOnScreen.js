import { useRef, useCallback } from 'react';

const useOnScreen = (callback, { root = null, rootMargin = '0px', threshold = 0 } = {}) => {
  const observerRef = useRef(null);

  return useCallback(
    node => {
      if (!node || !callback) return;

      const intersectionOptions = { root, rootMargin, threshold };

      function intersectionCallback([entry]) {
        if (entry.isIntersecting) {
          observerRef.current?.disconnect();
          observerRef.current = null;
          callback?.();
        }
      }

      const observer = new IntersectionObserver(intersectionCallback, intersectionOptions);
      observer.observe(node);
      observerRef.current = observer;
    },
    [callback, root, rootMargin, threshold]
  );
};

export default useOnScreen;
