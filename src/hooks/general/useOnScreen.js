const useOnScreen = (callback, { root = null, rootMargin = '0px', threshold = 0 } = {}) => node => {
  if (!node || !callback) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      callback();
    },
    { root, rootMargin, threshold }
  );
  observer.observe(node);
  return () => observer.disconnect();
};

export default useOnScreen;
