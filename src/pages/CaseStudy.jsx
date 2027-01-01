import { lazy, Suspense, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import StarsBackground from "../components/layout/StarsBackground";
import Header from "../components/layout/Header";
import ScrollUpButton from "../components/layout/ScrollUpButton";
import Footer from "../components/sections/Footer";
import Interlude from "../components/sections/Interlude";
import CaseStudyHeader from "../components/case-study/CaseStudyHeader";
import CaseStudyHeading from "../components/case-study/CaseStudyHeading";
import CoreLoopDiagram from "../components/case-study/CoreLoopDiagram";
import KeyDecisions from "../components/case-study/KeyDecisions";
import Challenges from "../components/case-study/Challenges";
import LighthouseTable from "../components/case-study/LighthouseTable";
import CaseStudyFooterCta from "../components/case-study/CaseStudyFooterCta";
import ScreenshotButton from "../components/case-study/ScreenshotButton";
import { getCaseStudy } from "../data/caseStudies";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import NotFound from "./NotFound";

// Only needed once a screenshot is actually clicked — keep it out of this
// already-lazy page's own chunk.
const ImageModal = lazy(() => import("../components/ui/ImageModal"));

const proseClass = "max-w-[70ch] text-lg text-slate-300 leading-relaxed";

function CaseStudyBlock({ children }) {
  return (
    <div className="template flex flex-col gap-section-header pt-section">
      {children}
    </div>
  );
}

function CaseStudy() {
  const { slug } = useParams();
  const caseStudy = getCaseStudy(slug);
  const [openScreenshot, setOpenScreenshot] = useState(null);

  useDocumentMeta({
    title: caseStudy?.seo.title ?? "Case study not found | Haytham Saba",
    description: caseStudy?.seo.description,
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenScreenshot(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (openScreenshot) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [openScreenshot]);

  if (!caseStudy) {
    return <NotFound />;
  }

  const { meta, screenshots, keyDecisions, challenges, results, whatNext } =
    caseStudy;

  return (
    <div className="min-h-screen bg-darkBackground text-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary-400 focus:text-darkBackground focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold focus-ring"
      >
        Skip to main content
      </a>
      <StarsBackground />
      <ScrollUpButton />

      <div className="template pt-4">
        {/* Fixed height: Header switches from in-flow to position:fixed at
            the scroll threshold, and this page (unlike Home, where Hero's
            own h-[88px] wrapper absorbs it) has nothing else above the
            fold to hold that space open. Without it, the page jumps. */}
        <div className="h-[var(--header-h)]">
          <Header />
        </div>
      </div>

      <main id="main-content">
        <div className="template flex flex-col gap-section pt-8">
          <CaseStudyHeader
            title={caseStudy.title}
            summary={caseStudy.summary}
            meta={meta}
            screenshot={screenshots.dashboard}
            onOpenScreenshot={setOpenScreenshot}
          />
        </div>

        <CaseStudyBlock>
          <CaseStudyHeading>Why I built it</CaseStudyHeading>
          <div className="flex flex-col gap-4">
            {caseStudy.whyIBuiltIt.map((paragraph) => (
              <p key={paragraph} className={proseClass}>
                {paragraph}
              </p>
            ))}
          </div>
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>The core loop</CaseStudyHeading>
          <p className={proseClass}>{caseStudy.coreLoop.intro}</p>
          <CoreLoopDiagram />
          <ScreenshotButton
            screenshot={screenshots.achievements}
            onOpen={setOpenScreenshot}
            width={1200}
            height={568}
          />
          <p className={proseClass}>{caseStudy.coreLoop.outro}</p>
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>Key decisions</CaseStudyHeading>
          <KeyDecisions decisions={keyDecisions} zodNote={caseStudy.zodNote} />
        </CaseStudyBlock>

        <Interlude label="" quote={caseStudy.pullQuote} ariaLabel="Pull quote" />

        <CaseStudyBlock>
          <CaseStudyHeading>Challenges and fixes</CaseStudyHeading>
          <Challenges challenges={challenges} />
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>Results</CaseStudyHeading>
          <p className={proseClass}>{results.intro}</p>
          <LighthouseTable scores={results.lighthouse} />
          <ScreenshotButton
            screenshot={screenshots.stats}
            onOpen={setOpenScreenshot}
            width={1200}
            height={575}
          />
        </CaseStudyBlock>

        <CaseStudyBlock>
          <CaseStudyHeading>What I&apos;d do next</CaseStudyHeading>
          <ul className="flex flex-col gap-4">
            {whatNext.map((item) => (
              <li key={item.title} className={proseClass}>
                <strong className="text-slate-100">{item.title}</strong>{" "}
                {item.body}
              </li>
            ))}
          </ul>
        </CaseStudyBlock>

        <div className="template pt-section pb-section">
          <CaseStudyFooterCta
            live={caseStudy.footer.live}
            code={caseStudy.footer.code}
          />
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {openScreenshot && (
          <Suspense fallback={null} key={openScreenshot.src}>
            <ImageModal
              src={openScreenshot.src}
              alt={openScreenshot.alt}
              onClose={() => setOpenScreenshot(null)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CaseStudy;
