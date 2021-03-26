import { useRef, useState, useEffect } from 'react';

export default function useOpenState(initialState = false) {
  const elementRef = useRef(null);
  const [isOpen, setOpen] = useState(initialState);

  useEffect(() => {
    function onClickOutside(e) {
      if (elementRef?.current?.contains(e.target)) return;
      setOpen(false);
    }
    if (isOpen) document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [isOpen]);

  return {
    elementRef,
    isOpen,
    setOpen,
  };
}
