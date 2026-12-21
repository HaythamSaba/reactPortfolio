import { motion } from "framer-motion";
import { useLenis } from "@studio-freight/react-lenis";
import Button from "./Button";

const cardVariants = {
  initial: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function HireMeCard() {
  const lenis = useLenis();

  const handleScroll = (href) => {
    if (lenis) lenis.start();
    if (lenis) lenis.scrollTo(href, { offset: -120, duration: 1.2 });
  };
  return (
    <motion.div
      variants={cardVariants}
      className="group bg-darkBackground/10 backdrop-blur-sm rounded-3xl overflow-hidden relative z-0 shadow-2xl shadow-white/30 lg:col-span-3"
    >
      {/* Below lg: same card shape as every other project card in the
          grid. At lg+ it spans the full row (see Projects.jsx), so it
          switches to a horizontal band instead of a stretched-out card. */}
      <div className="lg:hidden">
        <div className="h-[200px] w-full relative overflow-hidden flex items-center justify-center">
          <motion.span
            className="text-8xl select-none"
            animate={{ rotate: [0, -8, 8, 0], y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            💡
          </motion.span>
        </div>

        <div className="flex flex-col p-4 gap-2 rounded-b-lg min-h-[280px] text-center items-center">
          <div className="flex flex-col gap-2 items-center">
            <h3 className="text-primary-400 font-cormorant text-4xl">
              Your Idea Here?
            </h3>
            <p className="text-md tracking-wide text-slate-200 mb-2">
              This slot's suspiciously empty. Coincidence? No — it's reserved
              for whatever you're about to dream up. Bring the idea, I'll
              bring the code (and probably too much coffee).
            </p>
          </div>

          <Button
            variant="solid"
            text="Contact Me"
            onClick={() => handleScroll("#contact")}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              type: "spring",
              stiffness: 200,
            }}
          />
        </div>
      </div>

      <div className="hidden lg:flex items-center justify-between gap-8 p-8">
        <div className="flex items-center gap-6 text-left">
          <motion.span
            className="text-6xl select-none shrink-0"
            animate={{ rotate: [0, -8, 8, 0], y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            💡
          </motion.span>
          <div className="flex flex-col gap-1">
            <h3 className="text-primary-400 font-cormorant text-4xl">
              Your Idea Here?
            </h3>
            <p className="text-md tracking-wide text-slate-200 max-w-xl">
              This slot's suspiciously empty. Coincidence? No — it's reserved
              for whatever you're about to dream up. Bring the idea, I'll
              bring the code (and probably too much coffee).
            </p>
          </div>
        </div>

        <Button
          variant="solid"
          text="Contact Me"
          onClick={() => handleScroll("#contact")}
          className="shrink-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            type: "spring",
            stiffness: 200,
          }}
        />
      </div>
    </motion.div>
  );
}

export default HireMeCard;
