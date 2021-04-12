import PropTypes from 'prop-types';
import { useRef, useState, useEffect } from 'react';

const events = [
  'resize',
  'scroll',
  'touchstart',
  'touchmove',
  'touchend',
  'pageshow',
  'load',
];

export function useSticky(offset = 0) {
  const ref = useRef();
  const [isSticky, setSticky] = useState(false);

  useEffect(() => {
    const handleEvent = () => {
      if (ref?.current) {
        const { top } = ref.current.getBoundingClientRect();
        setSticky(top <= -offset);
      }
    };
    events.forEach(event => window.addEventListener(event, handleEvent));
    return () => {
      events.forEach(event => window.removeEventListener(event, handleEvent));
    };
  }, [offset]);

  return {
    ref,
    isSticky,
  };
}

const Sticky = ({ offset, className, children, reserveInitialPosition }) => {
  const { ref, isSticky } = useSticky(offset);
  const height = ref?.current?.getBoundingClientRect()?.height ?? 0;
  if (reserveInitialPosition) {
    return (
      <div
        ref={ref}
        className={className}
        style={{ height: (isSticky && height > 0) ? `${height}px` : 'fit-content' }}
      >
        {children(isSticky)}
      </div>
    );
  }
  return (
    <div ref={ref} className={className}>
      {children(isSticky)}
    </div>
  );
};

Sticky.propTypes = {
  offset: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.func.isRequired,
  reserveInitialPosition: PropTypes.bool,
};

Sticky.defaultProps = {
  offset: 0,
  className: '',
  reserveInitialPosition: false,
};

export default Sticky;
