import { motion } from "framer-motion";
import { useLenis } from "@studio-freight/react-lenis";
import {
  FaEnvelopeIcon,
  InstagramIcon,
  FaLinkedinIcon,
  FaGithubIcon,
} from "../icons/TechIcons";
import { itemVariants } from "../../data/Animation";

const NavItems = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Tech Stack", href: "#tech" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact Me", href: "#contact" },
];

const containerVariants = {
  initial: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const socialLinkClass = "transition-colors duration-300";

export default function Footer() {
  const lenis = useLenis();
  const handleScroll = (href) => {
    if (lenis) lenis.scrollTo(href, { duration: 1.2 });
  };

  return (
    <footer className="relative overflow-hidden pb-[9vw]">
      <div className="relative mx-4 mt-12 rounded-3xl bg-primary-400 p-4 backdrop-blur-sm text-textColor shadow-xl shadow-primary-400/70 md:mx-12 lg:p-0">
        <motion.div
          className="grid grid-cols-1 gap-4 px-0 py-0 md:grid-cols-3 md:px-6 md:py-6"
          variants={containerVariants}
          initial="initial"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h2 className="mb-4 text-2xl font-bold">Haytham Saba</h2>
            <p className="text-lg font-semibold leading-relaxed">
              Frontend developer based in Ljubljana, Slovenia. I build polished,
              accessible interfaces, and think about the product behind every
              one. Open to new opportunities.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-2xl font-bold">Quick Links</h3>
            <ul className="space-y-2">
              {NavItems.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleScroll(item.href)}
                    className="text-left transition-colors duration-300 hover:text-primary-800"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-4 text-2xl font-bold">Connect</h3>
            <a
              href="mailto:haythamsaba@gmail.com"
              className="mb-4 flex items-center gap-2 transition-colors duration-300 hover:text-primary-800"
            >
              <FaEnvelopeIcon />
              haythamsaba@gmail.com
            </a>
            <div className="flex gap-4">
              <a
                href="https://github.com/HaythamSaba"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:text-primary-800`}
                aria-label="Visit my GitHub profile"
              >
                <FaGithubIcon size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/haytham-saba-401148278/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:text-blue-500`}
                aria-label="Visit my LinkedIn profile"
              >
                <FaLinkedinIcon size={22} />
              </a>
              <a
                href="https://www.instagram.com/haytham_saba/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${socialLinkClass} hover:text-pink-500`}
                aria-label="Visit my Instagram profile"
              >
                <InstagramIcon />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="pt-6 text-center text-sm"
        >
          © {new Date().getFullYear()} Haytham Saba. All rights reserved.
        </motion.div>
      </div>

      {/* Decorative wordmark: scales with screen width */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[6%] select-none whitespace-nowrap text-center text-[11.5vw] font-bold uppercase leading-none tracking-tight text-primary-400/40"
      >
        Haytham Saba
      </p>
    </footer>
  );
}