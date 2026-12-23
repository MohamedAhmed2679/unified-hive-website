import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// New page: start at the top (or at the #section in the link). Back and forward keep the browser's own position.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  const first = useRef(true);
  useEffect(() => {
    const initial = first.current; first.current = false;
    if (hash) {
      let tries = 0;
      const id = setInterval(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView();
        if (el || ++tries > 30) clearInterval(id);
      }, 100);
      return () => clearInterval(id);
    }
    if (!initial && type !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);
  return null;
};

export default ScrollToTop;
