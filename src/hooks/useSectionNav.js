import { useNavigate, useLocation } from "react-router-dom";
import { useLenis } from "@studio-freight/react-lenis";

// Shared by Header and Footer so their nav links work both on the home page
// (smooth-scroll via Lenis) and from any other route (navigate home first,
// then let Home's own hash effect scroll to the section once it mounts).
export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const lenis = useLenis();

  return function navigateToSection(href) {
    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    if (lenis) {
      lenis.start();
      lenis.scrollTo(href, { offset: -120, duration: 1.2 });
    }
  };
}
