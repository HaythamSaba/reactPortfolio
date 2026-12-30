import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "@studio-freight/react-lenis";

// React Router doesn't reset scroll position on navigation the way a full
// page load does. Skip it when the new URL carries a hash (e.g. "/#about")
// so Home's own hash-scroll effect can take the page there instead.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) return;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
}

export default ScrollToTop;
