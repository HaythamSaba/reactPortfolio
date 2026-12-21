import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLenis } from "@studio-freight/react-lenis";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";
import SectionLayout from "../layout/SectionLayout";
import { MdLocationIcon, PhoneIcon, ReactIcon } from "../icons/TechIcons";
import { cardParentVariants, itemVariants } from "../../data/Animation";
import TextScrollWordReveal from "../ui/TextScrollWordReveal";
import PhotoCascade from "../ui/PhotoCascade";

const MotionButton = motion.create(Button);

const quickFacts = [
  { icon: MdLocationIcon, label: "Ljubljana, Slovenia" },
  { icon: PhoneIcon, label: "Open to opportunities" },
  { icon: ReactIcon, label: "React & Next.js focus" },
];

const STATEMENT =
  "I believe a website should feel like the company behind it. It should be honest, clear, and built to be trusted. I'm a frontend developer working in React, Next.js 15, TypeScript, and Tailwind CSS, and I care most about turning a company's values into an experience users can actually rely on: fast, scalable, and easy to reach what they came for. At Siciliamia I work inside a real PR review workflow, feature branches, code reviews, production deploys, and a culture of writing code other people can read and build on.";

// Keep the first card a clear portrait so recruiters still see your face first.
// Images: ~600×750 px (4:5), WebP/AVIF, under ~120 KB each, in /public/about/.
const ABOUT_PHOTOS = [
  {
    src: "/profile-pic.webp",
    alt: "Haytham Saba, portrait",
    tag: "Hello",
    place: "Ljubljana",
    title: "Haytham",
    caption: "Frontend developer. Building things people can rely on.",
  },
  {
    src: "/haytham-in-mountains.webp",
    alt: "Haytham on a mountain ridge above the clouds",
    tag: "Summit",
    place: "Kamniška Bistrica",
    year: "2025",
    title: "Long climbs",
    caption: "Hard ascents, slow pace, worth every step at the top.",
  },
  {
    src: "/haytham-in-nature.webp",
    alt: "Haytham by a jasna lake surrounded by forest",
    tag: "Quiet",
    place: "Kranska Gora",
    title: "Reset mode",
    caption: "Where I go when I need to think clearly.",
  },
  {
    src: "/haytham-in-oldtown.webp",
    alt: "Haytham exploring an old town street",
    tag: "Travel",
    place: "Somewhere new",
    title: "New streets",
    caption: "Every city teaches me something about how people use space.",
  },
  {
    src: "/haytham-in-christmas.webp",
    alt: "Haytham at a Christmas market with friends",
    tag: "Holiday",
    place: "Ljubljana",
    year: "2025",
    title: "Lights & people",
    caption: "Enjoying the season of Christmas.",
  },
];

// Matches PhotoCascade's own compact-card breakpoint (index.css's
// `@media (max-width: 900px)`), so the scroll distance and the card size it
// paces shrink together instead of switching at different points.
const COMPACT_DECK_QUERY = "(max-width: 900px)";

function useAboutScrollLength(photoCount) {
  const [isCompact, setIsCompact] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(COMPACT_DECK_QUERY).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(COMPACT_DECK_QUERY);
    const handleChange = (e) => setIsCompact(e.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  return isCompact
    ? `${photoCount * 40 + 30}vh`
    : `${photoCount * 60 + 40}vh`;
}

function About() {
  const lenis = useLenis();
  const scrollLength = useAboutScrollLength(ABOUT_PHOTOS.length);

  const handleScroll = (href) => {
    if (lenis) {
      lenis.start();
      lenis.scrollTo(href, { offset: -120, duration: 1.2 });
    }
  };

  return (
    <SectionLayout>
      <SectionHeader title="About" firstEmphasisTitle="Me" />

      {/* Bio reveals word-by-word while the photo stays pinned beside it */}
      <TextScrollWordReveal
        statement={STATEMENT}
        scrollLength={scrollLength}
        image={(progress) => (
          <PhotoCascade photos={ABOUT_PHOTOS} progress={progress} />
        )}
      />

      {/* Quick facts, CTAs */}
      <motion.div
        className="flex flex-col items-center gap-6"
        variants={cardParentVariants}
        initial="initial"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          className="flex flex-wrap justify-center gap-3 mt-4"
          variants={itemVariants}
        >
          {quickFacts.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-2 bg-white/5 border border-primary-400/30 text-slate-200 px-4 py-2 rounded-full text-sm backdrop-blur-sm shadow-lg shadow-primary-500/30"
            >
              <Icon className="w-4 h-4 text-primary-400" />
              {label}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="flex gap-4 flex-wrap justify-center"
          variants={itemVariants}
        >
          <MotionButton
            variant="solid"
            text="Download my CV"
            href="/Haytham_Saba_CV.pdf"
            download="Haytham_Saba_CV.pdf"
          />
          <Button
            variant="outline"
            text="Get in Touch"
            onClick={() => handleScroll("#contact")}
          />
        </motion.div>
      </motion.div>
    </SectionLayout>
  );
}

export default About;
