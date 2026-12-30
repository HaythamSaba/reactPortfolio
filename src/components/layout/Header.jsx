import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useLenis } from "@studio-freight/react-lenis";
import { MdCloseIcon } from "../icons/TechIcons";
import { itemVariants } from "../../data/Animation";
import { useSectionNav } from "../../hooks/useSectionNav";
import NavContent, { NavItems } from "./NavContent";

const menuVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.3, when: "beforeChildren", staggerChildren: 0.1 },
  },
  exit: { x: "100%", transition: { duration: 0.3 } },
};

function Header() {
  const [nav, setNav] = useState(false);
  const lenis = useLenis();
  const navigateToSection = useSectionNav();
  const menuRef = useRef(null);
  const menuCloseButtonRef = useRef(null);
  const menuTriggerRef = useRef(null);

  const handleScroll = (href) => {
    navigateToSection(href);
    setNav(false);
  };

  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 200);
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setNav(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!lenis) return;

    if (nav) {
      lenis.stop();
      document.documentElement.classList.add(
        "overflow-hidden",
        "overscroll-none",
      );
      document.body.classList.add("overflow-hidden", "overscroll-none");
    } else {
      lenis.start();
      document.documentElement.classList.remove(
        "overflow-hidden",
        "overscroll-none",
      );
      document.body.classList.remove("overflow-hidden", "overscroll-none");
    }

    return () => {
      lenis.start();
      document.documentElement.classList.remove(
        "overflow-hidden",
        "overscroll-none",
      );
      document.body.classList.remove("overflow-hidden", "overscroll-none");
    };
  }, [nav, lenis]);

  // Focus trap for the mobile fullscreen menu, matching CertificateModal's
  // pattern: capture the trigger, move focus in, trap Tab inside while
  // open, restore focus to the trigger on close.
  useEffect(() => {
    if (!nav) return;

    menuTriggerRef.current = document.activeElement;
    menuCloseButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setNav(false);
        return;
      }

      if (e.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      menuTriggerRef.current?.focus?.();
    };
  }, [nav]);

  return (
    <>
      <AnimatePresence>
        {scrolled ? (
          <motion.nav
            key="scrolled-nav"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
            className="fixed top-0 left-0 w-full z-30"
          >
            <div className="template flex justify-between items-center py-4 z-30">
              <NavContent
                scrolled
                nav={nav}
                onToggleNav={() => setNav(!nav)}
                onNavigate={handleScroll}
              />
            </div>
          </motion.nav>
        ) : (
          <div
            key="initial-nav"
            className=" flex justify-between items-center py-4"
          >
            <NavContent
              scrolled={false}
              nav={nav}
              onToggleNav={() => setNav(!nav)}
              onNavigate={handleScroll}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {nav && (
          <motion.ul
            ref={menuRef}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 h-[100dvh] w-screen overflow-hidden touch-none bg-darkBackground/95 flex flex-col items-center justify-center gap-6 z-40"
          >
            {/* ✅ right-6 instead of hardcoded right-[90px] */}
            <div className="absolute top-6 right-6">
              <button
                ref={menuCloseButtonRef}
                onClick={() => setNav(false)}
                className="text-primary-400 p-3 hover:bg-background rounded-full bg-primary-400 hover:text-darkBackground transition-colors duration-300"
                aria-label="Close menu"
              >
                <MdCloseIcon className="h-8 w-8 text-darkBackground" />
              </button>
            </div>

            {NavItems.map((item) => (
              <motion.li variants={itemVariants} key={item.name}>
                <button
                  onClick={() => handleScroll(item.href)}
                  className="text-primary-400 text-xl cursor-pointer"
                  aria-label={`Go to ${item.name} section`}
                >
                  {item.name}
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
