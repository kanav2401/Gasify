import { useState, useEffect, useCallback } from 'react';

export const useAdminShortcut = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = useCallback((e) => {
    // Prevent default browser behavior if needed, and check modifier keys
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      setIsOpen(true);
    }
    // Also support closing with ESC if we want, but Framer Motion handles it or we handle it via modal state
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', toggleModal);
    return () => window.removeEventListener('keydown', toggleModal);
  }, [toggleModal]);

  return { isOpen, closeModal };
};
