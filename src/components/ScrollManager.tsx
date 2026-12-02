import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** How many animation frames to wait for a #fragment target to appear before giving up. */
const MAX_FRAMES = 20;

/**
 * A new page opens at the top; an address with a #fragment scrolls to that element once it is on
 * the page. Back and forward keep the position the browser restores. Without this a single-page
 * app keeps the previous page's scroll position.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  // `key` changes on every navigation, so clicking the same hash link again scrolls again.
  useEffect(() => {
    if (!hash) {
      // The page is set to scroll smoothly; a new page should not visibly slide up from the old one.
      if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // A malformed fragment: look for it as written.
    }
    // The target may be rendered a few frames after the route changes.
    let frame = 0;
    let tries = 0;
    const find = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
      } else if (++tries < MAX_FRAMES) {
        frame = requestAnimationFrame(find);
      }
    };
    frame = requestAnimationFrame(find);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigationType]);

  return null;
}
