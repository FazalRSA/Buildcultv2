import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * A new page opens at the top; an address with a #fragment scrolls to that element once it is on
 * the page. Without this a single-page app keeps the previous page's scroll position.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // The target may be rendered a frame after the route changes.
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
