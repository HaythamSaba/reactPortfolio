import { motion } from "framer-motion";
import { EnvelopeIcon, HomeIcon } from "@heroicons/react/24/outline";
import { MdCloseIcon, MdMenuIcon } from "../icons/TechIcons";

export const NavItems = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Tech Stack", href: "#tech" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact Me", href: "#contact" },
];

/**
 * The home/nav-list/hamburger/contact row shared by Header's scrolled and
 * unscrolled states. Only this inner content was identical between the
 * two -- the outer shell (fixed + blurred + its own "template" padding for
 * scrolled, since it escapes Hero's padding context; plain inline flow for
 * unscrolled, which Hero's own "template" wrapper already pads) genuinely
 * differs and stays in Header.jsx.
 */
function NavContent({ scrolled, nav, onToggleNav, onNavigate }) {
  return (
    <>
      {/* Home Icon */}
      <button
        onClick={() => onNavigate("#home")}
        className={`text-primary-400 p-3 hover:bg-background rounded-full bg-primary-500 hover:text-darkBackground transition-colors duration-300${scrolled ? "" : " z-30"}`}
        aria-label="Go to home section"
      >
        <HomeIcon className="w-8 h-8 text-darkBackground" />
      </button>

      <ul
        className={`hidden lg:flex items-center gap-0 text-lg font-semibold border border-background/70 rounded-full px-[2px] py-[2px] ${!scrolled ? "shadow-2xl shadow-white/30 backdrop-blur-sm" : ""}`}
      >
        {NavItems.map((item) => (
          <li key={item.name}>
            <motion.button
              onClick={() => onNavigate(item.href)}
              className="text-primary-500 px-4 py-2 rounded-full whitespace-nowrap"
              whileHover={{
                backgroundColor: "#161b22",
                transition: { duration: 0.4, ease: "easeInOut" },
              }}
              aria-label={`Go to ${item.name} section`}
            >
              {item.name}
            </motion.button>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={onToggleNav}
        aria-label={nav ? "Close menu" : "Open menu"}
        className="lg:hidden border border-background rounded-full p-3 cursor-pointer z-30"
      >
        {nav ? (
          <MdCloseIcon className="h-8 w-8 text-background" />
        ) : (
          <MdMenuIcon className="h-8 w-8 text-background" />
        )}
      </button>

      {/* Contact Icon (Desktop Only) */}
      <button
        onClick={() => onNavigate("#contact")}
        className="hidden lg:inline-flex text-secondary-400 p-3 hover:bg-background rounded-full bg-secondary-500 hover:text-darkBackground transition-colors duration-300"
        aria-label="Go to contact section"
      >
        <EnvelopeIcon className="h-8 w-8 text-darkBackground" />
      </button>
    </>
  );
}

export default NavContent;
