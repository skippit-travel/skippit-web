type Options = { root?: Element | null; rootMargin?: string; threshold?: number };

const useOnScreen = (callback: (() => void) | undefined, { root = null, rootMargin = '0px', threshold = 0 }: Options = {}) => (node: Element | null) => {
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
